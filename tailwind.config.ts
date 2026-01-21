import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./pages/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        midnight: "#0b0c1d",
        neon: {
          pink: "#ff4ecd",
          blue: "#4ac9ff",
          purple: "#8c5cff",
          lime: "#c9ff4a",
        },
      },
      fontFamily: {
        display: ["Poppins", "var(--font-poppins)", "sans-serif"],
        body: ["Inter", "var(--font-inter)", "sans-serif"],
      },
      backgroundImage: {
        "grid-radial":
          "radial-gradient(circle at center, rgba(255, 78, 205, 0.15), rgba(11, 12, 29, 0.95))",
      },
    },
  },
  plugins: [],
};

export default config;
