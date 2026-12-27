import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: ['class'],
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/features/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    '../../packages/ui-tokens/src/**/*.{ts,tsx}',
    '../../packages/domain/src/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Semantic top-level tokens used by the Bumpo UI.
        blue: {
          DEFAULT: '#1444F5',
          dark: '#0E34C4',
          50: '#E8EDFF',
          100: '#CFD9FF',
        },
        orange: {
          DEFAULT: '#FF5A1F',
          50: '#FFEDE5',
          100: '#FFD6C4',
          text: '#B83A08',
        },
        ink: {
          DEFAULT: '#0B1020',
          2: '#3A4256',
        },
        muted: '#5B6478',
        line: '#E3E6EE',
        background: '#F6F7FA',
        green: {
          DEFAULT: '#0E7A4F',
          50: '#E2F5EC',
        },
        surface: {
          soft: '#EEF0F6',
          field: '#E7EAF3',
        },
        // Brand-prefixed aliases kept for existing screens and shared usage.
        brand: {
          blue: '#1444F5',
          'blue-dark': '#0E34C4',
          'blue-50': '#E8EDFF',
          'blue-100': '#CFD9FF',
          orange: '#FF5A1F',
          'orange-50': '#FFEDE5',
          'orange-100': '#FFD6C4',
          'orange-text': '#B83A08',
          ink: '#0B1020',
          'ink-2': '#3A4256',
          muted: '#5B6478',
          line: '#E3E6EE',
          background: '#F6F7FA',
          green: '#0E7A4F',
          'green-50': '#E2F5EC',
        },
      },
      fontFamily: {
        sans: ['var(--font-sans)'],
        ethiopic: ['var(--font-ethiopic)'],
      },
      borderRadius: {
        sm: '12px',
        md: '14px',
        lg: '18px',
        xl: '24px',
        '2xl': '28px',
        full: '9999px',
      },
      boxShadow: {
        card: '0 1px 2px rgba(11,16,32,.06), 0 8px 24px rgba(11,16,32,.06)',
        glass: '0 8px 32px rgba(20,68,245,.10)',
        seg: '0 1px 3px rgba(11,16,32,.14)',
        fab: '0 10px 24px rgba(255,90,31,.35)',
      },
    },
  },
  plugins: [],
};

export default config;
