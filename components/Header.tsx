"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, MotionConfig } from "motion/react";
import ThemeToggle from "@/components/ThemeToggle";

const links = [
  { href: "/a-propos", label: "À propos" },
  { href: "/projets", label: "Projets" },
  { href: "/experience", label: "Expérience" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Fermer le menu mobile avec la touche Échap
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <MotionConfig reducedMotion="user">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-line/60 bg-background/70 backdrop-blur">
        <nav
          aria-label="Navigation principale"
          className="mx-auto flex max-w-5xl items-center justify-between gap-6 px-6 py-4"
        >
          <Link href="/" className="font-semibold" onClick={() => setOpen(false)}>
            Soheyl Izadi
          </Link>

          <div className="flex items-center gap-3 md:gap-5">
            {/* Liens : ordinateur */}
            <ul className="hidden gap-x-5 text-sm md:flex">
              {links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={isActive(link.href) ? "page" : undefined}
                    className={
                      isActive(link.href)
                        ? "font-medium text-accent"
                        : "text-muted transition-colors hover:text-foreground"
                    }
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <ThemeToggle />

            {/* Bouton menu : mobile */}
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="menu-mobile"
              aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
              className="relative flex h-9 w-9 items-center justify-center rounded-full border border-line md:hidden"
            >
              <span
                aria-hidden="true"
                className={`absolute h-0.5 w-4 rounded bg-foreground transition-transform duration-300 ${open ? "rotate-45" : "-translate-y-1"}`}
              />
              <span
                aria-hidden="true"
                className={`absolute h-0.5 w-4 rounded bg-foreground transition-transform duration-300 ${open ? "-rotate-45" : "translate-y-1"}`}
              />
            </button>
          </div>
        </nav>

        {/* Menu déroulant : mobile */}
        <AnimatePresence>
          {open && (
            <motion.div
              id="menu-mobile"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border-t border-line/60 md:hidden"
            >
              <ul className="space-y-1 px-6 py-6">
                {links.map((link, i) => (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 + i * 0.05 }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setOpen(false)}
                      aria-current={isActive(link.href) ? "page" : undefined}
                      className={`flex items-baseline gap-3 py-2 text-2xl font-semibold ${isActive(link.href) ? "text-accent" : ""}`}
                    >
                      <span className="font-mono text-xs text-muted">
                        0{i + 1}
                      </span>
                      {link.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </MotionConfig>
  );
}
