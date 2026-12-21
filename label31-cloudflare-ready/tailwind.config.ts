import type { Config } from "tailwindcss";
import tailwindcssAnimate from "tailwindcss-animate";

const config: Config = {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "rgb(var(--color-ink-rgb) / <alpha-value>)",
          elevated: "rgb(var(--color-ink-elevated-rgb) / <alpha-value>)",
        },
        bone: "rgb(var(--color-bone-rgb) / <alpha-value>)",
        fog: "rgb(var(--color-fog-rgb) / <alpha-value>)",
        line: "var(--color-line)",
        stamp: "rgb(var(--color-stamp-rgb) / <alpha-value>)",
        rec: "var(--color-rec)",
        format: {
          homesession: "var(--accent-homesession)",
          "homesession-text": "var(--accent-homesession-text)",
          face2face: "var(--accent-face2face)",
          takeover: "var(--accent-takeover)",
          lulu: "var(--accent-lulu)",
          daydrinking: "var(--accent-daydrinking)",
          "daydrinking-soft": "var(--accent-daydrinking-soft)",
          wm26: "var(--accent-wm26)",
        },
        background: "var(--color-ink)",
        foreground: "var(--color-bone)",
        border: "var(--color-line)",
        muted: {
          DEFAULT: "var(--color-ink-elevated)",
          foreground: "var(--color-fog)",
        },
        primary: {
          DEFAULT: "var(--color-bone)",
          foreground: "var(--color-ink)",
        },
        secondary: {
          DEFAULT: "var(--color-ink-elevated)",
          foreground: "var(--color-bone)",
        },
        destructive: {
          DEFAULT: "var(--color-rec)",
          foreground: "var(--color-bone)",
        },
      },
      fontFamily: {
        display: ["var(--font-display)"],
        sans: ["var(--font-body)"],
        mono: ["var(--font-mono)"],
      },
      spacing: {
        gutter: "var(--space-gutter)",
        section: "var(--space-section)",
        "section-tight": "var(--space-section-tight)",
      },
      transitionTimingFunction: {
        expo: "var(--ease-expo)",
      },
      keyframes: {
        marquee: {
          to: { transform: "translateX(-50%)" },
        },
        "chrome-sheen": {
          to: { backgroundPosition: "200% 0" },
        },
        "spin-y": {
          to: { transform: "rotateY(360deg)" },
        },
        grain: {
          "0%": { transform: "translate(0, 0)" },
          "20%": { transform: "translate(-4%, 3%)" },
          "40%": { transform: "translate(3%, -5%)" },
          "60%": { transform: "translate(-2%, 6%)" },
          "80%": { transform: "translate(5%, -2%)" },
          "100%": { transform: "translate(0, 0)" },
        },
      },
      animation: {
        marquee: "marquee 32s linear infinite",
        "marquee-slow": "marquee 28s linear infinite",
        "chrome-sheen": "chrome-sheen 16s linear infinite",
        "spin-y": "spin-y 6s linear infinite",
        grain: "grain 1s steps(6) infinite",
      },
    },
  },
  plugins: [tailwindcssAnimate],
};

export default config;
