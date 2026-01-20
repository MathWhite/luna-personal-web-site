/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        luna: {
          darkest: 'var(--color-darkest, #021024)',
          dark: 'var(--color-dark, #052659)',
          blue: 'var(--color-blue, #5483B3)',
          light: 'var(--color-light, #7DA0CA)',
          glow: 'var(--color-glow, #C1E8FF)',
        },
      },
      animation: {
        'glow-pulse': 'glow-pulse 2s ease-in-out infinite',
      },
      keyframes: {
        'glow-pulse': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.5' },
        },
      },
    },
  },
  plugins: [],
};
