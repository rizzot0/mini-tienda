/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: '#E91E63', // A pinkish color often used for creative/custom brands, can change later
        secondary: '#9C27B0',
      }
    },
  },
  plugins: [],
}
