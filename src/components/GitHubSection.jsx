import { GitBranch, Star, GitPullRequest } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { socials } from "../config/profile";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";

const stats = [
  { icon: GitBranch, label: "Public repos", value: "—" },
  { icon: Star, label: "Stars earned", value: "—" },
  { icon: GitPullRequest, label: "Contributions", value: "—" },
];

export default function GitHubSection() {
  return (
    <section id="github" className="relative py-28 px-5 sm:px-8">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          eyebrow="Open source"
          title="GitHub & Open Source"
          description="This section is wired for real GitHub data — swap the placeholder URL in src/config/profile.js and connect an API/widget of your choice when ready."
        />

        <Reveal delay={80} className="mt-12 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)]/60 overflow-hidden">
          <div className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 border-b border-[var(--color-border-soft)]">
            <div className="flex items-center gap-4">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--color-signal)]/10 text-[var(--color-signal)]">
                <FaGithub size={22} />
              </span>
              <div>
                <p className="font-[var(--font-display)] text-lg font-medium text-[var(--color-text)]">
                  github.com/your-username
                </p>
                <p className="text-sm text-[var(--color-text-dim)]">chandtushar984-boop</p>
              </div>
            </div>
            <a
              href={socials.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-[var(--color-border)] px-4 py-2.5 font-mono text-xs text-[var(--color-text)] transition-colors hover:border-[var(--color-signal-dim)] hover:text-[var(--color-signal)] shrink-0"
            >
              Visit profile
            </a>
          </div>

          <div className="grid grid-cols-3 divide-x divide-[var(--color-border-soft)]">
            {stats.map((s) => (
              <div key={s.label} className="p-6 text-center">
                <s.icon size={16} className="mx-auto text-[var(--color-signal)]" />
                <p className="mt-2 font-[var(--font-display)] text-2xl font-semibold text-[var(--color-text)]">
                  {s.value}
                </p>
                <p className="mt-1 font-mono text-[11px] text-[var(--color-text-dim)] uppercase tracking-wide">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal
          delay={140}
          className="mt-6 rounded-xl border border-dashed border-[var(--color-border)] p-6 text-sm text-[var(--color-text-dim)] leading-relaxed"
        >
          Contribution graph and repository cards will populate here once connected to a live
          source — this keeps the section honest until there's real activity to show.
        </Reveal>
      </div>
    </section>
  );
}
