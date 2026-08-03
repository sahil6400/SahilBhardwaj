import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          deep: "#0A1B2E",    // page background
          panel: "#0F2540",  // card / panel background
          raised: "#15304F", // hovered / raised panel
          line: "#22405F",   // grid + hairline strokes
        },
        paper: {
          DEFAULT: "#EAF2F8", // primary text (blueprint paper white)
          dim: "#93A8BE",     // secondary text
          faint: "#5C7188",   // tertiary / captions
        },
        cyan: {
          line: "#5FD3C4", // schematic accent
          soft: "#3A8F86",
        },
        amber: {
          DEFAULT: "#F2A93B", // CTA / highlight accent
          dim: "#B9812C",
        },
      },
      fontFamily: {
        display: ["var(--font-space-grotesk)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "monospace"],
      },
      backgroundImage: {
        blueprint:
          "linear-gradient(rgba(95,211,196,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(95,211,196,0.06) 1px, transparent 1px)",
      },
      backgroundSize: {
        grid: "40px 40px",
      },
      keyframes: {
        draw: {
          "0%": { strokeDashoffset: "1" },
          "100%": { strokeDashoffset: "0" },
        },
        blink: {
          "0%, 49%": { opacity: "1" },
          "50%, 100%": { opacity: "0" },
        },
        floatY: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-6px)" },
        },
      },
      animation: {
        blink: "blink 1s step-end infinite",
        floatY: "floatY 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;
