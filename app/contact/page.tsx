import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contactez Soheyl Izadi pour une alternance en développement full stack à Montpellier.",
};

const contacts = [
  {
    label: "E-mail",
    value: "soheylizadi30@gmail.com",
    href: "mailto:soheylizadi30@gmail.com",
  },
  {
    label: "Téléphone",
    value: "06 66 71 64 42",
    href: "tel:+33666716442",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/soheil-izadi",
    href: "https://www.linkedin.com/in/soheil-izadi/",
  },
  {
    label: "GitHub",
    value: "github.com/soheylizadi30-glitch",
    href: "https://github.com/soheylizadi30-glitch",
  },
];

export default function ContactPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-24">
      <h1 className="text-4xl font-bold">Contact</h1>
      <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-400">
        Je recherche une alternance en développement full stack. Une
        opportunité, une question ? N’hésitez pas à me contacter.
      </p>

      <ul className="mt-12 divide-y divide-zinc-200 border-y border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800">
        {contacts.map((c) => {
          const isExternal = c.href.startsWith("http");
          return (
            <li key={c.label}>
              <a
                href={c.href}
                {...(isExternal && { target: "_blank", rel: "noopener noreferrer" })}
                className="group flex flex-col gap-1 py-5 sm:flex-row sm:items-center sm:justify-between"
              >
                <span className="text-sm text-zinc-500">{c.label}</span>
                <span className="text-lg font-medium group-hover:underline">
                  {c.value}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </main>
  );
}