import type { Solar } from "../scene";
export const verified = "13 Dec 2026";
export const AU = 149597870.7;
export const miles = (km: number) => km / 1.609344;
export const kelvin = (c: number) => c + 273.15;
export const ratio = (a: number, b: number) => a / b;
export const weight = (kg: number, g: number) => kg * g;
// JPL physical parameters, NASA metric fact sheets, JPL satellite catalogue.
// Negative sidereal days describe retrograde rotation. Orbital distances in million km.
function measure(
  radius: number,
  equator: number,
  mass: number,
  density: number,
  gravity: number,
  escape: number,
  spin: number,
  tilt: number,
  temp: number,
  pressure: string,
  field: string,
  air: string,
  orbit?: [
    mean: number,
    near: number,
    far: number,
    period: number,
    speed: number,
    inclination: number,
    eccentricity: number,
    dayHours: number,
    moons: number,
  ],
) {
  return {
    radius,
    equator,
    mass: mass * 1e24,
    density,
    gravity,
    escape,
    spin,
    tilt,
    temp,
    pressure,
    field,
    air,
    orbit,
  };
}
export const facts: Record<Solar, ReturnType<typeof measure>> = {
  sun: measure(
    695700,
    695700,
    1988400,
    1.408,
    274,
    617.6,
    25.38,
    7.25,
    5498.85,
    "Plasma envelope",
    "Cyclic dynamo",
    "Hydrogen & helium",
  ),
  mercury: measure(
    2439.4,
    2440.53,
    0.330103,
    5.4289,
    3.7,
    4.25,
    58.6462,
    0.034,
    167,
    "Trace",
    "Weak, offset",
    "Rock-derived exosphere",
    [57.9, 46, 69.8, 87.969, 47.4, 7, 0.206, 4222.6, 0],
  ),
  venus: measure(
    6051.8,
    6051.8,
    4.86731,
    5.243,
    8.87,
    10.36,
    -243.018,
    177.4,
    464,
    "92 bar",
    "Induced",
    "Carbon dioxide",
    [108.2, 107.5, 108.9, 224.701, 35, 3.4, 0.007, 2802, 0],
  ),
  earth: measure(
    6371.0084,
    6378.1366,
    5.97217,
    5.5134,
    9.8,
    11.19,
    0.99726968,
    23.4,
    15,
    "1 bar",
    "Core dynamo",
    "Nitrogen & oxygen",
    [149.6, 147.1, 152.1, 365.256, 29.8, 0, 0.017, 24, 1],
  ),
  moon: measure(
    1737.4,
    1738.1,
    0.07346,
    3.344,
    1.62,
    2.38,
    27.32166,
    6.7,
    -20,
    "Trace",
    "Local crustal fields",
    "Exosphere",
    [0.3844, 0.363, 0.406, 27.32166, 1, 5.1, 0.055, 708.7, 0],
  ),
  mars: measure(
    3389.5,
    3396.19,
    0.641691,
    3.934,
    3.71,
    5.03,
    1.02595676,
    25.2,
    -65,
    "~0.006 bar",
    "Magnetized crust",
    "Carbon dioxide",
    [228, 206.7, 249.3, 686.98, 24.1, 1.8, 0.094, 24.6597, 2],
  ),
  jupiter: measure(
    69911,
    71492,
    1898.125,
    1.3262,
    24.79,
    60.2,
    0.41354,
    3.1,
    -110,
    "1 bar reference",
    "Strong dynamo",
    "Hydrogen & helium",
    [778.5, 740.6, 816.4, 4332.59, 13.1, 1.3, 0.049, 9.9259, 115],
  ),
  saturn: measure(
    58232,
    60268,
    568.317,
    0.6871,
    10.44,
    36.09,
    0.44401,
    26.7,
    -140,
    "1 bar reference",
    "Near-axisymmetric",
    "Hydrogen & helium",
    [1432, 1357.6, 1506.5, 10755.699, 9.7, 2.5, 0.052, 10.656, 293],
  ),
  uranus: measure(
    25362,
    25559,
    86.8099,
    1.27,
    8.87,
    21.38,
    -0.71833,
    97.8,
    -195,
    "1 bar reference",
    "Tilted & offset",
    "Hydrogen, helium, methane",
    [2867, 2732.7, 3001.4, 30685.4, 6.8, 0.8, 0.047, 17.24, 29],
  ),
  neptune: measure(
    24622,
    24764,
    102.4092,
    1.638,
    11.15,
    23.56,
    0.67125,
    28.3,
    -200,
    "1 bar reference",
    "Tilted & offset",
    "Hydrogen, helium, methane",
    [4515, 4471.1, 4558.9, 60189.018, 5.4, 1.8, 0.01, 16.11, 16],
  ),
};
export const giant = (id: Solar) =>
  ["jupiter", "saturn", "uranus", "neptune"].includes(id);
export function readings(id: Solar, alternate: boolean) {
  const f = facts[id],
    o = f.orbit,
    lunar = id === "moon";
  const fmt = (n: number) =>
    n.toLocaleString("en-US", { maximumSignificantDigits: 5 });
  const length = (km: number) =>
    alternate ? fmt(miles(km)) + " mi" : fmt(km) + " km";
  const distance = (million: number) =>
    alternate ? fmt((million * 1e6) / AU) + " AU" : fmt(million * 1e6) + " km";
  return {
    "Mean radius": length(f.radius),
    "Equatorial diameter": length(f.equator * 2),
    Mass: alternate
      ? fmt(f.mass / facts.earth.mass) + " Earths"
      : f.mass.toExponential(4) + " kg",
    "Volume ≈": ((4 * Math.PI * f.radius ** 3) / 3).toExponential(3) + " km³",
    Density: fmt(f.density) + " g/cm³",
    Gravity: fmt(f.gravity) + " m/s²",
    "Escape speed": f.escape + " km/s",
    "Temperature ≈": alternate
      ? fmt(kelvin(f.temp)) + " K"
      : fmt(f.temp) + " °C",
    Atmosphere: f.air,
    Pressure: f.pressure,
    "Magnetic field": f.field,
    "Sidereal spin":
      fmt(Math.abs(f.spin) * (alternate ? 24 : 1)) +
      (alternate ? " h" : " d") +
      (f.spin < 0 ? " retrograde" : ""),
    Tilt: f.tilt + "°",
    Rings: giant(id) ? "Yes" : "None",
    "Mean solar day": o ? fmt(o[7]) + " h" : "—",
    "Mean distance": o ? distance(o[0]) : "—",
    "Nearest approach": o ? distance(o[1]) : "—",
    "Farthest point": o ? distance(o[2]) : "—",
    "Sidereal orbit ≈": o
      ? fmt(o[3] / (alternate ? 365.25 : 1)) + (alternate ? " yr" : " d")
      : "—",
    "Orbital speed": o ? o[4] + " km/s" : "—",
    Inclination: o ? o[5] + "°" : "—",
    Eccentricity: o ? o[6] : "—",
    Moons: o && !lunar ? o[8] : "—",
  };
}
