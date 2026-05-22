import type { Metadata } from "next";
import Image from "next/image";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { FILIERES, INTERNAT_DAY, SITE, TARIFS } from "@/lib/content";

export const metadata: Metadata = {
  title: "Scolarité & Internat",
  description:
    "Scolarité et internat du Pôle Espoirs Rugby à XIII Provence : filières du lycée Charles de Gaulle d'Apt, tarif de l'internat et journée type.",
};

export default function ScolaritePage() {
  const internat = TARIFS[1];

  return (
    <>
      <PageHero
        eyebrow="Scolarité & Internat"
        title="La réussite scolaire au cœur du projet"
        intro="Au lycée Charles de Gaulle d'Apt, refait à neuf, les athlètes suivent une scolarité complète. Fin des cours à 17 h, pas de cours le mercredi après-midi ni le samedi : un emploi du temps pensé pour le sport."
        image="/images/lycee.jpg"
      />

      {/* FILIÈRES */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <SectionHeading
          eyebrow="Lycée Charles de Gaulle"
          title="Les filières proposées"
          intro="Une large offre de formations, de la voie générale aux CAP, pour que chaque athlète trouve sa voie."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {FILIERES.map((fil) => (
            <div
              key={fil.level}
              className="rounded-2xl border border-navy/10 bg-white p-6 shadow-sm"
            >
              <p className="font-display text-xl uppercase tracking-wide text-navy">
                {fil.level}
              </p>
              <ul className="mt-4 space-y-2">
                {fil.items.map((item) => (
                  <li key={item} className="flex gap-2.5 text-sm text-navy/80">
                    <span aria-hidden className="mt-1 text-red">
                      ▸
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <a
          href={SITE.lyceeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-blue hover:text-navy"
        >
          Voir le site du lycée Charles de Gaulle →
        </a>
      </section>

      {/* INTERNAT */}
      <section className="bg-navy text-white">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              {
                src: "/images/internat-chambre.jpg",
                w: 768,
                h: 512,
                cap: "Une chambre de l'internat rénové",
              },
              {
                src: "/images/internat-couloir.jpg",
                w: 504,
                h: 438,
                cap: "Les espaces de vie communs",
              },
            ].map((p) => (
              <figure
                key={p.src}
                className="overflow-hidden rounded-2xl border border-white/15"
              >
                <Image
                  src={p.src}
                  alt={p.cap}
                  width={p.w}
                  height={p.h}
                  sizes="(min-width: 640px) 50vw, 100vw"
                  className="aspect-[16/10] w-full object-cover"
                />
                <figcaption className="bg-white/5 px-4 py-3 text-sm text-white/75">
                  {p.cap}
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="mt-14 grid gap-12 lg:grid-cols-2">
            <div>
              <SectionHeading
                eyebrow="Vie à l'internat"
                title="Apprendre à vivre en groupe"
                intro="L'internat, entièrement rénové, accueille les athlètes du Pôle dans un cadre structuré qui combine encadrement, repos et travail scolaire."
                light
              />
            <div className="mt-8 rounded-2xl border border-white/15 bg-white/5 p-6">
              <p className="font-display text-sm uppercase tracking-[0.2em] text-blue-light">
                {internat.title} — combien ça coûte ?
              </p>
              <p className="mt-2 font-display text-4xl">{internat.price}</p>
              <p className="mt-1 text-sm text-white/70">{internat.detail}</p>
            </div>
          </div>

          <div>
            <p className="font-display text-lg uppercase tracking-wide text-blue-light">
              Journée type (hors mercredi)
            </p>
            <ul className="mt-5 space-y-1">
              {INTERNAT_DAY.map((slot) => (
                <li
                  key={slot.time}
                  className="flex items-baseline gap-4 border-b border-white/10 py-2.5 text-sm last:border-0"
                >
                  <span className="w-32 shrink-0 font-semibold text-blue-light">
                    {slot.time}
                  </span>
                  <span className="text-white/80">{slot.label}</span>
                </li>
              ))}
            </ul>
          </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
