import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        nexus: {
          bg: "#0a0a0c",
          surface: "#121217",
          raised: "#1a1a21",
          border: "#26262f",
          text: "#e8e8ee",
          muted: "#8b8b99",
          red: "#e0393e",
          purple: "#8b5cf6",
          blue: "#38bdf8",
        },
      },
      fontFamily: {
        sans: ["var(--font-vazir)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
