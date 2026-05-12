/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          primary: '#0c0a09',
          secondary: '#151210',
          elevated: '#1e1916',
          surface: '#242018',
        },
        accent: {
          primary: '#ff6b35',
          peach: '#f7c59f',
          orchid: '#c084fc',
          gold: '#fbbf24',
          green: '#4ade80',
          pink: '#e879f9',
          cyan: '#22d3ee',
        },
        warm: {
          100: '#f5f0eb',
          200: '#a89a8e',
          300: '#6b5d54',
          400: '#3d3028',
        }
      },
      fontFamily: {
        sans: ['Outfit', 'sans-serif'],
        heading: ['Syne', 'sans-serif'],
        mono: ['Space Mono', 'monospace'],
      }
    },
  },
  plugins: [],
}
