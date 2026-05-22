import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { CANDIDATURE_STEPS, CONTACT, KEY_DATES, SITE } from "@/lib/content";

export const metadata: Metadata = {
  title: "Candidature 2026/2027",
  description:
    "Comment intégrer le Pôle Espoirs Rugby à XIII Provence : dépôt du dossier sur le portail FFR XIII, dates clés, journée de recrutement et contact.",
};

export default function CandidaturePage() {
  return (
    <>
      <PageHero
        eyebrow="Structure de haut niveau FFR XIII"
        title={`Candidature ${SITE.season}`}
        intro="L'entrée au Pôle Espoirs Rugby à XIII Provence se fait sur dossier, via le portail de la FFR XIII. Voici la marche à suivre, étape par étape."
        image="/images/equipe.jpg"
      >
        <a
          href={SITE.portailUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex rounded-full bg-red px-7 py-3.5 text-sm font-bold uppercase tracking-wide text-white shadow-lg transition hover:bg-red/90"
        >
          Accéder au portail de candidature →
        </a>
      </PageHero>

      {/* DATES CLÉS */}
      <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
        <SectionHeading eyebrow="À noter" title="Les dates clés" />
        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {KEY_DATES.map((d) => (
            <div
              key={d.date}
              className="rounded-2xl border-l-4 border-red bg-slate-50 p-5"
            >
              <p className="font-display text-base uppercase tracking-wide text-navy">
                {d.date}
              </p>
              <p className="mt-1 text-sm text-navy/70">{d.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ÉTAPES */}
      <section className="bg-slate-50">
        <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
          <SectionHeading
            eyebrow="Le déroulé"
            title="Les étapes de la candidature"
            intro="La candidature s'enregistre sur le PSQS (Portail du Sportif de Haut Niveau). Après validation, une journée de recrutement permet d'évaluer chaque candidat."
          />
          <ol className="mt-12 space-y-5">
            {CANDIDATURE_STEPS.map((step, i) => (
              <li
                key={step.title}
                className="flex gap-5 rounded-2xl border border-navy/10 bg-white p-6 shadow-sm"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-navy font-display text-xl text-white">
                  {i + 1}
                </span>
                <div>
                  <h2 className="font-display text-xl uppercase tracking-wide text-navy">
                    {step.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-navy/70">
                    {step.detail}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-8 rounded-2xl border border-red/30 bg-red/5 p-6">
            <p className="font-display text-sm uppercase tracking-[0.18em] text-red">
              Bon à savoir
            </p>
            <p className="mt-2 text-sm leading-relaxed text-navy/80">
              Les documents demandés (bulletins notamment) doivent être{" "}
              <strong>scannés et non pris en photo</strong>. La journée de
              recrutement comprend une présentation de la structure, des tests
              techniques et physiques, ainsi qu'un entretien de motivation.
            </p>
          </div>
        </div>
      </section>

      {/* CTA PORTAIL */}
      <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
        <div className="rounded-3xl bg-navy p-8 text-center text-white sm:p-12">
          <h2 className="font-display text-3xl uppercase tracking-wide sm:text-4xl">
            Déposez votre dossier en ligne
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-white/75">
            La candidature s'effectue exclusivement sur le portail officiel de
            la FFR XIII. Date limite : <strong>14 avril 2026</strong>.
          </p>
          <a
            href={SITE.portailUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex rounded-full bg-red px-7 py-3.5 text-sm font-bold uppercase tracking-wide text-white shadow-lg transition hover:bg-red/90"
          >
            Ouvrir le portail PSQS →
          </a>
        </div>
      </section>

      {/* CONTACT */}
      <section className="bg-slate-50">
        <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
          <SectionHeading
            eyebrow="Une question ?"
            title="Contactez le responsable du Pôle"
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            <div className="rounded-2xl border border-navy/10 bg-white p-6 shadow-sm">
              <p className="font-semibold text-navy">{CONTACT.name}</p>
              <p className="mt-1 text-sm text-navy/65">{CONTACT.role}</p>
              <div className="mt-4 space-y-1.5 text-sm">
                <p>
                  <a
                    className="font-semibold text-blue hover:text-navy"
                    href={`tel:${CONTACT.phoneHref}`}
                  >
                    {CONTACT.phone}
                  </a>
                </p>
                <p>
                  <a
                    className="font-semibold text-blue hover:text-navy"
                    href={`mailto:${CONTACT.email}`}
                  >
                    {CONTACT.email}
                  </a>
                </p>
              </div>
            </div>
            <div className="rounded-2xl border border-navy/10 bg-white p-6 shadow-sm">
              <p className="font-display text-lg uppercase tracking-wide text-navy">
                Adresse
              </p>
              <p className="mt-3 text-sm text-navy/70">
                {CONTACT.lycee}
                <br />
                {CONTACT.address}
              </p>
              <Link
                href="/scolarite"
                className="mt-4 inline-block text-sm font-semibold text-blue hover:text-navy"
              >
                En savoir plus sur la scolarité →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
