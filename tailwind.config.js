/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          200: '#bae6fd',
          300: '#7dd3fc',
          400: '#38bdf8',
          500: '#0ea5e9',
          600: '#0284c7',
          700: '#0369a1',
          800: '#075985',
          900: '#0c4a6e',
        },
        surface: {
          DEFAULT: '#ffffff',
          secondary: '#f8fafc',
          tertiary: '#f1f5f9',
        },
        income: '#10b981',
        expense: '#ef4444',
        transfer: '#6366f1',
        saving: '#f59e0b',
      },
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', 'SF Pro Display', 'Segoe UI', 'sans-serif'],
      },
      borderRadius: {
        'ios': '8px',
        'ios-lg': '10px',
        'ios-xl': '14px',
      },
      boxShadow: {
        'ios-card': '0 2px 12px rgba(0,0,0,0.06)',
        'ios-sheet': '0 -8px 32px rgba(0,0,0,0.14)',
        'ios-nav': '0 -1px 0 rgba(0,0,0,0.08)',
        'glass': '0 4px 24px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04)',
        'glass-lg': '0 8px 32px rgba(0,0,0,0.1), 0 2px 4px rgba(0,0,0,0.06)',
      },
      screens: {
        'mobile': {'max': '430px'},
      },
    },
  },
  plugins: [],
}


