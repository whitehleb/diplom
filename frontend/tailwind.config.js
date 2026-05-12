/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50:  '#e6f2f0',
          100: '#c0ddd8',
          200: '#99c7bf',
          300: '#66a99c',
          400: '#338b7a',
          500: '#005e52',
          600: '#004d43',
          700: '#003d35',
          800: '#002d28',
          900: '#001d1a',
        },
      },
    },
  },
  plugins: [],
}
