import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          ink: "#3E2C1C",
          inkLight: "#6B4A2B",
          navy: "#1F4A5C",
          navyDark: "#163947",
          cream: "#F7F1E3",
          sand: "#EDE6D6",
          moss: "#8A9686",
          mossLight: "#B5BEB1",
          accent: "#E8A94A",
        },
      },
      fontFamily: {
        serif: ["var(--font-noto-serif-tc)", "serif"],
        display: ["var(--font-cormorant)", "serif"],
      },
      animation: {
        "fade-up": "fadeUp 0.8s ease-out both",
        "fade-in": "fadeIn 1s ease-out both",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
