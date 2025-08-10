/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    fontFamily: {
      body: ["Inter", "Roboto", "sans-serif"],
    },
    extend: {
      colors: {
        accent: "linear-gradient(-98deg, #61C1B3 100%, #3BBAA8 100%)",
        black: "#1E1E1E",
        "bg-yellow": "#FFE6B4",
      },
    },
  },
  plugins: [],
};
