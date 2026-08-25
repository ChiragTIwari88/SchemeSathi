/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gov: {
          50: '#f0f7ff',
          100: '#e0effe',
          200: '#bae0fd',
          300: '#7cc8fb',
          400: '#36abf7',
          500: '#0c90e7',
          600: '#0272c5',
          700: '#035ba0',
          800: '#074d83',
          900: '#0c416e',
          950: '#082a4a',
        },
        navy: {
          50: '#f4f6fb',
          100: '#e8ecf6',
          200: '#ccd8ed',
          300: '#a1bbdf',
          400: '#6f97cd',
          500: '#4c78bc',
          600: '#395fa3',
          700: '#2f4c84',
          800: '#2a416d',
          900: '#0F2942', // Deep primary navy
          950: '#081726',
        },
        saffron: {
          500: '#FF9933',
          600: '#E67E22',
        },
        success: {
          50: '#ecfdf5',
          100: '#d1fae5',
          500: '#10b981',
          600: '#059669',
          700: '#047857',
        },
        warning: {
          50: '#fffbeb',
          100: '#fef3c7',
          500: '#f59e0b',
          600: '#d97706',
          700: '#b45309',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      boxShadow: {
        'card': '0 2px 12px -2px rgba(15, 41, 66, 0.08), 0 4px 24px -4px rgba(15, 41, 66, 0.04)',
        'card-hover': '0 8px 30px -4px rgba(15, 41, 66, 0.12), 0 4px 16px -2px rgba(15, 41, 66, 0.06)',
        'elevated': '0 20px 40px -10px rgba(15, 41, 66, 0.15)',
      },
      animation: {
        'pulse-subtle': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'fade-in': 'fadeIn 0.3s ease-out forwards',
        'slide-up': 'slideUp 0.4s ease-out forwards',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        }
      }
    },
  },
  plugins: [],
}
