/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Poppins', 'sans-serif'],
        mono: ['ui-monospace', 'monospace'],
      },
      colors: {
        primary: '#000000',
        secondary: '#080808',
        accent: '#ffffff',
        border: '#222222',
        muted: '#999999',
      },
      backgroundImage: {
        'glow-gradient': 'radial-gradient(circle, rgba(255,255,255,0.06) 0%, rgba(0,0,0,0) 60%)',
        'fade-line': 'linear-gradient(to bottom, rgba(255,255,255,0.2) 0%, rgba(255,255,255,0) 100%)',
      }
    },
  },
  plugins: [],
}
