/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'got-black': '#0a0a0a',
        'got-gold': '#d4af37',
        'got-bronze': '#8B6914',
        'got-red': '#8B0000',
        'got-blue': '#1a2f4a',
        'got-mist': '#2d3436'
      },
      fontFamily: {
        'cinzel': ['Cinzel', 'serif'],
        'im-fell': ['IM Fell DW Pica', 'serif'],
        'crimson': ['Crimson Text', 'serif']
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'ember': 'ember 8s ease-in-out infinite',
        'flicker': 'flicker 3s ease-in-out infinite'
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' }
        },
        glow: {
          '0%': { 
            textShadow: '0 0 10px #d4af37, 0 0 20px #d4af37, 0 0 30px #d4af37',
            filter: 'brightness(1)'
          },
          '100%': { 
            textShadow: '0 0 20px #d4af37, 0 0 30px #d4af37, 0 0 40px #d4af37',
            filter: 'brightness(1.2)'
          }
        },
        ember: {
          '0%': { 
            transform: 'translateY(0) translateX(0) scale(1)',
            opacity: '0'
          },
          '10%': { opacity: '1' },
          '90%': { opacity: '1' },
          '100%': { 
            transform: 'translateY(-100vh) translateX(20px) scale(0)',
            opacity: '0'
          }
        },
        flicker: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.8' }
        }
      }
    },
  },
  plugins: [],
}
