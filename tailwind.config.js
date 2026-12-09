/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0f172a',
        paper: '#f4f5f9',
        night: '#070913',
        muted: '#64748b',
        crimson: '#e63956',
        pink: '#d81b60',
        'soft-pink': '#f4c2d7',
        purple: '#c084fc',
        cyan: '#a5f3fc',
      },
      fontFamily: {
        display: ['Cinzel', 'Georgia', 'serif'],
        sans: ['Plus Jakarta Sans', 'sans-serif'],
        mono: ['Fira Code', 'monospace'],
      },
    },
  },
  plugins: [],
}
