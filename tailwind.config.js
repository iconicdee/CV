/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    screens: {
      sm: '640px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
      min500: '500px', // 👈 your custom breakpoint
    },
    extend: {
      colors: {
        'gold': {
          '50': '#fcf8f0',
          '100': '#f8eddc',
          '200': '#f0d8b8',
          '300': '#e5bc89',
          '400': '#da9a5d',
          '500': '#d2803d',
          '600': '#c46a32',
          '700': '#a3532b',
          '800': '#834429',
          '900': '#6a3924',
          '950': '#391c11',
        },
        'black': {
          '50': '#f6f6f6',
          '100': '#e7e7e7',
          '200': '#d1d1d1',
          '300': '#b0b0b0',
          '400': '#888888',
          '500': '#6d6d6d',
          '600': '#5d5d5d',
          '700': '#4f4f4f',
          '800': '#454545',
          '900': '#3d3d3d',
          '950': '#000000',
      },
        

      },
      
      fontFamily: {
        poppins: ["Poppins", "sans-serif"],
      },
    },
  },
  plugins: [],
}