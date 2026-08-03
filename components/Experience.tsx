import { experience, education } from "@/data/portfolio";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { GraduationCap } from "lucide-react";

export default function Experience() {
  return (
    <section id="experience" className="px-6 md:px-10 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading fig="02" title="Experience" note="Timeline — dates mark the sequence" />

        <div className="grid md:grid-cols-5 gap-10">
          <div className="md:col-span-3 space-y-10">
            {experience.map((job) => (
              <Reveal key={job.company}>
                <div className="relative pl-6 border-l border-ink-line">
                  <span className="absolute -left-[5px] top-1 w-2.5 h-2.5 rounded-full bg-cyan-line" />
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-xl text-paper font-semibold">
                      {job.role}
                    </h3>
                    <span className="font-mono text-xs text-cyan-line">{job.period}</span>
                  </div>
                  <p className="font-mono text-sm text-paper-dim mt-1">{job.company}</p>
                  <p className="text-paper-dim text-sm mt-3 leading-relaxed">{job.summary}</p>
                  <ul className="mt-4 space-y-2">
                    {job.points.map((p) => (
                      <li key={p} className="text-sm text-paper-dim flex gap-3">
                        <span className="text-cyan-line font-mono mt-0.5">›</span>
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="md:col-span-2">
            <Reveal delay={0.15}>
              <div className="border border-ink-line rounded-sm bg-ink-panel/50 p-6">
                <span className="eyebrow flex items-center gap-2">
                  <GraduationCap size={14} /> Education
                </span>
                <ul className="mt-4 space-y-5">
                  {education.map((e) => (
                    <li key={e.degree}>
                      <p className="text-sm text-paper font-medium leading-snug">{e.degree}</p>
                      <p className="font-mono text-xs text-paper-faint mt-1">{e.school}</p>
                      <p className="font-mono text-xs text-cyan-line mt-1">{e.period}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
