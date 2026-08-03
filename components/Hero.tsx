"use client";

import { motion } from "framer-motion";
import { ArrowRight, Mail } from "lucide-react";
import { profile, stats } from "@/data/portfolio";
import BlueprintDiagram from "./BlueprintDiagram";

export default function Hero() {
  return (
    <section className="relative pt-32 md:pt-40 pb-20 md:pb-28 px-6 md:px-10">
      <div className="mx-auto max-w-6xl">
        <div className="grid md:grid-cols-2 gap-14 items-center">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-2 mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-cyan-line animate-blink" />
              <span className="eyebrow">{profile.tagline}</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-paper leading-[1.05]"
            >
              {profile.name}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-3 font-mono text-cyan-line text-sm md:text-base"
            >
              {"// "}
              {profile.role} · {profile.location}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-6 text-paper-dim text-base md:text-lg leading-relaxed max-w-lg"
            >
              {profile.summary}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <a
                href="#projects"
                className="inline-flex items-center gap-2 bg-cyan-line text-ink-deep font-mono text-sm px-5 py-3 rounded-sm hover:bg-cyan-line/85 transition-colors"
              >
                View my work <ArrowRight size={16} />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 border border-ink-line text-paper font-mono text-sm px-5 py-3 rounded-sm hover:border-cyan-line/60 hover:text-cyan-line transition-colors"
              >
                <Mail size={16} /> Get in touch
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.55 }}
              className="mt-14 grid grid-cols-3 gap-6 max-w-md"
            >
              {stats.map((s) => (
                <div key={s.label} className="border-t border-ink-line pt-4">
                  <div className="font-display text-2xl md:text-3xl text-paper font-semibold">
                    {s.value}
                  </div>
                  <div className="font-mono text-[11px] uppercase tracking-wider text-paper-faint mt-1">
                    {s.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          <div className="hidden md:block">
            <BlueprintDiagram />
            <p className="font-mono text-[11px] text-paper-faint text-center mt-4">
              schematic — how a request moves through the stack
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
