/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      // ✅ Add your 3D custom utilities here
      transformStyle: {
        'preserve-3d': 'preserve-3d',
      },
      perspective: {
        1200: '1200px',
      },
    },
  },
  plugins: [
    // ✅ Add a plugin to register custom CSS utilities
    function ({ addUtilities }) {
      addUtilities({
        '.transform-style-preserve-3d': {
          transformStyle: 'preserve-3d',
        },
        '.perspective-1200': {
          perspective: '1200px',
        },
      });
    },
  ],
};
