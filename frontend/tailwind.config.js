/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx}', './public/index.html'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#0b0d10',
          900: '#111418',
          800: '#181c22',
          700: '#232830',
          600: '#333a45',
          400: '#8a94a3',
          200: '#dfe3e8'
        },
        ember: {
          500: '#ff6a3d',
          600: '#f0532a',
          400: '#ff8a63'
        }
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        body: ['"Inter"', 'system-ui', 'sans-serif']
      }
    }
  },
  plugins: []
};
