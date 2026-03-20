import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#071018",
          dark: "#050b12",
        },
        slate: {
          DEFAULT: "#1a2535",
          light: "#2d3a4d",
        },
        silver: "#c5ccd6",
        cyan: "#22d3ee",
        "cyan-muted": "#06b6d4",
        gold: "#fbbf24",
        muted: "#94a3b8",
        white: "#f8fafc",
      },
      fontFamily: {
        sans: ["Inter", "Roboto", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
