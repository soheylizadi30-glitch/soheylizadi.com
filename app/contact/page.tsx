import type { Metadata } from "next";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contactez Soheyl Izadi pour une alternance en développement full stack à Montpellier.",
};

const contacts = [
  {
    label: "e-mail",
    value: "soheylizadi30@gmail.com",
    href: "mailto:soheylizadi30@gmail.com",
  },
  {
    label: "téléphone",
    value: "06 66 71 64 42",
    href: "tel:+33666716442",
  },
  {
    label: "linkedin",
    value: "linkedin.com/in/soheyl-izadi",
    href: "https://www.linkedin.com/in/soheyl-izadi/",
  },
  {
    label: "github",
    value: "github.com/soheylizadi30-glitch",
    href: "https://github.com/soheylizadi30-glitch",
  },
  {
    label: "cv",
    value: "Télécharger mon CV (PDF)",
    href: "/CV-Soheyl-Izadi.pdf",
  },
];

export default function ContactPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 pt-32 pb-24">
      <Reveal>
      <p className="font-mono text-sm text-accent">
        06 <span className="text-muted">— Contact</span>
      </p>
      <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
        Travaillons ensemble
      </h1>
      <p className="mt-6 text-lg text-muted">
        Je recherche une alternance en développement full stack. Une
        opportunité, une question&nbsp;? N’hésitez pas à me contacter.
      </p>
      </Reveal>

      <Reveal delay={0.15}>
      <ul className="mt-12 overflow-hidden rounded-2xl border border-line bg-surface">
        {contacts.map((c) => {
          const isExternal = c.href.startsWith("http");
          return (
            <li key={c.label} className="border-b border-line last:border-b-0">
              <a
                href={c.href}
                {...(isExternal && { target: "_blank", rel: "noopener noreferrer" })}
                {...(c.href.endsWith(".pdf") && { download: true })}
                className="group flex flex-col gap-1 px-6 py-5 transition-colors hover:bg-background sm:flex-row sm:items-center sm:justify-between"
              >
                <span className="font-mono text-xs text-muted">// {c.label}</span>
                <span className="text-lg font-medium group-hover:text-accent">
                  {c.value} <span aria-hidden="true">↗</span>
                </span>
              </a>
            </li>
          );
        })}
      </ul>
      </Reveal>
    </main>
  );
}