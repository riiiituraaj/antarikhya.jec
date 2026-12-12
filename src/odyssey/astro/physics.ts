import type { Solar } from "../scene";
export type Planet = Exclude<Solar, "sun" | "moon">;
export type Orbiting = Exclude<Solar, "sun">;
export type XYZ = [number, number, number];
export const DAY = 86400000,
  J2000 = Date.UTC(2000, 0, 1, 12),
  MIN = Date.UTC(1800, 0, 1),
  MAX = Date.UTC(2051, 0, 1) - 1;
export const rad = Math.PI / 180;
const tau = Math.PI * 2;
export const days = (timestamp: number) => (timestamp - J2000) / DAY;
// JPL table 1. a (AU), e, I, L, longitude of perihelion, node (degrees),
// followed by their corresponding rates per Julian century.
const elements: Record<Planet, number[]> = {
  mercury: [
    0.38709927, 0.20563593, 7.00497902, 252.2503235, 77.45779628, 48.33076593,
    0.00000037, 0.00001906, -0.00594749, 149472.67411175, 0.16047689,
    -0.12534081,
  ],
  venus: [
    0.72333566, 0.00677672, 3.39467605, 181.9790995, 131.60246718, 76.67984255,
    0.0000039, -0.00004107, -0.0007889, 58517.81538729, 0.00268329, -0.27769418,
  ],
  earth: [
    1.00000261, 0.01671123, -0.00001531, 100.46457166, 102.93768193, 0,
    0.00000562, -0.00004392, -0.01294668, 35999.37244981, 0.32327364, 0,
  ],
  mars: [
    1.52371034, 0.0933941, 1.84969142, -4.55343205, -23.94362959, 49.55953891,
    0.00001847, 0.00007882, -0.00813131, 19140.30268499, 0.44441088,
    -0.29257343,
  ],
  jupiter: [
    5.202887, 0.04838624, 1.30439695, 34.39644051, 14.72847983, 100.47390909,
    -0.00011607, -0.00013253, -0.00183714, 3034.74612775, 0.21252668,
    0.20469106,
  ],
  saturn: [
    9.53667594, 0.05386179, 2.48599187, 49.95424423, 92.59887831, 113.66242448,
    -0.0012506, -0.00050991, 0.00193609, 1222.49362201, -0.41897216,
    -0.28867794,
  ],
  uranus: [
    19.18916464, 0.04725744, 0.77263783, 313.23810451, 170.9542763, 74.01692503,
    -0.00196176, -0.00004397, -0.00242939, 428.48202785, 0.40805281, 0.04240589,
  ],
  neptune: [
    30.06992276, 0.00859048, 1.77004347, -55.12002969, 44.96476227,
    131.78422574, 0.00026291, 0.00005105, 0.00035372, 218.45945325, -0.32241464,
    -0.00508664,
  ],
};
export function kepler(mean: number, e: number) {
  if (!Number.isFinite(mean) || !(e >= 0 && e < 1))
    throw RangeError("Expected a bound ellipse");
  const m = Math.atan2(Math.sin(mean), Math.cos(mean));
  let E = m,
    low = -Math.PI,
    high = Math.PI;
  for (let i = 0; i < 60; i++) {
    const residual = E - e * Math.sin(E) - m;
    if (Math.abs(residual) < 1e-14) return E;
    if (residual < 0) low = E;
    else high = E;
    const candidate = E - residual / (1 - e * Math.cos(E));
    E = candidate > low && candidate < high ? candidate : (low + high) / 2;
  }
  return E;
}
export function orbit(id: Orbiting, d: number) {
  if (id === "moon") {
    // JPL lunar mean elements at J2000. Precess the line of nodes and apsides.
    // Derive M from a sidereal mean longitude to avoid counting precession twice.
    const node = 125.08 - (360 * d) / (18.6 * 365.25),
      w = 318.15 + (360 * d) / (5.997 * 365.25);
    return {
      a: 384400 / 149597870.7,
      e: 0.0554,
      i: 5.16 * rad,
      node: node * rad,
      w: w * rad,
      m: (135.27 + (360 * d) / 27.32166 - (node - 125.08) - (w - 318.15)) * rad,
    };
  }
  const row = elements[id],
    T = d / 36525;
  const v = (j: number) => row[j] + row[j + 6] * T;
  return {
    a: v(0),
    e: v(1),
    i: v(2) * rad,
    node: v(5) * rad,
    w: (v(4) - v(5)) * rad,
    m: (v(3) - v(4)) * rad,
  };
}
export type Ellipse = ReturnType<typeof orbit>;
export function point(o: Ellipse, mean = o.m): XYZ {
  const E = kepler(mean, o.e),
    x = o.a * (Math.cos(E) - o.e),
    y = o.a * Math.sqrt(1 - o.e ** 2) * Math.sin(E);
  const u = x * Math.cos(o.w) - y * Math.sin(o.w),
    v = x * Math.sin(o.w) + y * Math.cos(o.w);
  return [
    u * Math.cos(o.node) - v * Math.cos(o.i) * Math.sin(o.node),
    u * Math.sin(o.node) + v * Math.cos(o.i) * Math.cos(o.node),
    v * Math.sin(o.i),
  ];
}
export function position(id: Solar, d: number): XYZ {
  if (id === "sun") return [0, 0, 0];
  if (id !== "moon" && id !== "earth") return point(orbit(id, d));
  const bary = point(orbit("earth", d)),
    offset = point(orbit("moon", d));
  const fraction = 0.07346 / (5.97217 + 0.07346);
  return bary.map(
    (x, j) => x + offset[j] * ((id === "earth" ? 0 : 1) - fraction),
  ) as XYZ;
}
export function distance(a: XYZ, b: XYZ) {
  return Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
}
export const lightSeconds = (km: number) => km / 299792.458;
export const spinAngle = (d: number, period: number) =>
  tau * ((d / period) % 1);
export const lunarAngle = (d: number) =>
  spinAngle(d, 27.32166) + (135.27 + 318.15 + 125.08 + 180) * rad;
export const clampDate = (t: number) => Math.min(MAX, Math.max(MIN, t));
// Anchor each change of rate. Missed render frames never change simulated elapsed time.
export class Clock {
  epoch: number;
  anchor: number;
  rate = 1;
  direction = 1;
  playing = false;
  constructor(time: number, now = 0) {
    this.epoch = clampDate(time);
    this.anchor = now;
  }
  read(now: number) {
    return clampDate(
      this.epoch +
        (this.playing
          ? (now - this.anchor) * 86400 * this.rate * this.direction
          : 0),
    );
  }
  seek(time: number, now: number) {
    if (Number.isFinite(time)) {
      this.epoch = clampDate(time);
      this.anchor = now;
    }
  }
  change(
    now: number,
    patch: Partial<Pick<Clock, "direction" | "playing" | "rate">>,
  ) {
    this.seek(this.read(now), now);
    Object.assign(this, patch);
  }
}
