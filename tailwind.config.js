/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        base: {
          950: '#08080c',
          900: '#0a0a0f',
          800: '#121218',
          700: '#1a1a23',
          600: '#25252f',
        },
        accent: {
          DEFAULT: '#7c5cff',
          50: '#f2effe',
          100: '#e4defe',
          200: '#c9bdfd',
          300: '#a68efb',
          400: '#8f6ffa',
          500: '#7c5cff',
          600: '#6440e6',
          700: '#4f2fc0',
          800: '#3a2290',
          900: '#241560',
        },
        mint: {
          DEFAULT: '#3ee6b0',
          400: '#5eecc0',
          500: '#3ee6b0',
          600: '#2ac996',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'grid-fade': 'radial-gradient(ellipse at top, rgba(124,92,255,0.15), transparent 60%)',
        'noise': "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E\")",
      },
      boxShadow: {
        glow: '0 0 40px rgba(124,92,255,0.35)',
        'glow-sm': '0 0 20px rgba(124,92,255,0.25)',
        card: '0 8px 30px rgba(0,0,0,0.35)',
      },
      animation: {
        'spin-slow': 'spin 12s linear infinite',
        blink: 'blink 1s steps(2, start) infinite',
      },
      keyframes: {
        blink: {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0 },
        },
      },
    },
  },
  plugins: [],
}
