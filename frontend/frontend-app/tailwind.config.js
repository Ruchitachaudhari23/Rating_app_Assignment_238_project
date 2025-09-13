/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  theme: {
    extend: {
      colors: {
        // custom purple accent
        "accent-purple": "#6a0dad",
        "bg-blackish": "#0d0d0d"
      }
    }
  },
  plugins: [],
};


