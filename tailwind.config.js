/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          burgundy: "#8C4A63", // Primary Rose Burgundy
          mauve: "#B784A7",    // Soft Mauve Rose
          blush: "#EBCFD3",    // Blush Pink
          gold: "#D4B483",     // Champagne Gold
          cream: "#FDF8F4",    // Cream (Primary BG)
          ivory: "#F8F3EE",    // Warm Ivory (Secondary BG)
          sage: "#B7C4AE",     // Sage Green
          charcoal: "#4A3A3A", // Body Text
        }
      },
      fontFamily: {
        heading: ["Cormorant Garamond", "Playfair Display", "serif"],
        body: ["Inter", "Manrope", "sans-serif"],
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(140, 74, 99, 0.04)',
        'glass-hover': '0 12px 40px 0 rgba(140, 74, 99, 0.08)',
        'gold-glow': '0 0 15px rgba(212, 180, 131, 0.15)',
      },
      backdropBlur: {
        'xs': '2px',
      }
    },
  },
  plugins: [],
}
