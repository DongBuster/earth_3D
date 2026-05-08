import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./data/**/*.ts"],
  theme: {
    extend: {
      colors: {
        space: { 950: "#02040d", 900: "#050816", 800: "#080d1f" },
        gold: { 300: "#ffd88a", 400: "#ffbe55", 500: "#f59e0b" },
        orbit: { cyan: "#82eaff", green: "#71f4b5" },
      },
      fontFamily: {
        sans: ["var(--font-outfit)", "Outfit", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "space-radial":
          "radial-gradient(circle at 50% 20%, rgba(47,124,255,.18), transparent 32%), radial-gradient(circle at 80% 0%, rgba(255,184,92,.12), transparent 26%), linear-gradient(180deg,#02040d 0%,#050816 46%,#02040d 100%)",
        "gold-line": "linear-gradient(90deg, transparent, rgba(255,216,138,.86), transparent)",
        "hud-panel": "linear-gradient(135deg, rgba(130,234,255,.10), rgba(255,184,92,.06))",
      },
      boxShadow: {
        "hud-cyan": "0 0 36px rgba(130,234,255,.24)",
      },
      keyframes: {
        "orbital-spin": {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
      },
      animation: {
        "orbital-spin": "orbital-spin 22s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
