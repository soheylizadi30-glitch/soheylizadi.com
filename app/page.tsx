import Link from "next/link";
import { projects } from "@/data/projects";
import Reveal from "@/components/Reveal";
import Terminal from "@/components/Terminal";
import HeroScene from "@/components/HeroScene";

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

function SectionLabel({ index, title }: { index: string; title: string }) {
  return (
    <p className="font-mono text-sm text-accent">
      {index} <span className="text-muted">— {title}</span>
    </p>
  );
}

export default function Home() {
  const featured = projects.slice(0, 3);

  return (
    <main className="relative isolate">
      {/* Halo lumineux en arrière-plan */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-screen overflow-hidden [mask-image:linear-gradient(to_bottom,black_60%,transparent)]"
      >
        <div className="absolute -top-48 left-1/4 h-[520px] w-[520px] rounded-full bg-accent/25 blur-[120px] motion-safe:animate-drift" />
        <div className="absolute top-20 right-0 h-[420px] w-[420px] rounded-full bg-sky-500/15 blur-[120px] motion-safe:animate-drift-slow" />
        <div className="absolute bottom-10 left-0 h-[360px] w-[360px] rounded-full bg-violet-500/10 blur-[120px] motion-safe:animate-drift-slow" />
      </div>

      {/* Vague de particules 3D */}
      <HeroScene />

      <div className="mx-auto max-w-5xl px-6">
        {/* Présentation */}
        <section className="grid min-h-[90vh] items-center gap-12 pt-28 pb-16 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <Reveal>
              <p className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 font-mono text-xs text-muted">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-accent opacity-75 motion-safe:animate-ping" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                </span>
                Disponible pour une alternance
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight sm:text-6xl">
                Je conçois et je développe des sites web,{" "}
                <span className="text-accent">de la maquette à la mise en ligne.</span>
              </h1>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-6 max-w-xl text-lg text-muted">
                Soheyl Izadi, développeur web à Montpellier. Trois ans
                d’expérience en conception et intégration, aujourd’hui en route
                vers le développement full stack.
              </p>
            </Reveal>
            <Reveal delay={0.3}>
              <div className="mt-10 flex flex-wrap gap-4">
                <Link
                  href="/projets"
                  className="rounded-full bg-accent px-6 py-3 font-medium text-background transition-opacity hover:opacity-85"
                >
                  Voir mes projets
                </Link>
                <Link
                  href="/contact"
                  className="rounded-full border border-line px-6 py-3 font-medium transition-colors hover:border-accent"
                >
                  Me contacter
                </Link>
                <a
                  href="/CV-Soheyl-Izadi.pdf"
                  download
                  className="rounded-full px-6 py-3 font-medium text-muted transition-colors hover:text-accent"
                >
                  Télécharger mon CV ↓
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.25}>
            <Terminal />
          </Reveal>
        </section>

        {/* Compétences */}
        <section className="border-t border-line py-20">
          <Reveal>
            <SectionLabel index="01" title="Compétences" />
            <h2 className="mt-3 text-3xl font-bold">Ce que je sais faire</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <ul className="mt-8 flex flex-wrap gap-2">
              {skills.map((s) => (
                <li key={s} className="rounded-full border border-line bg-surface px-4 py-2 font-mono text-sm transition-colors hover:border-accent">
                  {s}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.2}>
            <h3 className="mt-10 font-mono text-sm text-muted">// en cours d’apprentissage</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {learning.map((s) => (
                <li key={s} className="rounded-full border border-dashed border-line px-4 py-2 font-mono text-sm text-muted">
                  {s}
                </li>
              ))}
            </ul>
          </Reveal>
        </section>

        {/* Projets */}
        <section className="border-t border-line py-20">
          <Reveal>
            <div className="flex items-end justify-between gap-4">
              <div>
                <SectionLabel index="02" title="Projets" />
                <h2 className="mt-3 text-3xl font-bold">Projets sélectionnés</h2>
              </div>
              <Link href="/projets" className="font-mono text-sm text-muted hover:text-accent">
                tous les projets →
              </Link>
            </div>
          </Reveal>
          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {featured.map((p, i) => (
              <li key={p.slug}>
                <Reveal delay={i * 0.1} className="h-full">
                  <Link
                    href={`/projets/${p.slug}`}
                    className="group flex h-full flex-col rounded-2xl border border-line bg-surface p-6 transition duration-300 hover:border-accent motion-safe:hover:-translate-y-1"
                  >
                    <p className="font-mono text-xs text-muted">{p.category}</p>
                    <h3 className="mt-3 text-xl font-semibold group-hover:text-accent">{p.title}</h3>
                    <p className="mt-3 line-clamp-3 flex-1 text-sm text-muted">{p.summary}</p>
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {p.stack.slice(0, 3).map((t) => (
                        <li key={t} className="rounded-md border border-line px-2 py-0.5 font-mono text-xs text-muted">
                          {t}
                        </li>
                      ))}
                    </ul>
                  </Link>
                </Reveal>
              </li>
            ))}
          </ul>
        </section>

        {/* Contact */}
        <section className="border-t border-line py-24 text-center">
          <Reveal>
            <SectionLabel index="03" title="Contact" />
            <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-bold sm:text-5xl">
              Vous cherchez un alternant motivé&nbsp;?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-muted">
              Je serais ravi d’échanger avec vous sur votre équipe et vos projets.
            </p>
            <a
              href="mailto:soheylizadi30@gmail.com"
              className="mt-8 inline-block rounded-full bg-accent px-8 py-4 font-medium text-background transition-opacity hover:opacity-85"
            >
              soheylizadi30@gmail.com
            </a>
          </Reveal>
        </section>
      </div>
    </main>
  );
}
