import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#111827",
        sand: "#F5F1E8",
        sage: "#C9D8C5",
        moss: "#5C6B58",
        cream: "#FCFAF6",
        slate: "#667085"
      },
      boxShadow: {
        panel: "0 24px 60px rgba(17, 24, 39, 0.08)"
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)"],
        mono: ["var(--font-geist-mono)"]
      },
      backgroundImage: {
        "hero-grid":
          "radial-gradient(circle at 1px 1px, rgba(17, 24, 39, 0.08) 1px, transparent 0)"
      }
    }
  },
  plugins: []
};

export default config;
