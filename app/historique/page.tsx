import type { Metadata } from "next";
import Image from "next/image";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { PROMOS } from "@/lib/content";

export const metadata: Metadata = {
  title: "Historique",
  description:
    "L'histoire du Pôle Espoirs Rugby à XIII Provence depuis 2006 : les promotions successives de jeunes athlètes formées par la structure.",
};

const FIGURES = [
  { value: "2006", label: "Création du Pôle Espoirs" },
  { value: "20", label: "Promotions formées" },
  { value: "2026", label: "Nouvelle ère à Apt" },
];

export default function HistoriquePage() {
  return (
    <>
      <PageHero
        eyebrow="Depuis 2006"
        title="L'histoire du Pôle"
        intro="Depuis sa création, le Pôle Espoirs Rugby à XIII Provence a formé promotion après promotion les jeunes talents de la région. Retour sur celles et ceux qui ont fait son histoire."
        image="/images/poster-hero.jpg"
      />

      {/* CHIFFRES CLÉS */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid gap-4 sm:grid-cols-3">
          {FIGURES.map((f) => (
            <div
              key={f.label}
              className="rounded-2xl border border-navy/10 bg-slate-50 p-7 text-center"
            >
              <p className="font-display text-5xl text-red">{f.value}</p>
              <p className="mt-2 text-sm font-semibold text-navy/70">
                {f.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* FRISE DES PROMOTIONS */}
      <section className="bg-slate-50">
        <div className="mx-auto max-w-5xl px-4 py-20 sm:px-6">
          <SectionHeading
            eyebrow="Les promotions"
            title="La frise des promotions"
            intro="Saison après saison, une nouvelle génération d'athlètes rejoint le Pôle. Faites défiler le fil du temps."
          />

          <div className="relative mt-16">
            {/* Ligne verticale */}
            <div className="absolute bottom-0 left-[19px] top-0 w-0.5 bg-gradient-to-b from-red via-navy/25 to-transparent lg:left-1/2 lg:-translate-x-1/2" />

            <ol className="space-y-12 lg:space-y-20">
              {PROMOS.map((p, i) => {
                const reverse = i % 2 === 1;
                return (
                  <li key={p.season} className="relative">
                    {/* Nœud */}
                    <span className="absolute left-[19px] top-1.5 z-10 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full bg-red shadow-md ring-4 ring-slate-50 lg:left-1/2">
                      <span className="h-3 w-3 rounded-full bg-white" />
                    </span>

                    <div
                      className={`lg:flex lg:items-center lg:gap-14 ${
                        reverse ? "lg:flex-row-reverse" : ""
                      }`}
                    >
                      {/* Bloc année */}
                      <div
                        className={`pl-14 lg:w-1/2 lg:pl-0 ${
                          reverse ? "lg:text-left" : "lg:text-right"
                        }`}
                      >
                        <p className="font-display text-5xl leading-none tracking-wide text-navy sm:text-6xl">
                          {p.season}
                        </p>
                        <p className="mt-3 font-display text-sm uppercase tracking-[0.2em] text-red">
                          Promotion du Pôle
                        </p>
                        <p className="mt-1 text-sm text-navy/55">
                          Espoirs Rugby à XIII Provence
                        </p>
                      </div>

                      {/* Photo */}
                      <div className="mt-5 pl-14 lg:mt-0 lg:w-1/2 lg:pl-0">
                        <figure className="group overflow-hidden rounded-2xl border border-navy/10 bg-white shadow-lg">
                          <Image
                            src={p.img}
                            alt={`Promotion ${p.season} du Pôle Espoirs Rugby à XIII Provence`}
                            width={p.w}
                            height={p.h}
                            sizes="(min-width: 1024px) 42vw, 100vw"
                            className="w-full transition-transform duration-500 group-hover:scale-[1.03]"
                          />
                        </figure>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>

          <p className="mt-14 text-center text-sm text-navy/55">
            Frise en cours de complétion — les promotions les plus récentes
            seront ajoutées prochainement.
          </p>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
