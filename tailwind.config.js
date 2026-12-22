/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0F766E',
          aqua: '#0D9488',
          light: '#CCFBF1',
          foreground: '#FFFFFF',
        },
        lavender: {
          DEFAULT: '#7C3AED',
          soft: '#EDE9FE',
          deep: '#5B21B6',
        },
        coral: {
          DEFAULT: '#F43F5E',
          warm: '#FF6B6B',
          peach: '#FFEDD5',
          soft: '#FFF1F2',
        },
        softblue: {
          DEFAULT: '#0284C7',
          light: '#E0F2FE',
        },
        mint: {
          DEFAULT: '#16A34A',
          light: '#DCFCE7',
        },
        surface: '#F5F7FF',
        ink: '#0F172A',
        success: '#16A34A',
        warning: '#F59E0B',
        emergency: '#DC2626',
      },
      fontFamily: {
        sans: [
          '"Noto Sans"',
          '"Noto Sans Tamil"',
          '"Noto Sans Devanagari"',
          '"Noto Sans Telugu"',
          '"Noto Sans Malayalam"',
          '"Noto Sans Kannada"',
          'system-ui',
          '-apple-system',
          'sans-serif',
        ],
      },
      keyframes: {
        'sos-pulse': {
          '0%, 100%': {
            boxShadow:
              '0 0 0 0 rgba(220, 38, 38, 0.55), 0 0 40px rgba(244, 63, 94, 0.45)',
          },
          '50%': {
            boxShadow:
              '0 0 0 26px rgba(220, 38, 38, 0), 0 0 65px rgba(251, 113, 133, 0.65)',
          },
        },
        'heartbeat': {
          '0%, 100%': { transform: 'scale(1)' },
          '14%': { transform: 'scale(1.045)' },
          '28%': { transform: 'scale(1)' },
          '42%': { transform: 'scale(1.03)' },
          '70%': { transform: 'scale(1)' },
        },
        'gradient-shift': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        'mesh-float': {
          '0%, 100%': { transform: 'translate3d(0px, 0px, 0px) scale(1)' },
          '50%': { transform: 'translate3d(22px, -20px, 0px) scale(1.08)' },
        },
        'wave-bar': {
          '0%, 100%': { transform: 'scaleY(0.32)' },
          '50%': { transform: 'scaleY(1)' },
        },
      },
      animation: {
        'sos-pulse': 'sos-pulse 2s ease-in-out infinite',
        'heartbeat': 'heartbeat 2.4s ease-in-out infinite',
        'gradient-shift': 'gradient-shift 16s ease infinite',
        'mesh-float': 'mesh-float 11s ease-in-out infinite',
        'wave-bar': 'wave-bar 0.75s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
