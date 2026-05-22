/** Titre de section homogène : sur-titre rouge + grand titre Anton. */
export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  light = false,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  align?: "left" | "center";
  light?: boolean;
}) {
  return (
    <div
      className={`max-w-2xl ${align === "center" ? "mx-auto text-center" : ""}`}
    >
      {eyebrow && (
        <p className="font-display text-sm uppercase tracking-[0.22em] text-red">
          {eyebrow}
        </p>
      )}
      <h2
        className={`mt-2 font-display text-3xl uppercase leading-tight tracking-wide sm:text-4xl ${
          light ? "text-white" : "text-navy"
        }`}
      >
        {title}
      </h2>
      {intro && (
        <p
          className={`mt-4 text-base leading-relaxed ${
            light ? "text-white/75" : "text-navy/70"
          }`}
        >
          {intro}
        </p>
      )}
    </div>
  );
}
