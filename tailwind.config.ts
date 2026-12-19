import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ivory: "#FBF9F4",
        pearl: "#F3EFE6",
        ink: "#1C1B18",
        gold: {
          light: "#E3D2A1",
          DEFAULT: "#B8995A",
          dark: "#8A6F35",
        },
        emerald: {
          soft: "#E6EEE9",
          DEFAULT: "#24473A",
          deep: "#14302A",
        },
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        luxe: "0.28em",
      },
    },
  },
  plugins: [],
};

export default config;
