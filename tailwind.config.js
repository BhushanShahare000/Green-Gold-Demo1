/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./context/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        noir: {
          950: '#060907',
          900: '#0d130e',
          850: '#121a14',
          800: '#17221a',
          700: '#213025',
        },
        kraft: {
          50: '#faf6f0',
          100: '#f5eee1',
          200: '#ecdec5',
          300: '#decaa3',
          400: '#cca97b',
          500: '#b78b54',
          600: '#9d713e',
          700: '#7d562f',
          800: '#5c3f24',
          900: '#3d2918',
        },
        herbal: {
          50: '#f4f9f4',
          100: '#e5f2e6',
          200: '#cbe4cf',
          300: '#a3cea9',
          400: '#73b07d',
          500: '#4e9359',
          600: '#3a7643',
          700: '#2f5e36',
          800: '#284c2e',
          900: '#1b3820',
          950: '#0d1f11',
        },
        gold: {
          50: '#fdfbf5',
          100: '#fbf5e8',
          200: '#f6e7c7',
          300: '#eed198',
          400: '#e4b663',
          500: '#c89b3c',
          600: '#ad7f2c',
          700: '#8c6023',
          800: '#6f4a1c',
          900: '#4d3213',
        },
        sand: '#f8f5ee',
        ivory: '#fcfbf7',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', '"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(-6px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.4', transform: 'scale(1)' },
          '50%': { opacity: '0.8', transform: 'scale(1.05)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        fadeIn: 'fadeIn 0.25s ease-out forwards',
        float: 'float 4s ease-in-out infinite',
        pulseGlow: 'pulseGlow 3s ease-in-out infinite',
        shimmer: 'shimmer 2.5s infinite linear',
      },
    },
  },
  plugins: [],
};
