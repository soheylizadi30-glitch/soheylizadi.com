export type Project = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  role: string;
  stack: string[];
  highlights?: string[];
  github?: string;
  live?: string;
};

export const projects: Project[] = [
  {
    slug: "alternance-agent",
    title: "alternance-agent",
    category: "Outil · Automatisation · Python",
    summary:
      "Outil personnel en Python qui génère automatiquement, pour chaque offre d’alternance, un CV d’une page en HTML et en PDF à partir d’un profil YAML.",
    role: "Conception et développement",
    stack: ["Python", "PyYAML", "Jinja2", "HTML/CSS"],
    highlights: [
      "Profil centralisé dans un fichier YAML : expériences, compétences, formation",
      "Templates Jinja2 pour générer un CV adapté à chaque offre",
      "Export en HTML et en PDF, au format une page",
    ],
    github: "https://github.com/soheylizadi30-glitch/alternance-agent",
  },
  {
    slug: "nilper",
    title: "Nilper",
    category: "E-commerce · Mobilier",
    summary:
      "Boutique en ligne de mobilier, réalisée de A à Z, où les clients trouvent facilement la chaise ou le meuble qui leur correspond et finalisent leur achat en quelques étapes.",
    role: "Projet réalisé entièrement seul : maquettes, intégration et configuration de la boutique",
    stack: ["Figma", "WordPress", "WooCommerce", "Elementor"],
    highlights: [
      "Catalogue produits pensé pour trouver rapidement le bon meuble",
      "Ajout au panier et tunnel de commande complet",
      "Intégration d’une passerelle de paiement en ligne",
    ],
  },
  {
    slug: "top-solution",
    title: "Top Solution",
        category: "Freelance · Site vitrine · Cabinet d’immigration",
    summary:
      "Site web d’un cabinet de conseil en immigration, conçu pour présenter ses services et faciliter la prise de rendez-vous.",
        role: "Projet freelance réalisé entièrement seul : maquettes Figma, intégration et mise en ligne",
    stack: ["Figma", "WordPress", "Elementor"],
    highlights: [
      "Formulaire de réservation de consultation en ligne",
      "Pages de présentation des services",
      "Blog pour publier des articles et actualités",
    ],
  },
  {
    slug: "boutique-vetements-canada",
    title: "Boutique de vêtements",
    category: "E-commerce · Mode · Canada",
    summary:
      "Boutique en ligne en anglais pour une marque de vêtements basée au Canada.",
    role: "Maquettes Figma et intégration",
    stack: ["Figma", "WordPress", "Elementor", "PayPal"],
    highlights: [
      "Site entièrement en anglais pour une clientèle canadienne",
      "Paiement en ligne via PayPal",
    ],
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}