export interface Project {
  title: string;
  description: string;
  technologies: string[];
  github?: string;
  live?: string;
}

export const skills = [
  "HTML & CSS",
  "JavaScript",
  "React",
  "TypeScript",
  "MySQL",
  "Git",
  "GitHub",
  "Python",
];

export const projects: Project[] = [
  {
    title: "Blog Page",
    description:
      "A responsive blog website built with React and TypeScript, featuring reusable components, structured content and a clean user interface.",
    technologies: ["React", "TypeScript", "CSS", "Vite"],
    github: "https://github.com/",
    live: "https://blog-page-react-project.vercel.app/",
  },

  {
    title: "Spentree",
    description:
      "A gamified expense tracker designed to make managing personal expenses more engaging through an interactive and user-friendly interface.",
    technologies: ["React", "JavaScript", "CSS"],
    github: "https://github.com/",
  },

  {
    title: "Quick Type Duel",
    description:
      "An interactive typing game where users can test and improve their typing speed and accuracy through a fast-paced typing experience.",
    technologies: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/",
    live: "https://quick-type-duel-pnha.vercel.app/",
  },

  {
    title: "Weather App",
    description:
      "A responsive weather application that fetches real-time weather information from an API and presents weather conditions through a clean and intuitive interface.",
    technologies: ["HTML", "CSS", "JavaScript", "Weather API"],
    github: "https://github.com/Chetan478/Weather-App",
    live: "https://weather-app-black-kappa-44.vercel.app/",
  },
];