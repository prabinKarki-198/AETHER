/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        aether: {
          950: '#030305',
          900: '#07070a',
          850: '#0c0c12',
          800: '#12121b',
          750: '#181824',
          700: '#232332',
          border: 'rgba(255, 255, 255, 0.08)',
          'border-amber': 'rgba(245, 158, 11, 0.35)',
          'border-cyan': 'rgba(6, 182, 212, 0.35)',
          amber: '#f59e0b',
          'amber-glow': '#fbbf24',
          'amber-deep': '#d97706',
          cyan: '#06b6d4',
          'cyan-glow': '#22d3ee',
          silver: '#f1f5f9',
          chrome: '#cbd5e1',
          slate: '#8b95a5',
          graphite: '#475569'
        }
      },
      fontFamily: {
        display: ['Syne', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'radial-gradient-hero': 'radial-gradient(circle at 60% 40%, rgba(245, 158, 11, 0.08) 0%, rgba(6, 182, 212, 0.04) 30%, transparent 70%)',
      },
      animation: {
        'pulse-subtle': 'pulseSlow 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'radar-sweep': 'radar 8s linear infinite',
        'shimmer': 'shimmer 2.5s linear infinite',
      },
      keyframes: {
        pulseSlow: {
          '0%, 100%': { opacity: '0.3', transform: 'scale(1)' },
          '50%': { opacity: '0.8', transform: 'scale(1.05)' },
        },
        radar: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        }
      }
    },
  },
  plugins: [],
}
