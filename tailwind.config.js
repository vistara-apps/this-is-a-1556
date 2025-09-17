/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(210, 30%, 98%)',
        text: 'hsl(210, 60%, 15%)',
        muted: 'hsl(210, 30%, 45%)',
        accent: 'hsl(160, 100%, 35%)',
        primary: 'hsl(210, 95%, 50%)',
        surface: 'hsl(0, 0%, 100%)',
      },
      borderRadius: {
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
      },
      spacing: {
        'sm': '4px',
        'md': '8px',
        'lg': '16px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(210, 30%, 15%, 0.08)',
      },
      animation: {
        'fade-in': 'fadeIn 200ms cubic-bezier(0.2, 0, 0.2, 1)',
        'slide-up': 'slideUp 200ms cubic-bezier(0.2, 0, 0.2, 1)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(8px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}