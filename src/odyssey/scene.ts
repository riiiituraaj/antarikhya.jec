import { Euler, Matrix4, Quaternion, Vector3 } from "three";

export const solarBodies = [
  "sun",
  "mercury",
  "venus",
  "earth",
  "moon",
  "mars",
  "jupiter",
  "saturn",
  "uranus",
  "neptune",
] as const;
export const bodies = [...solarBodies, "hole"] as const;
export type Solar = (typeof solarBodies)[number];
export type Body = (typeof bodies)[number];
export const names: Record<Body, string> = {
  sun: "Sun",
  mercury: "Mercury",
  venus: "Venus",
  earth: "Earth",
  moon: "Moon",
  mars: "Mars",
  jupiter: "Jupiter",
  saturn: "Saturn",
  uranus: "Uranus",
  neptune: "Neptune",
  hole: "Black hole",
};
export const extra = [
  "sun",
  "mercury",
  "venus",
  "mars",
  "jupiter",
  "uranus",
  "neptune",
] as const;
export type Extra = (typeof extra)[number];
export function isExtra(id: Body): id is Extra {
  return (extra as readonly string[]).includes(id);
}
export const chapters = [
  ["hero", "Home"],
  ["about", "About"],
  ["selene", "Stargazing"],
  ["timeline", "History"],
  ["events", "Events"],
  ["observatory", "Observatory"],
  ["team", "Team"],
  ["departments", "Departments"],
  ["gallery", "Gallery"],
  ["newsletters", "Newsletters"],
  ["nebula", "Our vision"],
  ["horizon", "Event horizon"],
  ["join", "Contact"],
];
export const markers = [0, 2, 3, 4, 5, 6, 8, 10, 11, 12];
export const clamp = (v: number, lo = 0, hi = 1) =>
  Math.max(lo, Math.min(hi, v));
export function smooth(x: number, a = 0, b = 1) {
  const t = clamp((x - a) / (b - a));
  return t * t * (3 - 2 * t);
}
export function mix(a: number, b: number, v: number) {
  return a + (b - a) * v;
}
export function rotation(x = 0, y = 0, z = 0) {
  return new Quaternion().setFromEuler(new Euler(x, y, z, "XYZ"));
}
export function matrix(q: Quaternion) {
  const e = new Matrix4().makeRotationFromQuaternion(q.invert()).elements;
  return [e[0], e[1], e[2], e[4], e[5], e[6], e[8], e[9], e[10]];
}
export function newControl() {
  return {
    drag: new Quaternion(),
    velocity: new Vector3(),
    orbitX: 0,
    orbitY: 0,
    ambient: 0,
    reset: false,
  };
}
export type Controls = ReturnType<typeof newControl>;
export type Settings = {
  body: Body | null;
  orbit: boolean;
  zoom: number;
  phase: number;
  spin?: number;
  surface?: boolean;
  reading?: boolean;
  simulation?: boolean;
  rings?: boolean;
  axes?: boolean;
  reduce: boolean;
  action?: { kind: "rotate" | "reset" | "focus"; x: number; y: number };
};
export type Disc = [number, number, number];
type Path = [number, ...Disc][];
function path(keys: Path, t: number): Disc {
  if (t < keys[0][0] || t > keys[keys.length - 1][0]) return [0, 0, 0];
  const i = keys.findIndex((k) => k[0] >= t);
  const a = keys[Math.max(i - 1, 0)],
    b = keys[i],
    u = i === 0 ? 0 : smooth(t, a[0], b[0]);
  return [mix(a[1], b[1], u), mix(a[2], b[2], u), mix(a[3], b[3], u)];
}
// Keyframes are relative to measured HTML chapters, never absolute pixels.
export function positions(t: number, w: number, px: number, py: number) {
  const mobile = w < 1,
    wide = Math.max(w, 1),
    r = mobile ? 0.74 : Math.max(1.19, w * w * 0.51);
  const peak = mobile ? -0.035 : -0.068;
  const earth = path(
    [
      [0, 0, peak - r, r],
      [0.42, -0.07 * w, 0.155 - r * 1.09, r * 1.09],
      [
        1,
        ...((mobile
          ? [0, -0.71, 0.56]
          : [0.37 * w, -0.15, Math.min(0.64, w * 0.358)]) as Disc),
      ],
      [1.62, 0.42 * w, 0.2, 0.068],
      [2.15, 0.57 * w, 0.33, 0],
    ],
    t,
  );
  const moon = path(
    [
      [0, -0.347 * w, mobile ? 0.31 : 0.27, mobile ? 0.021 : 0.028],
      [1, -0.53 * w, 0.2, 0.027],
      [1.46, -0.32 * w, -0.1, 0.11],
      [
        2,
        ...((mobile
          ? [0.02, -0.535, 0.35]
          : [-0.355 * w, -0.09, 0.55]) as Disc),
      ],
      [2.39, -0.31 * w, -0.8, 0.96],
      [2.95, -0.52 * w, -1.17, 0.42],
      [3, 0, -0.7, 0],
    ],
    t,
  );
  const saturn = path(
    [
      [3.18, 0.15 * w, -0.29, 0],
      [3.6, 0.44 * w, -0.04, 0.22 * wide],
      [
        4,
        ...((mobile
          ? [0.04, -0.315, Math.min(w * 0.265, 0.16)]
          : [0.332 * w, 0.04, Math.min(0.325, w * 0.173)]) as Disc),
      ],
      [4.53, 0.58 * w, 0.36, 0.41],
      [4.89, 0.65 * w, 0.51, 0],
    ],
    t,
  );
  const hole = path(
    [
      [11, 0, 0.03, 0],
      [12, 0, 0.063, Math.min(0.95, w * 0.57)],
      [12.36, 0, 0.03, 1.18],
      [12.78, 0, 0.12, 4],
      [12.79, 0, 0.3, 0],
    ],
    t,
  );
  const shot = { earth, moon, saturn, hole } as Record<Body, Disc>;
  for (const id of extra) shot[id] = [0, 0, 0];
  for (const id of bodies) {
    const d = shot[id],
      offset = Math.min(1, d[2] * 2);
    d[0] += px * 0.012 * offset;
    d[1] += py * 0.009 * offset;
  }
  return shot;
}
export function inspection(id: Body, w: number): Disc {
  const r =
    Math.min(w, 1) *
    (id === "hole"
      ? 0.58
      : id === "saturn"
        ? 0.19
        : id === "sun"
          ? 0.245
          : 0.28);
  return [0, 0, r];
}
export function hit(id: Body, d: Disc, x: number, y: number, tilt: Quaternion) {
  if (!d[2]) return false;
  const a = (x - d[0]) / d[2],
    b = (y - d[1]) / d[2];
  if (id === "hole") return Math.hypot(a, b * 2) < 0.81;
  if (a * a + b * b <= 1) return true;
  if (id !== "saturn") return false;
  const n = new Vector3(0, 1, 0).applyQuaternion(tilt);
  const f = 2.15 / d[2],
    cam = Math.hypot(1, f),
    ray = new Vector3(a, b, -f);
  const k = (-cam * n.z) / ray.dot(n);
  const r = ray
    .multiplyScalar(k)
    .add(new Vector3(0, 0, cam))
    .length();
  return k > 0 && r > 1.18 && r < 2.34;
}
