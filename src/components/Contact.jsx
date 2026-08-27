import { Mail, ArrowUpRight } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { socials } from "../config/profile";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";

const channels = [
  { icon: Mail, label: "Email", value: socials.email, href: `mailto:${socials.email}` },
  { icon: FaGithub, label: "GitHub", value: socials.github.replace("https://", ""), href: socials.github },
  { icon: FaLinkedin, label: "LinkedIn", value: socials.linkedin.replace("https://", ""), href: socials.linkedin },
];

export default function Contact() {
  return (
    <section id="contact" className="relative py-28 px-5 sm:px-8 bg-[var(--color-bg-soft)]">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          align="center"
          eyebrow="Contact"
          title="Let's talk"
          description="Open to internships, collaboration on open-source or security projects, and conversations with anyone further along this path."
        />

        <div className="mt-14 grid sm:grid-cols-3 gap-5 max-w-3xl mx-auto">
          {channels.map((c, i) => (
            <Reveal key={c.label} delay={i * 80}>
              <a
                href={c.href}
                target={c.label === "Email" ? undefined : "_blank"}
                rel="noreferrer"
                className="group flex flex-col items-center gap-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]/60 p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-[var(--color-signal-dim)]"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--color-signal)]/10 text-[var(--color-signal)] transition-transform group-hover:scale-105">
                  <c.icon size={18} />
                </span>
                <span className="font-[var(--font-display)] text-sm font-medium text-[var(--color-text)]">
                  {c.label}
                </span>
                <span className="flex items-center gap-1 font-mono text-xs text-[var(--color-text-dim)] break-all">
                  {c.value}
                  <ArrowUpRight size={12} className="shrink-0 opacity-0 transition-opacity group-hover:opacity-100" />
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
