/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        kanit: ['Kanit', 'sans-serif'],
      },
      boxShadow: {
        alien: '0 30px 90px rgba(190, 76, 0, 0.18), 0 0 60px rgba(182, 0, 168, 0.2)',
      },
    },
  },
  plugins: [],
};
