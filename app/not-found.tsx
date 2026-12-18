import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[80vh] max-w-3xl flex-col items-center justify-center px-6 text-center">
      <p className="font-mono text-sm text-accent">// erreur 404</p>
      <h1 className="mt-4 text-5xl font-bold tracking-tight sm:text-7xl">
        Page introuvable
      </h1>
      <p className="mt-6 text-lg text-muted">
        La page que vous cherchez n’existe pas ou a été déplacée.
      </p>
      <Link
        href="/"
        className="mt-10 rounded-full bg-accent px-6 py-3 font-medium text-background transition-opacity hover:opacity-85"
      >
        Retour à l’accueil
      </Link>
    </main>
  );
}