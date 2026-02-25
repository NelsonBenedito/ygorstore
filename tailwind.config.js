/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#0F172A', // Slate 900 - Very dark Navy Blue / Charcoal
        secondary: '#FACC15', // Yellow 400 - Vibrant Yellow
        accent: '#EAB308', // Yellow 500
        background: '#F8FAFC', // Slate 50 - Light background
        card: '#FFFFFF', // White
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
