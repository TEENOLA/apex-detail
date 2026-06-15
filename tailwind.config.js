/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        inter: ["Inter", "sans-serif"],
        syne: ["Syne", "sans-serif"],
      },
      colors: {
        apex: {
          bg: "#ffffff",
          surface: "#f7f7f7",
          border: "#e5e5e5",
          text: "#111111",
          muted: "#888888",
          dark: "#0a0a0a",
          darker: "#050505",
          darkborder: "#1f1f1f",
          gold: "#c9a84c",
        },
      },
    },
  },
  plugins: [],
};
