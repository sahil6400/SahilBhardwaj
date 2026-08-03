"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Sparkles } from "lucide-react";
import Reveal from "./Reveal";

type Project = {
  title: string;
  role: string;
  description: string;
  points: string[];
  stack: string[];
  impact: string;
};

export default function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [open, setOpen] = useState(false);

  return (
    <Reveal delay={(index % 2) * 0.08}>
      <div className="bracket-frame border border-ink-line rounded-sm bg-ink-panel/50 p-6 h-full flex flex-col hover:bg-ink-panel/80 transition-colors">
        <div className="flex items-start justify-between gap-3">
          <span className="font-mono text-xs text-paper-faint">FIG—{String(index + 1).padStart(2, "0")}</span>
        </div>

        <h3 className="font-display text-lg md:text-xl text-paper font-semibold mt-2 leading-snug">
          {project.title}
        </h3>
        <p className="font-mono text-xs text-cyan-line mt-1">{project.role}</p>
        <p className="text-sm text-paper-dim mt-3 leading-relaxed">{project.description}</p>

        <div className="flex flex-wrap gap-2 mt-4">
          {project.stack.map((s) => (
            <span
              key={s}
              className="font-mono text-[10px] uppercase tracking-wide px-2 py-1 border border-ink-line rounded-sm text-paper-dim"
            >
              {s}
            </span>
          ))}
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          className="mt-5 inline-flex items-center gap-1.5 font-mono text-xs text-cyan-line hover:text-paper transition-colors self-start"
        >
          {open ? "Hide details" : "Show details"}
          <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.2 }}>
            <ChevronDown size={14} />
          </motion.span>
        </button>

        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="overflow-hidden"
            >
              <ul className="mt-4 space-y-2 pt-4 border-t border-ink-line">
                {project.points.map((p) => (
                  <li key={p} className="text-sm text-paper-dim flex gap-3">
                    <span className="text-cyan-line font-mono mt-0.5">›</span>
                    {p}
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex items-start gap-2 bg-ink-deep/60 border border-ink-line rounded-sm p-3">
                <Sparkles size={14} className="text-amber mt-0.5 shrink-0" />
                <p className="text-xs text-paper-dim leading-relaxed">{project.impact}</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Reveal>
  );
}
