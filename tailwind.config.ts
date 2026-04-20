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
        navy: {
          50:  '#F0F4FB',
          100: '#D9E4F5',
          200: '#B3C9EB',
          300: '#7FA2DA',
          400: '#4D7DC8',
          500: '#2651A0',
          600: '#1E3A6E',
          700: '#162B52',
          800: '#0F2040',
          900: '#0A1628',
          950: '#060D1B',
        },
        gold: {
          50:  '#FEF9EC',
          100: '#FAF3DC',
          200: '#F4E5B3',
          300: '#E8C976',
          400: '#DDB84E',
          500: '#C9A043',
          600: '#A8832E',
          700: '#876520',
        },
      },
      fontFamily: {
        playfair: ['var(--font-playfair)', 'Georgia', 'serif'],
        inter:    ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      animation: {
        'marquee':    'marquee 28s linear infinite',
        'float-up':  'floatUp 3s ease-in-out infinite',
        'float-down':'floatDown 3.5s ease-in-out infinite',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
      },
      keyframes: {
        marquee: {
          '0%':   { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        floatUp: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-8px)' },
        },
        floatDown: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(8px)' },
        },
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #C9A043 0%, #E8C976 50%, #C9A043 100%)',
        'navy-gradient': 'linear-gradient(135deg, #060D1B 0%, #0F2040 100%)',
      },
      boxShadow: {
        'gold-glow':   '0 0 30px rgba(201, 160, 67, 0.35)',
        'gold-glow-lg':'0 0 50px rgba(201, 160, 67, 0.45)',
        'dark-xl':     '0 30px 60px rgba(0, 0, 0, 0.45)',
      },
    },
  },
  plugins: [],
}

export default config
