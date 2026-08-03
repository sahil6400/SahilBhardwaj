import { Mail, Phone, Linkedin, Github, ArrowUpRight } from "lucide-react";
import { profile } from "@/data/portfolio";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

const channels = [
  {
    icon: Mail,
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
  },
  {
    icon: Phone,
    label: "Phone",
    value: profile.phone,
    href: `tel:${profile.phone.replace(/\s/g, "")}`,
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: profile.linkedinLabel,
    href: profile.linkedin,
  },
  {
    icon: Github,
    label: "GitHub",
    value: profile.githubLabel,
    href: profile.github,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="px-6 md:px-10 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading fig="05" title="Let's work together" />

        <Reveal>
          <p className="text-paper-dim text-base md:text-lg max-w-xl leading-relaxed mb-10">
            Email me directly at{" "}
            <a href={`mailto:${profile.email}`} className="text-cyan-line hover:underline">
              {profile.email}
            </a>{" "}
            and I&apos;ll respond promptly — or call/WhatsApp me at{" "}
            <a href={`tel:${profile.phone.replace(/\s/g, "")}`} className="text-cyan-line hover:underline">
              {profile.phone}
            </a>
            . You can also reach out through any channel below.
          </p>
        </Reveal>

        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-5">
          {channels.map((c, i) => (
            <Reveal key={c.label} delay={i * 0.08}>
              <a
                href={c.href}
                target={c.href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="bracket-frame group flex flex-col justify-between border border-ink-line rounded-sm bg-ink-panel/50 p-6 h-full hover:bg-ink-panel/80 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <c.icon size={20} className="text-cyan-line" />
                  <ArrowUpRight
                    size={16}
                    className="text-paper-faint group-hover:text-cyan-line group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                  />
                </div>
                <div className="mt-6">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-paper-faint">
                    {c.label}
                  </p>
                  <p className="text-sm text-paper mt-1 break-all">{c.value}</p>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
