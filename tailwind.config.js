/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Devflow-ish but unique
        primary: {
          50: '#f3f4ff',
          100: '#e4e6ff',
          200: '#c3c7ff',
          300: '#9fa2ff',
          400: '#7a7bff',
          500: '#5b56ff',  // main
          600: '#433dcc',
          700: '#322e99',
          800: '#211f66',
          900: '#141339',
        },
        accent: {
          50: '#fff5ec',
          100: '#ffe6cf',
          200: '#ffc6a0',
          300: '#ffa16b',
          400: '#ff8241',  // main accent (soft orange)
          500: '#ff6c1e',
          600: '#e34f0d',
          700: '#b63c0e',
          800: '#7f2a0e',
          900: '#451608',
        },
        ink: '#0b1020',        // dark background
        mist: '#f5f7ff',       // light section background
        line: '#e0e3ff',       // subtle borders
      },
      boxShadow: {
        soft: '0 18px 40px rgba(20,16,57,0.18)',
      },
      borderRadius: {
        '2xl': '1.25rem',
        '3xl': '1.75rem',
      },
    },
  },
  plugins: [],
}

