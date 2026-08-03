"use client";

import { motion } from "framer-motion";
import { architecture } from "@/data/portfolio";

const nodes = [
  { id: "frontend", x: 60, y: 60 },
  { id: "mobile", x: 60, y: 260 },
  { id: "api", x: 300, y: 160 },
  { id: "data", x: 520, y: 160 },
];

const edges: [string, string][] = [
  ["frontend", "api"],
  ["mobile", "api"],
  ["api", "data"],
];

function getNode(id: string) {
  return nodes.find((n) => n.id === id)!;
}

export default function BlueprintDiagram() {
  return (
    <div className="relative w-full max-w-xl mx-auto md:mx-0">
      <svg
        viewBox="0 0 580 320"
        className="w-full h-auto"
        aria-hidden="true"
      >
        {/* connecting lines */}
        {edges.map(([from, to], i) => {
          const a = getNode(from);
          const b = getNode(to);
          const midX = (a.x + b.x) / 2;
          return (
            <motion.path
              key={i}
              d={`M ${a.x} ${a.y} C ${midX} ${a.y}, ${midX} ${b.y}, ${b.x} ${b.y}`}
              fill="none"
              stroke="#5fd3c4"
              strokeWidth="1.5"
              strokeDasharray="5 6"
              strokeOpacity="0.55"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.55 }}
              transition={{ duration: 1.1, delay: 0.3 + i * 0.25, ease: "easeInOut" }}
            />
          );
        })}

        {/* nodes */}
        {nodes.map((n, i) => {
          const info = architecture[i];
          return (
            <motion.g
              key={n.id}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.18 }}
            >
              <rect
                x={n.x - 52}
                y={n.y - 26}
                width="104"
                height="52"
                rx="4"
                fill="#0f2540"
                stroke="#5fd3c4"
                strokeOpacity="0.5"
              />
              <text
                x={n.x}
                y={n.y - 4}
                textAnchor="middle"
                fontFamily="var(--font-jetbrains-mono)"
                fontSize="11"
                fill="#eaf2f8"
              >
                {info?.label}
              </text>
              <text
                x={n.x}
                y={n.y + 12}
                textAnchor="middle"
                fontFamily="var(--font-jetbrains-mono)"
                fontSize="8"
                fill="#93a8be"
              >
                {info?.detail}
              </text>
            </motion.g>
          );
        })}
      </svg>
    </div>
  );
}
