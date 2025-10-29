/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  theme: {
    extend: {
      colors: {
        'stripe-purple': '#6772e5',
        'stripe-blue': '#24b47e',
        'stripe-pink': '#ff5a5f',
        'stripe-orange': '#ff9500',
        'stripe-dark': '#0a2540',
        'stripe-gray': '#425466',
        'stripe-light-gray': '#8898aa',
        'gradient-start': '#ff5a5f',
        'gradient-middle': '#6772e5',
        'gradient-end': '#ff9500'
      },
      backgroundImage: {
        'stripe-gradient': 'linear-gradient(135deg, #ff5a5f 0%, #6772e5 50%, #ff9500 100%)'
      },
      fontFamily: {
        'sans': ['Inter', 'system-ui', '-apple-system', 'sans-serif']
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem'
      }
    },
  },
  plugins: [],
}