import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects, getProject } from "@/data/projects";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return { title: project.title, description: project.summary };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  return (
    <main className="mx-auto max-w-3xl px-6 py-24">
      <Link
        href="/projets"
        className="text-sm text-zinc-500 hover:text-black dark:hover:text-white"
      >
        ← Tous les projets
      </Link>

      <p className="mt-8 text-sm text-zinc-500">{project.category}</p>
      <h1 className="mt-2 text-4xl font-bold">{project.title}</h1>
      <p className="mt-4 text-lg text-zinc-700 dark:text-zinc-300">
        {project.summary}
      </p>

      <dl className="mt-10 grid gap-6 sm:grid-cols-2">
        <div>
          <dt className="text-sm text-zinc-500">Rôle</dt>
          <dd className="mt-1 font-medium">{project.role}</dd>
        </div>
        <div>
          <dt className="text-sm text-zinc-500">Technologies</dt>
          <dd className="mt-1 font-medium">{project.stack.join(", ")}</dd>
        </div>
      </dl>

      {project.highlights && (
        <section className="mt-12">
          <h2 className="text-2xl font-bold">Fonctionnalités</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-zinc-700 dark:text-zinc-300">
            {project.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        </section>
      )}

      {(project.github || project.live) && (
        <div className="mt-8 flex gap-4">
          {project.live && (
            <a href={project.live} target="_blank" rel="noopener noreferrer" className="underline">
              Voir le site
            </a>
          )}
          {project.github && (
            <a href={project.github} target="_blank" rel="noopener noreferrer" className="underline">
              Code sur GitHub
            </a>
          )}
        </div>
      )}

      <section className="mt-16 rounded-2xl border border-dashed border-zinc-300 p-6 text-zinc-500 dark:border-zinc-700">
        Étude de cas à venir : contexte, objectifs, maquettes Figma et résultats.
      </section>
    </main>
  );
}