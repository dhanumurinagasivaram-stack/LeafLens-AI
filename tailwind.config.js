/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx}'
  ],
  theme: {
    extend: {
      colors: {
        leaf: {
          50: '#f5f9f2',
          100: '#e7f1de',
          200: '#cfe2b7',
          300: '#b5cf8d',
          400: '#8fb867',
          500: '#68963f',
          600: '#4f7a32',
          700: '#3e5f28',
          800: '#334b20',
          900: '#263b1a'
        }
      }
    }
  },
  plugins: []
}
