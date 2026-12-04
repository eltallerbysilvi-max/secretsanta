/** Configuración de Tailwind: paleta festiva y tipografías de la app. */
module.exports = {
  content: [], // el script scripts/inline-tailwind.mjs indica qué archivo escanear
  theme: {
    extend: {
      colors: {
        pine:  { 50: '#f1f8f4', 100: '#dcefe6', 200: '#b5dcc9', 700: '#1b6650', 800: '#14503f', 900: '#0f3b2f', 950: '#0a271f' },
        berry: { 50: '#fff1f2', 100: '#fde4e6', 500: '#d93a4c', 600: '#c0283b', 700: '#9f1d2d' },
        cream: { 50: '#fffaf2', 100: '#fbf1e1', 200: '#f3e2c6' },
        gold:  { 300: '#f3cc6b', 400: '#e8b54a', 500: '#d99c2b' }
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif']
      }
    }
  }
};
