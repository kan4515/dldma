import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: "#eafff6",
        butter: "#c7fff0",
        leaf: "#20c987",
        citrus: "#25b9b0",
        cocoa: "#090c1d",
        linen: "#ffffff",
      },
      fontFamily: {
        sans: [
          "var(--font-sans)",
          "ui-rounded",
          "system-ui",
          "sans-serif",
        ],
      },
      boxShadow: {
        soft: "0 24px 60px rgba(0, 0, 0, 0.22)",
        glow: "0 0 42px rgba(37, 185, 176, 0.28)",
      },
    },
  },
  plugins: [],
};

export default config;
