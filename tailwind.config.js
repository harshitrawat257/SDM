/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.js',
    './public/js/**/*.js',
    './server.js'
  ],
  theme: {
    extend: {
      colors: {
        obsidian: '#07080A',
        forge: '#0D0F14',
        steel: '#14171F',
        plate: '#1C202B',
        iron: '#272C3A',
        ember: {
          DEFAULT: '#FF4500',
          hot: '#FF5E1A',
          glow: '#FF7A2E',
          dark: '#C93600'
        },
        volt: '#F59E0B',
        alabaster: '#F5F6F8',
        ash: '#9CA3AF',
        smoke: '#6B7280'
      },
      fontFamily: {
        display: ['"Barlow Condensed"', 'Oswald', 'sans-serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace']
      },
      boxShadow: {
        ember: '0 0 30px -5px rgba(255, 69, 0, 0.45)',
        'ember-lg': '0 0 55px -10px rgba(255, 69, 0, 0.55)',
        card: '0 20px 50px -20px rgba(0, 0, 0, 0.85)'
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' }
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' }
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.45', transform: 'scale(1)' },
          '50%': { opacity: '0.85', transform: 'scale(1.06)' }
        },
        shimmer: {
          '0%': { transform: 'translateX(-120%) skewX(-18deg)' },
          '100%': { transform: 'translateX(220%) skewX(-18deg)' }
        }
      },
      animation: {
        marquee: 'marquee 32s linear infinite',
        float: 'float 6s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 5s ease-in-out infinite',
        shimmer: 'shimmer 2.8s ease-in-out infinite'
      }
    }
  },
  plugins: []
};
