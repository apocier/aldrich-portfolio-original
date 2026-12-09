/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#171a17',
        paper: '#f6f7f1',
        night: '#10120f',
        muted: '#777a72',
        lime: '#d7fa6e',
      },
    },
  },
  plugins: [],
}
