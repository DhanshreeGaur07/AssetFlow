/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#F7F9FB',
        surface: '#FFFFFF',
        primary: '#000000',
        content: '#111827',
        secondary: '#6B7280',
        border: '#E5E7EB',
        danger: '#EF4444',
        'danger-bg': '#FEE2E2',
        'sidebar-active': '#F3F4F6',
        'sidebar-hover': '#F9FAFB',
        'btn-secondary-bg': '#F9FAFB'
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Hanken Grotesk', 'sans-serif'],
      },
      maxWidth: {
        '7xl': '1280px'
      }
    },
  },
  plugins: [],
}
