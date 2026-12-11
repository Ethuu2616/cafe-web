/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        espresso: '#2B1810',
        caramel: '#8B4A25',
        'caramel-light': '#A0562B',
        'caramel-dark': '#7A3B1D',
        body: '#5A4638',
        cream: '#FBF3EA',
        blush: '#F5E3D3',
        'card-white': '#FFFFFF',
        border: '#EBD9C8',
      },
      fontFamily: {
        playfair: ['"Playfair Display"', 'Georgia', 'serif'],
        poppins: ['Poppins', 'sans-serif'],
      },
      borderRadius: {
        '2xl': '16px',
        '3xl': '20px',
        '4xl': '32px',
      },
      backgroundImage: {
        'cream-gradient': 'linear-gradient(135deg, #FBF3EA 0%, #F5E3D3 100%)',
        'caramel-btn': 'linear-gradient(135deg, #A0562B 0%, #7A3B1D 100%)',
      },
      boxShadow: {
        soft: '0 4px 24px rgba(43, 24, 16, 0.08)',
        card: '0 8px 32px rgba(43, 24, 16, 0.12)',
        'card-hover': '0 16px 48px rgba(43, 24, 16, 0.18)',
      },
      letterSpacing: {
        eyebrow: '0.25em',
      },
    },
  },
  plugins: [],
}
