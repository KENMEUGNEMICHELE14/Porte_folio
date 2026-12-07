import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "rgb(var(--color-ink) / <alpha-value>)",
        white: "rgb(var(--color-white) / <alpha-value>)",
        "accent-contrast": "rgb(var(--color-accent-contrast) / <alpha-value>)",
        slate: {
          50: "rgb(var(--color-slate-50) / <alpha-value>)",
          100: "rgb(var(--color-slate-100) / <alpha-value>)",
          200: "rgb(var(--color-slate-200) / <alpha-value>)",
          300: "rgb(var(--color-slate-300) / <alpha-value>)",
          400: "rgb(var(--color-slate-400) / <alpha-value>)",
          500: "rgb(var(--color-slate-500) / <alpha-value>)",
          600: "rgb(var(--color-slate-600) / <alpha-value>)",
          700: "rgb(var(--color-slate-700) / <alpha-value>)",
          800: "rgb(var(--color-slate-800) / <alpha-value>)",
          900: "rgb(var(--color-slate-900) / <alpha-value>)",
          950: "rgb(var(--color-slate-950) / <alpha-value>)",
        },
        sky: {
          300: "rgb(var(--color-sky-300) / <alpha-value>)",
          400: "rgb(var(--color-sky-400) / <alpha-value>)",
          500: "rgb(var(--color-sky-500) / <alpha-value>)",
        },
        indigo: {
          400: "rgb(var(--color-indigo-400) / <alpha-value>)",
          500: "rgb(var(--color-indigo-500) / <alpha-value>)",
        },
        cyan: {
          400: "rgb(var(--color-cyan-400) / <alpha-value>)",
        },
        emerald: {
          500: "rgb(var(--color-emerald-500) / <alpha-value>)",
        },
        amber: {
          400: "rgb(var(--color-amber-400) / <alpha-value>)",
        },
      },
      fontFamily: {
        sans: ["'Plus Jakarta Sans'", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["'Space Grotesk'", "'Plus Jakarta Sans'", "ui-sans-serif", "sans-serif"],
      },
      keyframes: {
        rise: {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        rise: "rise 0.8s ease-out both",
      },
    },
  },
  plugins: [],
};

export default config;
