import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { projects } from "../config/profile";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";

const statusStyle = {
  Completed: "text-[var(--color-signal)] border-[var(--color-signal-dim)] bg-[var(--color-signal)]/10",
  "In Progress": "text-[var(--color-amber)] border-[var(--color-amber-dim)] bg-[var(--color-amber)]/10",
  "Learning Project": "text-[var(--color-text-muted)] border-[var(--color-border)] bg-[var(--color-surface-2)]",
};

function ProjectCard({ project, delay }) {
  return (
    <Reveal
      delay={delay}
      className="group flex flex-col rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]/60 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--color-signal-dim)] hover:shadow-[0_20px_40px_-24px_rgba(82,214,200,0.25)]"
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-[var(--font-display)] text-lg font-medium text-[var(--color-text)]">
          {project.name}
        </h3>
        <span
          className={`shrink-0 rounded-full border px-2.5 py-1 font-mono text-[10px] uppercase tracking-wide ${statusStyle[project.status]}`}
        >
          {project.status}
        </span>
      </div>

      <p className="mt-3 text-sm text-[var(--color-text-muted)] leading-relaxed flex-1">
        {project.description}
      </p>

      <div className="mt-5 flex flex-wrap gap-1.5">
        {project.tech.map((t) => (
          <span
            key={t}
            className="rounded-md border border-[var(--color-border)] bg-[var(--color-surface-2)] px-2 py-1 font-mono text-[11px] text-[var(--color-text-muted)]"
          >
            {t}
          </span>
        ))}
      </div>

      <div className="mt-6 flex items-center gap-4 border-t border-[var(--color-border-soft)] pt-4">
        <a
          href={project.github}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-signal)]"
        >
          <FaGithub size={14} /> Source
        </a>
        {project.demo && (
          <a
            href={project.demo}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-signal)]"
          >
            <ExternalLink size={14} /> Live demo
          </a>
        )}
      </div>
    </Reveal>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="relative py-28 px-5 sm:px-8 bg-[var(--color-bg-soft)]">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          eyebrow="Projects"
          title="Things I'm building"
          description="A mix of finished, in-progress, and learning-focused projects. Placeholders here will be swapped for real repos as they ship — see src/config/profile.js."
        />

        <div className="mt-12 grid sm:grid-cols-2 gap-5">
          {projects.map((p, i) => (
            <ProjectCard key={p.name} project={p} delay={i * 70} />
          ))}
        </div>
      </div>
    </section>
  );
}
