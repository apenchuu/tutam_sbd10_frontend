import type { Config } from 'tailwindcss';

export default {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'bg': {
          primary: '#080616',
          secondary: '#1A1953',
        },
        'accent': {
          mid: '#162E93',
          electric: '#2F2FE4',
        },
        'text': {
          primary: '#EEEEFF',
          muted: '#7B79B5',
        },
        'border': {
          subtle: 'rgba(47, 47, 228, 0.15)',
          hover: 'rgba(47, 47, 228, 0.55)',
        },
      },
      fontFamily: {
        playfair: ['Playfair Display', 'Georgia', 'serif'],
        jakarta: ['Plus Jakarta Sans', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'card-hover': '0 24px 64px rgba(47, 47, 228, 0.28)',
        'button-hover': '0 8px 28px rgba(47, 47, 228, 0.4)',
      },
    },
  },
  plugins: [],
} satisfies Config;
