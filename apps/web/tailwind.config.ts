import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        jade: { 50: '#edf7f2', 100: '#d3ebdf', 500: '#197254', 600: '#145f46', 700: '#0f4c3a', 800: '#0b3b2d' },
        cream: { 50: '#fffdf7', 100: '#fbf7ed', 200: '#f3ead6' },
        gold: { 400: '#cba24a', 500: '#b68a32' },
        ink: '#202824',
      },
      boxShadow: { card: '0 18px 45px rgba(15, 76, 58, 0.08)' },
      borderRadius: { '4xl': '2rem' },
      fontFamily: { sans: ['Vazirmatn', 'Tahoma', 'Arial', 'sans-serif'] },
    },
  },
  plugins: [],
} satisfies Config;
