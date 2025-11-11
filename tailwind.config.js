/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  theme: {
    extend: {
      colors: {
        'primary-purple': 'var(--primary-purple)',
        'primary-blue': 'var(--primary-blue)',
        'dark-text': 'var(--dark-text)',
        'body-text': 'var(--body-text)',
        'border-light': 'var(--border-light)',
        'background-white': 'var(--background-white)',
        'background-light': 'var(--background-light)',
      },
    },
  },
  plugins: [],
}