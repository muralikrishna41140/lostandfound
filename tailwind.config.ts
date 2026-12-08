import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        paper: "#f8f6f0",
        forest: {
          50: "#edf4ef",
          100: "#dce9df",
          500: "#39735d",
          600: "#285c49",
          700: "#1d4739",
          900: "#17362f",
        },
        sand: "#e9e4d8",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "sans-serif"],
        display: ["var(--font-display)", "Georgia", "serif"],
      },
      boxShadow: {
        soft: "0 14px 36px rgba(28, 52, 40, .08)",
      },
    },
  },
  plugins: [require("@tailwindcss/forms")],
};

export default config;
