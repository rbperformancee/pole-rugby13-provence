import type { Metadata } from "next";
import { Anton, Inter, Caveat } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { SITE } from "@/lib/content";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
  display: "swap",
});

const description =
  "Pôle Espoirs Rugby à XIII Provence : structure d'entraînement pour jeunes athlètes à Apt. Formation sportive, accompagnement scolaire et suivi médical. Candidatures 2026/2027 ouvertes.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} — ${SITE.season}`,
    template: `%s — ${SITE.shortName}`,
  },
  description,
  keywords: [
    "rugby à XIII",
    "pôle espoirs",
    "Provence",
    "Apt",
    "FFR XIII",
    "centre de formation",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: SITE.url,
    siteName: SITE.name,
    title: `${SITE.name} — ${SITE.season}`,
    description,
    images: [
      {
        url: "/images/og.jpg",
        width: 1200,
        height: 630,
        alt: SITE.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} — ${SITE.season}`,
    description,
    images: ["/images/og.jpg"],
  },
};

/**
 * Purge tout service worker fantôme laissé par un autre projet sur
 * localhost:3000 (cause de cache périmé / erreurs d'hydratation).
 * S'exécute dès le chargement, recharge l'onglet une seule fois.
 */
const SW_CLEANUP = `(function(){try{if(!('serviceWorker' in navigator))return;navigator.serviceWorker.getRegistrations().then(function(regs){if(!regs.length)return;Promise.all(regs.map(function(r){return r.unregister()})).then(function(){return window.caches?caches.keys():[]}).then(function(keys){return Promise.all((keys||[]).map(function(k){return caches.delete(k)}))}).then(function(){if(!sessionStorage.getItem('__sw_cleaned')){sessionStorage.setItem('__sw_cleaned','1');location.reload()}})})}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${inter.variable} ${anton.variable} ${caveat.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: SW_CLEANUP }} />
      </head>
      <body className="flex min-h-full flex-col bg-white">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
