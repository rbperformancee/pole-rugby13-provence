"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Logo } from "./Logo";
import { NAV } from "@/lib/content";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-navy/10 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Logo />

        {/* Navigation bureau */}
        <nav className="hidden items-center gap-1 lg:flex">
          {NAV.map((item) => {
            const isCta = item.href === "/candidature";
            const active = pathname === item.href;
            if (isCta) {
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className="ml-2 rounded-full bg-red px-5 py-2 text-sm font-bold uppercase tracking-wide text-white transition hover:bg-red/90"
                >
                  {item.label}
                </Link>
              );
            }
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={
                  active
                    ? "rounded-full bg-navy/5 px-3 py-2 text-sm font-bold text-navy"
                    : "rounded-full px-3 py-2 text-sm font-semibold text-navy/70 transition hover:bg-navy/5 hover:text-navy"
                }
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Bouton menu mobile */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label="Ouvrir le menu"
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-navy/15 text-navy lg:hidden"
        >
          <span className="text-xl leading-none">{open ? "✕" : "☰"}</span>
        </button>
      </div>

      {/* Navigation mobile */}
      {open && (
        <nav className="border-t border-navy/10 bg-white px-4 pb-4 pt-2 lg:hidden">
          {NAV.map((item) => {
            const isCta = item.href === "/candidature";
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                aria-current={active ? "page" : undefined}
                className={
                  isCta
                    ? "mt-2 block rounded-lg bg-red px-4 py-3 text-center text-sm font-bold uppercase tracking-wide text-white"
                    : active
                      ? "block rounded-lg bg-navy/5 px-4 py-3 text-sm font-bold text-navy"
                      : "block rounded-lg px-4 py-3 text-sm font-semibold text-navy/70 hover:bg-navy/5"
                }
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      )}
    </header>
  );
}
