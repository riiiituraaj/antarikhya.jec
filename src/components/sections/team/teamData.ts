export type Department =
  | "All"
  | "Management"
  | "Technical"
  | "Design"
  | "Research"
  | "Media";

export interface TeamMember {
  id: number;
  name: string;
  role: string;
  department: Department;
  image: string;

  skills: string[];

  github?: string;
  linkedin?: string;
  instagram?: string;
}

export const departments: Department[] = [
  "All",
  "Management",
  "Technical",
  "Design",
  "Research",
  "Media",
];

export const teamMembers: TeamMember[] = [
  {
    id: 1,
    name: "Ritu Raj Bora",
    role: "Overall Coordinator",
    department: "Management",
    image: "/images/team/rituraj.jpg",
    skills: ["Leadership", "UI/UX", "Frontend"],
    github: "#",
    linkedin: "#",
    instagram: "#",
  },

  {
    id: 2,
    name: "Ayushman Lahon",
    role: "Technical Lead",
    department: "Technical",
    image: "/images/team/ayushman.jpg",
    skills: ["React", "Backend", "Astronomy"],
  },

  {
    id: 3,
    name: "Arnold Saikia",
    role: "Design Lead",
    department: "Design",
    image: "/images/team/arnold.jpg",
    skills: ["Branding", "Illustration", "UI"],
  },

  {
    id: 4,
    name: "Ananya Das",
    role: "Management",
    department: "Management",
    image: "/images/team/ananya.jpg",
    skills: ["Operations", "Events"],
  },

  {
    id: 5,
    name: "Rittam Dutta",
    role: "Developer",
    department: "Technical",
    image: "/images/team/rittam.jpg",
    skills: ["Next.js", "Three.js"],
  },

  {
    id: 6,
    name: "Debasish Baishya",
    role: "Creative Designer",
    department: "Design",
    image: "/images/team/debasish.jpg",
    skills: ["Motion", "Branding"],
  },
];