import { ArrowRight, Mail } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { profile, socials } from "../config/profile";
import photo from "../assets/tushar.jpeg";
import Reveal from "./ui/Reveal";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-screen flex items-center pt-28 pb-20 grid-field"
    >
      {/* soft vignette so the grid fades toward edges */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 20%, rgba(82,214,200,0.07), transparent 70%), linear-gradient(to bottom, transparent 60%, var(--color-bg) 100%)",
        }}
      />

      <div className="relative max-w-6xl mx-auto px-5 sm:px-8 w-full grid md:grid-cols-[1.15fr_0.85fr] gap-14 items-center">
        <div>
          <Reveal className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)]/60 px-3 py-1.5 font-mono text-xs text-[var(--color-text-muted)]">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--color-signal)] opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--color-signal)]" />
            </span>
            status: student &middot; learner &middot; builder
          </Reveal>

          <Reveal delay={80}>
            <h1 className="mt-6 font-[var(--font-display)] text-4xl sm:text-6xl font-semibold tracking-tight text-[var(--color-text)] leading-[1.05]">
              {profile.name}
            </h1>
          </Reveal>

          <Reveal delay={140}>
            <p className="mt-3 font-mono text-sm sm:text-base text-[var(--color-signal)]">
              {profile.role}
            </p>
          </Reveal>

          <Reveal delay={200}>
            <p className="mt-6 max-w-xl text-lg text-[var(--color-text-muted)] leading-relaxed">
              {profile.tagline}
            </p>
          </Reveal>

          <Reveal delay={260}>
            <p className="mt-4 max-w-xl text-[var(--color-text-dim)] leading-relaxed">
              {profile.summary}
            </p>
          </Reveal>

          <Reveal delay={340} className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-md bg-[var(--color-signal)] px-5 py-3 font-medium text-[#05100E] transition-transform hover:-translate-y-0.5"
            >
              View Projects
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href={socials.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-5 py-3 font-medium text-[var(--color-text)] transition-colors hover:border-[var(--color-signal-dim)] hover:text-[var(--color-signal)]"
            >
              <FaGithub size={16} />
              GitHub
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-md px-5 py-3 font-medium text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-text)]"
            >
              <Mail size={16} />
              Contact Me
            </a>
          </Reveal>
        </div>

        <Reveal delay={200} className="relative mx-auto md:mx-0">
          <div className="relative w-64 sm:w-80 aspect-[4/5] mx-auto">
            {/* corner brackets — technical framing, not a decoration cliché */}
            <span className="absolute -top-2 -left-2 h-6 w-6 border-t-2 border-l-2 border-[var(--color-signal)]/70" />
            <span className="absolute -bottom-2 -right-2 h-6 w-6 border-b-2 border-r-2 border-[var(--color-signal)]/70" />

            <div className="relative h-full w-full overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)]">
              <img
                src={photo}
                alt={`${profile.name}, cybersecurity student`}
                className="h-full w-full object-cover grayscale-[15%] contrast-[1.03]"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to top, rgba(11,15,20,0.55) 0%, transparent 35%), linear-gradient(160deg, rgba(82,214,200,0.10), transparent 45%)",
                }}
              />
            </div>

            <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 w-[88%]">
              <div className="glass rounded-lg px-4 py-2.5 font-mono text-[11px] text-[var(--color-text-muted)] flex items-center justify-between">
                <span>~/tushar</span>
                <span className="text-[var(--color-signal)]">
                  online<span className="caret">_</span>
                </span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
