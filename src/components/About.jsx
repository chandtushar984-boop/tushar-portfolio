import { ShieldCheck, Code2, Sparkles } from "lucide-react";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";

const pillars = [
  {
    icon: ShieldCheck,
    title: "Security-minded",
    text: "Studying how systems fail so I can help them hold up — from web app flaws to network-level weaknesses.",
  },
  {
    icon: Code2,
    title: "Builder at heart",
    text: "I learn best by shipping — scripts, tools, and small apps that force me to actually understand the concept.",
  },
  {
    icon: Sparkles,
    title: "In progress, on purpose",
    text: "I'd rather show real, current progress than a polished résumé of things I haven't actually done yet.",
  },
];

export default function About() {
  return (
    <section id="about" className="relative py-28 px-5 sm:px-8">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          eyebrow="About"
          title="Student → Learner → Builder → Future Security Professional"
          description="I'm currently pursuing a B.Tech with a focus on cybersecurity. I spend my time between coursework, self-directed labs, and small projects — trying to close the gap between knowing a concept and being able to use it."
        />

        <div className="mt-14 grid sm:grid-cols-3 gap-5">
          {pillars.map((p, i) => (
            <Reveal
              key={p.title}
              delay={i * 90}
              className="group relative rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]/60 p-6 transition-colors hover:border-[var(--color-signal-dim)]"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--color-signal)]/10 text-[var(--color-signal)]">
                <p.icon size={18} />
              </div>
              <h3 className="mt-4 font-[var(--font-display)] text-lg font-medium text-[var(--color-text)]">
                {p.title}
              </h3>
              <p className="mt-2 text-sm text-[var(--color-text-muted)] leading-relaxed">
                {p.text}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
