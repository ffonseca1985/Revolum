import * as T from "./gl";

/**
 * Static geometry is merged by material, so the whole street costs a few dozen draw calls on a cheap phone. Each part
 * keeps its own color in a vertex attribute; walls, roofs and the ground get UVs from their position in the world,
 * so a texture keeps the same scale on a small wall and on a long one.
 */

const UNIT_BOX = new T.BoxGeometry(1, 1, 1);
const _m = new T.Matrix4();
const _q = new T.Quaternion();
const _e = new T.Euler();
const _p = new T.Vector3();
const _s = new T.Vector3();
const _c = new T.Color();

/** Translation, rotation (radians, XYZ) and scale in one matrix. */
export function place(x: number, y: number, z: number, sx = 1, sy = 1, sz = 1, rx = 0, ry = 0, rz = 0): T.Matrix4 {
  _e.set(rx, ry, rz);
  _q.setFromEuler(_e);
  return new T.Matrix4().compose(_p.set(x, y, z), _q, _s.set(sx, sy, sz));
}

export class Batch {
  private readonly positions: number[] = [];
  private readonly normals: number[] = [];
  private readonly uvs: number[] = [];
  private readonly colors: number[] = [];

  /** Placement of the parts added next (a lot on the round planet); world UVs stay in the part's own frame. */
  frame: T.Matrix4 | null = null;

  /** @param worldUV meters per texture repeat, or 0 to keep the geometry's own UVs. */
  constructor(private readonly worldUV = 0) {}

  add(geometry: T.BufferGeometry, matrix: T.Matrix4, color: T.ColorRepresentation): this {
    const g = geometry.index ? geometry.toNonIndexed() : geometry.clone();
    g.applyMatrix4(matrix);
    const uvFrom = this.worldUV > 0 && this.frame ? g.clone() : null;
    if (this.frame) g.applyMatrix4(this.frame);
    const pos = g.getAttribute("position");
    const nor = g.getAttribute("normal");
    const uv = g.getAttribute("uv");
    const lp = (uvFrom ?? g).getAttribute("position");
    const ln = (uvFrom ?? g).getAttribute("normal");
    _c.set(color);
    for (let i = 0; i < pos.count; i++) {
      this.positions.push(pos.getX(i), pos.getY(i), pos.getZ(i));
      this.normals.push(nor ? nor.getX(i) : 0, nor ? nor.getY(i) : 1, nor ? nor.getZ(i) : 0);
      const x = lp.getX(i);
      const y = lp.getY(i);
      const z = lp.getZ(i);
      const nx = ln ? ln.getX(i) : 0;
      const ny = ln ? ln.getY(i) : 1;
      const nz = ln ? ln.getZ(i) : 0;
      if (this.worldUV > 0) {
        const ax = Math.abs(nx);
        const ay = Math.abs(ny);
        const az = Math.abs(nz);
        const k = 1 / this.worldUV;
        if (ay >= ax && ay >= az) this.uvs.push(x * k, z * k);
        else if (ax >= az) this.uvs.push(z * k, y * k);
        else this.uvs.push(x * k, y * k);
      } else {
        this.uvs.push(uv ? uv.getX(i) : 0, uv ? uv.getY(i) : 0);
      }
      this.colors.push(_c.r, _c.g, _c.b);
    }
    g.dispose();
    uvFrom?.dispose();
    return this;
  }

  /** Raw triangles already in world space (road strips), with their own UVs. */
  raw(positions: readonly number[], normals: readonly number[], uvs: readonly number[], color: T.ColorRepresentation): this {
    _c.set(color);
    for (let i = 0; i < positions.length; i++) this.positions.push(positions[i]!);
    for (let i = 0; i < normals.length; i++) this.normals.push(normals[i]!);
    for (let i = 0; i < uvs.length; i++) this.uvs.push(uvs[i]!);
    for (let i = 0; i < positions.length / 3; i++) this.colors.push(_c.r, _c.g, _c.b);
    return this;
  }

  box(x: number, y: number, z: number, w: number, h: number, d: number, color: T.ColorRepresentation, ry = 0): this {
    return this.add(UNIT_BOX, place(x, y, z, w, h, d, 0, ry, 0), color);
  }

  /** A triangle facing both ways (gable ends of roofs). */
  triangle(a: T.Vector3, b: T.Vector3, c: T.Vector3, color: T.ColorRepresentation): this {
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute([a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z, a.x, a.y, a.z, c.x, c.y, c.z, b.x, b.y, b.z], 3));
    g.computeVertexNormals();
    // computeVertexNormals on a non-indexed geometry gives each face its own normal.
    g.setAttribute("uv", new T.Float32BufferAttribute(new Array(12).fill(0), 2));
    this.add(g, _m.identity(), color);
    g.dispose();
    return this;
  }

  get empty(): boolean {
    return this.positions.length === 0;
  }

  build(): T.BufferGeometry {
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(this.positions, 3));
    g.setAttribute("normal", new T.Float32BufferAttribute(this.normals, 3));
    g.setAttribute("uv", new T.Float32BufferAttribute(this.uvs, 2));
    g.setAttribute("color", new T.Float32BufferAttribute(this.colors, 3));
    g.computeBoundingSphere();
    g.computeBoundingBox();
    return g;
  }

  mesh(material: T.Material, shadows: { cast: boolean; receive: boolean } = { cast: true, receive: true }): T.Mesh {
    const mesh = new T.Mesh(this.build(), material);
    mesh.castShadow = shadows.cast;
    mesh.receiveShadow = shadows.receive;
    mesh.matrixAutoUpdate = false;
    mesh.updateMatrix();
    return mesh;
  }
}

/** A lumpy round blob: an icosphere pushed in and out by fixed waves (canopies, bushes, clouds). */
export function blob(radius: number, detail: number, bumps: number, seed: number): T.BufferGeometry {
  const g = new T.IcosahedronGeometry(radius, detail);
  const pos = g.getAttribute("position");
  const v = new T.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const n = Math.sin(v.x * 3.1 + seed) * Math.cos(v.y * 2.7 + seed * 1.3) * Math.sin(v.z * 3.7 + seed * 0.7);
    v.multiplyScalar(1 + n * bumps);
    pos.setXYZ(i, v.x, v.y, v.z);
  }
  // Round normals (from the center), so the lump reads soft like foliage, not faceted like a gem.
  const nor = g.getAttribute("normal");
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i).normalize();
    nor.setXYZ(i, v.x, v.y, v.z);
  }
  nor.needsUpdate = true;
  return g;
}

/** Merges plain geometries (already placed) into one, keeping position, normal and uv. */
export function mergeSimple(parts: readonly { geometry: T.BufferGeometry; matrix: T.Matrix4; color?: T.ColorRepresentation }[], withColor = false): T.BufferGeometry {
  const batch = new Batch(0);
  for (const p of parts) batch.add(p.geometry, p.matrix, p.color ?? "#ffffff");
  const g = batch.build();
  if (!withColor) g.deleteAttribute("color");
  return g;
}

/** Mixes a hex color toward white (t = 0 keeps it, 1 is white). */
export function tint(hex: string, t: number): string {
  const c = new T.Color(hex);
  c.lerp(new T.Color("#ffffff"), t);
  return `#${c.getHexString()}`;
}
