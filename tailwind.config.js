/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#e6f7f8',
          100: '#cceff0',
          200: '#99dfe1',
          300: '#66cfd2',
          400: '#33bfc3',
          500: '#2ba0a3',
          600: '#228082',
          700: '#1a6062',
          800: '#114041',
          900: '#092021',
        },
        navy: {
          50: '#e7e8e9',
          100: '#cfd0d2',
          200: '#9fa2a5',
          300: '#6f7378',
          400: '#3f454b',
          500: '#24272d',
          600: '#1d1f24',
          700: '#16181b',
          800: '#0e1012',
          900: '#070809',
        },
        accent: {
          50: '#e6fce7',
          100: '#ccf9ce',
          200: '#99f39d',
          300: '#66ed6c',
          400: '#33e73b',
          500: '#03cc0b',
          600: '#02a309',
          700: '#027a07',
          800: '#015204',
          900: '#012902',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['Playfair Display', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
  safelist: [],
};
