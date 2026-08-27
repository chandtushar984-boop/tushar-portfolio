import { skills } from "../config/profile";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";

const categories = [...new Set(skills.map((s) => s.category))];

export default function Skills() {
  return (
    <section id="skills" className="relative py-28 px-5 sm:px-8 bg-[var(--color-bg-soft)]">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          eyebrow="Skills"
          title="What I actually know right now"
          description="Grouped by area, with an honest split between skills I'm comfortable using and ones I'm actively picking up."
        />

        <div className="mt-12 flex flex-wrap items-center gap-4 font-mono text-xs text-[var(--color-text-muted)]">
          <span className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[var(--color-signal)]" /> comfortable
          </span>
          <span className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[var(--color-amber)]" /> learning
          </span>
        </div>

        <div className="mt-8 space-y-10">
          {categories.map((cat, ci) => (
            <div key={cat}>
              <Reveal delay={ci * 60} className="font-mono text-xs uppercase tracking-[0.15em] text-[var(--color-text-dim)] mb-4">
                {cat}
              </Reveal>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                {skills
                  .filter((s) => s.category === cat)
                  .map((s, i) => (
                    <Reveal
                      key={s.name}
                      delay={ci * 60 + i * 40}
                      className="group relative overflow-hidden rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--color-signal-dim)]"
                    >
                      <div
                        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                        style={{
                          background:
                            s.status === "learning"
                              ? "radial-gradient(circle at 30% 20%, rgba(239,178,56,0.12), transparent 70%)"
                              : "radial-gradient(circle at 30% 20%, rgba(82,214,200,0.14), transparent 70%)",
                        }}
                      />
                      <div className="relative flex items-center justify-between gap-2">
                        <span className="text-sm text-[var(--color-text)]">{s.name}</span>
                        <span
                          className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                            s.status === "learning" ? "bg-[var(--color-amber)]" : "bg-[var(--color-signal)]"
                          }`}
                        />
                      </div>
                      {s.status === "learning" && (
                        <span className="relative mt-1 block font-mono text-[10px] text-[var(--color-amber)]">
                          learning
                        </span>
                      )}
                    </Reveal>
                  ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
