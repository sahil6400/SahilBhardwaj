import { skills } from "@/data/portfolio";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export default function Skills() {
  return (
    <section id="skills" className="px-6 md:px-10 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading fig="04" title="Skills & Expertise" note="Grouped by where they sit in the stack" />

        <div className="grid md:grid-cols-3 gap-6">
          {skills.map((group, i) => (
            <Reveal key={group.group} delay={(i % 3) * 0.08}>
              <div className="border border-ink-line rounded-sm bg-ink-panel/50 p-6 h-full">
                <span className="eyebrow">{group.group}</span>
                <div className="flex flex-wrap gap-2 mt-4">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="font-mono text-[11px] px-2.5 py-1.5 rounded-sm border border-ink-line text-paper-dim hover:border-cyan-line/60 hover:text-cyan-line transition-colors"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
