import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        obsidian: '#050816',
        navy: {
          950: '#040612',
          900: '#050816',
          850: '#0B1224',
          800: '#111C38',
          700: '#1B2B52',
        },
        electric: {
          500: '#2563EB',
          400: '#3B82F6',
          600: '#1D4ED8',
        },
        cyan: {
          electric: '#00D4FF',
          glow: 'rgba(0, 212, 255, 0.35)',
        },
        violet: {
          subtle: '#7C3AED',
        },
        slateText: {
          primary: '#F8FAFC',
          muted: '#94A3B8',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        'cyan-glow': '0 0 28px rgba(0, 212, 255, 0.28)',
        'blue-glow': '0 0 36px rgba(37, 99, 235, 0.3)',
        'glass-card': '0 16px 40px -12px rgba(2, 6, 23, 0.85)',
      },
      backgroundImage: {
        'cyber-radial':
          'radial-gradient(circle at 20% 20%, rgba(37, 99, 235, 0.16), transparent 45%), radial-gradient(circle at 80% 75%, rgba(0, 212, 255, 0.12), transparent 45%), radial-gradient(circle at 50% 45%, rgba(124, 58, 237, 0.08), transparent 55%)',
      },
    },
  },
  plugins: [],
};

export default config;
