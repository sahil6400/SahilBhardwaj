import { Mail, Phone, Linkedin, Github } from "lucide-react";
import { profile } from "@/data/portfolio";

const year = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="px-6 md:px-10 py-12 border-t border-ink-line">
      <div className="mx-auto max-w-6xl flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div>
          <p className="font-display text-paper font-semibold">Portfolio</p>
          <p className="text-sm text-paper-faint mt-2 max-w-xs">
            Full stack developer creating modern, professional web and mobile
            solutions.
          </p>
        </div>

        <div className="flex gap-5">
          <a href={`mailto:${profile.email}`} aria-label="Email" className="text-paper-dim hover:text-cyan-line transition-colors">
            <Mail size={18} />
          </a>
          <a href={`tel:${profile.phone.replace(/\s/g, "")}`} aria-label="Phone" className="text-paper-dim hover:text-cyan-line transition-colors">
            <Phone size={18} />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="text-paper-dim hover:text-cyan-line transition-colors">
            <Linkedin size={18} />
          </a>
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="text-paper-dim hover:text-cyan-line transition-colors">
            <Github size={18} />
          </a>
        </div>

        <p className="font-mono text-xs text-paper-faint">
          © {year} {profile.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
