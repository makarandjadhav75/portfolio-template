/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        primary: '#0a0a0a',
        secondary: '#171717',
        accent: '#3b82f6',
        muted: '#737373',
      },
    },
  },
  plugins: [],
}
