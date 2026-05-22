import type { Metadata } from "next";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { PILLARS, TARIFS, TRAINING } from "@/lib/content";

export const metadata: Metadata = {
  title: "Formation",
  description:
    "La formation au Pôle Espoirs Rugby à XIII Provence : encadrement sportif, accompagnement scolaire, suivi médical et planning hebdomadaire des entraînements.",
};

export default function FormationPage() {
  const participation = TARIFS[0];

  return (
    <>
      <PageHero
        eyebrow="Formation & encadrement"
        title="Former le joueur, accompagner l'élève"
        intro="L'encadrement du Pôle repose sur trois piliers complémentaires, animés au quotidien par une équipe de spécialistes."
        image="/images/terrain.jpg"
      />

      {/* LES 3 PILIERS */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <SectionHeading
          eyebrow="Le triple projet"
          title="Trois piliers pour réussir"
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {PILLARS.map((pillar, i) => (
            <article
              key={pillar.title}
              className="flex flex-col rounded-2xl border border-navy/10 bg-white p-7 shadow-sm transition hover:shadow-md"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy font-display text-xl text-white">
                {i + 1}
              </span>
              <h2 className="mt-5 font-display text-2xl uppercase tracking-wide text-navy">
                {pillar.title}
              </h2>
              <p className="mt-2 text-sm text-navy/60">{pillar.summary}</p>
              <ul className="mt-5 space-y-2.5 border-t border-navy/10 pt-5">
                {pillar.points.map((point) => (
                  <li key={point} className="flex gap-2.5 text-sm text-navy/80">
                    <span aria-hidden className="mt-1 text-red">
                      ▸
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* PLANNING ENTRAÎNEMENTS */}
      <section className="bg-navy text-white">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <SectionHeading
            eyebrow="Formation sportive"
            title="Le planning des entraînements"
            intro="Quatre séances encadrées par semaine au Pôle. Le vendredi soir, l'athlète continue de jouer et de s'entraîner avec son club d'origine."
            light
          />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {TRAINING.map((t) => (
              <div
                key={t.day}
                className="rounded-2xl border border-white/15 bg-white/5 p-5 text-center"
              >
                <p className="font-display text-lg uppercase tracking-wide">
                  {t.day}
                </p>
                <p className="mt-2 font-semibold text-blue-light">{t.time}</p>
                <p className="mt-1 text-sm text-white/70">{t.place}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PARTICIPATION */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <SectionHeading
          eyebrow="Infos pratiques"
          title="La participation des familles"
          intro="La participation au Pôle couvre la formation sportive, le suivi scolaire et le suivi médical."
        />
        <div className="mt-10 max-w-xl rounded-2xl border-l-4 border-red bg-slate-50 p-7">
          <p className="font-display text-lg uppercase tracking-wide text-navy">
            {participation.title}
          </p>
          <p className="mt-2 font-display text-3xl text-red">
            {participation.price}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-navy/70">
            {participation.detail}
          </p>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
