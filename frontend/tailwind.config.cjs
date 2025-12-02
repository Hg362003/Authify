/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f5f7ff',
          100: '#e6ebff',
          500: '#5b6bff',
          600: '#3343ff'
        }
      },
      borderRadius: {
        xl: '12px'
      }
    }
  },
  plugins: []
}

