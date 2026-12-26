import * as T from "./gl";

/**
 * People of the street, built from simple solids with natural proportions (about seven heads tall): the walker in the
 * blue jacket with the lamp already lit (RN-142) and a small backpack, and philosophers in plain robes who stroll on
 * the sidewalk (no caricature: an ordinary elderly face, a beard, a robe and a mantle). Walking moves the hips, knees,
 * shoulders and elbows from a phase driven by the distance walked; standing, only the breath moves. With Modo calmo
 * or reduced motion nobody moves by themselves.
 */

export interface PersonLook {
  readonly jacket: string;
  readonly pants: string;
  readonly skin: string;
  readonly hair: string;
  readonly shoes: string;
  readonly pack?: string;
  readonly lantern?: boolean;
}

export const WALKER_LOOK: PersonLook = { jacket: "#2f45a3", pants: "#2a3446", skin: "#c99a74", hair: "#2a1c14", shoes: "#3b2a20", pack: "#1f5f3f", lantern: true };

export interface Person {
  readonly root: T.Group;
  readonly lantern: T.PointLight | null;
  readonly lanternGlass: T.MeshStandardMaterial | null;
  /** speed in m/s; `still` stops breath and swing (Modo calmo). */
  animate(dt: number, speed: number, time: number, still: boolean): void;
}

function lathe(points: readonly [number, number][], segments = 20, sx = 1, sz = 1, phiStart = 0, phiLength = Math.PI * 2): T.BufferGeometry {
  const g = new T.LatheGeometry(points.map(([r, y]) => new T.Vector2(r, y)), segments, phiStart, phiLength);
  g.scale(sx, 1, sz);
  g.computeVertexNormals();
  return g;
}

function mesh(geometry: T.BufferGeometry, material: T.Material, x = 0, y = 0, z = 0): T.Mesh {
  const m = new T.Mesh(geometry, material);
  m.position.set(x, y, z);
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}

function joint(parent: T.Object3D, x: number, y: number, z: number): T.Group {
  const g = new T.Group();
  g.position.set(x, y, z);
  parent.add(g);
  return g;
}

interface HeadOptions {
  readonly skin: T.Material;
  readonly hair: T.Material;
  readonly dark: T.Material;
  readonly white: T.Material;
  readonly beard?: boolean;
  readonly bald?: boolean;
}

/** An egg-shaped head with ears, nose, eyes, brows and hair; a beard for the elders. */
function head(parent: T.Object3D, o: HeadOptions): T.Group {
  const h = new T.Group();
  parent.add(h);
  h.add(mesh(lathe([[0.001, -0.118], [0.045, -0.113], [0.07, -0.085], [0.084, -0.035], [0.092, 0.015], [0.091, 0.06], [0.082, 0.1], [0.058, 0.13], [0.001, 0.143]], 18, 0.86, 1), o.skin));
  const nose = mesh(new T.ConeGeometry(0.017, 0.045, 6), o.skin, 0, -0.012, 0.086);
  nose.rotation.x = Math.PI / 2.2;
  h.add(nose);
  for (const s of [-1, 1]) {
    h.add(mesh(new T.SphereGeometry(0.014, 8, 6), o.white, s * 0.031, 0.018, 0.074));
    h.add(mesh(new T.SphereGeometry(0.008, 6, 5), o.dark, s * 0.031, 0.018, 0.086));
    const brow = mesh(new T.BoxGeometry(0.032, 0.007, 0.01), o.hair, s * 0.031, 0.043, 0.082);
    brow.rotation.z = s * -0.12;
    h.add(brow);
    const ear = mesh(new T.SphereGeometry(1, 8, 6), o.skin, s * 0.078, 0.0, -0.005);
    ear.scale.set(0.012, 0.03, 0.02);
    h.add(ear);
  }
  h.add(mesh(new T.BoxGeometry(0.034, 0.006, 0.01), o.dark, 0, -0.058, 0.08));
  if (!o.bald) {
    const hair = mesh(new T.SphereGeometry(0.105, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.45), o.hair, 0, 0.045, -0.006);
    hair.scale.set(0.87, 1, 1.04);
    hair.rotation.x = -0.18;
    h.add(hair);
    const nape = mesh(new T.SphereGeometry(0.1, 14, 8, Math.PI, Math.PI, Math.PI * 0.4, Math.PI * 0.28), o.hair, 0, 0.03, -0.004);
    nape.scale.set(0.88, 1, 1.02);
    h.add(nape);
  } else {
    const ring = mesh(new T.SphereGeometry(0.1, 16, 10, Math.PI * 0.85, Math.PI * 1.3, Math.PI * 0.3, Math.PI * 0.32), o.hair, 0, 0.02, -0.004);
    ring.scale.set(0.9, 1, 1.03);
    h.add(ring);
  }
  if (o.beard) {
    const beard = mesh(new T.SphereGeometry(0.075, 14, 10, 0, Math.PI * 2, Math.PI * 0.35, Math.PI * 0.65), o.hair, 0, -0.035, 0.022);
    beard.scale.set(0.95, 1.25, 0.9);
    h.add(beard);
    h.add(mesh(new T.BoxGeometry(0.05, 0.012, 0.014), o.hair, 0, -0.04, 0.086));
  }
  return h;
}

function hand(parent: T.Object3D, skin: T.Material, side: number): T.Group {
  const g = joint(parent, 0, 0, 0);
  const palm = mesh(new T.SphereGeometry(1, 10, 8), skin, 0, -0.045, 0.004);
  palm.scale.set(0.038, 0.06, 0.022);
  g.add(palm);
  const fingers = mesh(new T.CapsuleGeometry(0.019, 0.04, 3, 8), skin, 0, -0.1, 0.01);
  fingers.scale.set(1.6, 1, 0.9);
  g.add(fingers);
  const thumb = mesh(new T.CapsuleGeometry(0.011, 0.03, 3, 6), skin, side * -0.03, -0.055, 0.02);
  thumb.rotation.z = side * 0.6;
  g.add(thumb);
  return g;
}

export function createWalker(look: PersonLook = WALKER_LOOK): Person {
  const m = {
    skin: new T.MeshStandardMaterial({ color: look.skin, roughness: 0.62 }),
    jacket: new T.MeshStandardMaterial({ color: look.jacket, roughness: 0.78 }),
    pants: new T.MeshStandardMaterial({ color: look.pants, roughness: 0.88 }),
    shoes: new T.MeshStandardMaterial({ color: look.shoes, roughness: 0.55 }),
    sole: new T.MeshStandardMaterial({ color: "#e7e2d6", roughness: 0.8 }),
    hair: new T.MeshStandardMaterial({ color: look.hair, roughness: 0.7 }),
    dark: new T.MeshStandardMaterial({ color: "#1a1412", roughness: 0.4 }),
    white: new T.MeshStandardMaterial({ color: "#f3efe8", roughness: 0.5 }),
    shirt: new T.MeshStandardMaterial({ color: "#ece6d8", roughness: 0.85 }),
    pack: new T.MeshStandardMaterial({ color: look.pack ?? "#1f5f3f", roughness: 0.8 }),
    metal: new T.MeshStandardMaterial({ color: "#3b3530", roughness: 0.45, metalness: 0.6 }),
  };
  const root = new T.Group();
  const body = joint(root, 0, 0, 0);
  const pelvis = joint(body, 0, 0.95, 0);
  pelvis.add(mesh(lathe([[0.001, -0.12], [0.11, -0.12], [0.148, -0.05], [0.15, 0.05], [0.001, 0.05]], 18, 1.1, 0.8), m.pants));
  pelvis.add(mesh(new T.CylinderGeometry(0.152, 0.152, 0.035, 18).scale(1.1, 1, 0.8), m.dark, 0, 0.04, 0));
  const spine = joint(pelvis, 0, 0.04, 0);
  const chest = joint(spine, 0, 0, 0);
  chest.add(mesh(lathe([[0.001, 0], [0.152, 0], [0.156, 0.08], [0.166, 0.22], [0.18, 0.36], [0.177, 0.44], [0.15, 0.5], [0.085, 0.545], [0.001, 0.555]], 22, 1.12, 0.72), m.jacket));
  chest.add(mesh(new T.BoxGeometry(0.07, 0.2, 0.01), m.shirt, 0, 0.42, 0.128));
  chest.add(mesh(new T.TorusGeometry(0.075, 0.018, 6, 16).rotateX(Math.PI / 2), m.jacket, 0, 0.53, 0));
  if (look.pack) {
    const pack = mesh(new T.CapsuleGeometry(0.1, 0.16, 4, 10), m.pack, 0, 0.3, -0.16);
    pack.scale.set(1.25, 1, 0.55);
    chest.add(pack);
    for (const s of [-1, 1]) chest.add(mesh(new T.BoxGeometry(0.035, 0.3, 0.012), m.pack, s * 0.1, 0.36, 0.126));
  }
  chest.add(mesh(new T.CylinderGeometry(0.048, 0.055, 0.12, 10), m.skin, 0, 0.585, 0));
  const neck = joint(chest, 0, 0.7, 0.008);
  head(neck, { skin: m.skin, hair: m.hair, dark: m.dark, white: m.white });

  const arms: { shoulder: T.Group; elbow: T.Group }[] = [];
  let lantern: T.PointLight | null = null;
  let lanternGlass: T.MeshStandardMaterial | null = null;
  for (const s of [-1, 1]) {
    const shoulder = joint(chest, s * 0.178, 0.462, 0);
    const cap = mesh(new T.SphereGeometry(0.062, 12, 10), m.jacket, -s * 0.012, 0.0, 0);
    cap.scale.set(1.15, 0.8, 1);
    shoulder.add(cap);
    shoulder.add(mesh(new T.CylinderGeometry(0.054, 0.046, 0.29, 10), m.jacket, 0, -0.145, 0));
    const elbow = joint(shoulder, 0, -0.29, 0);
    elbow.add(mesh(new T.SphereGeometry(0.047, 10, 8), m.jacket));
    elbow.add(mesh(new T.CylinderGeometry(0.046, 0.04, 0.24, 10), m.jacket, 0, -0.12, 0));
    elbow.add(mesh(new T.CylinderGeometry(0.042, 0.042, 0.03, 10), m.dark, 0, -0.235, 0));
    const wrist = joint(elbow, 0, -0.255, 0);
    const hnd = hand(wrist, m.skin, s);
    if (s === 1 && look.lantern) {
      // The lamp, lit from the start (RN-142): a small cage with warm glass, hanging from the right hand.
      const lamp = joint(hnd, 0, -0.12, 0.02);
      lamp.add(mesh(new T.TorusGeometry(0.03, 0.005, 4, 12, Math.PI), m.metal, 0, 0.045, 0));
      lamp.add(mesh(new T.CylinderGeometry(0.03, 0.05, 0.03, 10), m.metal, 0, 0.0, 0));
      lanternGlass = new T.MeshStandardMaterial({ color: "#ffe2a6", emissive: new T.Color("#ffb347"), emissiveIntensity: 1.6, roughness: 0.2, transparent: true, opacity: 0.92 });
      const glass = mesh(new T.CylinderGeometry(0.036, 0.036, 0.085, 12), lanternGlass, 0, -0.06, 0);
      glass.castShadow = false;
      lamp.add(glass);
      lamp.add(mesh(new T.CylinderGeometry(0.048, 0.048, 0.02, 10), m.metal, 0, -0.11, 0));
      for (let k = 0; k < 4; k++) {
        const a = (k / 4) * Math.PI * 2 + 0.4;
        lamp.add(mesh(new T.CylinderGeometry(0.004, 0.004, 0.09, 4), m.metal, Math.cos(a) * 0.04, -0.06, Math.sin(a) * 0.04));
      }
      lantern = new T.PointLight("#ffc46b", 0, 7, 2);
      lantern.position.set(0, -0.06, 0.05);
      lamp.add(lantern);
    }
    arms.push({ shoulder, elbow });
  }

  const legs: { hip: T.Group; knee: T.Group; ankle: T.Group }[] = [];
  for (const s of [-1, 1]) {
    const hip = joint(pelvis, s * 0.092, -0.03, 0);
    hip.add(mesh(new T.CylinderGeometry(0.08, 0.058, 0.45, 12), m.pants, 0, -0.215, 0));
    const knee = joint(hip, 0, -0.43, 0);
    knee.add(mesh(new T.SphereGeometry(0.058, 10, 8), m.pants));
    knee.add(mesh(new T.CylinderGeometry(0.055, 0.044, 0.42, 12), m.pants, 0, -0.21, 0));
    const calf = mesh(new T.SphereGeometry(1, 10, 8), m.pants, 0, -0.13, -0.012);
    calf.scale.set(0.054, 0.12, 0.055);
    knee.add(calf);
    const ankle = joint(knee, 0, -0.43, 0);
    const shoe = mesh(new T.CapsuleGeometry(0.047, 0.15, 4, 10), m.shoes, 0, -0.03, 0.045);
    shoe.rotation.x = Math.PI / 2;
    shoe.scale.set(1.1, 1, 0.78);
    ankle.add(shoe);
    ankle.add(mesh(new T.BoxGeometry(0.1, 0.022, 0.27), m.sole, 0, -0.065, 0.045));
    legs.push({ hip, knee, ankle });
  }

  let phase = 0;
  let amp = 0;
  return {
    root,
    lantern,
    lanternGlass,
    animate(dt, speed, time, still) {
      const target = Math.min(1, speed / 2.2);
      amp += (target - amp) * Math.min(1, dt * 8);
      if (amp < 0.002) amp = 0;
      // A full cycle is two steps; a longer stride when going faster.
      const stride = 1.25 + Math.min(0.6, speed * 0.12);
      phase += (speed * dt * Math.PI * 2) / stride;
      const sp = Math.sin(phase);
      const cp = Math.cos(phase);
      const run = Math.max(0, Math.min(1, (speed - 2.6) / 1.8));
      legs.forEach((leg, i) => {
        const s = i === 0 ? 1 : -1;
        const swing = -sp * s;
        leg.hip.rotation.x = swing * (0.5 + run * 0.25) * amp;
        // The knee folds while the leg travels forward, and a little at heel strike.
        const forward = cp * s > 0 ? cp * s : 0;
        leg.knee.rotation.x = (forward * (0.9 + run * 0.6) + 0.06) * amp;
        leg.ankle.rotation.x = (-swing * 0.25 - forward * 0.2) * amp;
      });
      arms.forEach((arm, i) => {
        const s = i === 0 ? -1 : 1;
        const holding = s === 1 && look.lantern;
        const swing = sp * s * (holding ? 0.18 : 0.45 + run * 0.3);
        const breath = still ? 0 : Math.sin(time * 1.7 + i) * 0.015;
        arm.shoulder.rotation.x = swing * amp + breath + (holding ? -0.12 : 0);
        arm.shoulder.rotation.z = s * (0.07 + (holding ? 0.05 : 0));
        arm.elbow.rotation.x = -(0.18 + (holding ? 0.45 : 0.15 + Math.max(0, -swing) * 0.4) * (holding ? 1 : amp) + run * 0.8);
      });
      pelvis.rotation.y = sp * 0.08 * amp;
      spine.rotation.y = -sp * 0.1 * amp;
      spine.rotation.x = 0.04 * amp + run * 0.12;
      const bob = still ? 0 : -Math.abs(sp) * 0.035 * amp;
      body.position.y = bob;
      // Breath: the chest rises a little, about fifteen times a minute.
      const b = still ? 0 : Math.sin(time * 1.6) * 0.008 * (1 - amp);
      chest.scale.set(1 + b * 0.6, 1 + b, 1 + b * 1.2);
    },
  };
}

export interface RobeLook {
  readonly robe: string;
  readonly mantle: string;
  readonly skin: string;
  readonly hair: string;
  readonly bald?: boolean;
}

export const PHILOSOPHERS: readonly RobeLook[] = [
  { robe: "#e9e2d2", mantle: "#8a6d3b", skin: "#c69a76", hair: "#d8d4cc", bald: true },
  { robe: "#d9cfbb", mantle: "#5d6b7a", skin: "#a87a58", hair: "#9c968c" },
];

/** The same faces as the Mapa's drawings of the figures (planet-art.tsx), in robes and mantles. */
const FIGURE_LOOKS: Record<string, RobeLook> = {
  socrates: { robe: "#efe8dc", mantle: "#6b3e91", skin: "#bb8261", hair: "#d9d2c6", bald: true },
  pitagoras: { robe: "#f1f3f9", mantle: "#2f45a3", skin: "#c98d62", hair: "#eef0f5" },
};

export function figureLook(id: string, tradition: string, i: number): RobeLook {
  const known = FIGURE_LOOKS[id];
  if (known) return known;
  const base = PHILOSOPHERS[i % PHILOSOPHERS.length]!;
  return tradition === "filosofia" ? base : { ...base, robe: "#d9cfb8" };
}

/** A walker for another person of Muitos Mundos: the same build, their jacket color, no lamp. */
export function guestLook(jacket: string): PersonLook {
  return { jacket, pants: "#2a3446", skin: "#b98a66", hair: "#2a1c14", shoes: "#3b2a20" };
}

export function createPhilosopher(look: RobeLook): Person {
  const m = {
    skin: new T.MeshStandardMaterial({ color: look.skin, roughness: 0.65 }),
    robe: new T.MeshStandardMaterial({ color: look.robe, roughness: 0.95 }),
    mantle: new T.MeshStandardMaterial({ color: look.mantle, roughness: 0.92, side: T.DoubleSide }),
    hair: new T.MeshStandardMaterial({ color: look.hair, roughness: 0.85 }),
    dark: new T.MeshStandardMaterial({ color: "#1a1412", roughness: 0.4 }),
    white: new T.MeshStandardMaterial({ color: "#f3efe8", roughness: 0.5 }),
    sandal: new T.MeshStandardMaterial({ color: "#6b4a2e", roughness: 0.8 }),
  };
  const root = new T.Group();
  const body = joint(root, 0, 0, 0);
  const robe = joint(body, 0, 0, 0);
  robe.add(mesh(lathe([[0.001, 0.04], [0.25, 0.04], [0.238, 0.2], [0.205, 0.6], [0.172, 0.95], [0.17, 1.15], [0.188, 1.31], [0.172, 1.42], [0.075, 1.5], [0.001, 1.505]], 22, 1.06, 0.84), m.robe));
  // The mantle over the back and the left shoulder, and its edge across the chest.
  robe.add(mesh(lathe([[0.21, 0.55], [0.18, 0.95], [0.178, 1.15], [0.196, 1.31], [0.18, 1.43], [0.09, 1.5]], 20, 1.08, 0.88, Math.PI * 0.45, Math.PI * 1.15), m.mantle));
  const sash = mesh(new T.BoxGeometry(0.07, 0.62, 0.02), m.mantle, 0.02, 1.15, 0.155);
  sash.rotation.z = 0.62;
  robe.add(sash);
  robe.add(mesh(new T.CylinderGeometry(0.046, 0.054, 0.1, 10), m.skin, 0, 1.53, 0.005));
  const neck = joint(body, 0, 1.66, 0.01);
  head(neck, { skin: m.skin, hair: m.hair, dark: m.dark, white: m.white, beard: true, bald: look.bald === true });
  const arms: T.Group[] = [];
  for (const s of [-1, 1]) {
    const shoulder = joint(body, s * 0.2, 1.42, 0);
    shoulder.add(mesh(new T.SphereGeometry(0.065, 10, 8), m.robe));
    shoulder.add(mesh(new T.CylinderGeometry(0.06, 0.075, 0.5, 10), m.robe, 0, -0.25, 0));
    const forearm = joint(shoulder, 0, -0.5, 0);
    forearm.add(mesh(new T.CylinderGeometry(0.036, 0.034, 0.08, 8), m.skin, 0, -0.02, 0));
    hand(joint(forearm, 0, -0.05, 0), m.skin, s);
    arms.push(shoulder);
  }
  const feet: T.Group[] = [];
  for (const s of [-1, 1]) {
    const hip = joint(body, s * 0.09, 0.92, 0);
    const foot = joint(hip, 0, -0.9, 0.04);
    foot.add(mesh(new T.CapsuleGeometry(0.04, 0.12, 3, 8).rotateX(Math.PI / 2), m.skin, 0, 0.0, 0.03));
    foot.add(mesh(new T.BoxGeometry(0.09, 0.015, 0.24), m.sandal, 0, -0.035, 0.03));
    feet.push(hip);
  }
  let phase = 0;
  let amp = 0;
  return {
    root,
    lantern: null,
    lanternGlass: null,
    animate(dt, speed, time, still) {
      amp += (Math.min(1, speed / 1.1) - amp) * Math.min(1, dt * 6);
      phase += (speed * dt * Math.PI * 2) / 1.1;
      const sp = Math.sin(phase);
      arms.forEach((a, i) => {
        a.rotation.x = sp * (i === 0 ? 1 : -1) * 0.28 * amp;
        a.rotation.z = (i === 0 ? -1 : 1) * 0.08;
      });
      feet.forEach((f, i) => {
        f.rotation.x = -sp * (i === 0 ? 1 : -1) * 0.32 * amp;
      });
      robe.rotation.z = sp * 0.015 * amp;
      body.position.y = still ? 0 : -Math.abs(sp) * 0.02 * amp;
      const b = still ? 0 : Math.sin(time * 1.4) * 0.006 * (1 - amp);
      robe.scale.set(1 + b, 1, 1 + b);
    },
  };
}
