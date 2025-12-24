/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'nextup-purple': '#5D2CDE',
        'nextup-teal': '#00BFA5',
        'nextup-orange': '#FF6D00', 
      },
      fontFamily: {
        sans: ['"DM Sans"', 'sans-serif'], // Default body font
        display: ['"Outfit"', 'sans-serif'], // Headings font
      },
      backgroundImage: {
        'hero-glow': "radial-gradient(circle at 50% 50%, rgba(93, 44, 222, 0.15) 0%, rgba(255, 255, 255, 0) 50%)",
      }
    },
  },
  plugins: [],
}
