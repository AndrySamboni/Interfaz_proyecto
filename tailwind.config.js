/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class', // Permite activar el modo oscuro
  theme: {
    extend: {
      colors: {
        sena: {
          green: "#39A900",
          greenDark: "#2D8600",
          yellow: "#FFD100",
          black: "#000000",
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui'],
      },
    },
  },
  plugins: [],
}
