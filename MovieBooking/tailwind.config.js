/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#0B0B0B',
        surface: '#1A1A1D',
        primary: '#E50914', // Cinematic red
        secondary: '#C5A900', // Gold tone
        textPrimary: '#FFFFFF',
        textSecondary: '#A3A3A3',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
