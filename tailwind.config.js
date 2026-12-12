/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream:    '#F8F3EC',
        beige:    '#F1E8DC',
        espresso: '#1E140E',
        caramel:  '#B08A5B',
        ink:      '#2B211B',
        muted:    '#6B5E55',
      },
      fontFamily: {
        serif:  ['"DM Serif Display"', 'Georgia', 'serif'],
        script: ['"Dancing Script"', 'cursive'],
        sans:   ['Poppins', 'sans-serif'],
      },
      maxWidth: { container: '1200px' },
      boxShadow: {
        soft: '0 6px 20px rgba(30,20,14,0.08)',
        lift: '0 12px 28px rgba(30,20,14,0.14)',
      },
      screens: {
        sm: '480px',
        md: '768px',
        lg: '992px',
        xl: '1280px',
      },
    },
  },
  plugins: [],
};
