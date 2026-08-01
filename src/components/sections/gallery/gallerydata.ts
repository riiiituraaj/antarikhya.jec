export type GalleryCategory =
  | "All"
  | "Moon"
  | "Planets"
  | "Galaxies"
  | "Nebulae"
  | "Observatory"
  | "Events";

export interface GalleryImage {
  id: number;
  title: string;
  subtitle: string;
  category: GalleryCategory;
  image: string;
  width: number;
  height: number;
}

export const categories: GalleryCategory[] = [
  "All",
  "Moon",
  "Planets",
  "Galaxies",
  "Nebulae",
  "Observatory",
  "Events",
];

export const galleryImages: GalleryImage[] = [
  {
    id: 1,
    title: "Waxing Moon",
    subtitle: "Observation Night 2026",
    category: "Moon",
    image: "/images/gallery/moon.jpg",
    width: 4,
    height: 6,
  },
  {
    id: 2,
    title: "Saturn",
    subtitle: "Cassini Inspired",
    category: "Planets",
    image: "/images/gallery/saturn.jpg",
    width: 4,
    height: 5,
  },
  {
    id: 3,
    title: "Andromeda",
    subtitle: "Nearest Spiral Galaxy",
    category: "Galaxies",
    image: "/images/gallery/andromeda.jpg",
    width: 4,
    height: 7,
  },
  {
    id: 4,
    title: "Horsehead Nebula",
    subtitle: "Deep Sky Capture",
    category: "Nebulae",
    image: "/images/gallery/nebula.jpg",
    width: 4,
    height: 6,
  },
  {
    id: 5,
    title: "Observatory Session",
    subtitle: "Antarikhya Members",
    category: "Observatory",
    image: "/images/gallery/observatory.jpg",
    width: 4,
    height: 5,
  },
  {
    id: 6,
    title: "Milky Way",
    subtitle: "Dark Sky Photography",
    category: "Galaxies",
    image: "/images/gallery/milkyway.jpg",
    width: 4,
    height: 6,
  },
  {
    id: 7,
    title: "Solar Eclipse",
    subtitle: "Public Viewing",
    category: "Events",
    image: "/images/gallery/eclipse.jpg",
    width: 4,
    height: 5,
  },
  {
    id: 8,
    title: "Jupiter",
    subtitle: "Planetary Imaging",
    category: "Planets",
    image: "/images/gallery/jupiter.jpg",
    width: 4,
    height: 6,
  },
  {
    id: 9,
    title: "Orion",
    subtitle: "Winter Constellation",
    category: "Nebulae",
    image: "/images/gallery/orion.jpg",
    width: 4,
    height: 7,
  },
  {
    id: 10,
    title: "Campus Telescope",
    subtitle: "Night Observation",
    category: "Observatory",
    image: "/images/gallery/telescope.jpg",
    width: 4,
    height: 5,
  },
];