import * as T from "./gl";

/**
 * Textures painted on a canvas when the street opens: asphalt, sidewalk, grass, roof tiles, plaster, dirt and wood.
 * No image is downloaded. Each is drawn once from a fixed seed (the same street every time, I3) and freed on dispose.
 */

export function seeded(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function surface(size: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const c = document.createElement("canvas");
  c.width = size;
  c.height = size;
  const ctx = c.getContext("2d");
  if (!ctx) throw new Error("canvas 2d indisponível");
  return [c, ctx];
}

/** Adds fine grain: every pixel moves a little up or down in brightness. */
function grain(ctx: CanvasRenderingContext2D, size: number, amount: number, rand: () => number) {
  const img = ctx.getImageData(0, 0, size, size);
  const d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    const n = (rand() - 0.5) * amount;
    d[i] = Math.max(0, Math.min(255, (d[i] ?? 0) + n));
    d[i + 1] = Math.max(0, Math.min(255, (d[i + 1] ?? 0) + n));
    d[i + 2] = Math.max(0, Math.min(255, (d[i + 2] ?? 0) + n));
  }
  ctx.putImageData(img, 0, 0);
}

/** Soft blotches that wrap around the edges, so the tile repeats without a seam. */
function blotches(ctx: CanvasRenderingContext2D, size: number, count: number, rMin: number, rMax: number, colors: readonly string[], rand: () => number) {
  for (let i = 0; i < count; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = rMin + rand() * (rMax - rMin);
    const color = colors[Math.floor(rand() * colors.length)] ?? "rgba(0,0,0,.1)";
    for (const ox of [-size, 0, size]) {
      for (const oy of [-size, 0, size]) {
        const g = ctx.createRadialGradient(x + ox, y + oy, 0, x + ox, y + oy, r);
        g.addColorStop(0, color);
        g.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = g;
        ctx.fillRect(x + ox - r, y + oy - r, r * 2, r * 2);
      }
    }
  }
}

function finish(canvas: HTMLCanvasElement, anisotropy: number, repeat = true, srgb = true): T.CanvasTexture {
  const tex = new T.CanvasTexture(canvas);
  if (srgb) tex.colorSpace = T.SRGBColorSpace;
  if (repeat) {
    tex.wrapS = T.RepeatWrapping;
    tex.wrapT = T.RepeatWrapping;
  }
  tex.anisotropy = anisotropy;
  tex.needsUpdate = true;
  return tex;
}

export function asphaltTexture(anisotropy: number): T.CanvasTexture {
  const size = 512;
  const [c, ctx] = surface(size);
  const rand = seeded(11);
  ctx.fillStyle = "#55575b";
  ctx.fillRect(0, 0, size, size);
  blotches(ctx, size, 26, 30, 110, ["rgba(30,30,34,.16)", "rgba(120,118,112,.10)", "rgba(20,20,22,.12)"], rand);
  // Aggregate: small light and dark stones.
  for (let i = 0; i < 9000; i++) {
    const v = rand() < 0.5 ? 40 + rand() * 30 : 120 + rand() * 60;
    ctx.fillStyle = `rgba(${v},${v},${v - 4},${0.35 + rand() * 0.4})`;
    const s = rand() < 0.85 ? 1 : 2;
    ctx.fillRect(rand() * size, rand() * size, s, s);
  }
  // A few thin repaired cracks.
  ctx.strokeStyle = "rgba(25,25,28,.45)";
  ctx.lineWidth = 1.2;
  for (let i = 0; i < 5; i++) {
    let x = rand() * size;
    let y = rand() * size;
    ctx.beginPath();
    ctx.moveTo(x, y);
    for (let k = 0; k < 8; k++) {
      x += (rand() - 0.5) * 40;
      y += (rand() - 0.3) * 30;
      ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  grain(ctx, size, 18, rand);
  return finish(c, anisotropy);
}

export function concreteTexture(anisotropy: number): T.CanvasTexture {
  const size = 512;
  const [c, ctx] = surface(size);
  const rand = seeded(23);
  ctx.fillStyle = "#c7c1b4";
  ctx.fillRect(0, 0, size, size);
  blotches(ctx, size, 30, 20, 90, ["rgba(90,84,70,.10)", "rgba(255,255,250,.12)", "rgba(70,80,60,.08)"], rand);
  // Slabs of one meter (the texture covers two by two): seams and a slightly different tone per slab.
  const cell = size / 2;
  for (let i = 0; i < 2; i++) {
    for (let j = 0; j < 2; j++) {
      ctx.fillStyle = `rgba(${rand() < 0.5 ? "255,255,255" : "60,55,45"},${0.03 + rand() * 0.05})`;
      ctx.fillRect(i * cell, j * cell, cell, cell);
    }
  }
  ctx.fillStyle = "rgba(70,64,54,.55)";
  for (let k = 0; k <= 2; k++) {
    ctx.fillRect(k * cell - 1.5, 0, 3, size);
    ctx.fillRect(0, k * cell - 1.5, size, 3);
  }
  grain(ctx, size, 22, rand);
  return finish(c, anisotropy);
}

export function grassTexture(anisotropy: number): T.CanvasTexture {
  const size = 512;
  const [c, ctx] = surface(size);
  const rand = seeded(37);
  ctx.fillStyle = "#667a42";
  ctx.fillRect(0, 0, size, size);
  blotches(ctx, size, 46, 25, 110, ["rgba(150,150,80,.22)", "rgba(45,65,30,.24)", "rgba(170,150,90,.2)"], rand);
  // Blades: short strokes in many greens, wrapped around the edges.
  for (let i = 0; i < 14000; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const len = 3 + rand() * 7;
    const a = -Math.PI / 2 + (rand() - 0.5) * 0.9;
    const g = 90 + rand() * 80;
    ctx.strokeStyle = `rgba(${55 + rand() * 60},${g * 0.9},${30 + rand() * 30},${0.3 + rand() * 0.4})`;
    ctx.lineWidth = 1;
    for (const ox of [0, x + len > size ? -size : 0]) {
      ctx.beginPath();
      ctx.moveTo(x + ox, y);
      ctx.lineTo(x + ox + Math.cos(a) * len, y + Math.sin(a) * len);
      ctx.stroke();
    }
  }
  grain(ctx, size, 14, rand);
  return finish(c, anisotropy);
}

export function dirtTexture(anisotropy: number): T.CanvasTexture {
  const size = 512;
  const [c, ctx] = surface(size);
  const rand = seeded(41);
  ctx.fillStyle = "#9a7650";
  ctx.fillRect(0, 0, size, size);
  blotches(ctx, size, 40, 20, 90, ["rgba(110,70,40,.25)", "rgba(200,170,120,.18)", "rgba(80,60,40,.2)"], rand);
  for (let i = 0; i < 5000; i++) {
    const v = rand();
    ctx.fillStyle = v < 0.5 ? `rgba(70,50,35,${0.3 + rand() * 0.4})` : `rgba(220,200,160,${0.2 + rand() * 0.4})`;
    const s = rand() < 0.8 ? 1 : 2;
    ctx.fillRect(rand() * size, rand() * size, s, s);
  }
  grain(ctx, size, 20, rand);
  return finish(c, anisotropy);
}

/** Ceramic tiles (telha colonial): rows of half-round tiles in terracotta, each a little different. */
export function roofTexture(anisotropy: number): T.CanvasTexture {
  const size = 256;
  const [c, ctx] = surface(size);
  const rand = seeded(53);
  ctx.fillStyle = "#9c4a2c";
  ctx.fillRect(0, 0, size, size);
  const rows = 8;
  const cols = 8;
  const rh = size / rows;
  const cw = size / cols;
  for (let r = 0; r < rows; r++) {
    for (let k = 0; k < cols; k++) {
      const x = k * cw;
      const y = r * rh;
      const tone = 0.85 + rand() * 0.3;
      const g = ctx.createLinearGradient(x, 0, x + cw, 0);
      g.addColorStop(0, `rgb(${110 * tone},${48 * tone},${30 * tone})`);
      g.addColorStop(0.45, `rgb(${196 * tone},${98 * tone},${62 * tone})`);
      g.addColorStop(1, `rgb(${96 * tone},${40 * tone},${26 * tone})`);
      ctx.fillStyle = g;
      ctx.fillRect(x + 0.5, y, cw - 1, rh - 2);
      ctx.fillStyle = "rgba(40,18,10,.55)";
      ctx.fillRect(x, y + rh - 3, cw, 3);
      if (rand() < 0.25) {
        ctx.fillStyle = `rgba(40,40,30,${0.1 + rand() * 0.15})`;
        ctx.fillRect(x, y, cw, rh);
      }
    }
  }
  grain(ctx, size, 16, rand);
  return finish(c, anisotropy);
}

/** Painted plaster, almost white, to be tinted by each wall's color. */
export function plasterTexture(anisotropy: number): T.CanvasTexture {
  const size = 256;
  const [c, ctx] = surface(size);
  const rand = seeded(67);
  ctx.fillStyle = "#f2f0ea";
  ctx.fillRect(0, 0, size, size);
  blotches(ctx, size, 18, 20, 70, ["rgba(120,110,90,.045)", "rgba(255,255,255,.12)"], rand);
  grain(ctx, size, 16, rand);
  return finish(c, anisotropy);
}

export function woodTexture(anisotropy: number): T.CanvasTexture {
  const size = 256;
  const [c, ctx] = surface(size);
  const rand = seeded(71);
  ctx.fillStyle = "#8a6440";
  ctx.fillRect(0, 0, size, size);
  for (let i = 0; i < 160; i++) {
    const y = rand() * size;
    ctx.strokeStyle = `rgba(${rand() < 0.5 ? "60,40,22" : "170,130,90"},${0.15 + rand() * 0.25})`;
    ctx.lineWidth = 1 + rand() * 2;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.bezierCurveTo(size * 0.3, y + (rand() - 0.5) * 6, size * 0.7, y + (rand() - 0.5) * 6, size, y);
    ctx.stroke();
  }
  grain(ctx, size, 14, rand);
  return finish(c, anisotropy);
}

/** A soft round pool of light for the ground under a street lamp at night. */
export function glowTexture(): T.CanvasTexture {
  const size = 128;
  const [c, ctx] = surface(size);
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, "rgba(255,214,150,.85)");
  g.addColorStop(0.45, "rgba(255,196,120,.32)");
  g.addColorStop(1, "rgba(255,180,100,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  return finish(c, 1, false);
}

/** A small place sign: white board, a band in the Região's color and the name in dark ink (AA on white). */
export function signTexture(title: string, color: string, anisotropy: number): T.CanvasTexture {
  const w = 1024;
  const h = 224;
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d");
  if (!ctx) throw new Error("canvas 2d indisponível");
  ctx.fillStyle = "#fbf8ef";
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = color;
  ctx.fillRect(0, 0, 34, h);
  ctx.fillRect(0, h - 16, w, 16);
  ctx.fillStyle = "#14203a";
  const family = getComputedStyle(document.body).fontFamily || "system-ui, sans-serif";
  let size = 96;
  ctx.font = `700 ${size}px ${family}`;
  while (ctx.measureText(title).width > w - 110 && size > 40) {
    size -= 4;
    ctx.font = `700 ${size}px ${family}`;
  }
  ctx.textBaseline = "middle";
  ctx.fillText(title, 70, h / 2 - 4);
  return finish(c, anisotropy, false);
}
