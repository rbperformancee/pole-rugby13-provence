import Image from "next/image";
import { PARTNERS } from "@/lib/content";

/** Bandeau des partenaires institutionnels — logos sur fond navy. */
export function PartnersStrip() {
  return (
    <section className="bg-navy-deep">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <p className="text-center font-display text-sm uppercase tracking-[0.22em] text-white/55">
          Ils soutiennent le Pôle
        </p>
        <div className="mt-9 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {PARTNERS.map((p) => (
            <div
              key={p.name}
              className="flex h-24 items-center justify-center rounded-xl bg-white/5 px-4 ring-1 ring-white/10"
            >
              <Image
                src={p.logo}
                alt={p.name}
                width={p.w}
                height={p.h}
                className="max-h-16 w-auto object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
