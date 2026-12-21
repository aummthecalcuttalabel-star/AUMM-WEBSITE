import type { Config } from "tailwindcss";

// AUMM brand palette:
//   Forest Green #102F27 | Ivory #F7F5ED | Antique Gold #B49A62 | Warm Beige #E8E2D5
// gold.light / gold.dark sirf gold ke halke-gahre shade hain (text contrast ke liye).
const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ivory: "#F7F5ED",
        pearl: "#E8E2D5",
        ink: "#1C1B18",
        gold: {
          light: "#D9CBA5",
          DEFAULT: "#B49A62",
          dark: "#86703F",
        },
        emerald: {
          soft: "#E8E2D5",
          DEFAULT: "#1B4538",
          deep: "#102F27",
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
