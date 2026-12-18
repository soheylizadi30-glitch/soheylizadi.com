import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects, getProject } from "@/data/projects";
import Reveal from "@/components/Reveal";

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
    <main className="mx-auto max-w-3xl px-6 pt-32 pb-24">
      <Link
        href="/projets"
        className="font-mono text-sm text-muted transition-colors hover:text-accent"
      >
        ← tous les projets
      </Link>

      <Reveal>
      <p className="mt-10 font-mono text-sm text-accent">{project.category}</p>
      <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
        {project.title}
      </h1>
      <p className="mt-6 text-lg leading-relaxed text-muted">
        {project.summary}
      </p>
      </Reveal>

      {/* Fiche du projet */}
      <Reveal delay={0.1}>
      <dl className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
        <div className="bg-surface p-6">
          <dt className="font-mono text-xs text-muted">// rôle</dt>
          <dd className="mt-2 font-medium">{project.role}</dd>
        </div>
        <div className="bg-surface p-6">
          <dt className="font-mono text-xs text-muted">// technologies</dt>
          <dd className="mt-3 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-line px-2 py-0.5 font-mono text-xs"
              >
                {tech}
              </span>
            ))}
          </dd>
        </div>
      </dl>
      </Reveal>

      {project.highlights && (
        <Reveal delay={0.15}>
        <section className="mt-14">
          <h2 className="text-2xl font-bold">Fonctionnalités</h2>
          <ul className="mt-6 space-y-3">
            {project.highlights.map((h) => (
              <li key={h} className="flex gap-3">
                <span className="font-mono text-accent" aria-hidden="true">
                  ✓
                </span>
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </section>
        </Reveal>
      )}

      {(project.github || project.live) && (
        <div className="mt-12 flex flex-wrap gap-4">
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-accent px-6 py-3 font-medium text-background transition-opacity hover:opacity-85"
            >
              Voir le site ↗
            </a>
          )}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-line px-6 py-3 font-medium transition-colors hover:border-accent"
            >
              Code sur GitHub ↗
            </a>
          )}
        </div>
      )}

      <section className="mt-16 rounded-2xl border border-dashed border-line p-6 font-mono text-sm text-muted">
        // étude de cas à venir : contexte, objectifs, maquettes Figma et résultats
      </section>
    </main>
  );
}