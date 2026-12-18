import type { Metadata } from "next";
import Reveal from "@/components/Reveal";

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
    title: "Équipier Drive (CDI étudiant)",
    place: "Carrefour Drive · Montpellier",
  },
  {
    period: "Janv. 2025 — Mai 2026",
    title: "Agent d’inventaire (job étudiant)",
    place: "RGIS · Montpellier",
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
    <ol className="relative mt-10 space-y-10 border-l border-line pl-8">
      {items.map((item) => (
        <li key={item.title + item.period} className="relative">
          <Reveal>
          <span
            aria-hidden="true"
            className="absolute top-1.5 -left-[37px] h-3 w-3 rounded-full border-2 border-accent bg-background"
          />
          <p className="font-mono text-sm text-accent">{item.period}</p>
          <h3 className="mt-2 text-xl font-semibold">{item.title}</h3>
          <p className="text-muted">{item.place}</p>
          {item.details && (
            <ul className="mt-4 space-y-2">
              {item.details.map((d) => (
                <li key={d} className="flex gap-3 text-muted">
                  <span className="font-mono text-accent" aria-hidden="true">
                    →
                  </span>
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          )}
          </Reveal>
        </li>
      ))}
    </ol>
  );
}

export default function ExperiencePage() {
  return (
    <main className="mx-auto max-w-3xl px-6 pt-32 pb-24">
      <Reveal>
      <p className="font-mono text-sm text-accent">
        05 <span className="text-muted">— Parcours</span>
      </p>
      <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
        Expérience
      </h1>
      </Reveal>

      <section className="mt-14">
        <h2 className="font-mono text-sm text-muted">// parcours professionnel</h2>
        <Timeline items={experiences} />
      </section>

      <section className="mt-20">
        <h2 className="font-mono text-sm text-muted">// formation</h2>
        <Timeline items={formations} />
      </section>
    </main>
  );
}