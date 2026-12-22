import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#E30613", // Strong red — urgency, importance, energy
          dark: "#B80510",
          light: "#FF2B38",
        },
        ink: "#111111", // Near-black text
        paper: "#FFFFFF",
        mist: "#F5F5F4", // soft grey background
        gold: "#C8A24B", // premium accent
      },
      fontFamily: {
        // "Inter Variable" is self-hosted via @fontsource-variable/inter;
        // the named fallbacks cover the moment before the font loads.
        sans: [
          "Inter Variable",
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "Helvetica Neue",
          "Arial",
          "sans-serif",
        ],
        display: [
          "Inter Variable",
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "Segoe UI",
          "Roboto",
          "sans-serif",
        ],
      },
      boxShadow: {
        card: "0 1px 2px rgba(17,17,17,0.06), 0 8px 24px rgba(17,17,17,0.06)",
        lift: "0 4px 12px rgba(17,17,17,0.10), 0 18px 40px rgba(17,17,17,0.12)",
      },
      maxWidth: {
        site: "1200px",
      },
      keyframes: {
        ticker: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        ticker: "ticker 30s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
