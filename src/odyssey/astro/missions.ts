import type { Body } from "../scene";
export type Mission = {
  bodies: Body[];
  name: string;
  agency: string;
  launch: string;
  encounter: string;
  result: string;
  url: string;
  status: string;
};
export const missions: Mission[] = [
  {
    bodies: ["earth"],
    name: "Terra",
    agency: "NASA",
    launch: "18 Dec 1999",
    encounter: "1999 · Earth orbit",
    result:
      "Observes clouds, land and aerosols together, connecting the energy budget to changes at the surface.",
    url: "https://science.nasa.gov/mission/terra/",
    status: "Listed active by NASA",
  },
  {
    bodies: ["sun"],
    name: "Parker Solar Probe",
    agency: "NASA",
    launch: "12 Aug 2018",
    encounter: "28 Apr 2021 · corona",
    result:
      "Crossed the magnetic boundary of the corona to trace the origins of the solar wind.",
    url: "https://science.nasa.gov/mission/parker-solar-probe/",
    status: "Listed active by NASA",
  },
  {
    bodies: ["sun"],
    name: "Solar Orbiter",
    agency: "ESA / NASA",
    launch: "10 Feb 2020 UTC",
    encounter: "Jun 2020 · first perihelion",
    result:
      "Combines close-up images of small solar brightenings with particle measurements to study heating.",
    url: "https://science.nasa.gov/mission/solar-orbiter/",
    status: "Listed active by NASA",
  },
  {
    bodies: ["sun"],
    name: "Aditya-L1",
    agency: "ISRO",
    launch: "2 Sep 2023",
    encounter: "6 Jan 2024 · halo orbit",
    result:
      "Reached a continuous solar observing position near L1 to connect changes in the corona with the solar wind.",
    url: "https://www.isro.gov.in/Aditya_L1.html",
    status: "Orbit insertion confirmed",
  },
  {
    bodies: ["mercury", "venus"],
    name: "Mariner 10",
    agency: "NASA",
    launch: "3 Nov 1973",
    encounter: "5 Feb 1974 · Venus / 29 Mar · Mercury",
    result:
      "Used a Venus gravity assist, photographed Mercury’s scarred terrain and found an unexpected magnetic field.",
    url: "https://science.nasa.gov/mission/mariner-10/",
    status: "Completed",
  },
  {
    bodies: ["mercury"],
    name: "MESSENGER",
    agency: "NASA",
    launch: "3 Aug 2004 UTC",
    encounter: "18 Mar 2011 UTC · orbit",
    result:
      "Mapped the planet and measured polar deposits consistent with ice preserved in permanent shadow.",
    url: "https://science.nasa.gov/mission/messenger/",
    status: "Completed",
  },
  {
    bodies: ["mercury"],
    name: "BepiColombo",
    agency: "ESA / JAXA",
    launch: "20 Oct 2018",
    encounter: "1 Oct 2021 · first Mercury flyby",
    result:
      "Imaged the northern hemisphere on approach. Two orbiters are designed to link surface chemistry to magnetospheric processes.",
    url: "https://science.nasa.gov/mission/bepicolombo/",
    status: "Listed active by NASA",
  },
  {
    bodies: ["venus"],
    name: "Venera 7",
    agency: "Soviet space programme",
    launch: "17 Aug 1970",
    encounter: "15 Dec 1970 · landing",
    result:
      "Survived descent and transmitted from the ground, confirming the extreme heat that future landers would face.",
    url: "https://nssdc.gsfc.nasa.gov/planetary/chronology_venus.html",
    status: "Completed",
  },
  {
    bodies: ["venus"],
    name: "Magellan",
    agency: "NASA",
    launch: "4 May 1989",
    encounter: "10 Aug 1990 · orbit",
    result:
      "Radar penetrated the clouds to map volcanoes, lava plains and deformation over most of the planet.",
    url: "https://science.nasa.gov/mission/magellan/",
    status: "Completed",
  },
  {
    bodies: ["earth"],
    name: "Landsat 8",
    agency: "NASA / USGS",
    launch: "11 Feb 2013",
    encounter: "2013 · Earth orbit",
    result:
      "Visible, infrared and thermal observations extend a multi-decade record of changes in forests, farms, cities and ice.",
    url: "https://science.nasa.gov/mission/landsat-8/",
    status: "Listed active by NASA",
  },
  {
    bodies: ["moon"],
    name: "Luna 9",
    agency: "Soviet space programme",
    launch: "31 Jan 1966",
    encounter: "3 Feb 1966 · landing",
    result:
      "The first soft lunar landing returned ground-level images, helping establish whether the surface could support a lander.",
    url: "https://science.nasa.gov/moon/missions/",
    status: "Completed",
  },
  {
    bodies: ["moon", "earth"],
    name: "Apollo 11",
    agency: "NASA",
    launch: "16 Jul 1969",
    encounter: "20 Jul 1969 · landing",
    result:
      "The first crewed landing returned basalt and soil. A laser reflector enabled precise Earth–Moon ranging.",
    url: "https://www.nasa.gov/mission/apollo-11/",
    status: "Completed",
  },
  {
    bodies: ["moon"],
    name: "Chandrayaan-1",
    agency: "ISRO",
    launch: "22 Oct 2008",
    encounter: "8 Nov 2008 · orbit",
    result:
      "Mapped lunar minerals. Spectra from the Moon Mineralogy Mapper revealed hydroxyl and water signatures.",
    url: "https://science.nasa.gov/mission/chandrayaan-1/",
    status: "Completed",
  },
  {
    bodies: ["moon", "earth"],
    name: "Artemis I",
    agency: "NASA / ESA service module",
    launch: "16 Nov 2022",
    encounter: "21 Nov 2022 · lunar flyby",
    result:
      "Tested Orion beyond the Moon and returned on 11 December, providing engineering data on heating during re-entry.",
    url: "https://www.nasa.gov/mission/artemis-i/",
    status: "Completed",
  },
  {
    bodies: ["moon"],
    name: "Chandrayaan-3",
    agency: "ISRO",
    launch: "14 Jul 2023",
    encounter: "23 Aug 2023 · landing",
    result:
      "Demonstrated high southern latitude landing and rover operations. Pragyan measured sulfur in surface material.",
    url: "https://www.isro.gov.in/Chandrayaan3.html",
    status: "Surface campaign concluded",
  },
  {
    bodies: ["mars"],
    name: "Viking 1",
    agency: "NASA",
    launch: "20 Aug 1975",
    encounter: "20 Jul 1976 · landing",
    result:
      "Tested soil chemistry and biology. Reactive soil complicated interpretation and experiments failed to establish life.",
    url: "https://science.nasa.gov/mission/viking-1/",
    status: "Completed",
  },
  {
    bodies: ["mars"],
    name: "Mars Pathfinder",
    agency: "NASA",
    launch: "4 Dec 1996",
    encounter: "4 Jul 1997 · landing",
    result:
      "Sojourner tested mobile rock analysis. Rounded stones supported past flooding.",
    url: "https://science.nasa.gov/mission/mars-pathfinder/",
    status: "Completed",
  },
  {
    bodies: ["mars"],
    name: "Spirit & Opportunity",
    agency: "NASA",
    launch: "10 Jun / 8 Jul 2003 UTC",
    encounter: "4 / 25 Jan 2004 UTC · landings",
    result:
      "Searched for evidence of water. Spirit encountered silica-rich material and Opportunity identified sulfate-bearing rocks.",
    url: "https://science.nasa.gov/mission/mars-exploration-rovers-spirit-and-opportunity/",
    status: "Completed",
  },
  {
    bodies: ["mars"],
    name: "Curiosity",
    agency: "NASA",
    launch: "26 Nov 2011",
    encounter: "6 Aug 2012 UTC · landing",
    result:
      "Drilled Gale crater sediments and identified an ancient lake environment with chemistry suitable for microbial life.",
    url: "https://science.nasa.gov/mission/msl-curiosity/",
    status: "Listed active by NASA",
  },
  {
    bodies: ["mars"],
    name: "Mars Orbiter Mission",
    agency: "ISRO",
    launch: "5 Nov 2013",
    encounter: "24 Sep 2014 · orbit",
    result:
      "Demonstrated interplanetary navigation and studied the upper atmosphere, including enhanced escape during dust storms.",
    url: "https://www.isro.gov.in/MarsOrbiterMissionSpacecraft.html",
    status: "Completed",
  },
  {
    bodies: ["mars"],
    name: "Perseverance",
    agency: "NASA",
    launch: "30 Jul 2020",
    encounter: "18 Feb 2021 · landing",
    result:
      "Explores the Jezero delta, reconstructing river deposition and sealing rock samples for possible future study.",
    url: "https://science.nasa.gov/mission/mars-2020-perseverance/",
    status: "Listed active by NASA",
  },
  {
    bodies: ["jupiter", "saturn"],
    name: "Voyager 1",
    agency: "NASA",
    launch: "5 Sep 1977",
    encounter: "5 Mar 1979 · Jupiter / 12 Nov 1980 · Saturn",
    result:
      "Revealed volcanism on Io and probed Titan’s dense atmosphere before continuing into interstellar space.",
    url: "https://science.nasa.gov/mission/voyager-1/",
    status: "Listed active by NASA",
  },
  {
    bodies: ["jupiter", "saturn", "uranus", "neptune"],
    name: "Voyager 2",
    agency: "NASA",
    launch: "20 Aug 1977",
    encounter:
      "9 Jul 1979 · Jupiter / 25 Aug 1981 · Saturn / 24 Jan 1986 · Uranus / 25 Aug 1989 · Neptune",
    result:
      "Compared all four giant planets, finding a tilted magnetic field at Uranus and active plumes on Triton. Its journey continued beyond the heliopause.",
    url: "https://science.nasa.gov/mission/voyager-2/",
    status: "Listed active by NASA",
  },
  {
    bodies: ["jupiter"],
    name: "Galileo",
    agency: "NASA",
    launch: "18 Oct 1989",
    encounter: "7 Dec 1995 · orbit",
    result:
      "Dropped an atmospheric probe. Magnetic measurements strengthened the case for an electrically conducting ocean beneath Europa’s ice.",
    url: "https://science.nasa.gov/mission/galileo/",
    status: "Completed",
  },
  {
    bodies: ["jupiter", "saturn"],
    name: "Cassini–Huygens",
    agency: "NASA / ESA / ASI",
    launch: "15 Oct 1997",
    encounter: "30 Dec 2000 · Jupiter / 1 Jul 2004 UTC · Saturn orbit",
    result:
      "Studied ring dynamics and sampled Enceladus plumes. Huygens landed on Titan on 14 Jan 2005, revealing channels carved by flowing liquid.",
    url: "https://science.nasa.gov/mission/cassini/",
    status: "Completed",
  },
  {
    bodies: ["jupiter"],
    name: "Juno",
    agency: "NASA",
    launch: "5 Aug 2011",
    encounter: "5 Jul 2016 UTC · orbit",
    result:
      "Gravity and magnetic mapping probed the depth of the jets and supported models with a diffuse core.",
    url: "https://science.nasa.gov/mission/juno/",
    status: "Listed active by NASA",
  },
  {
    bodies: ["jupiter"],
    name: "Juice",
    agency: "ESA",
    launch: "14 Apr 2023",
    encounter: "Jupiter encounter planned",
    result:
      "Will compare icy moons and investigate Ganymede’s magnetic environment. The Jovian science campaign lies ahead.",
    url: "https://science.nasa.gov/mission/juice/",
    status: "Listed active by NASA",
  },
  {
    bodies: ["jupiter"],
    name: "Europa Clipper",
    agency: "NASA",
    launch: "14 Oct 2024",
    encounter: "Jupiter encounter planned",
    result:
      "Designed for repeated Europa flybys to constrain ice thickness, chemistry and potential habitability.",
    url: "https://science.nasa.gov/mission/europa-clipper/",
    status: "Listed active by NASA",
  },
  {
    bodies: ["hole"],
    name: "Chandra X-ray Observatory",
    agency: "NASA",
    launch: "23 Jul 1999",
    encounter: "1999 · Earth orbit",
    result:
      "Resolves high-energy radiation from hot gas near compact objects, tracing accretion and feedback into surrounding gas.",
    url: "https://science.nasa.gov/mission/chandra/",
    status: "Listed active by NASA",
  },
  {
    bodies: ["hole"],
    name: "Advanced LIGO",
    agency: "LIGO Scientific Collaboration",
    launch: "Ground observatories",
    encounter: "14 Sep 2015 · GW150914",
    result:
      "Measured the distortion of spacetime from merging black holes. The waveform gave an independent way to measure their masses.",
    url: "https://www.ligo.caltech.edu/news/ligo20160211",
    status: "Detection published 2016",
  },
  {
    bodies: ["hole"],
    name: "Event Horizon Telescope",
    agency: "EHT Collaboration",
    launch: "Ground array",
    encounter: "Apr 2017 · M87 observations",
    result:
      "Combined radio signals from widely separated telescopes to resolve a ring and central shadow, testing gravity on horizon scales.",
    url: "https://www.eso.org/public/news/eso1907/",
    status: "Image published 2019",
  },
];
