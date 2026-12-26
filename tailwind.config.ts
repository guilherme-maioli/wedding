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
        brand: {
          DEFAULT: "#c9a48e",
          light: "#dbbfa9",
          dark: "#b08870",
        },
        ivory: "#fcf8f2",
        limestone: "#f1e8de",
        line: "#dfd0c2",
        ink: { DEFAULT: "#4a3228", soft: "#735a4d" },
        brick: { DEFAULT: "#96523c", dark: "#7a3f2d" },
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
