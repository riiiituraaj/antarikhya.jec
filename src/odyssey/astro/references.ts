import type { Body } from "../scene";
const urls: Record<string, string> = {
  comparisons: "https://ssd.jpl.nasa.gov/astro_par.html",
  jupiterexp: "https://science.nasa.gov/jupiter/exploration/",
  uranusexp: "https://science.nasa.gov/uranus/exploration/",
  neptuneexp: "https://science.nasa.gov/neptune/exploration/",
  saturnexp: "https://science.nasa.gov/saturn/exploration/",
  mercuryfact:
    "https://nssdc.gsfc.nasa.gov/planetary/factsheet/mercuryfact.html",
  venusfact: "https://nssdc.gsfc.nasa.gov/planetary/factsheet/venusfact.html",
  earthfact: "https://nssdc.gsfc.nasa.gov/planetary/factsheet/earthfact.html",
  jupiterfact:
    "https://nssdc.gsfc.nasa.gov/planetary/factsheet/jupiterfact.html",
  saturnfact: "https://nssdc.gsfc.nasa.gov/planetary/factsheet/saturnfact.html",
  uranusfact: "https://nssdc.gsfc.nasa.gov/planetary/factsheet/uranusfact.html",
  neptunefact:
    "https://nssdc.gsfc.nasa.gov/planetary/factsheet/neptunefact.html",
  earth: "https://science.nasa.gov/earth/facts/",
  sun: "https://science.nasa.gov/sun/facts/",
  moon: "https://science.nasa.gov/moon/facts/",
  mercury: "https://science.nasa.gov/mercury/facts/",
  venus: "https://science.nasa.gov/venus/facts/",
  mars: "https://science.nasa.gov/mars/facts/",
  jupiter: "https://science.nasa.gov/jupiter/facts/",
  saturn: "https://science.nasa.gov/saturn/facts/",
  uranus: "https://science.nasa.gov/uranus/facts/",
  neptune: "https://science.nasa.gov/neptune/facts/",
  black: "https://science.nasa.gov/universe/black-holes/anatomy/",
  bhTypes: "https://science.nasa.gov/universe/black-holes/types/",
  astro: "https://ssd.jpl.nasa.gov/planets/approx_pos.html",
  phy: "https://ssd.jpl.nasa.gov/planets/phys_par.html",
  disc: "https://ssd.jpl.nasa.gov/sats/discovery.html",
  sats: "https://ssd.jpl.nasa.gov/sats/phys_par/",
  orb: "https://ssd.jpl.nasa.gov/sats/elem/",
  fact: "https://nssdc.gsfc.nasa.gov/planetary/factsheet/",
  solar: "https://science.nasa.gov/solar-system/facts/",
  sunfact: "https://nssdc.gsfc.nasa.gov/planetary/factsheet/sunfact.html",
  moonFact: "https://nssdc.gsfc.nasa.gov/planetary/factsheet/moonfact.html",
  orbital: "https://science.nasa.gov/moon/lunar-phases-and-eclipses/",
  history: "https://ssd.jpl.nasa.gov/planets/discovery.html",
  hawking3: "https://doi.org/10.1007/BF02345020",
  eclipse: "https://science.nasa.gov/eclipses/",
  kep: "https://science.nasa.gov/solar-system/orbits-and-keplers-laws/",
  marsfact: "https://nssdc.gsfc.nasa.gov/planetary/factsheet/marsfact.html",
  marsmoons: "https://science.nasa.gov/mars/moons/",
  jupitermoons: "https://science.nasa.gov/jupiter/moons/",
  saturnmoons: "https://science.nasa.gov/saturn/moons/",
  uranusmoons: "https://science.nasa.gov/uranus/moons/",
  neptunemoons: "https://science.nasa.gov/neptune/moons/",
};
export function references(id: Body): [string, string][] {
  if (id === "hole")
    return [
      ["NASA · Anatomy of a black hole", urls.black],
      ["NASA · Black hole types and origins", urls.bhTypes],
      ["S. Hawking · Particle creation by black holes", urls.hawking3],
    ];
  const list: [string, string][] = [
    ["NASA Science · Facts and formation", urls[id]],
    ["NASA · Solar System facts", urls.solar],
    ["NASA Goddard · Planetary fact sheet", urls.fact],
    ["JPL · Planetary physical parameters", urls.phy],
    ["JPL · Approximate positions of the planets", urls.astro],
    ["JPL · Planetary discovery circumstances", urls.history],
    ["NASA · Orbits and Kepler’s laws", urls.kep],
    ["JPL · Satellite discoveries and counts", urls.disc],
    ["JPL · Satellite physical parameters", urls.sats],
    ["JPL · Satellite mean elements", urls.orb],
  ];
  if (id === "moon" || id === "earth")
    list.push(
      ["NASA · Moon fact sheet", urls.moonFact],
      ["NASA · Moon phases", urls.orbital],
      ["NASA · Eclipses", urls.eclipse],
    );
  if (urls[id + "exp"])
    list.push(["NASA · Exploration timeline", urls[id + "exp"]]);
  list.push(["JPL · Units and astrodynamic parameters", urls.comparisons]);
  if (urls[id + "fact"])
    list.push(["NASA · Detailed fact sheet", urls[id + "fact"]]);
  if (urls[id + "moons"])
    list.push(["NASA · Moons of this planet", urls[id + "moons"]]);
  return list;
}
type Satellite = [
  name: string,
  radius: number,
  orbit: number,
  observer: string,
  feature: string,
];
export const satellites: Partial<Record<Body, Satellite[]>> = {
  earth: [
    [
      "Moon",
      1737.4,
      384400,
      "Prehistory",
      "Synchronous spin and tidal exchange. Explore separately in the atlas.",
    ],
  ],
  mars: [
    [
      "Phobos",
      11.08,
      9375,
      "A. Hall · 1877",
      "Grooved inner moon slowly losing altitude.",
    ],
    [
      "Deimos",
      6.2,
      23457,
      "A. Hall · 1877",
      "Smoother dust-covered outer satellite.",
    ],
  ],
  jupiter: [
    [
      "Io",
      1821.49,
      421800,
      "Galileo · 1610",
      "Tidal flexing powers spectacular volcanic eruptions.",
    ],
    [
      "Europa",
      1560.8,
      671100,
      "Galileo · 1610",
      "Fractured ice likely covers a salty ocean.",
    ],
    [
      "Ganymede",
      2631.2,
      1070400,
      "Galileo · 1610",
      "Largest moon in the Solar System, with its own magnetic field.",
    ],
    [
      "Callisto",
      2410.3,
      1882700,
      "Galileo · 1610",
      "Ancient impact record outside the inner three moons’ resonance.",
    ],
  ],
  saturn: [
    [
      "Enceladus",
      252.1,
      238400,
      "W. Herschel · 1789",
      "Plumes feed Saturn’s E ring and sample an ocean.",
    ],
    [
      "Titan",
      2574.76,
      1221900,
      "C. Huygens · 1655",
      "Nitrogen atmosphere and methane rain fill hydrocarbon lakes.",
    ],
  ],
  uranus: [
    [
      "Miranda",
      235.8,
      129846,
      "G. Kuiper · 1948",
      "Cliffs and patchwork terrain suggest intensive reworking.",
    ],
    [
      "Ariel",
      578.9,
      190929,
      "W. Lassell · 1851",
      "Valleys point to past crustal deformation.",
    ],
    [
      "Umbriel",
      584.7,
      265986,
      "W. Lassell · 1851",
      "Dark cratered crust records impacts.",
    ],
    [
      "Titania",
      788.9,
      436298,
      "W. Herschel · 1787",
      "Large faults suggest expansion.",
    ],
    [
      "Oberon",
      761.4,
      583511,
      "W. Herschel · 1787",
      "Outermost large moon with dark material in some craters.",
    ],
  ],
  neptune: [
    [
      "Triton",
      1352.6,
      354800,
      "W. Lassell · 1846",
      "Retrograde orbit and active plumes over nitrogen ice.",
    ],
  ],
};
