import { currentlyExploring } from "../config/profile";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";

export default function CurrentlyExploring() {
  return (
    <section id="exploring" className="relative py-28 px-5 sm:px-8">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          eyebrow="Right now"
          title="Currently Exploring"
          description="This list changes as I go — it's less a fixed syllabus and more a live log of where my attention is this semester."
        />

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {currentlyExploring.map((item, i) => (
            <Reveal
              key={item.title}
              delay={i * 50}
              className="group relative rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]/50 p-5 transition-colors hover:border-[var(--color-signal-dim)]"
            >
              <div className="flex items-start gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-signal)] animate-pulse" />
                <div>
                  <h3 className="font-[var(--font-display)] text-[15px] font-medium text-[var(--color-text)] leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-[var(--color-text-muted)] leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
