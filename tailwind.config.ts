import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      // Palette taken from the envelope: sage wax and background, cream paper,
      // and the taupe of the couple's lettering. "brick" keeps its name for the
      // accent role (buttons, links) but is now a deep sage.
      colors: {
        brand: {
          DEFAULT: "#878c77",
          light: "#bbc2a5",
          dark: "#6c715d",
        },
        ivory: "#fbf8f2",
        sand: "#f4efe4",
        limestone: "#ebede3",
        line: "#d8dbcd",
        ink: { DEFAULT: "#5e5348", soft: "#776c60" },
        brick: { DEFAULT: "#5f6450", dark: "#4b4f3f" },
      },
      fontFamily: {
        // Pierson, the lettering of the names, for every heading.
        serif: ["var(--font-display)", "var(--font-glyphs)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
