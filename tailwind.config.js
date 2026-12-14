/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        gold: { light: '#E8D5A8', DEFAULT: '#C6A15B', dark: '#9C7A3C' },
        ivory: '#FAF7F1',
        beige: '#F1EAE0',
        ink: '#171310',
        smoke: '#6E655C',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'serif'],
        body: ['Jost', 'sans-serif'],
      },
      letterSpacing: { widest2: '0.35em' },
    },
  },
  plugins: [],
};