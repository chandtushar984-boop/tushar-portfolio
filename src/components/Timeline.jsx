import { timeline } from "../config/profile";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";

export default function Timeline() {
  return (
    <section id="journey" className="relative py-28 px-5 sm:px-8">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          eyebrow="Roadmap"
          title="Cybersecurity Journey"
          description="This is my learning path, not a claim of mastery at every stage. Stages in progress overlap — security learning rarely moves in a straight line."
        />

        <div className="mt-16 relative">
          {/* connecting line */}
          <div className="absolute left-[15px] sm:left-1/2 top-0 bottom-0 w-px bg-[var(--color-border)] sm:-translate-x-1/2" />

          <ol className="space-y-8 sm:space-y-0">
            {timeline.map((stage, i) => {
              const isLeft = i % 2 === 0;
              const active = stage.status === "in-progress";
              return (
                <li key={stage.stage} className="relative sm:grid sm:grid-cols-2 sm:gap-x-10 sm:py-6">
                  {/* node */}
                  <span
                    className={`absolute left-[15px] sm:left-1/2 top-1 sm:top-1/2 -translate-x-1/2 sm:-translate-y-1/2 z-10 flex h-[30px] w-[30px] items-center justify-center rounded-full border-2 ${
                      active
                        ? "border-[var(--color-signal)] bg-[var(--color-bg)]"
                        : "border-[var(--color-border)] bg-[var(--color-bg)]"
                    }`}
                  >
                    <span
                      className={`h-2.5 w-2.5 rounded-full ${
                        active ? "bg-[var(--color-signal)] animate-pulse" : "bg-[var(--color-text-dim)]"
                      }`}
                    />
                  </span>

                  <Reveal
                    delay={i * 60}
                    className={`pl-12 sm:pl-0 ${
                      isLeft ? "sm:col-start-1 sm:text-right sm:pr-14" : "sm:col-start-2 sm:pl-14"
                    }`}
                  >
                    <div
                      className={`inline-flex flex-col rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]/60 p-5 max-w-md ${
                        isLeft ? "sm:items-end" : "sm:items-start"
                      }`}
                    >
                      <span
                        className={`font-mono text-[10px] uppercase tracking-wide px-2 py-0.5 rounded-full border mb-2 ${
                          active
                            ? "text-[var(--color-signal)] border-[var(--color-signal-dim)] bg-[var(--color-signal)]/10"
                            : "text-[var(--color-text-dim)] border-[var(--color-border)]"
                        }`}
                      >
                        {active ? "in progress" : "upcoming"}
                      </span>
                      <h3 className="font-[var(--font-display)] text-lg font-medium text-[var(--color-text)]">
                        {stage.stage}
                      </h3>
                      <p className="mt-1.5 text-sm text-[var(--color-text-muted)] leading-relaxed">
                        {stage.detail}
                      </p>
                    </div>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
