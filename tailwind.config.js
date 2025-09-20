/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      scale: {
        '130': '1.3',
        '140': '1.4',
        '150': '1.5',
        '200': '2.0',
      }
    },
  },
  plugins: [],
};
