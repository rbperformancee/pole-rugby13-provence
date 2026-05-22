import Image from "next/image";
import Link from "next/link";

/** Logo officiel du Pôle, utilisé dans l'en-tête. */
export function Logo() {
  return (
    <Link
      href="/"
      className="flex items-center transition-transform hover:scale-[1.03]"
      aria-label="Accueil — Pôle Espoirs Rugby à XIII Provence"
    >
      <Image
        src="/images/logo-pole.png"
        alt="Pôle Espoirs Rugby à XIII Provence"
        width={640}
        height={608}
        priority
        className="h-12 w-auto sm:h-13"
      />
    </Link>
  );
}
