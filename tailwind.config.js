/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['Source Serif 4', 'Georgia', 'serif'],
      },
      colors: {
        ink: '#111827',
        brand: { 50: '#eff6ff', 600: '#1d4ed8', 700: '#1e40af' },
        cta: { DEFAULT: '#ff9900', dark: '#e88a00' },
      },
    },
  },
  plugins: [],
};
