import Image from "next/image";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { PartnersStrip } from "@/components/PartnersStrip";
import { SectionHeading } from "@/components/SectionHeading";
import { SITE } from "@/lib/content";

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

const EXPLORER = [
  {
    href: "/le-pole",
    label: "Le Pôle",
    desc: "Triple projet, parcours de performance, équipe encadrante et nouvelles installations d'Apt.",
  },
  {
    href: "/formation",
    label: "Formation",
    desc: "Les trois piliers de l'encadrement et le planning hebdomadaire des entraînements.",
  },
  {
    href: "/scolarite",
    label: "Scolarité & Internat",
    desc: "Les filières du lycée Charles de Gaulle et la vie quotidienne à l'internat.",
  },
  {
    href: "/candidature",
    label: "Candidature",
    desc: "Dates clés, étapes du recrutement et accès au portail de la FFR XIII.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* ---------- HERO ---------- */}
      <section className="relative overflow-hidden bg-navy-deep text-white">
        <video
          autoPlay
          muted
          loop
          playsInline
          poster="/images/poster-hero.jpg"
          className="absolute inset-0 h-full w-full object-cover"
        >
          <source src="/videos/apt-hero.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-r from-navy-deep/95 via-navy-deep/65 to-navy-deep/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/80 via-transparent to-navy-deep/30" />
        <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
          <div className="flex flex-wrap gap-2">
            {["Depuis 2006", "Délocalisé à Apt", "Ouvert aux filles"].map(
              (b) => (
                <span
                  key={b}
                  className="rounded-full border border-white/20 bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white/80"
                >
                  {b}
                </span>
              ),
            )}
          </div>

          <h1 className="mt-6 max-w-3xl font-display text-5xl uppercase leading-[0.95] tracking-wide sm:text-7xl">
            Pôle Espoirs
            <span className="text-blue-light"> Rugby à XIII</span>
            <br />
            Provence
          </h1>

          <p className="mt-5 max-w-xl text-lg text-white/75">
            La structure qui forme les jeunes talents du rugby à XIII en
            Provence — réussite sportive et scolaire réunies sous un même toit.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="/candidature"
              className="rounded-full bg-red px-7 py-3.5 text-sm font-bold uppercase tracking-wide text-white shadow-lg transition hover:bg-red/90"
            >
              Déposer ma candidature
            </Link>
            <Link
              href="/le-pole"
              className="rounded-full border border-white/25 px-7 py-3.5 text-sm font-bold uppercase tracking-wide text-white transition hover:bg-white/10"
            >
              Découvrir le Pôle
            </Link>
          </div>

          <div className="mt-10 flex items-center gap-4">
            <div className="h-16 w-16 shrink-0 overflow-hidden rounded-full bg-blue ring-2 ring-blue-light">
              <Image
                src="/images/benjamin-garcia.png"
                alt="Benjamin Garcia"
                width={414}
                height={447}
                className="h-full w-full object-cover object-top"
              />
            </div>
            <div>
              <p className="font-script text-2xl leading-tight text-blue-light">
                Parrainé par
              </p>
              <p className="font-display text-lg uppercase tracking-wide">
                {SITE.sponsor}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- LE TRIPLE PROJET ---------- */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:items-start">
          <div>
            <SectionHeading
              eyebrow={`Le Pôle ${SITE.season}`}
              title="Un triple projet pour chaque athlète"
              intro="Le Pôle Espoirs offre aux jeunes les conditions optimales pour réussir à la fois sur le plan sportif et scolaire, tout en s'épanouissant personnellement."
            />
            <div className="mt-8 grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
              {TRIPLE_PROJET.map((c) => (
                <div
                  key={c.k}
                  className="rounded-2xl border border-navy/10 bg-white p-6 shadow-sm"
                >
                  <p className="font-display text-xl uppercase tracking-wide text-navy">
                    {c.k}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-navy/70">
                    {c.v}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <figure className="mx-auto w-full max-w-sm overflow-hidden rounded-2xl border border-navy/10 shadow-sm lg:max-w-none">
            <video
              controls
              preload="none"
              poster="/images/poster-presentation.jpg"
              className="aspect-[9/16] w-full bg-navy"
            >
              <source src="/videos/presentation-pole.mp4" type="video/mp4" />
            </video>
            <figcaption className="bg-navy px-4 py-3 text-sm font-semibold text-white/80">
              Florian Chautard, responsable du Pôle, présente la structure
            </figcaption>
          </figure>
        </div>
      </section>

      {/* ---------- EXPLORER ---------- */}
      <section className="bg-slate-50">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <SectionHeading
            eyebrow="Naviguer"
            title="Explorer le Pôle"
            intro="Chaque thème a sa page dédiée. Choisissez une rubrique pour aller à l'essentiel."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {EXPLORER.map((card, i) => (
              <Link
                key={card.href}
                href={card.href}
                className="group flex flex-col rounded-2xl border border-navy/10 bg-white p-7 shadow-sm transition hover:-translate-y-0.5 hover:border-blue/40 hover:shadow-md"
              >
                <span className="font-display text-3xl text-blue-light/70">
                  0{i + 1}
                </span>
                <p className="mt-3 font-display text-2xl uppercase tracking-wide text-navy">
                  {card.label}
                </p>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-navy/70">
                  {card.desc}
                </p>
                <span className="mt-5 text-sm font-bold uppercase tracking-wide text-red transition group-hover:translate-x-1">
                  Découvrir →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- NOUVEAUTÉ 2026 ---------- */}
      <section className="bg-blue text-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-16 sm:px-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-xl">
            <p className="font-display text-sm uppercase tracking-[0.22em] text-white/70">
              Rentrée 2026 — Nouveauté
            </p>
            <h2 className="mt-2 font-display text-3xl uppercase tracking-wide sm:text-4xl">
              Tout le Pôle réuni à Apt
            </h2>
            <p className="mt-3 text-white/80">
              Lycée, internat et installations sportives regroupés sur un seul
              site, au lycée Charles de Gaulle entièrement refait à neuf.
            </p>
          </div>
          <Link
            href="/le-pole"
            className="shrink-0 rounded-full bg-white px-7 py-3.5 text-sm font-bold uppercase tracking-wide text-navy transition hover:bg-white/90"
          >
            Voir les installations
          </Link>
        </div>
      </section>

      <CtaBand />
      <PartnersStrip />
    </>
  );
}
