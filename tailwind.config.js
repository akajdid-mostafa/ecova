/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,jsx}",
    "./src/components/**/*.{js,jsx}",
    "./src/layouts/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Manrope', 'sans-serif'],
      },
      colors: {
        brand: {
          dark: '#0f1714',
          light: '#f2f5f1',
          primary: '#cce69b',
          secondary: '#1c2924',
          gray: '#8a9992',
        },
      },
    },
  },
  plugins: [],
};
