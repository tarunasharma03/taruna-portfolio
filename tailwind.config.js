/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['DM Sans', 'sans-serif'],
        display: ['Space Grotesk', 'sans-serif'],
      },
      colors: {
        ink: '#090b14',
        panel: '#111522',
        violet: '#a78bfa',
        cyan: '#67e8f9',
      },
      boxShadow: {
        glow: '0 0 70px rgba(139, 92, 246, 0.18)',
      },
    },
  },
  plugins: [],
}
