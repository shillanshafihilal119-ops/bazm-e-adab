import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/views/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/content/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        burgundy: {
          DEFAULT: "#542E32",
          deep: "#402225",
          light: "#6C3E42",
        },
        parchment: {
          DEFAULT: "#D8C6A5",
          light: "#E6D9C0",
          deep: "#C4AE87",
        },
        forest: {
          DEFAULT: "#263B35",
          deep: "#1B2C27",
          light: "#334F47",
        },
        ivory: {
          DEFAULT: "#F5F0E6",
          deep: "#EDE5D6",
          warm: "#F0E8D9",
        },
        ink: {
          DEFAULT: "#24211F",
          soft: "#4E4842",
          faint: "#776F65",
        },
        gold: {
          DEFAULT: "#B69A65",
          light: "#C9B183",
          deep: "#94794B",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "Cormorant Garamond", "Georgia", "serif"],
        body: ["var(--font-body)", "EB Garamond", "Georgia", "serif"],
        urdu: ["var(--font-urdu)", "Noto Nastaliq Urdu", "Jameel Noori Nastaleeq", "serif"],
      },
      letterSpacing: {
        widest: "0.18em",
        "extra-wide": "0.26em",
      },
      maxWidth: {
        editorial: "1440px",
        reading: "72ch",
      },
      transitionTimingFunction: {
        literary: "cubic-bezier(0.22, 0.61, 0.36, 1)",
      },
      keyframes: {
        "fade-up": {
          from: { opacity: "0", transform: "translateY(18px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        "rule-grow": {
          from: { transform: "scaleX(0)" },
          to: { transform: "scaleX(1)" },
        },
        "hero-drift": {
          from: { transform: "scale(1.02) translate3d(0, 0, 0)" },
          to: { transform: "scale(1.09) translate3d(-1.2%, -0.8%, 0)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.8s cubic-bezier(0.22, 0.61, 0.36, 1) both",
        "fade-in": "fade-in 1s ease both",
        "rule-grow": "rule-grow 1.1s cubic-bezier(0.22, 0.61, 0.36, 1) both",
        "hero-drift": "hero-drift 36s ease-in-out infinite alternate",
      },
    },
  },
  plugins: [],
};

export default config;
