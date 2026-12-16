const links = [
  { label: "E-mail", href: "mailto:soheylizadi30@gmail.com" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/soheil-izadi/" },
  { label: "GitHub", href: "https://github.com/soheylizadi30-glitch" },
];

async function getYear() {
  "use cache";
  return new Date().getFullYear();
}

export default async function Footer() {
  const year = await getYear();

  return (
    <footer className="border-t border-zinc-200 dark:border-zinc-800">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 px-6 py-8 text-sm text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
        <p>© {year} Soheyl Izadi</p>
        <ul className="flex gap-5">
          {links.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                {...(l.href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
                className="hover:text-black dark:hover:text-white"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}