import { useEffect, useState } from "react";
import { Menu, X, Terminal } from "lucide-react";
import { nav, profile } from "../config/profile";

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? "glass shadow-[0_1px_0_0_rgba(255,255,255,0.04)]" : "bg-transparent"
      }`}
    >
      <nav className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
        <a
          href="#top"
          className="flex items-center gap-2 font-[var(--font-display)] font-semibold text-[var(--color-text)] tracking-tight"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-signal)]">
            <Terminal size={16} strokeWidth={2} />
          </span>
          <span className="hidden sm:inline">{profile.name}</span>
        </a>

        <ul className="hidden md:flex items-center gap-7 font-mono text-[13px] text-[var(--color-text-muted)]">
          {nav.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="relative transition-colors hover:text-[var(--color-text)] group"
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-[var(--color-signal)] transition-all duration-300 group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="hidden md:inline-flex items-center rounded-md border border-[var(--color-signal-dim)] bg-[var(--color-signal)]/10 px-4 py-2 font-mono text-xs text-[var(--color-signal)] transition-colors hover:bg-[var(--color-signal)]/20"
        >
          Get in touch
        </a>

        <button
          className="md:hidden text-[var(--color-text)]"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {open && (
        <div className="md:hidden glass border-t border-[var(--color-border)]">
          <ul className="flex flex-col px-5 py-4 gap-1 font-mono text-sm">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block py-2.5 text-[var(--color-text-muted)] hover:text-[var(--color-signal)] transition-colors"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
