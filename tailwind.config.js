import defaultTheme from 'tailwindcss/defaultTheme.js';

export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Unified brand palette
        primary: '#20c997',
        background: '#151515',
        surface: '#1e1e1e',
        neutral: '#bdbdbd',
        // Override yellow scale to use brand primary teal shade so
        // existing classes like `text-yellow-500` automatically pick up the new hue
        yellow: {
          400: '#1db292', // lighter shade
          500: '#20c997', // base brand color
          600: '#1aa582', // darker shade
        },
        gray: {
          800: '#151515',
          900: '#0f0f0f',
          950: '#0b0b0b',
        },
      },
      fontFamily: {
        sans: ['Inter', ...defaultTheme.fontFamily.sans],
      },
    },
  },
  plugins: [],
};
