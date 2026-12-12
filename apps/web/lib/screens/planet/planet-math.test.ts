import { describe, expect, it } from "vitest";
import { apply, bearing, distanceDeg, fromLatLon, IDENTITY, minimapPoint, P0, project, scenery, STEP, towards, walk, type Mat3 } from "./planet-math";

const orthonormal = (m: Mat3) => {
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
      const d = m[i * 3]! * m[j * 3]! + m[i * 3 + 1]! * m[j * 3 + 1]! + m[i * 3 + 2]! * m[j * 3 + 2]!;
      expect(d).toBeCloseTo(i === j ? 1 : 0, 6);
    }
  }
};

describe("camada do planeta (RF-65)", () => {
  it("um passo gira o mundo de STEP, nunca o viajante, e a matriz continua de rotação", () => {
    const p = fromLatLon(55, 0);
    let m = IDENTITY;
    for (let i = 0; i < 200; i++) m = walk(m, i % 3 === 0 ? 1 : 0, i % 2 ? -1 : 1);
    orthonormal(m);
    expect(distanceDeg(walk(IDENTITY, 1, 0), p)).toBeCloseTo((STEP * 180) / Math.PI, 4);
  });

  it("tocar num marco leva o viajante até ele (t = 1)", () => {
    const target = fromLatLon(-20, 140);
    const m = towards(walk(IDENTITY, 1, 1), target, 1);
    expect(distanceDeg(m, target)).toBeLessThan(0.01);
    const q = apply(m, target);
    expect(q[1]).toBeCloseTo(P0[1], 5);
  });

  it("o que está atrás do planeta não aparece", () => {
    expect(project(IDENTITY, [0, 0, -1], 180, 460, 300).visible).toBe(false);
    expect(project(IDENTITY, P0, 180, 460, 300).visible).toBe(true);
  });

  it("o cenário é determinístico e longe dos marcos (RN-170)", () => {
    const busy = [fromLatLon(63, 0), fromLatLon(28, 40)];
    const a = scenery(busy);
    const b = scenery(busy);
    expect(a).toEqual(b);
    expect(a.every((s) => busy.every((p) => Math.acos(s.pos[0] * p[0] + s.pos[1] * p[1] + s.pos[2] * p[2]) > (8 * Math.PI) / 180 - 1e-9))).toBe(true);
  });

  it("o mapinho põe o viajante no centro, o que está à frente em cima e o outro lado do planeta na borda", () => {
    const m = walk(IDENTITY, 1, -1);
    const here = towards(m, fromLatLon(10, 70), 1);
    expect(minimapPoint(here, fromLatLon(10, 70)).d).toBeLessThan(1e-3);
    const ahead = minimapPoint(IDENTITY, fromLatLon(75, 0));
    expect(ahead.y).toBeLessThan(0);
    expect(Math.abs(ahead.x)).toBeLessThan(1e-9);
    const antipode = minimapPoint(IDENTITY, [-P0[0], -P0[1], -P0[2]]);
    expect(antipode.d).toBeCloseTo(1, 6);
    expect(bearing(IDENTITY, fromLatLon(75, 0))).toBe("away");
    expect(bearing(IDENTITY, fromLatLon(55, 20))).toBe("right");
  });
});
