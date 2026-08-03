import { CheckCircle2 } from "lucide-react";
import { coreStrengths, profile } from "@/data/portfolio";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export default function About() {
  return (
    <section id="about" className="px-6 md:px-10 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          fig="01"
          title="About"
          note="Core strengths, distilled from five years of client delivery"
        />

        <div className="grid md:grid-cols-5 gap-10">
          <Reveal className="md:col-span-3">
            <p className="text-paper-dim text-base md:text-lg leading-relaxed">
              {profile.summary} I&apos;ve shipped everything from internal
              operations dashboards to public storefronts and multi-app
              delivery platforms — usually owning the problem end to end:
              requirements, data structure, API design, UI, and the
              production rollout that follows.

            </p>
          </Reveal>

          <Reveal delay={0.1} className="md:col-span-2">
            <div className="border border-ink-line rounded-sm bg-ink-panel/50 p-6">
              <span className="eyebrow">Core strengths</span>
              <ul className="mt-4 space-y-3">
                {coreStrengths.map((s) => (
                  <li key={s} className="flex items-start gap-3 text-sm text-paper-dim">
                    <CheckCircle2 size={16} className="text-cyan-line mt-0.5 shrink-0" />
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
