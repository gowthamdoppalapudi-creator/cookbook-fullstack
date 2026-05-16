/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['DM Sans', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
      },
      colors: {
        cream: '#FDFAF5',
        'warm-dark': '#1C1814',
        'accent-green': '#2D6A4F',
        'accent-amber': '#D4821A',
        muted: '#7A6F65',
      },
    },
  },
  plugins: [],
}
