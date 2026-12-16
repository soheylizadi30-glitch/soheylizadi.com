import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "À propos",
  description:
    "Développeur web avec trois ans d’expérience en entreprise, à la recherche d’une alternance en développement full stack à Montpellier.",
};

export default function AProposPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-24">
      <h1 className="text-4xl font-bold">À propos</h1>

      <div className="mt-8 space-y-5 text-lg leading-relaxed text-zinc-700 dark:text-zinc-300">
        <p>
          Je m’appelle Soheyl Izadi, développeur web basé à Montpellier. Après
          trois ans d’expérience en entreprise, je recherche une alternance en
          développement full stack pour approfondir mes compétences sur des
          technologies modernes comme React, Next.js, TypeScript et Node.js.
        </p>

        <p>
          Chez Rikan Tech, j’ai participé à la réalisation de 20 à 30 sites web
          en équipe, dont j’ai personnellement pris en charge environ 70 à 80 %
          : conception sur Figma, intégration avec WordPress, Elementor, HTML et
          CSS, et relation avec les clients jusqu’à la livraison.
        </p>

        <p>
          J’ai ensuite été chef de projet chez Ofogh Iranian, où j’ai coordonné
          une équipe de six développeurs et webdesigners.
        </p>

        <p>
          Titulaire d’une licence en informatique (Université Payame Noor,
          2024), j’ai ensuite étudié le français à l’Université Paul-Valéry de
          Montpellier. En parallèle de mes projets, je travaille en tant
          qu’étudiant, ce qui renforce mon organisation et mon sens des
          responsabilités.
        </p>

        <p>
          Aujourd’hui, je construis des projets plus ambitieux, comme ce
          portfolio développé avec Next.js, TypeScript et Tailwind CSS, ou
          alternance-agent, un outil qui m’aide dans ma recherche d’alternance.
        </p>
      </div>
    </main>
  );
}