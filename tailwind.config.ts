import type { Config } from 'tailwindcss'

export default {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eefcf5',
          100: '#d6f7e6',
          200: '#acefcd',
          300: '#79e2b0',
          400: '#41cd8e',
          500: '#1fb77c',
          600: '#159466',
          700: '#127656',
          800: '#115e47',
          900: '#0f4d3b'
        }
      }
    },
  },
  plugins: [],
} satisfies Config
