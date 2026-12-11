const flattenColorPalette = require('tailwindcss/lib/util/flattenColorPalette').default;
function addVariablesForColors({ addBase, theme }) {
  const allColors = flattenColorPalette(theme('colors'));
  const newVars = Object.fromEntries(Object.entries(allColors).map(([key, val]) => [`--${key}`, val]));
  addBase({ ':root': newVars });
}
module.exports = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: { extend: {
    colors: { forest: '#123b2b', leaf: '#1e6245', sun: '#f4cf45', tangerine: '#ef8b35' },
    animation: { aurora: 'aurora 60s linear infinite', 'float':'float 7s ease-in-out infinite' },
    keyframes: {
      aurora: { from: { backgroundPosition: '50% 50%, 50% 50%' }, to: { backgroundPosition: '350% 50%, 350% 50%' } },
      float: { '0%,100%': { transform:'translateY(0)' }, '50%': { transform:'translateY(-12px)' } }
    }
  }},
  plugins: [addVariablesForColors]
};
