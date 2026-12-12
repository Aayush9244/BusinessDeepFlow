/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#f0f4f8',
          100: '#d9e2ec',
          200: '#bcccdc',
          300: '#9fb3c8',
          400: '#829ab1',
          500: '#627d98',
          600: '#486581',
          700: '#334e68',
          800: '#243b53',
          900: '#102a43',
          950: '#0a1a2e',
        },
        teal: {
          50: '#effcf9',
          100: '#c8f7ef',
          200: '#91eddd',
          300: '#58ddb0',
          400: '#2cc9a0',
          500: '#0eac82',
          600: '#068a6a',
          700: '#056d56',
          800: '#045445',
          900: '#043f38',
          950: '#022a25',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Sora', 'Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
