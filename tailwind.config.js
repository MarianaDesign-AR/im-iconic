/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        blush: {
          50: '#fff5f8',
          100: '#ffe9f0',
          200: '#ffd3e3',
          300: '#ffb0cd',
          400: '#ff85b3',
          500: '#f76aa0',
          600: '#e04d85',
          700: '#b83969',
        },
        mauve: {
          50: '#faf5fb',
          100: '#f4e8f6',
          200: '#e9d1ee',
          300: '#dab1e0',
          400: '#c78fce',
          500: '#af6dba',
          600: '#90519c',
          700: '#73407d',
        },
        lilac: {
          100: '#f3edff',
          200: '#e6d9ff',
          300: '#d4bcff',
          400: '#bf97ff',
        },
        cream: '#fffaf8',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'serif'],
        sans: ['Jost', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 40px -12px rgba(176, 105, 138, 0.25)',
        card: '0 8px 30px -10px rgba(120, 70, 110, 0.18)',
        glow: '0 0 0 1px rgba(255, 176, 205, 0.35), 0 20px 50px -20px rgba(231, 128, 180, 0.45)',
      },
      borderRadius: {
        '4xl': '2rem',
      },
      keyframes: {
        floaty: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(14px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        floaty: 'floaty 6s ease-in-out infinite',
        fadeUp: 'fadeUp 0.5s ease-out both',
        shimmer: 'shimmer 2.5s linear infinite',
      },
    },
  },
  plugins: [],
};
