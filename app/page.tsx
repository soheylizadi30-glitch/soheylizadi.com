import Link from "next/link";
import { projects } from "@/data/projects";

const skills = [
  "HTML",
  "CSS",
  "Python",
  "WordPress",
  "WooCommerce",
  "Elementor",
  "Figma",
  "Git / GitHub",
];

const learning = ["React", "Next.js", "TypeScript", "Tailwind CSS", "Node.js"];

export default function Home() {
  const featured = projects.slice(0, 3);

  return (
    <main className="mx-auto max-w-5xl px-6">
      {/* Présentation */}
      <section className="flex min-h-[85vh] flex-col justify-center pt-24">
        <p className="text-zinc-500">Bonjour, je suis</p>
        <h1 className="mt-2 text-5xl font-bold tracking-tight sm:text-7xl">
          Soheyl Izadi
        </h1>
        <p className="mt-6 max-w-2xl text-xl text-zinc-600 dark:text-zinc-400">
          Développeur web à Montpellier, avec trois ans d’expérience en
          conception et intégration de sites. Je recherche une alternance en
          développement full stack.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Link
            href="/projets"
            className="rounded-full bg-black px-6 py-3 font-medium text-white transition-opacity hover:opacity-80 dark:bg-white dark:text-black"
          >
            Voir mes projets
          </Link>
          <Link
            href="/contact"
            className="rounded-full border border-zinc-300 px-6 py-3 font-medium transition-colors hover:border-zinc-500 dark:border-zinc-700"
          >
            Me contacter
          </Link>
        </div>
      </section>

      {/* Compétences */}
      <section className="py-16">
        <h2 className="text-3xl font-bold">Compétences</h2>
        <ul className="mt-6 flex flex-wrap gap-2">
          {skills.map((s) => (
            <li key={s} className="rounded-full bg-zinc-100 px-4 py-2 text-sm dark:bg-zinc-800">
              {s}
            </li>
          ))}
        </ul>
        <h3 className="mt-10 text-lg font-semibold text-zinc-600 dark:text-zinc-400">
          En cours d’apprentissage
        </h3>
        <ul className="mt-4 flex flex-wrap gap-2">
          {learning.map((s) => (
            <li
              key={s}
              className="rounded-full border border-dashed border-zinc-300 px-4 py-2 text-sm dark:border-zinc-700"
            >
              {s}
            </li>
          ))}
        </ul>
      </section>

      {/* Projets sélectionnés */}
      <section className="py-16 pb-32">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-3xl font-bold">Projets sélectionnés</h2>
          <Link href="/projets" className="text-sm text-zinc-500 hover:text-black dark:hover:text-white">
            Tous les projets →
          </Link>
        </div>
        <ul className="mt-8 grid gap-6 sm:grid-cols-3">
          {featured.map((p) => (
            <li key={p.slug}>
              <Link
                href={`/projets/${p.slug}`}
                className="block h-full rounded-2xl border border-zinc-200 p-6 transition-colors hover:border-zinc-400 dark:border-zinc-800 dark:hover:border-zinc-600"
              >
                <p className="text-sm text-zinc-500">{p.category}</p>
                <h3 className="mt-2 text-xl font-semibold">{p.title}</h3>
                <p className="mt-3 line-clamp-3 text-sm text-zinc-600 dark:text-zinc-400">
                  {p.summary}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}