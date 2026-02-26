import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: "var(--color-primary)",
        surface: "var(--color-surface)",
        text: "var(--color-text)",
        border: "var(--color-border)",
        muted: "var(--color-muted)"
      },
      boxShadow: {
        premium: "0 18px 42px -28px rgba(18, 166, 150, 0.5)",
        card: "0 12px 34px -28px rgba(15, 23, 42, 0.35)"
      }
    }
  },
  plugins: []
};

export default config;
