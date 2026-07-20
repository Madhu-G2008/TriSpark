/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./data/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        studio: {
          bg: '#0F1015',         // Obsidian Dark Background
          card: '#161820',       // Deep Slate Card
          cardBorder: '#272A36', // Soft Slate Border
          dark: '#0B0C0F',       // Pure Black
          text: '#F3ECE1',       // Soft Pearl Cream Text
          muted: '#9E9AA7',      // Muted Lavender Gray
          wood: '#C48A58',       // Warm Scandinavian Amber Oak
          terracotta: '#D97A5B', // Warm Terracotta Accent
          sage: '#5F846C',       // Emerald Velvet
          gold: '#D4AF37',       // Champagne Gold
          goldLight: '#2C2718',  // Dark Gold Glow Tint
          sand: '#1F212B',       // Soft Sand Container
          emerald: '#163828',    // Deep Emerald Container
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
        serif: ['Syne', 'Plus Jakarta Sans', 'sans-serif'],
        display: ['Syne', 'sans-serif'],
      },
      boxShadow: {
        'warm': '0 10px 30px -5px rgba(0, 0, 0, 0.4)',
        'warm-hover': '0 20px 40px -10px rgba(212, 175, 55, 0.15)',
        'gold-glow': '0 0 30px 0 rgba(212, 175, 55, 0.25)',
        'glass-dark': '0 12px 40px 0 rgba(0, 0, 0, 0.6)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'spin-slow': 'spin 12s linear infinite',
        'shimmer': 'shimmer 2.5s infinite linear',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        }
      }
    },
  },
  plugins: [],
}
