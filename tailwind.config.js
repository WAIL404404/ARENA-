/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#F4F0E5',
        bone: '#EFEADC',
        ink: '#131109',
        mist: '#DAD3C2',
        lime: '#D8FB4B',
        violet: '#5A31F4',
        coral: '#FF5A2B',
        sky: '#9ED2FF',
        sun: '#FFC93C',
      },
      fontFamily: {
        display: ['"Bricolage Grotesque Variable"', 'Bricolage Grotesque', 'sans-serif'],
        sans: ['"Inter Variable"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono Variable"', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        hard: '4px 4px 0 0 #131109',
        'hard-sm': '2px 2px 0 0 #131109',
        'hard-lg': '8px 8px 0 0 #131109',
        'hard-lime': '4px 4px 0 0 #D8FB4B',
        'hard-paper': '4px 4px 0 0 #F4F0E5',
      },
      borderRadius: {
        xl2: '18px',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'slide-up': {
          '0%': { transform: 'translateY(14px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        'pop-in': {
          '0%': { transform: 'scale(.94)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
      },
      animation: {
        marquee: 'marquee 32s linear infinite',
        'slide-up': 'slide-up .5s cubic-bezier(.22,1,.36,1) both',
        'pop-in': 'pop-in .22s cubic-bezier(.22,1,.36,1) both',
      },
    },
  },
  plugins: [],
}
