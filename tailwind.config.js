export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#f5f1e6',
        darkgreen: '#275d4c',
        olive: '#335932',
        softtaupe: '#d3c6b4',
        blush: '#f5e8df',
      },
      boxShadow: {
        soft: '0 24px 80px rgba(39, 93, 76, 0.12)',
        glow: '0 0 120px rgba(245, 241, 230, 0.18)',
      },
      backgroundImage: {
        'cream-veil': 'radial-gradient(circle at top left, rgba(245,241,230,0.9), transparent 35%), radial-gradient(circle at bottom right, rgba(51,89,50,0.12), transparent 32%)',
      },
      fontFamily: {
        elegant: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
