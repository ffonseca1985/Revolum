import * as T from "./gl";
import type { SkyTime } from "../world/sky-time";

/**
 * The sky of the street follows the device clock, like the rest of the app (sky-time.ts): morning sun low in the east,
 * the arc of the day, a warm late afternoon, and at night the moon with stars. The sky is never a message.
 */

export interface SkyLook {
  readonly top: T.Color;
  readonly horizon: T.Color;
  readonly fog: T.Color;
  readonly sun: T.Color;
  readonly sunIntensity: number;
  readonly hemiSky: T.Color;
  readonly hemiGround: T.Color;
  readonly hemiIntensity: number;
  /** Unit vector toward the sun by day, toward the moon at night. */
  readonly dir: T.Vector3;
  /** 0 by day, 1 at night. */
  readonly night: number;
  readonly exposure: number;
}

const C = (hex: string) => new T.Color(hex);

const LOOKS = {
  manha: { top: "#6f9fd8", horizon: "#f4d3ad", fog: "#e3d6c6", sun: "#ffd2a0", sunI: 2.6, hs: "#c4d6ee", hg: "#6b5d40", hI: 1.2, exp: 1.05 },
  dia: { top: "#3f7fd0", horizon: "#cfe2f4", fog: "#cbdcec", sun: "#fff3df", sunI: 3.1, hs: "#cfe1ff", hg: "#5b6a3c", hI: 1.15, exp: 0.95 },
  tarde: { top: "#4d6aae", horizon: "#f3b07e", fog: "#e2bfa2", sun: "#ffb06a", sunI: 2.7, hs: "#dccbd8", hg: "#6e5a40", hI: 1.25, exp: 1.05 },
  noite: { top: "#071026", horizon: "#1f2b52", fog: "#151d38", sun: "#9db3ff", sunI: 0.55, hs: "#34437a", hg: "#14160f", hI: 0.5, exp: 1.15 },
} as const;

export function skyLook(time: SkyTime): SkyLook {
  const l = LOOKS[time.phase];
  const night = time.phase === "noite" ? 1 : 0;
  // East is +x, toward the pastures: the sun rises over them and sets behind Casa. In Brazil it crosses the
  // northern sky (-z), so the houses on the south side get the sun on their fronts.
  const a = Math.PI * Math.min(0.97, Math.max(0.03, time.arc));
  const elevation = night ? 0.55 + Math.sin(a) * 0.5 : Math.sin(a) * 1.15;
  const dir = new T.Vector3(Math.cos(a), Math.max(0.12, elevation), -0.42).normalize();
  return {
    top: C(l.top),
    horizon: C(l.horizon),
    fog: C(l.fog),
    sun: C(l.sun),
    sunIntensity: l.sunI * (night ? 1 : 0.55 + 0.45 * Math.sin(a)),
    hemiSky: C(l.hs),
    hemiGround: C(l.hg),
    hemiIntensity: l.hI,
    dir,
    night,
    exposure: l.exp,
  };
}

const VERT = /* glsl */ `
varying vec3 vDir;
void main() {
  vDir = normalize(position);
  vec4 p = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * p;
  gl_Position.z = gl_Position.w;
}`;

const FRAG = /* glsl */ `
uniform vec3 top;
uniform vec3 horizon;
uniform vec3 ground;
uniform vec3 sunDir;
uniform vec3 sunColor;
uniform float night;
uniform vec3 up;
uniform float space;
varying vec3 vDir;
void main() {
  vec3 d = normalize(vDir);
  float h = dot(d, normalize(up));
  vec3 col = mix(horizon, top, pow(clamp(h, 0.0, 1.0), 0.55));
  col = mix(col, ground, smoothstep(0.0, -0.08, h));
  float s = max(dot(d, normalize(sunDir)), 0.0);
  // Sun: a bright disc with a wide warm glow; at night a smaller, cool moon.
  float disc = smoothstep(mix(0.9994, 0.99965, night), mix(0.9997, 0.99985, night), s);
  float glow = pow(s, mix(8.0, 60.0, night)) * mix(0.55, 0.25, night);
  col += sunColor * glow;
  col = mix(col, sunColor * mix(6.0, 1.6, night), disc);
  // From far away the little planet floats in a night sky, as on the Mapa's planet.
  vec3 deep = mix(vec3(0.010, 0.018, 0.055), vec3(0.03, 0.05, 0.13), 0.5 + 0.5 * d.y);
  col = mix(col, deep, space);
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

export interface SkyDome {
  readonly mesh: T.Mesh;
  readonly stars: T.Points;
  apply(look: SkyLook): void;
  /** Local up of the walker (world), the sun direction (world) and how far out the camera is (0 street, 1 orbit). */
  frame(up: T.Vector3, sun: T.Vector3, space: number, at: T.Vector3): void;
}

export function createSky(): SkyDome {
  const uniforms = {
    top: { value: new T.Color() },
    horizon: { value: new T.Color() },
    ground: { value: new T.Color("#6a7a5a") },
    sunDir: { value: new T.Vector3(0, 1, 0) },
    sunColor: { value: new T.Color() },
    night: { value: 0 },
    up: { value: new T.Vector3(0, 1, 0) },
    space: { value: 0 },
  };
  const material = new T.ShaderMaterial({ uniforms, vertexShader: VERT, fragmentShader: FRAG, side: T.BackSide, depthWrite: false, fog: false });
  const mesh = new T.Mesh(new T.SphereGeometry(1500, 32, 16), material);
  mesh.frustumCulled = false;
  mesh.renderOrder = -1;

  const starPos: number[] = [];
  let seed = 7;
  const rnd = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  for (let i = 0; i < 700; i++) {
    const u = rnd() * Math.PI * 2;
    const v = Math.acos(1 - rnd() * 0.95);
    const r = 1300;
    starPos.push(Math.sin(v) * Math.cos(u) * r, Math.cos(v) * r, Math.sin(v) * Math.sin(u) * r);
  }
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(starPos, 3));
  const stars = new T.Points(g, new T.PointsMaterial({ color: "#dfe7ff", size: 1.6, sizeAttenuation: false, transparent: true, opacity: 0.85, fog: false, depthWrite: false }));
  stars.frustumCulled = false;

  let night = 0;
  return {
    mesh,
    stars,
    apply(look) {
      uniforms.top.value.copy(look.top);
      uniforms.horizon.value.copy(look.horizon);
      uniforms.ground.value.copy(look.fog).multiplyScalar(0.8);
      uniforms.sunDir.value.copy(look.dir);
      uniforms.sunColor.value.copy(look.sun);
      uniforms.night.value = look.night;
      night = look.night;
      stars.visible = night > 0.5;
    },
    frame(up, sun, space, at) {
      uniforms.up.value.copy(up);
      uniforms.sunDir.value.copy(sun);
      uniforms.space.value = space;
      mesh.position.copy(at);
      stars.position.copy(at);
      stars.visible = night > 0.5 || space > 0.35;
    },
  };
}
