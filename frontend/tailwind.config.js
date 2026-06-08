/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: { DEFAULT: "#1DB954", foreground: "#ffffff" },
        secondary: "#6366f1",
        accent: "#f59e0b",
        card: "#141414",
        border: "#222222",
      },
    },
  },
  plugins: [],
};
