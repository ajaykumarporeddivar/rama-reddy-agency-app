import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    colors: {
      primary: {
        600: '#3498db',
        700: '#2c6f9e',
      },
      surface: '#f7f7f7',
      muted: '#ccc',
      destructive: '#e74c3c',
    },
    fontFamily: {
      sans: ['Inter', 'sans-serif'],
      mono: ['Mono', 'monospace'],
    },
    borderRadius: {
      sm: '0.25rem',
      md: '0.5rem',
      lg: '1rem',
    },
  },
  keyframes: {
    fadeIn: {
      '0%': { opacity: 0 },
      '100%': { opacity: 1 },
    },
    slideUp: {
      '0%': { transform: 'translateY(100%)' },
      '100%': { transform: 'translateY(0)' },
    },
    pulseDot: {
      '0%': { transform: 'scale(0.5)' },
      '100%': { transform: 'scale(1)' },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
};

export default config;