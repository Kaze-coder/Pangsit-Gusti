/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      screens: {
        'xs': '380px',
      },
      colors: {
        gusti: {
          orange: '#FF5E00',
          darkorange: '#EA580C',
          amber: '#F59E0B',
          charcoal: '#18181B',
          dark: '#0F172A',
        },
        gacoan: {
          blue: '#18181B',
          pink: '#FF5E00',
          darkpink: '#EA580C',
          yellow: '#F59E0B',
        }
      },
      fontFamily: {
        fredoka: ['Fredoka', '"Fredoka One"', 'sans-serif'],
        nunito: ['Nunito', 'sans-serif'],
        poppins: ['Poppins', 'sans-serif'],
        oswald: ['Oswald', 'sans-serif'],
      },
      keyframes: {
        wobble: {
          '0%, 100%': { transform: 'rotate(0)' },
          '15%': { transform: 'rotate(-6deg)' },
          '30%': { transform: 'rotate(5deg)' },
          '45%': { transform: 'rotate(-4deg)' },
          '60%': { transform: 'rotate(2deg)' },
          '75%': { transform: 'rotate(-1deg)' },
        },
        dynamicBounce: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        floatingCard: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        }
      },
      animation: {
        wobble: 'wobble 0.6s ease-in-out',
        'dynamic-bounce': 'dynamicBounce 3.5s ease-in-out infinite',
        'floating-card': 'floatingCard 2.5s ease-in-out infinite',
      }
    },
  },
  plugins: [],
}
