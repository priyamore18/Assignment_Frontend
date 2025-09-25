/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",   // ✅ make sure this is included
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};
