import type { Metadata } from "next";
import Image from "next/image";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { CONTACT, FACILITIES, PARCOURS, SITE, STAFF } from "@/lib/content";

export const metadata: Metadata = {
  title: "Le Pôle",
  description:
    "Le Pôle Espoirs Rugby à XIII Provence : triple projet, parcours de performance régional, équipe encadrante et installations regroupées à Apt.",
};

const TRIPLE_PROJET = [
  {
    k: "Projet sportif",
    v: "Un encadrement de spécialistes et un volume d'entraînement adapté au haut niveau.",
  },
  {
    k: "Projet scolaire",
    v: "Un suivi rapproché au lycée Charles de Gaulle d'Apt pour réussir ses examens.",
  },
  {
    k: "Projet de vie",
    v: "Apprendre à vivre en groupe, gagner en autonomie et s'épanouir personnellement.",
  },
];

export default function LePolePage() {
  return (
    <>
      <PageHero
        eyebrow={`Le Pôle ${SITE.season}`}
        title="Une structure d'entraînement vers le haut niveau"
        intro="Labellisé FFR XIII depuis 2006, le Pôle Espoirs offre aux jeunes les conditions optimales pour réussir sportivement et scolairement. On parle de triple projet : projet sportif, projet scolaire et projet de vie."
        image="/images/equipe.jpg"
      />

      {/* TRIPLE PROJET */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <SectionHeading
          eyebrow="Le triple projet"
          title="Réussir sur tous les terrains"
        />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {TRIPLE_PROJET.map((c) => (
            <div
              key={c.k}
              className="rounded-2xl border border-navy/10 bg-white p-6 shadow-sm"
            >
              <p className="font-display text-xl uppercase tracking-wide text-navy">
                {c.k}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-navy/70">{c.v}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PARCOURS DE PERFORMANCE */}
      <section className="bg-navy text-white">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <SectionHeading
            eyebrow="Parcours de performance régional"
            title="Du club à l'équipe de France"
            intro="Le Pôle s'inscrit dans le parcours de performance de la FFR XIII : chaque étape rapproche le joueur de l'élite."
            light
          />
          <ol className="mt-12 grid gap-4 md:grid-cols-4">
            {PARCOURS.map((step, i) => (
              <li
                key={step.title}
                className="rounded-2xl border border-white/15 bg-white/5 p-6"
              >
                <span className="font-display text-3xl text-blue-light">
                  0{i + 1}
                </span>
                <p className="mt-2 font-display text-lg uppercase tracking-wide">
                  {step.title}
                </p>
                <p className="mt-2 text-sm text-white/70">{step.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* INSTALLATIONS APT */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <SectionHeading
          eyebrow="Rentrée 2026 — Nouveauté"
          title="Tout le Pôle réuni sur un même lieu, à Apt"
          intro="Le Pôle est délocalisé au lycée Charles de Gaulle d'Apt : établissement scolaire, internat et installations sportives sont désormais regroupés sur un seul site."
        />

        <figure className="mt-12 overflow-hidden rounded-2xl border border-navy/10 shadow-sm">
          <video
            controls
            preload="none"
            poster="/images/poster-tour.jpg"
            className="aspect-video w-full bg-navy"
          >
            <source src="/videos/apt-tour.mp4" type="video/mp4" />
          </video>
          <figcaption className="bg-navy px-4 py-3 text-sm font-semibold text-white/80">
            Vue aérienne du site du Pôle, à Apt
          </figcaption>
        </figure>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {[
            {
              src: "/images/lycee.jpg",
              w: 1433,
              h: 724,
              cap: "Le lycée Charles de Gaulle, refait à neuf",
            },
            {
              src: "/images/internat-chambre.jpg",
              w: 768,
              h: 512,
              cap: "L'internat entièrement rénové",
            },
            {
              src: "/images/terrain.jpg",
              w: 791,
              h: 364,
              cap: "Le terrain de rugby ré-engazonné",
            },
          ].map((p) => (
            <figure
              key={p.src}
              className="overflow-hidden rounded-2xl border border-navy/10 bg-white shadow-sm"
            >
              <Image
                src={p.src}
                alt={p.cap}
                width={p.w}
                height={p.h}
                sizes="(min-width: 640px) 33vw, 100vw"
                className="aspect-[4/3] w-full object-cover"
              />
              <figcaption className="px-4 py-3 text-sm font-semibold text-navy/75">
                {p.cap}
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FACILITIES.map((f) => (
            <div
              key={f.name}
              className="rounded-2xl border border-navy/10 bg-slate-50 p-6"
            >
              <p className="font-display text-lg uppercase tracking-wide text-navy">
                {f.name}
              </p>
              <p className="mt-1.5 text-sm text-navy/65">{f.detail}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 text-sm text-navy/60">
          {CONTACT.lycee} — {CONTACT.address}
        </p>
      </section>

      {/* ÉQUIPE ENCADRANTE */}
      <section className="bg-slate-50">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <SectionHeading
            eyebrow={`Le Pôle ${SITE.season}`}
            title="L'équipe encadrante"
            intro="Un encadrement permanent au service des athlètes : direction, entraînement, intervenants spécialisés et staff médical."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {STAFF.map((person) => (
              <div
                key={person.name}
                className="flex items-center gap-4 rounded-2xl border border-navy/10 bg-white p-5 shadow-sm"
              >
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-navy font-display text-xl text-white">
                  {person.initials}
                </span>
                <div>
                  <p className="font-semibold text-navy">{person.name}</p>
                  <p className="text-sm text-navy/65">{person.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
