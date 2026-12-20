/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#FAF8F5',
        ink: '#1C1917',
        bronze: {
          DEFAULT: '#8B6F47',
          light: '#C9B48C',
          dark: '#6F5836',
        },
        line: '#E7E2DA',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
