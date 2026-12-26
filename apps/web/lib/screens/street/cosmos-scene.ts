import * as T from "./gl";
import { lunarPhase, type Cosmos, type CosmosPerson, type FamilySystem } from "./cosmos";

/**
 * The sky beyond the planet, drawn from a Cosmos (cosmos.ts): the moon, the family's sun (or the soft light of the
 * Fonte when no father is named), the other planets, neighboring systems, the galaxy band, Jacob's ladder and, at the
 * very end of the zoom, the soft light of the Fonte that is never an object (no shape, no name, never picked).
 * Simple spheres and sprites, all hidden while the camera is near the street.
 */

/** Distances in meters of the street planet (R = 240). */
export const COSMOS = { moonD: 1000, moonR: 60, sunD: 9000, groupsD: 120000, bandR: 1300000, farGalaxyD: 320000 } as const;

export type CosmosPickKind = "moon" | "person" | "ladder" | "group";
export interface CosmosPick {
  readonly kind: CosmosPickKind;
  readonly id: string;
  readonly title: string;
  readonly person: CosmosPerson | null;
  readonly pos: T.Vector3;
  /** Body radius in meters (the click area is at least a few pixels more). */
  readonly radius: number;
  /** A small name tag, shown from this zoom up to `labelTo`. */
  readonly labelFrom: number;
  readonly labelTo: number;
  readonly showFrom: number;
  /** A name of the family of origin (beside "minha família"): a smaller tag. */
  readonly small?: boolean;
  /** A ladder is picked anywhere along it. */
  readonly path?: T.Vector3[];
}

export interface CosmosScene {
  readonly group: T.Group;
  readonly sunPos: T.Vector3;
  /** Where the family level looks: between "minha família" and the family of origin. */
  readonly center: T.Vector3;
  /** Where the outermost level looks: between the family and the far galaxy of a ladder (else the family). */
  readonly wide: T.Vector3;
  /** The plane of the family system (its normal) and the direction to the sun, fixed while far away. */
  readonly normal: T.Vector3;
  readonly picks: readonly CosmosPick[];
  ladderEnd(id: string): T.Vector3 | null;
  /** Each drawn frame while away from the street: sun direction (world), zoom (0 street .. 4 peoples), time. */
  update(sunDir: T.Vector3, up: T.Vector3, zoom: number, time: number, camera: T.Camera): void;
  dispose(): void;
}

const VERT = /* glsl */ `
varying vec3 vN;
varying vec3 vW;
void main() {
  vN = normalize(mat3(modelMatrix) * normal);
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}`;
const FRAG = /* glsl */ `
uniform vec3 base;
uniform vec3 sun;
uniform float ambient;
uniform float opacity;
varying vec3 vN;
varying vec3 vW;
void main() {
  vec3 L = normalize(sun - vW);
  float d = max(dot(normalize(vN), L), 0.0);
  vec3 V = normalize(cameraPosition - vW);
  float rim = pow(1.0 - max(dot(normalize(vN), V), 0.0), 3.0) * 0.25 * d;
  vec3 col = base * (ambient + 1.1 * d) + vec3(rim);
  gl_FragColor = vec4(col, opacity);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

function glowTexture(inner: string, outer: string): T.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const ctx = c.getContext("2d")!;
  const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, inner);
  g.addColorStop(0.25, outer);
  g.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  const t = new T.CanvasTexture(c);
  t.colorSpace = T.SRGBColorSpace;
  return t;
}

const hash = (s: string) => {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return ((h >>> 0) % 10000) / 10000;
};
const fade = (a: number, b: number, x: number) => Math.max(0, Math.min(1, (x - a) / (b - a)));

export function createCosmosScene(cosmos: Cosmos, low: boolean): CosmosScene {
  const group = new T.Group();
  group.visible = false;
  const disposables: { dispose(): void }[] = [];
  const keep = <D extends { dispose(): void }>(d: D) => (disposables.push(d), d);
  const sphere = keep(new T.IcosahedronGeometry(1, low ? 2 : 3));
  const sunPos = new T.Vector3();
  const A = new T.Vector3(1, 0, 0);
  const B = new T.Vector3(0, 0, 1);
  const N = new T.Vector3(0, 1, 0);
  const picks: CosmosPick[] = [];

  const lit = (hex: string, ambient: number, light: T.Vector3 = sunPos) =>
    keep(
      new T.ShaderMaterial({
        uniforms: { base: { value: new T.Color(hex) }, sun: { value: light }, ambient: { value: ambient }, opacity: { value: 1 } },
        vertexShader: VERT,
        fragmentShader: FRAG,
      }),
    );
  const body = (hex: string, r: number, ambient = 0.07) => {
    const m = new T.Mesh(sphere, lit(hex, ambient));
    m.scale.setScalar(r);
    group.add(m);
    return m;
  };
  const sprite = (tex: T.Texture, color: string, size: number, opacity: number) => {
    const s = new T.Sprite(keep(new T.SpriteMaterial({ map: tex, color, blending: T.AdditiveBlending, depthWrite: false, transparent: true, opacity, fog: false })));
    s.scale.setScalar(size);
    group.add(s);
    return s;
  };
  const warm = keep(glowTexture("rgba(255,246,220,1)", "rgba(255,200,120,0.45)"));
  const soft = keep(glowTexture("rgba(255,255,255,0.9)", "rgba(220,230,255,0.25)"));

  // --- The moon: only reflected light (a faint glow of what it receives). -----------------------------------------
  const moon = body("#d9d4c6", COSMOS.moonR, 0.025);
  const moonLight = new T.Vector3();
  (moon.material as T.ShaderMaterial).uniforms.sun = { value: moonLight };
  const moonPick: CosmosPick = { kind: "moon", id: "lua", title: "Sua Lua", person: null, pos: moon.position, radius: COSMOS.moonR, labelFrom: 9, labelTo: 9, showFrom: 0.9 };
  picks.push(moonPick);

  // --- The family systems: the one she formed (she orbits it) and, beside it, the family of origin. ----------------
  // A sun is a creature that receives the light and passes it on: a person only if he accepted it; else a light with
  // no name. Each person has her own small moon. Order and distance from a stable hash (never closeness), same sizes.
  const ringMat = keep(new T.LineBasicMaterial({ color: "#9fb2e0", transparent: true, opacity: 0.18, depthWrite: false, fog: false }));
  const ringGeo = keep(new T.BufferGeometry().setFromPoints(Array.from({ length: 129 }, (_, i) => new T.Vector3(Math.cos((i / 128) * Math.PI * 2), 0, Math.sin((i / 128) * Math.PI * 2)))));
  const originPos = new T.Vector3();
  const center = new T.Vector3();
  const wide = new T.Vector3();
  const mePick: CosmosPick = { kind: "person", id: "me", title: "Você", person: cosmos.me, pos: new T.Vector3(), radius: 240, labelFrom: 2.2, labelTo: 3.6, showFrom: 9 };
  picks.push(mePick);
  const system = (fam: FamilySystem, extra: readonly CosmosPerson[], at: T.Vector3, mine: boolean) => {
    const father = fam.patriarch;
    const ball = father ? new T.Mesh(sphere, keep(new T.MeshBasicMaterial({ color: "#ffe1a0", fog: false }))) : null;
    if (ball) {
      ball.scale.setScalar(620);
      group.add(ball);
    }
    const glow = sprite(father ? warm : soft, father ? "#ffd89a" : "#fff8ea", father ? 5200 : 3800, father ? 0.9 : 0.75);
    if (father) picks.push({ kind: "person", id: father.id, title: father.name, person: father, pos: at, radius: 620, labelFrom: 2.3, labelTo: 3.7, showFrom: 1.4, small: !mine });
    const rings: { line: T.Line; r: number }[] = [];
    const ring = (r: number) => {
      const line = new T.Line(ringGeo, ringMat);
      group.add(line);
      rings.push({ line, r });
    };
    if (mine) ring(COSMOS.sunD);
    const slots = mine ? [0.45, 0.65, 1.25, 1.45, 1.65, 0.85, 0.55, 1.1] : [0.55, 0.78, 0.95, 0.66, 0.88];
    const taken = new Set<number>();
    const orbiters = [...fam.members, ...extra].map((person) => {
      let r: number;
      if (person.besideSun) r = COSMOS.sunD * 0.3;
      else {
        let slot = Math.floor(hash(person.id + "o") * slots.length);
        for (let k = 0; k < slots.length && taken.has(slot); k++) slot = (slot + 1) % slots.length;
        taken.add(slot);
        r = COSMOS.sunD * slots[slot]!;
      }
      ring(r);
      const mesh = new T.Mesh(sphere, lit(person.color, 0.07, at));
      mesh.scale.setScalar(240);
      group.add(mesh);
      const small = new T.Mesh(sphere, lit("#d9d4c6", 0.03, at));
      small.scale.setScalar(45);
      group.add(small);
      picks.push({ kind: "person", id: person.id, title: person.name, person, pos: mesh.position, radius: 240, labelFrom: 2.2, labelTo: 3.7, showFrom: 1.4, small: !mine });
      return { mesh, moon: small, r, angle: 0.6 + hash(person.id + "a") * 5, speed: 0.01 / Math.sqrt(r / COSMOS.sunD) };
    });
    return { father, ball, glow, rings, orbiters, at };
  };
  const systems = [system(cosmos.family, cosmos.connections.map((c) => c.person), sunPos, true)];
  if (cosmos.origin) systems.push(system(cosmos.origin, [], originPos, false));

  // --- Neighboring systems (1Co 12; Nm 2): small lights with tiny planets, no names, no sizes. ----------------------
  const groupPts: number[] = [];
  const groupBodies = cosmos.groups.map((g, i) => {
    // The center of a group is an empty light, not a person.
    const glow = sprite(soft, g.hue, 9000, 0.7);
    const angle = (i / cosmos.groups.length) * Math.PI * 2 + 0.7;
    const dist = COSMOS.groupsD * (0.7 + hash(g.id) * 0.7);
    const lift = (hash(g.id + "y") - 0.5) * 30000;
    picks.push({ kind: "group", id: g.id, title: "Muitos membros, um só corpo", person: null, pos: glow.position, radius: 4000, labelFrom: 9, labelTo: 9, showFrom: 2.9 });
    return { glow, angle, dist, lift, planets: 3, seed: hash(g.id + "p") };
  });
  const groupGeo = keep(new T.BufferGeometry());
  const groupDots = new T.Points(groupGeo, keep(new T.PointsMaterial({ color: "#c9d6ff", size: 2, sizeAttenuation: false, transparent: true, opacity: 0.8, depthWrite: false, fog: false })));
  group.add(groupDots);

  // --- The galaxy band (Gn 15:5) around everything, and another galaxy far away. ------------------------------------
  let seed = 11;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const gauss = () => (rnd() + rnd() + rnd() - 1.5) / 1.5;
  const bandN = low ? 2600 : 6500;
  const band: number[] = [];
  for (let i = 0; i < bandN; i++) {
    const a = rnd() * Math.PI * 2;
    const rr = COSMOS.bandR * (1 + gauss() * 0.08);
    band.push(Math.cos(a) * rr, gauss() * COSMOS.bandR * 0.07, Math.sin(a) * rr);
  }
  const bandGeo = keep(new T.BufferGeometry());
  bandGeo.setAttribute("position", new T.Float32BufferAttribute(band, 3));
  const bandMat = keep(new T.PointsMaterial({ color: "#dfe6ff", size: 1.5, sizeAttenuation: false, transparent: true, opacity: 0, depthWrite: false, fog: false }));
  const bandPts = new T.Points(bandGeo, bandMat);
  bandPts.frustumCulled = false;
  group.add(bandPts);
  const farN = low ? 900 : 2000;
  const far: number[] = [];
  for (let i = 0; i < farN; i++) {
    const arm = i % 2;
    const t = rnd();
    const a = t * Math.PI * 3 + arm * Math.PI + gauss() * 0.35;
    const rr = 6000 + t * 60000;
    far.push(Math.cos(a) * rr, gauss() * 3000, Math.sin(a) * rr);
  }
  const farGeo = keep(new T.BufferGeometry());
  farGeo.setAttribute("position", new T.Float32BufferAttribute(far, 3));
  const farMat = keep(new T.PointsMaterial({ color: "#e9dcff", size: 1.6, sizeAttenuation: false, transparent: true, opacity: 0, depthWrite: false, fog: false }));
  const farGalaxy = new T.Points(farGeo, farMat);
  farGalaxy.frustumCulled = false;
  group.add(farGalaxy);
  const farCore = sprite(soft, "#efe4ff", 40000, 0);

  // --- Jacob's ladder (Gn 28:12), only with both consents: two rails and rungs of light. ----------------------------
  const ladders = cosmos.ladders.map((ladder) => {
    const geo = keep(new T.BufferGeometry());
    const mat = keep(new T.LineBasicMaterial({ color: "#ffe2a0", transparent: true, opacity: 0, blending: T.AdditiveBlending, depthWrite: false, fog: false }));
    const lines = new T.LineSegments(geo, mat);
    lines.frustumCulled = false;
    group.add(lines);
    const star = sprite(warm, "#fff0c8", 7000, 0);
    const planet = body(ladder.to.color, 240, 0.12);
    const end = new T.Vector3();
    const path: T.Vector3[] = [];
    picks.push({ kind: "ladder", id: ladder.id, title: "Escada de Jacó", person: ladder.to, pos: new T.Vector3(), path, radius: 6000, labelFrom: 3.5, labelTo: 4.1, showFrom: 3.1 });
    picks.push({ kind: "person", id: ladder.to.id, title: ladder.to.name, person: ladder.to, pos: planet.position, radius: 4000, labelFrom: 2.8, labelTo: 4.1, showFrom: 2.8 });
    return { id: ladder.id, geo, mat, star, planet, end, path, mid: picks[picks.length - 2]!.pos };
  });

  // --- The Fonte: a soft light far behind everything. Never an object: not picked, no shape, no name. ---------------
  const fonteMat = keep(new T.SpriteMaterial({ map: soft, color: "#fff6e6", blending: T.AdditiveBlending, depthWrite: false, depthTest: false, transparent: true, opacity: 0, fog: false }));
  const fonte = new T.Sprite(fonteMat);
  fonte.renderOrder = -2;
  group.add(fonte);

  const frameUp = new T.Vector3();
  const homeDir = new T.Vector3();
  const camRight = new T.Vector3();
  const camUp = new T.Vector3();
  const tmp = new T.Vector3();
  const q = new T.Quaternion();
  let built = false;
  let framed = false;
  return {
    group,
    sunPos,
    center,
    wide,
    normal: N,
    picks,
    ladderEnd: (id) => ladders.find((l) => l.id === id)?.end ?? null,
    update(sunDir, up, zoom, time, camera) {
      const show = zoom > 0.85;
      group.visible = show;
      if (!show || !framed) {
        framed = true;
        // Near the street: keep the frame of the system ready (it follows the walker and the time of day).
        A.copy(sunDir).normalize();
        frameUp.copy(up).addScaledVector(A, -up.dot(A));
        if (frameUp.lengthSq() < 1e-4) frameUp.set(0, 1, 0).addScaledVector(A, -A.y);
        N.copy(frameUp.normalize());
        B.crossVectors(N, A).normalize();
        sunPos.copy(A).multiplyScalar(COSMOS.sunD);
        built = false;
        if (!show) return;
      }
      const home = homeDir.copy(sunPos).negate().normalize();
      const at = (out: T.Vector3, center: T.Vector3, r: number, angle: number, lift = 0) =>
        out.copy(center).addScaledVector(home, Math.cos(angle) * r).addScaledVector(B, Math.sin(angle) * r).addScaledVector(N, lift);
      // The moon by the planet, always beside it as seen from the camera (never in front of it), slowly swaying.
      // Its lit part follows today's real lunar phase, the same for everybody (for beauty only, never activity).
      camera.updateMatrixWorld();
      camRight.setFromMatrixColumn(camera.matrixWorld, 0).normalize();
      camUp.setFromMatrixColumn(camera.matrixWorld, 1).normalize();
      const toCam = tmp.copy(camera.position).normalize();
      const sway = 0.45 + Math.sin(time * 0.05) * 0.18;
      moon.position.copy(camRight).multiplyScalar(Math.cos(sway)).addScaledVector(camUp, Math.sin(sway)).addScaledVector(toCam, 0.25).normalize().multiplyScalar(Math.min(COSMOS.moonD, Math.max(430, camera.position.length() * 0.32)));
      const phase = lunarPhase(Date.now());
      moonLight.copy(moon.position).addScaledVector(toCam, -Math.cos(phase) * 1e6).addScaledVector(camRight, Math.sin(phase) * 1e6);
      moon.visible = zoom > 0.9;
      // The suns (or nameless lights), the orbits, the planets and their moons.
      const sys = fade(1.3, 1.9, zoom);
      originPos.copy(sunPos).addScaledVector(B, COSMOS.sunD * 3.6);
      center.copy(cosmos.origin ? originPos : sunPos).add(sunPos).multiplyScalar(0.5);
      q.setFromUnitVectors(new T.Vector3(0, 1, 0), N);
      for (const st of systems) {
        if (st.ball) {
          st.ball.position.copy(st.at);
          st.ball.visible = zoom > 1.2;
        }
        st.glow.position.copy(st.at);
        st.glow.material.opacity = (st.father ? 0.9 : 0.75) * Math.max(st.at === sunPos ? 0.35 : 0, sys);
        for (const r of st.rings) {
          r.line.position.copy(st.at);
          r.line.quaternion.copy(q);
          r.line.scale.setScalar(r.r);
          r.line.visible = sys > 0.01;
        }
        for (const ob of st.orbiters) {
          const a = ob.angle + time * ob.speed;
          at(ob.mesh.position, st.at, ob.r, a);
          ob.mesh.visible = zoom > 1.4;
          at(ob.moon.position, ob.mesh.position, 520, a * 7 + ob.angle);
          ob.moon.visible = zoom > 1.4 && zoom < 3.4;
        }
      }
      ringMat.opacity = 0.2 * sys * (1 - fade(3.3, 3.9, zoom));
      // Neighbors, the band, the far galaxy and the ladders.
      const peoples = fade(2.8, 3.5, zoom);
      const pts: number[] = [];
      for (const g of groupBodies) {
        at(g.glow.position, sunPos, g.dist, g.angle, g.lift);
        g.glow.material.opacity = 0.75 * peoples;
        g.glow.visible = peoples > 0.01;
        if (!built) {
          for (let k = 0; k < g.planets; k++) {
            const a = g.seed * 6 + k * 2.1;
            const rr = 4000 + k * 2600;
            pts.push(g.glow.position.x + Math.cos(a) * rr * home.x + Math.sin(a) * rr * B.x, g.glow.position.y + Math.cos(a) * rr * home.y + Math.sin(a) * rr * B.y, g.glow.position.z + Math.cos(a) * rr * home.z + Math.sin(a) * rr * B.z);
          }
        }
      }
      if (!built) groupGeo.setAttribute("position", new T.Float32BufferAttribute(pts, 3));
      groupDots.visible = peoples > 0.01;
      (groupDots.material as T.PointsMaterial).opacity = 0.8 * peoples;
      bandPts.position.copy(sunPos);
      bandPts.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), tmp.copy(N).applyAxisAngle(B, 0.45));
      bandMat.opacity = 0.75 * fade(2.9, 3.7, zoom);
      bandPts.visible = bandMat.opacity > 0.01;
      const farAt = at(new T.Vector3(), sunPos, COSMOS.farGalaxyD, 2.3, 60000);
      if (ladders.length) wide.copy(center).lerp(farAt, 0.45);
      else wide.copy(center);
      farGalaxy.position.copy(farAt);
      farGalaxy.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), tmp.copy(N).applyAxisAngle(home, 0.7));
      const farShow = fade(3.1, 3.7, zoom);
      farMat.opacity = 0.85 * farShow;
      farGalaxy.visible = farShow > 0.01;
      farCore.position.copy(farAt);
      farCore.material.opacity = 0.5 * farShow;
      for (const l of ladders) {
        l.end.copy(farAt);
        l.star.position.copy(farAt);
        l.star.material.opacity = 0.9 * Math.max(farShow, fade(2.8, 3.2, zoom) * 0.6);
        l.planet.position.copy(farAt).addScaledVector(B, 9000);
        l.planet.visible = zoom > 2.8;
        if (!built) {
          const verts: number[] = [];
          const side = tmp.copy(farAt).sub(sunPos).cross(N).normalize().multiplyScalar(1800);
          const steps = 48;
          const point = (t: number, s: number) => {
            const lift = Math.sin(t * Math.PI) * 70000;
            return new T.Vector3().lerpVectors(sunPos, farAt, t).addScaledVector(N, lift).addScaledVector(side, s);
          };
          for (let i = 0; i < steps; i++) {
            const t0 = i / steps;
            const t1 = (i + 1) / steps;
            for (const s of [-1, 1]) verts.push(...point(t0, s).toArray(), ...point(t1, s).toArray());
            if (i % 2 === 0) verts.push(...point(t0, -1).toArray(), ...point(t0, 1).toArray());
          }
          l.geo.setAttribute("position", new T.Float32BufferAttribute(verts, 3));
          l.mid.copy(point(0.5, 0));
          l.path.length = 0;
          for (let i = 0; i <= 24; i++) l.path.push(point(i / 24, 0));
        }
        l.mat.opacity = 0.85 * fade(3.0, 3.6, zoom);
      }
      // The Fonte, above the sun: only a diffuse brightening of the background from above, so wide it has no edge
      // (its middle stays out of the frame), very soft, only at the far end. Never a shape, never picked.
      const dir = tmp.copy(sunPos).sub(camera.position).normalize();
      const dist = camera.position.distanceTo(sunPos);
      fonte.position.copy(camera.position).addScaledVector(dir, dist * 1.5).addScaledVector(camera.up, dist * 1.6);
      fonte.scale.setScalar(dist * 7);
      fonteMat.opacity = 0.16 * fade(3.4, 4, zoom);
      fonte.visible = fonteMat.opacity > 0.005;
      mePick.pos.set(0, 0, 0);
      built = true;
    },
    dispose() {
      for (const d of disposables) d.dispose();
      group.removeFromParent();
    },
  };
}
