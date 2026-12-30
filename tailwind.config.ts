import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        nexus: {
          bg: "#0d0709",
          surface: "#190e12",
          raised: "#24141a",
          border: "#3d2028",
          text: "#fff3f1",
          muted: "#c3a3a9",
          red: "#ff3b47",
          purple: "#c94f68",
          blue: "#ff9a7a",
        },
      },
      // مقیاس تایپ با نسبت ۱.۲۵
      fontSize: {
        xs: ["0.8rem", "1.6"], sm: ["0.875rem", "1.7"], base: ["1rem", "1.8"],
        lg: ["1.25rem", "1.6"], xl: ["1.563rem", "1.5"], "2xl": ["1.953rem", "1.4"],
        "3xl": ["2.441rem", "1.3"], "4xl": ["3.052rem", "1.25"], "5xl": ["clamp(3rem, 7vw, 4.768rem)", "1.2"],
      },
      fontFamily: {
        sans: ["var(--font-vazir)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
