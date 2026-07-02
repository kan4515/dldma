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
        cream: "#fff8ea",
        butter: "#ffe7a8",
        leaf: "#b7d889",
        citrus: "#f6a35b",
        cocoa: "#4b3528",
        linen: "#fffdf7",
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
        soft: "0 18px 45px rgba(118, 89, 48, 0.12)",
      },
    },
  },
  plugins: [],
};

export default config;
