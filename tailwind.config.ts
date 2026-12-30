import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        nexus: {
          bg: "#0b0d12",
          surface: "#12151d",
          raised: "#1a1e29",
          border: "#272c3a",
          text: "#eef0f6",
          muted: "#969db0",
          red: "#e5484d",
          purple: "#7c86a2",
          blue: "#e8b85c",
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
