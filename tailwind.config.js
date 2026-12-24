/** @type {import('tailwindcss').Config} */
export default {
  content: ["index.html", "src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      screens: {
        xs: "450px",
      },
      fontFamily: {
        display: ['"Nunito"', '"Plus Jakarta Sans"', "sans-serif"],
        rounded: ['"Fredoka"', '"Nunito"', "sans-serif"],
        sans: ['"Plus Jakarta Sans"', "system-ui", "sans-serif"],
        hand: ['"Caveat"', "cursive"],
        mono: ['"IBM Plex Mono"', "monospace"],
      },
      opacity: {
        12: "0.12",
        14: "0.14",
        15: "0.15",
        18: "0.18",
        35: "0.35",
        45: "0.45",
        55: "0.55",
        65: "0.65",
        68: "0.68",
        85: "0.85",
        88: "0.88",
      },
      colors: {
        cream: "#F6F3EC",
        meadow: {
          green: "#2B6A1E",
          dark: "#1F4415",
          sage: "#3E5C27",
          soft: "#E4ECDA",
        },
        skycard: "#9BCBF4",
        burgundy: {
          DEFAULT: "#6D0F24",
          deep: "#520A1B",
        },
        ink: "#1E221B",
      },
    },
  },
  plugins: [],
};
