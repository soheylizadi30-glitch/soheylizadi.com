import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Expérience",
  description:
    "Parcours professionnel et formation de Soheyl Izadi : webdesign, intégration WordPress, gestion de projet.",
};

type Item = {
  period: string;
  title: string;
  place: string;
  details?: string[];
};

const experiences: Item[] = [
  {
    period: "Mai 2026 — aujourd’hui",
    title: "Employé (CDI étudiant)",
    place: "Carrefour Drive",
  },
  {
    period: "Janv. 2025 — Mai 2026",
    title: "Inventoriste (job étudiant)",
    place: "RGIS",
  },
  {
    period: "Sept. 2023 — Avr. 2024",
    title: "Chef de projet web",
    place: "Ofogh Iranian · Urmia, Iran",
    details: [
      "Coordination d’une équipe de six développeurs et webdesigners",
      "Suivi des projets, de la demande client à la livraison",
    ],
  },
  {
    period: "Mars 2021 — Sept. 2023",
    title: "Webdesigner / Intégrateur web WordPress",
    place: "Rikan Tech · Urmia, Iran",
    details: [
      "Réalisation de 20 à 30 sites web en équipe, dont 70 à 80 % pris en charge personnellement",
      "Maquettes sur Figma, intégration avec WordPress, Elementor, HTML et CSS",
      "Relation client, de la prise de besoin à la mise en ligne",
    ],
  },
];

const formations: Item[] = [
  {
    period: "Sept. 2024 — Mai 2025",
    title: "Études de langue française",
    place: "Université Paul-Valéry · Montpellier",
  },
  {
    period: "2024",
    title: "Licence en informatique",
    place: "Université Payame Noor · Téhéran, Iran",
  },
  {
    period: "2017 — 2021",
    title: "Diplôme d’études secondaires — Conception et développement de sites web",
    place: "Lycée Sanatgaran · Songhor, Iran",
  },
];

function Timeline({ items }: { items: Item[] }) {
  return (
    <ol className="mt-6 space-y-8 border-l border-zinc-200 pl-6 dark:border-zinc-800">
      {items.map((item) => (
        <li key={item.title + item.period}>
          <p className="text-sm text-zinc-500">{item.period}</p>
          <h3 className="mt-1 text-xl font-semibold">{item.title}</h3>
          <p className="text-zinc-600 dark:text-zinc-400">{item.place}</p>
          {item.details && (
            <ul className="mt-3 list-disc space-y-1 pl-5 text-zinc-700 dark:text-zinc-300">
              {item.details.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          )}
        </li>
      ))}
    </ol>
  );
}

export default function ExperiencePage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-24">
      <h1 className="text-4xl font-bold">Expérience</h1>

      <section className="mt-12">
        <h2 className="text-2xl font-bold">Parcours professionnel</h2>
        <Timeline items={experiences} />
      </section>

      <section className="mt-16">
        <h2 className="text-2xl font-bold">Formation</h2>
        <Timeline items={formations} />
      </section>
    </main>
  );
}