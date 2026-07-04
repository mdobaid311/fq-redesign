/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Deep ocean navy — the FreightQuip base
        ink: {
          DEFAULT: '#04121c',
          50: '#eef4f8',
          100: '#d3e2ec',
          200: '#a7c4d8',
          300: '#6f9cb8',
          400: '#3d7194',
          500: '#1f5578',
          600: '#0f3d5c',
          700: '#0a2c44',
          800: '#071f30',
          900: '#04121c',
          950: '#020a11',
        },
        // Brand sky-blue (from the logo mark)
        sky: {
          DEFAULT: '#27aae1',
          50: '#eafaff',
          100: '#cbf0fe',
          200: '#9de3fd',
          300: '#5fd0fb',
          400: '#27aae1',
          500: '#1490c7',
          600: '#0f73a3',
          700: '#125d84',
          800: '#164e6d',
          900: '#17415c',
          950: '#0d2a3d',
        },
        // Industrial safety yellow — the heavy-equipment accent
        accent: {
          DEFAULT: '#ffc400',
          50: '#fffbea',
          100: '#fff3c4',
          200: '#ffe58a',
          300: '#ffd54f',
          400: '#ffc400',
          500: '#f0a800',
          600: '#cc8a00',
          700: '#a36b00',
          800: '#7a4f05',
          900: '#5c3c08',
          950: '#3d2705',
        },
        // Signal green (logo swoosh)
        signal: {
          DEFAULT: '#39b54a',
          400: '#4cc95d',
          500: '#39b54a',
          600: '#2b9a3c',
        },
        // Ember orange accent
        ember: {
          DEFAULT: '#F37021',
          400: '#ff8a44',
          500: '#F37021',
          600: '#d95a12',
        },
        haze: '#f4f7fa',
      },
      fontFamily: {
        sans: ['Aptos', 'Inter', 'system-ui', 'sans-serif'],
        display: ['"Barlow Condensed"', 'Sora', 'Aptos', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        '10xl': '9rem',
      },
      maxWidth: {
        '8xl': '88rem',
      },
      borderRadius: {
        '4xl': '2rem',
      },
      transitionTimingFunction: {
        smooth: 'cubic-bezier(0.22, 1, 0.36, 1)',
        power: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'marquee-rev': {
          '0%': { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        'spin-slow': {
          to: { transform: 'rotate(360deg)' },
        },
        shimmer: {
          '100%': { transform: 'translateX(100%)' },
        },
      },
      animation: {
        marquee: 'marquee var(--marquee-duration, 40s) linear infinite',
        'marquee-rev': 'marquee-rev var(--marquee-duration, 40s) linear infinite',
        float: 'float 6s ease-in-out infinite',
        'spin-slow': 'spin-slow 22s linear infinite',
      },
    },
  },
  plugins: [],
}
