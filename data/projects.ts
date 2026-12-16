export type Project = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  role: string;
  stack: string[];
  github?: string;
  live?: string;
};

export const projects: Project[] = [
  {
    slug: "alternance-agent",
    title: "alternance-agent",
    category: "Outil · Automatisation",
    summary:
      "Un outil que j’ai développé pour accélérer et organiser ma recherche d’alternance.",
    role: "Conception et développement",
    stack: ["À compléter"],
    github: "https://github.com/soheylizadi30-glitch/alternance-agent",
  },
  {
    slug: "nilper",
    title: "Nilper",
    category: "E-commerce · Mobilier",
    summary: "Boutique en ligne de mobilier.",
    role: "Maquettes Figma et intégration",
    stack: ["Figma", "WordPress", "Elementor"],
  },
  {
    slug: "top-solution",
    title: "Top Solution",
    category: "Site vitrine · Cabinet d’immigration",
    summary: "Site web d’un cabinet de conseil en immigration.",
    role: "Maquettes Figma et intégration",
    stack: ["Figma", "WordPress", "Elementor"],
  },
  {
    slug: "boutique-vetements-canada",
    title: "Boutique de vêtements",
    category: "E-commerce · Mode · Canada",
    summary: "Boutique en ligne de vêtements pour un client au Canada.",
    role: "Maquettes Figma et intégration",
    stack: ["Figma", "WordPress", "Elementor"],
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}