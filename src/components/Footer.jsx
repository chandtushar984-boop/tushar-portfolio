import { Mail, Terminal, ArrowUp } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { profile, socials, nav } from "../config/profile";

export default function Footer() {
  return (
    <footer className="relative border-t border-[var(--color-border-soft)] px-5 sm:px-8 py-12">
      <div className="max-w-6xl mx-auto flex flex-col gap-10 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <a href="#top" className="flex items-center gap-2 font-[var(--font-display)] font-semibold text-[var(--color-text)]">
            <span className="flex h-8 w-8 items-center justify-center rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-signal)]">
              <Terminal size={16} />
            </span>
            {profile.name}
          </a>
          <p className="mt-3 max-w-xs text-sm text-[var(--color-text-dim)] leading-relaxed">
            {profile.role} — documenting the path from student to security professional.
          </p>
          <div className="mt-5 flex items-center gap-3">
            <a href={socials.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="flex h-9 w-9 items-center justify-center rounded-md border border-[var(--color-border)] text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-signal)] hover:border-[var(--color-signal-dim)]">
              <FaGithub size={15} />
            </a>
            <a href={socials.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="flex h-9 w-9 items-center justify-center rounded-md border border-[var(--color-border)] text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-signal)] hover:border-[var(--color-signal-dim)]">
              <FaLinkedin size={15} />
            </a>
            <a href={`mailto:${socials.email}`} aria-label="Email" className="flex h-9 w-9 items-center justify-center rounded-md border border-[var(--color-border)] text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-signal)] hover:border-[var(--color-signal-dim)]">
              <Mail size={15} />
            </a>
          </div>
        </div>

        <nav className="grid grid-cols-2 gap-x-10 gap-y-2 font-mono text-xs text-[var(--color-text-muted)]">
          {nav.map((item) => (
            <a key={item.href} href={item.href} className="transition-colors hover:text-[var(--color-signal)]">
              {item.label}
            </a>
          ))}
        </nav>
      </div>

      <div className="max-w-6xl mx-auto mt-10 pt-6 border-t border-[var(--color-border-soft)] flex flex-col-reverse sm:flex-row items-center justify-between gap-4">
        <p className="font-mono text-[11px] text-[var(--color-text-dim)]">
          © {new Date().getFullYear()} {profile.name}. Built with React &amp; Vite.
        </p>
        <a
          href="#top"
          className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-signal)]"
        >
          Back to top <ArrowUp size={12} />
        </a>
      </div>
    </footer>
  );
}
