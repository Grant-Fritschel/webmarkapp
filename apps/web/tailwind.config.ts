import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
    './styles/**/*.{ts,tsx,css}',
    '../**/src/**/*.{ts,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        primary: 'rgb(var(--color-primary) / <alpha-value>)',
        secondary: 'rgb(var(--color-secondary) / <alpha-value>)',
        bg: 'rgb(var(--color-bg) / <alpha-value>)',
        text: 'rgb(var(--color-text) / <alpha-value>)'
      },
      fontFamily: {
        heading: 'var(--font-heading)',
        body: 'var(--font-body)'
      },
      borderRadius: {
        DEFAULT: 'var(--radius-base)',
        lg: 'calc(var(--radius-base) * 1.333)',
        full: '9999px'
      },
      spacing: {
        xs: 'calc(var(--space-base) * 0.5)',
        sm: 'calc(var(--space-base) * 0.75)',
        md: 'var(--space-base)',
        lg: 'calc(var(--space-base) * 1.5)',
        xl: 'calc(var(--space-base) * 2)',
        '2xl': 'calc(var(--space-base) * 3)'
      },
      boxShadow: {
        card: '0 10px 30px -12px rgb(15 23 42 / 0.25)'
      }
    }
  },
  plugins: [require('@tailwindcss/forms')]
};

export default config;
