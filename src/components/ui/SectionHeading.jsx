import Reveal from "./Reveal";

export default function SectionHeading({ eyebrow, title, description, align = "left" }) {
  const alignClass = align === "center" ? "text-center items-center mx-auto" : "text-left items-start";
  return (
    <Reveal className={`flex flex-col gap-4 ${alignClass}`}>
      {eyebrow && (
        <span className="font-mono text-xs tracking-[0.2em] uppercase text-[var(--color-signal)] flex items-center gap-2">
          <span className="h-px w-6 bg-[var(--color-signal)]" />
          {eyebrow}
        </span>
      )}
      <h2 className="font-[var(--font-display)] text-3xl sm:text-4xl font-semibold text-[var(--color-text)] tracking-tight">
        {title}
      </h2>
      {description && (
        <p className={`text-[var(--color-text-muted)] leading-relaxed max-w-2xl ${align === "center" ? "mx-auto" : ""}`}>
          {description}
        </p>
      )}
    </Reveal>
  );
}
