/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily:{},
      colors:{
        'primary':'#5E1675',
        'secondary':'#EE4266',
        'tertiary':'#FFD23F',
        'quaternary':'#337357'
      }
    },
  },
  plugins: [],
}