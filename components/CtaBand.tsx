import Link from "next/link";
import { CONTACT, SITE } from "@/lib/content";

/** Bandeau d'appel à candidature, réutilisé en bas des pages. */
export function CtaBand() {
  return (
    <section className="bg-navy-deep text-white">
      <div className="mx-auto max-w-6xl px-4 py-20 text-center sm:px-6">
        <p className="font-script text-3xl text-blue-light">
          Prêt à rejoindre le Pôle ?
        </p>
        <h2 className="mt-3 font-display text-3xl uppercase tracking-wide sm:text-5xl">
          Candidatures {SITE.season} ouvertes
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-white/75">
          Déposez votre dossier sur le portail de la FFR XIII avant le 14 avril
          2026. Notre responsable vous accompagne à chaque étape.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            href="/candidature"
            className="rounded-full bg-red px-7 py-3.5 text-sm font-bold uppercase tracking-wide text-white shadow-lg transition hover:bg-red/90"
          >
            Comment candidater
          </Link>
          <a
            href={`mailto:${CONTACT.email}`}
            className="rounded-full border border-white/25 px-7 py-3.5 text-sm font-bold uppercase tracking-wide text-white transition hover:bg-white/10"
          >
            Contacter le Pôle
          </a>
        </div>
      </div>
    </section>
  );
}
