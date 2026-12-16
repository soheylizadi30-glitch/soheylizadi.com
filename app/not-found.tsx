import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[70vh] max-w-3xl flex-col items-center justify-center px-6 text-center">
      <p className="text-sm text-zinc-500">Erreur 404</p>
      <h1 className="mt-2 text-4xl font-bold">Page introuvable</h1>
      <p className="mt-4 text-zinc-600 dark:text-zinc-400">
        La page que vous cherchez n’existe pas ou a été déplacée.
      </p>
      <Link
        href="/"
        className="mt-8 rounded-full bg-black px-6 py-3 font-medium text-white hover:opacity-80 dark:bg-white dark:text-black"
      >
        Retour à l’accueil
      </Link>
    </main>
  );
}