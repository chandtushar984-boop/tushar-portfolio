import { goals } from "../config/profile";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";

export default function Goals() {
  return (
    <section id="goals" className="relative py-28 px-5 sm:px-8 bg-[var(--color-bg-soft)]">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          eyebrow="Where I'm headed"
          title="Future Goals"
          description="A working list I revisit and revise, not a fixed script. Each item is something concrete I'm moving toward — not a slogan."
        />

        <div className="mt-12 grid sm:grid-cols-2 gap-x-10 gap-y-1">
          {goals.map((g, i) => (
            <Reveal
              key={g.text}
              delay={i * 40}
              className="flex items-start gap-4 py-4 border-b border-[var(--color-border-soft)]"
            >
              <span className="font-mono text-xs text-[var(--color-signal)] pt-0.5 shrink-0 w-6">
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="text-sm sm:text-[15px] text-[var(--color-text-muted)] leading-relaxed">
                {g.text}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
