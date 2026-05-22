import Link from "next/link";
import { CONTACT, PARTNERS, SITE } from "@/lib/content";

export function SiteFooter() {
  return (
    <footer className="bg-navy-deep text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-3">
        <div>
          <p className="font-display text-2xl tracking-wide">{SITE.shortName}</p>
          <p className="mt-3 max-w-xs text-sm text-white/70">
            Structure d'entraînement labellisée FFR XIII depuis {SITE.since}.
            Formation sportive, accompagnement scolaire et suivi médical à Apt.
          </p>
        </div>

        <div>
          <p className="font-display text-sm uppercase tracking-[0.2em] text-blue-light">
            Contact
          </p>
          <ul className="mt-4 space-y-2 text-sm text-white/80">
            <li className="font-semibold text-white">{CONTACT.name}</li>
            <li>{CONTACT.role}</li>
            <li>
              <a className="hover:text-white" href={`tel:${CONTACT.phoneHref}`}>
                {CONTACT.phone}
              </a>
            </li>
            <li>
              <a className="hover:text-white" href={`mailto:${CONTACT.email}`}>
                {CONTACT.email}
              </a>
            </li>
            <li className="pt-2 text-white/70">
              {CONTACT.lycee}
              <br />
              {CONTACT.address}
            </li>
          </ul>
        </div>

        <div>
          <p className="font-display text-sm uppercase tracking-[0.2em] text-blue-light">
            Partenaires
          </p>
          <ul className="mt-4 space-y-2 text-sm text-white/80">
            {PARTNERS.map((p) => (
              <li key={p.name}>{p.name}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-5 text-xs text-white/55 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>
            © {new Date().getFullYear()} {SITE.name}. Tous droits réservés.
          </p>
          <Link href="/candidature" className="hover:text-white">
            Déposer une candidature 2026/2027
          </Link>
        </div>
      </div>
    </footer>
  );
}
