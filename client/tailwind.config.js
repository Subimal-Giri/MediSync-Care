/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // MediSync Care brand - clinical red on off-white, matching the
        // existing logo/navbar rather than a generic SaaS blue.
        brand: {
          50: '#FEF2F2',
          100: '#FDE4E4',
          200: '#FBCACA',
          300: '#F5A3A3',
          400: '#EC6F6F',
          500: '#E11D1D', // primary
          600: '#C81414',
          700: '#A50F0F',
          800: '#7A0E0E',
          900: '#4D0808',
        },
        ink: '#1A1D23',
        canvas: '#F7F6F4',
      },
      fontFamily: {
        display: ['"Manrope"', 'system-ui', 'sans-serif'],
        body: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(26,29,35,0.06), 0 4px 12px rgba(26,29,35,0.05)',
      },
    },
  },
  plugins: [],
};
