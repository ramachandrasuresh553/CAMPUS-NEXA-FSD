/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        bmsce: {
          navy: '#0b192c',
          blue: '#1e3e62',
          red: '#c0392b',
          crimson: '#e74c3c',
          gold: '#f39c12',
          purple: '#6b21a8',
          violet: '#7c3aed',
          fuchsia: '#c026d3',
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(135deg, #18052e 0%, #300c5c 40%, #581c87 75%, #831843 100%)',
        'card-gradient': 'linear-gradient(180deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.02) 100%)',
      }
    },
  },
  plugins: [],
}
