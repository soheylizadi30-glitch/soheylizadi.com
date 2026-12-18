import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "À propos",
  description:
    "Développeur web avec trois ans d’expérience en entreprise, à la recherche d’une alternance en développement full stack à Montpellier.",
};

const facts = [
  { label: "localisation", value: "Montpellier" },
  { label: "expérience", value: "3 ans en entreprise" },
  { label: "diplôme", value: "Licence en informatique" },
  { label: "langues", value: "Persan et azéri (maternelles), français (B2), anglais (B2)" },
  { label: "objectif", value: "Alternance full stack" },
];

export default function AProposPage() {
  return (
    <main className="mx-auto max-w-5xl px-6 pt-32 pb-24">
      <Reveal>
      <p className="font-mono text-sm text-accent">
        04 <span className="text-muted">— À propos</span>
      </p>
      <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
        À propos
      </h1>
      </Reveal>

      <div className="mt-12 grid gap-12 lg:grid-cols-[1.6fr_1fr]">
        <Reveal delay={0.1}>
        <div className="space-y-5 text-lg leading-relaxed text-muted">
          <p>
            Je m’appelle <span className="text-foreground">Soheyl Izadi</span>,
            développeur web basé à Montpellier. Après trois ans d’expérience en
            entreprise, je recherche une alternance en développement full stack
            pour approfondir mes compétences sur des technologies modernes comme
            React, Next.js, TypeScript et Node.js.
          </p>
          <p>
            Chez <span className="text-foreground">Rikan Tech</span>, j’ai
            participé à la réalisation de 20 à 30 sites web en équipe, dont
            j’ai personnellement pris en charge environ 70 à 80 % : conception
            sur Figma, intégration avec WordPress, Elementor, HTML et CSS, et
            relation avec les clients jusqu’à la livraison.
          </p>
          <p>
            J’ai ensuite été{" "}
            <span className="text-foreground">chef de projet chez Ofogh Iranian</span>,
            où j’ai coordonné une équipe de six développeurs et webdesigners.
          </p>
          <p>
            Titulaire d’une licence en informatique (Université Payame Noor,
            2024), j’ai ensuite étudié le français à l’Université Paul-Valéry
            de Montpellier. En parallèle de mes projets, je travaille en tant
            qu’étudiant, ce qui renforce mon organisation et mon sens des
            responsabilités.
          </p>
          <p>
            Aujourd’hui, je construis des projets plus ambitieux, comme ce
            portfolio développé avec Next.js, TypeScript et Tailwind CSS, ou{" "}
            <Link href="/projets/alternance-agent" className="text-accent hover:underline">
              alternance-agent
            </Link>
            , un outil qui m’aide dans ma recherche d’alternance.
          </p>
        </div>
        </Reveal>

        {/* En bref */}
        <Reveal delay={0.2} className="h-fit lg:sticky lg:top-28">
        <aside className="h-fit rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-mono text-sm text-accent">// en bref</h2>
          <dl className="mt-4 divide-y divide-line">
            {facts.map((f) => (
              <div key={f.label} className="flex flex-col gap-1 py-3">
                <dt className="font-mono text-xs text-muted">{f.label}</dt>
                <dd className="font-medium">{f.value}</dd>
              </div>
            ))}
          </dl>
          <Link
            href="/contact"
            className="mt-6 block rounded-full bg-accent px-5 py-3 text-center font-medium text-background transition-opacity hover:opacity-85"
          >
            Me contacter
          </Link>
          <a
            href="/CV-Soheyl-Izadi.pdf"
            download
            className="mt-3 block rounded-full border border-line px-5 py-3 text-center font-medium transition-colors hover:border-accent"
          >
            Télécharger mon CV ↓
          </a>
        </aside>
        </Reveal>
      </div>
    </main>
  );
}