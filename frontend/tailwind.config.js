/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // ─── Shed Palette ─────────────────────────────────────────────
        shed: {
          950:  '#0A0E1A',
          900:  '#0F1628',
          850:  '#141C33',
          800:  '#1A2340',
          700:  '#243054',
          600:  '#2E3D68',
          500:  '#3B4E7E',
          400:  '#5B6FA3',
          300:  '#8494BE',
          200:  '#B3BDD8',
          100:  '#DDE2F0',
          50:   '#F0F3FA',
        },
        // ─── Amber Accent ─────────────────────────────────────────────
        amber: {
          600:  '#D97706',
          500:  '#F59E0B',
          400:  '#FBBF24',
          300:  '#FCD34D',
          200:  '#FDE68A',
          100:  '#FEF3C7',
        },
        // ─── Semantic ─────────────────────────────────────────────────
        canvas:    '#F0F3FA',
        surface:   '#FFFFFF',
        ink:       '#0A0E1A',
        muted:     '#5B6FA3',
        border:    '#DDE2F0',
        'border-dark': '#2E3D68',

        // Status
        available:   '#10B981',
        allocated:   '#3B82F6',
        maintenance: '#F59E0B',
        retired:     '#EF4444',
      },
      fontFamily: {
        sans:    ['Inter', 'system-ui', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
        mono:    ['JetBrains Mono', 'monospace'],
      },
      borderRadius: {
        'xl2': '1rem',
        'xl3': '1.5rem',
      },
      boxShadow: {
        'card':    '0 1px 3px rgba(10,14,26,0.06), 0 4px 16px rgba(10,14,26,0.04)',
        'card-lg': '0 4px 24px rgba(10,14,26,0.10), 0 1px 4px rgba(10,14,26,0.06)',
        'glow':    '0 0 24px rgba(251,191,36,0.20)',
        'glow-sm': '0 0 12px rgba(251,191,36,0.15)',
        'sidebar': '4px 0 24px rgba(10,14,26,0.25)',
        'nav':     '0 2px 16px rgba(10,14,26,0.08)',
      },
      backgroundImage: {
        'shed-gradient':  'linear-gradient(135deg, #0F1628 0%, #1A2340 50%, #0F1628 100%)',
        'amber-gradient': 'linear-gradient(135deg, #F59E0B 0%, #FBBF24 100%)',
        'card-gradient':  'linear-gradient(135deg, rgba(255,255,255,1) 0%, rgba(240,243,250,0.5) 100%)',
        'hero-mesh':      'radial-gradient(ellipse at 20% 50%, rgba(59,78,126,0.3) 0%, transparent 60%), radial-gradient(ellipse at 80% 20%, rgba(245,158,11,0.15) 0%, transparent 50%)',
      },
      animation: {
        'fade-in':    'fadeIn 0.3s ease-out',
        'slide-in':   'slideIn 0.3s ease-out',
        'float':      'float 6s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
        'shimmer':    'shimmer 2s linear infinite',
      },
      keyframes: {
        fadeIn:    { from: { opacity: '0', transform: 'translateY(8px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
        slideIn:   { from: { opacity: '0', transform: 'translateX(-12px)' }, to: { opacity: '1', transform: 'translateX(0)' } },
        float:     { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-12px)' } },
        pulseGlow: { '0%,100%': { boxShadow: '0 0 12px rgba(251,191,36,0.15)' }, '50%': { boxShadow: '0 0 28px rgba(251,191,36,0.35)' } },
        shimmer:   { from: { backgroundPosition: '-200% 0' }, to: { backgroundPosition: '200% 0' } },
      },
    },
  },
  plugins: [],
}
