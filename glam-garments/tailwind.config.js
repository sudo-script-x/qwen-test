/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'brand-offwhite': '#FAF9F6',
        'brand-dark': '#1A1A1A',
        'brand-red': '#8B2F2F',
        'brand-orange': '#C84B31',
        'lightgreen': '#F5F7E8',
        'limestroke': '#A4D65E',
      },
      fontFamily: {
        montserrat: ['Montserrat', 'sans-serif'],
        'playfair-display': ['Playfair Display', 'serif'],
        inter: ['Inter', 'sans-serif'],
      },
      maxWidth: {
        'ultra': '1800px',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'marquee': 'marquee 25s linear infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-100%)' },
        },
      },
    },
  },
  plugins: [],
}
