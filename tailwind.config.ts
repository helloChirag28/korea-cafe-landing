import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        obsidian:   '#07070C',
        void:       '#0D0D14',
        cream:      '#F5EDD6',
        ivory:      '#EDE4CC',
        neon:       '#FF4D4D',
        coral:      '#FF6B5B',
        blossom:    '#FFB7C5',
        matcha:     '#8FBC8F',
        gold:       '#D4A843',
        seoulBlue:  '#1B3A6B',
      },
      fontFamily: {
        display: ['var(--font-display)', 'serif'],
        body:    ['var(--font-body)', 'sans-serif'],
        mono:    ['var(--font-mono)', 'monospace'],
        korean:  ['var(--font-korean)', 'serif'],
      },
      animation: {
        'grain': 'grain 0.5s steps(1) infinite',
        'marquee': 'marquee 30s linear infinite',
        'float': 'float 6s ease-in-out infinite',
        'steam': 'steam 3s ease-in-out infinite',
      },
      keyframes: {
        grain: {
          '0%, 100%': { transform: 'translate(0,0)' },
          '10%': { transform: 'translate(-2%,-3%)' },
          '20%': { transform: 'translate(1%,2%)' },
          '30%': { transform: 'translate(-3%,1%)' },
          '40%': { transform: 'translate(2%,-2%)' },
          '50%': { transform: 'translate(-1%,3%)' },
          '60%': { transform: 'translate(3%,-1%)' },
          '70%': { transform: 'translate(-2%,2%)' },
          '80%': { transform: 'translate(1%,-3%)' },
          '90%': { transform: 'translate(-3%,2%)' },
        },
        marquee: {
          '0%':   { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-20px)' },
        },
        steam: {
          '0%':   { transform: 'translateY(0) scaleX(1)', opacity: '0.8' },
          '100%': { transform: 'translateY(-40px) scaleX(1.3)', opacity: '0' },
        },
      },
    },
  },
  plugins: [],
}
export default config
