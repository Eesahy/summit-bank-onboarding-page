/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}", // scan all Vue + JS/TS files
  ],
  theme: {
    extend: {
      colors: {
        summit: {
          primary: "#AF1F23",
          accent: "#C6B07D",
        },
      },
    },
  },
  plugins: [],
}
