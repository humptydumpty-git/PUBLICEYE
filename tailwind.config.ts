import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#A61919", // Deep editorial red — reserved for breaking, primary buttons and small accents
          dark: "#7C1212",
          light: "#C62828",
        },
        ink: "#1C1A17", // Warm black — text and dark bars
        paper: "#FAF8F5", // Warm off-white page background
        mist: "#F3EFE9", // Warm soft background
        gold: "#C8A24B", // Premium accent — section rules, badges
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
