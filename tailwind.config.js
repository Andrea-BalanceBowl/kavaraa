/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      // ============================================================
      // REPLACE ASSETS: Update these colors to match your brand guide
      // Consumer Kavaraa: warm, bold, culture-forward
      // Health Portal: clean, clinical, professional
      // ============================================================
      colors: {
        // Consumer brand palette
        kav: {
          orange: '#F5671F',
          gold: '#F5A623',
          red: '#D94F3D',
          green: '#2D7A4F',
          cream: '#FBF5EE',
          charcoal: '#1A1A1A',
          warm: '#F7EDE2',
        },
        // Health portal palette
        health: {
          navy: '#0D2340',
          teal: '#0B7A75',
          slate: '#3D5166',
          light: '#F0F4F8',
          accent: '#00A878',
        },
      },
      fontFamily: {
        // REPLACE ASSETS: Swap these with your brand fonts
        // Consumer: bold, expressive display font
        display: ['var(--font-display)', 'Georgia', 'serif'],
        // Body: clean readable sans-serif
        sans: ['var(--font-body)', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
