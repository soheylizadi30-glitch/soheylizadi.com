import type { Metadata } from "next";

export const metadata: Metadata = { title: "Projets" };

export default function ProjetsPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-24">
      <h1 className="text-4xl font-bold">Projets</h1>
      <p className="mt-4 text-zinc-600 dark:text-zinc-400">Contenu à venir.</p>
    </main>
  );
}