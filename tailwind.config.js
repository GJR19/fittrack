/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          main: '#101522',
          secondary: '#0C1018',
          card: '#111624',
          elevated: '#161C2E',
          input: '#0D121D',
        },
        light: {
          cream: '#F4F2ED',
        },
        brand: {
          primary: '#FF6B25',
          red: '#EF2929',
          orange: '#FF8A24',
        },
        text: {
          primary: '#FFFFFF',
          secondary: '#A5AEC0',
          muted: '#6E7891',
        },
        border: {
          subtle: '#252B3B',
          strong: '#323A4F',
        },
      },
      fontFamily: {
        display: ['"Montserrat"', 'sans-serif'],
        sans: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
};
