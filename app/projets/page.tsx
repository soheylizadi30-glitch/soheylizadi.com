import type { Metadata } from "next";
import Link from "next/link";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projets",
  description: "Sélection de projets web réalisés par Soheyl Izadi.",
};

export default function ProjetsPage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-24">
      <h1 className="text-4xl font-bold">Projets</h1>
      <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-400">
        Une sélection de projets, du design sur Figma jusqu’à la mise en ligne.
      </p>

      <ul className="mt-12 grid gap-6 sm:grid-cols-2">
        {projects.map((project) => (
          <li key={project.slug}>
            <Link
              href={`/projets/${project.slug}`}
              className="block h-full rounded-2xl border border-zinc-200 p-6 transition-colors hover:border-zinc-400 dark:border-zinc-800 dark:hover:border-zinc-600"
            >
              <p className="text-sm text-zinc-500">{project.category}</p>
              <h2 className="mt-2 text-2xl font-semibold">{project.title}</h2>
              <p className="mt-3 text-zinc-600 dark:text-zinc-400">
                {project.summary}
              </p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-full bg-zinc-100 px-3 py-1 text-xs dark:bg-zinc-800"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}