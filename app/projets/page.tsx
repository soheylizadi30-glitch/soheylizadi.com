import type { Metadata } from "next";
import Link from "next/link";
import { projects } from "@/data/projects";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Projets",
  description: "Sélection de projets web réalisés par Soheyl Izadi.",
};

export default function ProjetsPage() {
  return (
    <main className="mx-auto max-w-5xl px-6 pt-32 pb-24">
      <Reveal>
      <p className="font-mono text-sm text-accent">
        02 <span className="text-muted">— Projets</span>
      </p>
      <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
        Projets
      </h1>
      <p className="mt-4 max-w-2xl text-lg text-muted">
        Une sélection de projets, du design sur Figma jusqu’à la mise en ligne.
      </p>
      </Reveal>

      <ul className="mt-14 grid gap-6 md:grid-cols-2">
        {projects.map((project, i) => (
          <li key={project.slug}>
            <Reveal delay={i * 0.08} className="h-full">
            <Link
              href={`/projets/${project.slug}`}
              className="group flex h-full flex-col rounded-2xl border border-line bg-surface p-7 transition duration-300 hover:border-accent motion-safe:hover:-translate-y-1"
            >
              <div className="flex items-center justify-between font-mono text-xs text-muted">
                <span>{project.category}</span>
                <span>{String(i + 1).padStart(2, "0")}</span>
              </div>
              <h2 className="mt-4 text-2xl font-semibold group-hover:text-accent">
                {project.title}
              </h2>
              <p className="mt-3 flex-1 text-muted">{project.summary}</p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-md border border-line px-2 py-0.5 font-mono text-xs text-muted"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
              <p className="mt-6 font-mono text-sm text-accent">
                voir le projet →
              </p>
            </Link>
            </Reveal>
          </li>
        ))}
      </ul>
    </main>
  );
}