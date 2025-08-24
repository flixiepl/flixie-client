/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    fontFamily: {
      body: ["Inter", "Roboto", "sans-serif"],
    },
    extend: {
      colors: {
        black: "#1E1E1E",
        yellow: "#FFE6B4",
      },
    },
  },
  plugins: [
    function ({ addUtilities }) {
      const newUtilities = {
        ".bg-accent": {
          background: "linear-gradient(-98deg, #61C1B3 0%, #3BBAA8 100%)",
          transition: "filter 0.2s ease",
        },
        "button.bg-accent:hover, a.bg-accent:hover, input.bg-accent:hover": {
          filter: "brightness(1.05)",
        },
        ".text-accent": {
          background: "linear-gradient(-98deg, #61C1B3 100%, #3BBAA8 100%)",
          "-webkit-background-clip": "text",
          "background-clip": "text",
          "-webkit-text-fill-color": "transparent",
          color: "transparent",
        },
      };
      addUtilities(newUtilities);
    },
    require("tailwindcss-animate"),
  ],
};
