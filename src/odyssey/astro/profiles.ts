import type { Body } from "../scene";
export interface Profile {
  kind: string;
  intro: string;
  origin: string;
  history: [string, string][];
  layers: [string, string][];
  weather: string;
  terrain: string;
  motion: string;
  companions: string;
  life: string;
  surprise: string;
  question: string;
}
export const profiles: Record<Body, Profile> = {
  sun: {
    kind: "Star · G-type main sequence",
    intro:
      "The sunlight on your hand began as energy released deep inside a star. The Sun holds almost all the mass of our planetary system and sets the pace of every orbit.",
    origin:
      "About 4.6 billion years ago a dense patch of a cold molecular cloud collapsed. As it spun up, material flattened into a protoplanetary disk. Gas collected in a hot central protostar. Hydrogen fusion eventually supplied the pressure support needed to balance gravity.",
    history: [
      [
        "Antiquity",
        "Solar shadows marked seasons long before modern clocks. Sun comes from Old English sunne.",
      ],
      [
        "Early 1600s",
        "Telescopic observers followed sunspots across the disk, revealing rotation.",
      ],
      [
        "1859",
        "Richard Carrington observed a flare shortly before an intense geomagnetic storm.",
      ],
      ["2021", "Parker Solar Probe sampled the corona from inside."],
    ],
    layers: [
      [
        "Core",
        "At about 15 million K, proton chains turn hydrogen into helium. A small loss of mass releases energy according to E = mc².",
      ],
      [
        "Radiative zone",
        "Photons scatter and are absorbed and re-emitted many times, moving energy slowly outward.",
      ],
      [
        "Convection zone",
        "Hot material rises and cooler material sinks, producing granulation at the top.",
      ],
      [
        "Photosphere",
        "Most visible sunlight escapes here. Above it lie the chromosphere and extended corona.",
      ],
    ],
    weather:
      "Magnetic loops channel hot plasma through the corona. Reconnection can release energy in flares. Streams of charged particles form the solar wind and sometimes disturb Earth’s magnetic environment.",
    terrain:
      "The apparent surface is a depth where gas becomes transparent. Dark sunspots mark cooler magnetic regions. The shifting granules and corona here illustrate activity without showing current solar conditions.",
    motion:
      "Gas near the equator turns faster than gas at the poles. The adopted 25.38-day reference represents low latitudes. Follow a sunspot and its period depends on where it formed.",
    companions:
      "Eight planets and many smaller bodies orbit this star. Their gravity moves the Sun around the system’s shared centre of mass.",
    life: "Sunlight powers photosynthesis and warms Earth. Ultraviolet light and energetic particles can damage cells. A planet’s atmosphere changes how much reaches the ground.",
    surprise:
      "The corona can exceed a million degrees even though the visible layer below is only around 5,800 K. Energy must travel upward through the atmosphere.",
    question:
      "How much coronal heating comes from magnetic reconnection and how much from waves? Measuring fields and particles close to the Sun helps separate the mechanisms.",
  },
  mercury: {
    kind: "01 · Terrestrial planet",
    intro:
      "Mercury packs a huge metallic interior into the smallest planet. A year ends here before the Sun can return to the same position in the sky.",
    origin:
      "Rock and metal accumulated in the hot inner disk. As the growing planet heated, dense metal sank and silicates rose. Impacts may have stripped mantle rock, but the survival of volatile elements complicates simple high-temperature explanations.",
    history: [
      [
        "Antiquity",
        "Observed at twilight and named after Rome’s swift messenger god.",
      ],
      [
        "1631",
        "Pierre Gassendi observed a transit that Johannes Kepler had predicted.",
      ],
      ["1974", "Mariner 10 detected a magnetic field."],
      ["2012", "MESSENGER observations supported polar water ice."],
    ],
    layers: [
      [
        "Metallic core",
        "Iron-rich material fills much of the radius. A conducting liquid region can sustain the weak magnetic field.",
      ],
      ["Mantle", "A comparatively thin silicate shell records early melting."],
      ["Crust", "Cooled lava plains and impact basins are crossed by scarps."],
    ],
    weather:
      "Sunlight heats the dayside to around 430 °C. Nights can reach −180 °C. Impacts and the solar wind knock sodium, oxygen and other atoms into a collision-poor exosphere that barely moves heat.",
    terrain:
      "The Caloris impact basin cuts across ancient terrain. As the interior cooled, the planet shrank, buckling the crust into long cliffs. Sunlight never reaches parts of some polar craters.",
    motion:
      "Three spins take two eccentric orbits. Near perihelion Mercury can sweep around the Sun faster than it spins, briefly reversing the Sun’s apparent motion. A solar day lasts about 176 Earth days.",
    companions:
      "No known moons or rings. From the surface the Sun’s apparent diameter changes markedly during an orbit.",
    life: "Shadowed ice shows why the average temperature alone is a poor guide to local conditions. Exposed liquid water is unstable in near-vacuum.",
    surprise:
      "Its permanently dark cold traps sit on the planet closest to the Sun. The near-upright spin axis keeps low sunlight from reaching deep polar crater floors.",
    question:
      "Was Mercury born metal-rich or did it lose much of its rock? Chemistry and gravity probe different parts of that history.",
  },
  venus: {
    kind: "02 · Terrestrial planet",
    intro:
      "Venus is almost Earth’s size. Its brilliant clouds hide volcanic plains beneath enough atmosphere to crush most spacecraft.",
    origin:
      "Rocky bodies collided and merged near the young Sun. Internal heating separated a metal core from silicates. How much water survived that hot beginning, and whether oceans ever condensed, remain disputed.",
    history: [
      [
        "Antiquity",
        "The morning and evening star takes its English name from the Roman goddess of love.",
      ],
      [
        "1610",
        "Galileo saw a full range of phases, evidence that Venus goes around the Sun.",
      ],
      ["1970", "Venera 7 returned measurements from the surface."],
      ["1990s", "Magellan radar revealed extensive volcanism."],
    ],
    layers: [
      [
        "Core",
        "An iron-rich centre is inferred from size and density. Its physical state is uncertain.",
      ],
      ["Mantle", "Hot silicates transport heat and feed volcanoes."],
      [
        "Crust",
        "Basaltic plains, deformed highlands and circular structures record resurfacing.",
      ],
      [
        "Clouds",
        "Sulfuric acid droplets reflect sunlight and obscure the ground.",
      ],
    ],
    weather:
      "Carbon dioxide absorbs escaping infrared radiation. Under a runaway greenhouse scenario, warming evaporates water, and water vapour traps more heat. Water loss and a massive CO₂ blanket help explain the dry, hot world today. High clouds race around it in days.",
    terrain:
      "Radar can penetrate the clouds to map features such as Maat Mons and the ridged terrain of Ishtar Terra. The supplied surface map is a coloured illustration of hidden terrain. Its precise imaging provenance is unknown. The pale moving clouds are schematic.",
    motion:
      "The solid globe spins westward very slowly. A sidereal turn takes longer than a year, yet the combined orbital and spin motions give a sunrise interval near 117 Earth days.",
    companions:
      "No known moons or rings. Its changing crescent is visible through a telescope because Venus orbits inside Earth’s path.",
    life: "Temperatures at some cloud heights are mild, but concentrated acid and very little available water pose severe challenges. There is no confirmed Venusian biology.",
    surprise:
      "Reflective clouds send much incoming light back to space. The surface still outheats Mercury because infrared energy escapes so slowly.",
    question:
      "Did Venus ever sustain oceans? Atmospheric isotope ratios and ancient highland rocks could constrain its water history.",
  },
  earth: {
    kind: "03 · Terrestrial planet",
    intro:
      "From orbit, moving clouds trace a planet exchanging heat and water between ocean, rock and sky. Earth remains the only world known to support life.",
    origin:
      "Dust aggregated into planetesimals and then larger embryos. Impacts and radioactive decay heated the young planet. Iron sank, lighter rock rose and water collected as the surface cooled. A large impact probably supplied debris for the Moon.",
    history: [
      [
        "Antiquity",
        "Greek astronomers used changing star heights and eclipse shadows to infer a globe. Earth derives from words for ground.",
      ],
      [
        "1543",
        "Copernicus published a model in which Earth moves around the Sun.",
      ],
      ["1957", "Sputnik 1 opened the age of artificial satellites."],
      ["1972", "Landsat began a long record of changing land cover."],
    ],
    layers: [
      [
        "Inner core",
        "Pressure holds an iron-rich centre solid despite intense heat.",
      ],
      [
        "Outer core",
        "Flowing liquid iron generates a global magnetic field through dynamo action.",
      ],
      [
        "Mantle",
        "Solid silicate rock slowly deforms and convects over geological time.",
      ],
      [
        "Crust",
        "Thin oceanic and thicker continental crust ride on mobile plates.",
      ],
    ],
    weather:
      "Nitrogen and oxygen dominate. Water cycles through clouds, precipitation and oceans. Greenhouse gases slow infrared cooling. Ozone absorbs ultraviolet light. Uneven heating drives winds that Earth’s spin deflects.",
    terrain:
      "Ocean ridges make crust and subduction returns it to the mantle. Colliding plates raise mountains. Rivers, glaciers and rainfall continually erase older impact scars.",
    motion:
      "Earth turns in just under 24 hours relative to the stars. It must rotate a little farther each day to face the moving Sun. A tilted axis changes day length and sunlight angle in opposite ways across the equator.",
    companions:
      "The Moon raises tides. Friction transfers angular momentum from Earth’s spin to the lunar orbit, slowing rotation while the Moon slowly recedes.",
    life: "Stable surface water, abundant chemical elements and energy gradients support ecosystems. Even deep-sea communities can live on energy released by chemical reactions.",
    surprise:
      "The magnetic poles wander as the liquid core flows. Old lava preserves a record of past reversals as magnetic minerals cool.",
    question:
      "How early did plate tectonics begin, and how much did recycling carbon through rocks help sustain long-term habitability?",
  },
  moon: {
    kind: "Earth · Natural satellite",
    intro:
      "Every crescent is sunlight on the same rocky sphere. The changing shape records our viewing angle as the Moon circles Earth.",
    origin:
      "A leading model starts with a collision between the young Earth and another large body. Orbiting debris accreted into the Moon. Similar isotopes in lunar and terrestrial rocks constrain how the material mixed. A magma ocean helped separate crust from mantle.",
    history: [
      [
        "Antiquity",
        "Lunar cycles guided calendars. Moon and month share a linguistic root.",
      ],
      [
        "1609–10",
        "Galileo used shifting shadows to infer mountains and valleys.",
      ],
      ["1959", "Luna 3 photographed the far side."],
      ["1969", "Apollo 11 brought back samples from Mare Tranquillitatis."],
      [
        "2008–09",
        "Chandrayaan-1 observations revealed widespread hydration signatures.",
      ],
    ],
    layers: [
      ["Core", "A small metallic centre includes a liquid region."],
      ["Mantle", "Dense silicates once supplied lava that flooded basins."],
      [
        "Crust",
        "Buoyant minerals formed ancient highlands. Impacts grind surface rock into regolith.",
      ],
    ],
    weather:
      "A tenuous exosphere includes helium and argon. Almost no air carries heat or intercepts projectiles. A lunar afternoon and the long night that follows expose rock to huge temperature swings.",
    terrain:
      "The bright highlands are densely cratered. Dark maria are basalt plains in ancient basins. The South Pole–Aitken basin exposes deep material. Polar shadow preserves water ice.",
    motion:
      "Tides synchronized spin with the 27.3-day orbit. The same hemisphere generally faces Earth, with a small apparent rocking called libration. Earth also moves around the Sun, so a cycle of phases lasts about 29.5 days.",
    companions:
      "Earth and Moon both orbit their common centre of mass. Ordinary phases arise because we see different amounts of illuminated ground. Earth’s shadow crosses the Moon only during a lunar eclipse.",
    life: "Ice is a potential resource. Exposed biology would face radiation, vacuum, abrasive dust and extreme temperature cycles.",
    surprise:
      "Laser ranging to lunar reflectors shows the Moon receding by about 3.8 cm a year, a direct measurement of tidal evolution.",
    question:
      "How much polar ice came from impacts, and how much formed through reactions involving solar wind hydrogen?",
  },
  mars: {
    kind: "04 · Terrestrial planet",
    intro:
      "Rust pigments colour a cold desert where ancient streams once laid down gravel. Mars preserves a record of how a planet can lose a more hospitable climate.",
    origin:
      "A small embryo accumulated rock and metal in the inner disk. Its rapid early growth and smaller final size offer tests of models in which migrating giant planets redistributed the building material. Dense metal separated from molten silicate.",
    history: [
      [
        "Antiquity",
        "Its reddish light inspired the Roman association with the god of war.",
      ],
      [
        "1609",
        "Kepler used Tycho Brahe’s positions of Mars to establish elliptical orbits.",
      ],
      ["1877", "Asaph Hall identified two moons."],
      ["1976", "Viking sent back close views of the surface."],
    ],
    layers: [
      [
        "Core",
        "Seismic data indicate a liquid metal-rich region. Its size depends on how scientists model deep molten rock.",
      ],
      ["Mantle", "Silicate rock supplied enormous shield volcanoes."],
      [
        "Crust",
        "Basalt, dust and sedimentary deposits preserve ancient magnetic and water records.",
      ],
    ],
    weather:
      "Thin carbon dioxide air traps little heat. Water and carbon dioxide freeze at the poles. Dust absorbs sunlight, warming the air and sometimes helping storms grow to planetary scale. Solar wind contributes to atmospheric loss.",
    terrain:
      "Olympus Mons is a vast shield volcano. Stretching opened Valles Marineris near the Tharsis rise. Hellas Planitia fills a giant impact scar. Jezero preserves a river delta and Gale holds layers of former lake sediment.",
    motion:
      "Its day is a little longer than ours. Similar tilt gives familiar seasons, but orbital eccentricity makes southern summers shorter and more intense than northern ones.",
    companions:
      "Phobos orbits faster than Mars spins and spirals slowly inward. Deimos circles farther out. Capture and impact debris are competing ideas for their origins.",
    life: "Water, energy and suitable chemistry once coincided in some ancient lakes. Radiation and low pressure challenge life near the surface today. A once-habitable environment is no evidence of inhabitants.",
    surprise:
      "A sunset near Mars can look blue around the Sun. Fine dust scatters blue light strongly in the forward direction even as the wider sky looks rusty.",
    question:
      "How much water escaped to space, and how much remains locked in hydrated minerals or underground ice?",
  },
  jupiter: {
    kind: "05 · Gas giant",
    intro:
      "A striped atmosphere hides an ocean-like region of electrically conducting hydrogen. Jupiter’s gravity also shapes the orbits of small bodies across the Solar System.",
    origin:
      "Beyond the early snow line, frozen material supplied extra solids. A growing core may have attracted hydrogen and helium rapidly before the gas disk dispersed. Mixing and impacts could explain why Juno sees signs of a diffuse central concentration.",
    history: [
      [
        "Antiquity",
        "This bright wanderer bears the name of the Roman king of gods.",
      ],
      [
        "1610",
        "Galileo tracked four moving points, demonstrating another centre of orbital motion.",
      ],
      ["1979", "Voyager revealed active eruptions on Io and a faint ring."],
      ["2016", "Juno began probing the interior from polar orbit."],
    ],
    layers: [
      [
        "Dilute core",
        "Gravity suggests heavy elements mixed outwards through a large region.",
      ],
      [
        "Metallic hydrogen",
        "Pressure frees electrons to move. Flow in this conducting layer powers a vast magnetic field.",
      ],
      [
        "Molecular hydrogen",
        "Gas changes gradually into dense fluid with depth.",
      ],
      [
        "Cloud decks",
        "Ammonia ice and deeper condensates trace alternating jets.",
      ],
    ],
    weather:
      "Fast spin organizes eastward and westward winds into belts and zones. The Great Red Spot is a high-pressure vortex. Gravity measurements indicate it extends hundreds of kilometres below the clouds.",
    terrain:
      "There is no rocky landing surface. Pressure climbs continuously below the visible clouds. The one-bar level provides a reproducible reference for size and gravity.",
    motion:
      "A turn takes about ten hours. Rotation bulges the equator and flattens the poles. Small tilt keeps seasonal changes weak. Individual cloud features drift relative to the adopted spin.",
    companions:
      "Io, Europa and Ganymede complete roughly four, two and one orbits in the same time. This resonance maintains eccentricity and tidal heating. Impacts on inner moons replenish thin dusty rings.",
    life: "Europa’s ice may cover a salty ocean. Tides supply heat and rock-water interactions could provide chemical energy. Radiation makes the exposed surface hostile.",
    surprise:
      "The magnetic field sweeps charged particles past Io. Electric currents along field lines produce bright footprints in Jupiter’s auroras.",
    question:
      "How far down do the jets extend, and what does the distribution of heavy elements reveal about early impacts?",
  },
  saturn: {
    kind: "06 · Gas giant",
    intro:
      "Most of the bright ring system would fit between Earth and the Moon. Its intricate patterns record exchanges of gravity between ice particles and orbiting moons.",
    origin:
      "A concentration of solids in the outer disk probably captured nebular gas. Helium may now separate from hydrogen and sink, releasing gravitational energy. The age and source of the rings remain separate questions.",
    history: [
      [
        "Antiquity",
        "Named for the Roman god of agriculture, Saturn marked the outer limit of the classical planets.",
      ],
      [
        "1655–59",
        "Christiaan Huygens discovered Titan and explained Saturn’s changing outline as a ring.",
      ],
      ["1675", "Giovanni Cassini identified a division in the rings."],
      ["2005", "Huygens landed on Titan."],
    ],
    layers: [
      [
        "Central region",
        "Rock and heavier compounds may mix with hydrogen over a broad transition.",
      ],
      [
        "Conducting layer",
        "Metallic hydrogen can sustain an unusually well-aligned magnetic field.",
      ],
      ["Envelope", "Hydrogen and helium dominate above the conducting region."],
      ["Clouds", "Pale ammonia clouds overlie deeper storms."],
    ],
    weather:
      "Upper winds near the equator can approach 500 m/s. Giant storms occasionally encircle the planet. A persistent six-sided jet surrounds the north pole.",
    terrain:
      "Density rises continuously below the clouds. There is no solid ground at the quoted gravity level. A low average density reflects the large fraction of light elements.",
    motion:
      "A tilted axis gives seasons lasting years. The rings lie near the equator and can almost disappear when viewed edge-on. The atmospheric rotation period varies by latitude.",
    companions:
      "Icy fragments orbit independently. The Cassini Division separates the bright A and B rings. Repeated gravitational tugs from Mimas help shape its inner boundary. The narrow F ring is influenced by nearby moons.",
    life: "Enceladus sprays water-rich plumes from a buried ocean. Salts, organic molecules and hydrogen make that ocean a target for studying usable chemical energy.",
    surprise:
      "Saturn’s mean density is below that of liquid water. This is a bulk average, even though material deep inside is highly compressed.",
    question:
      "Did a moon break apart recently, or have ice particles been recycled for much longer? Dust contamination and mass measurements offer competing clues.",
  },
  uranus: {
    kind: "07 · Ice giant",
    intro:
      "The rotation axis lies almost in the orbital plane. At solstice one pole turns in continuous sunlight while the other faces a long winter.",
    origin:
      "Ice-rich and rocky solids probably accumulated before the disk gas vanished. A late collision, several impacts or gravitational torques could have tipped the young planet. Migration may have moved it outward from its birthplace.",
    history: [
      [
        "1781",
        "William Herschel first took the disk for a comet. Its orbit revealed a planet, later named for the Greek sky god.",
      ],
      ["1787", "Herschel identified Titania and Oberon."],
      [
        "1977",
        "A background star blinked out repeatedly, revealing narrow rings.",
      ],
      ["1986", "Voyager 2 made the only close spacecraft encounter to date."],
    ],
    layers: [
      [
        "Deep interior",
        "Models allow a dense rocky centre, possibly mixed with surrounding material.",
      ],
      [
        "High-pressure fluids",
        "Water, ammonia and methane may form hot conducting mixtures. Ice refers to volatile ingredients.",
      ],
      [
        "Atmosphere",
        "Hydrogen and helium surround methane-bearing clouds and hazes.",
      ],
    ],
    weather:
      "Methane absorbs red wavelengths, helping produce a pale cyan disk. Wind speeds can approach 900 km/h. High haze can hide storms below. The magnetosphere is offset and steeply tilted.",
    terrain:
      "Increasing pressure turns gas into fluid without a sharp surface. The ratios of rock to water-rich material remain difficult to infer from gravity alone.",
    motion:
      "An obliquity of about 98° gives retrograde spin. Near the poles a single day or night can last roughly 42 Earth years. The magnetic axis sweeps through space as the planet turns.",
    companions:
      "Narrow dark rings circle the tipped equator. The five large moons share this unusual orientation, a clue to when the planet tipped relative to moon formation.",
    life: "Deep pressure and temperature rule out familiar surface habitats. Remnant oceans inside some icy moons are a possibility that future measurements could test.",
    surprise:
      "A pole can receive more sunlight over a full year than the equator at such high tilt. The atmosphere redistributes and stores some of that heat.",
    question:
      "Why does Uranus release so little internal heat compared with Neptune? Stable layers could inhibit convection.",
  },
  neptune: {
    kind: "08 · Ice giant",
    intro:
      "Neptune was found on paper before observers identified its disk. Winds there can exceed 2,000 km/h despite the faint sunlight at nearly thirty astronomical units.",
    origin:
      "Models often start Neptune closer to the Sun where solids were more abundant. Scattering small icy bodies could have driven it outward. Orbital resonances in the Kuiper Belt preserve evidence of migration, though the path is uncertain.",
    history: [
      [
        "1840s",
        "John Couch Adams and Urbain Le Verrier independently investigated deviations in Uranus’s orbit.",
      ],
      [
        "1846",
        "Using Le Verrier’s prediction, Johann Galle and Heinrich d’Arrest identified the planet in Berlin. Its name honours the Roman sea god.",
      ],
      ["1989", "Voyager 2 saw a Great Dark Spot and plumes on Triton."],
      ["2011", "Neptune completed its first orbit since identification."],
    ],
    layers: [
      [
        "Central region",
        "Models suggest dense rock mixed with other heavy material.",
      ],
      [
        "Fluid interior",
        "Compressed volatile compounds may conduct electricity and generate the tilted magnetic field.",
      ],
      ["Outer envelope", "Hydrogen, helium and methane surround high clouds."],
    ],
    weather:
      "Bright methane-ice clouds form above darker layers. Large dark vortices appear and vanish. Internal heat supplies energy far from the Sun. The map here retains enhanced blue contrast. Natural colour is paler and closer to Uranus.",
    terrain:
      "There is no conventional ground. Clouds mark condensation levels in an atmosphere that grades into dense hot fluid. The internal pressure profile depends on uncertain composition.",
    motion:
      "Its tilt gives each hemisphere seasons lasting about four decades. A typical spin takes only around sixteen hours, so winds and rotation act on very different timescales from seasonal warming.",
    companions:
      "Faint rings include clumps called arcs. Triton orbits against the planet’s rotation, evidence consistent with capture that could have disrupted an earlier moon system.",
    life: "Neptune’s deep fluid is extremely hot. Internal heating might allow a buried ocean on Triton, but a plume alone cannot establish the presence of liquid water.",
    surprise:
      "Sunlight falls off as the inverse square of distance. At thirty times Earth’s distance each square metre receives about one nine-hundredth as much solar power.",
    question:
      "What sets the strength of the fast winds, and how do dark vortices exchange energy with the surrounding atmosphere?",
  },
  hole: {
    kind: "Deep space · Compact object",
    intro:
      "The bright disk is matter outside the black hole. The central darkness is a shadow shaped by curved light paths. This artistic model represents no specific object in the Solar System.",
    origin:
      "After nuclear fuel runs out, the core of a massive star can collapse past the point where pressure can support it. Supermassive black holes in galaxy centres grow by accretion and mergers. How their first massive seeds formed remains uncertain.",
    history: [
      [
        "1783",
        "John Michell proposed dark stars using Newtonian escape speed.",
      ],
      [
        "1916",
        "Karl Schwarzschild found a solution to Einstein’s equations for a spherical mass.",
      ],
      [
        "1960s",
        "The term black hole came into wide use, popularized by John Wheeler.",
      ],
      ["2015", "LIGO recorded waves from a merging pair."],
      [
        "2019",
        "The Event Horizon Telescope team published an image of the shadow in M87.",
      ],
    ],
    layers: [
      [
        "Event horizon",
        "Within this causal boundary even future-directed light cannot reach a distant observer.",
      ],
      [
        "Photon region",
        "Light can circle on unstable paths. Rays that take extra turns form progressively thinner photon rings.",
      ],
      [
        "Accretion flow",
        "Hot gas loses angular momentum and radiates before crossing the horizon.",
      ],
    ],
    weather:
      "An accretion disk heats as magnetic stresses redistribute angular momentum. Some systems launch jets of plasma from outside the horizon. Stellar orbits and X-rays reveal compact masses even when no bright disk is resolved.",
    terrain:
      "Light bending can bring the far side of a disk into view above and below the shadow. Relativistic beaming boosts light from approaching gas. This shader illustrates the effect without integrating relativistic ray paths.",
    motion:
      "For an isolated non-spinning black hole, the Schwarzschild radius is 2GM/c². Rotation changes the horizon geometry and drags nearby spacetime. Clocks close to the horizon run slowly relative to distant clocks.",
    companions:
      "When compact objects orbit one another, gravitational waves carry energy away. The orbit shrinks and the wave frequency rises. Detectors measure this chirp to infer the masses of the merging objects.",
    life: "Tidal forces stretch freely falling matter because the nearer side experiences stronger gravity. The gradient at the horizon depends strongly on the black hole’s mass.",
    surprise:
      "The luminous ring in a telescope image traces emitting gas and bent light. The horizon itself emits no classical light. The shadow appears larger than the horizon.",
    question:
      "Quantum field theory predicts Hawking radiation and very slow evaporation. This has yet to be detected from an astrophysical black hole. How quantum information survives evaporation is unresolved.",
  },
};
