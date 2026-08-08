/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#050607',
          900: '#0a0c0e',
          850: '#0e1114',
          800: '#12161a',
          700: '#1a2026',
          600: '#232b33',
          500: '#2e3942',
        },
        steel: {
          100: '#eef2f5',
          200: '#d7e0e6',
          300: '#aebcc7',
          400: '#7d8f9d',
          500: '#5a6b79',
          600: '#3f4d59',
        },
        gold: {
          300: '#f3d98b',
          400: '#e8c25a',
          500: '#d4a92e',
          600: '#b1851c',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'steel-grid':
          'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
      },
      boxShadow: {
        glow: '0 0 40px rgba(212,169,46,0.15)',
        card: '0 20px 50px -20px rgba(0,0,0,0.6)',
      },
      letterSpacing: {
        widest2: '0.2em',
      },
    },
  },
  plugins: [],
};
