/** @type {import('tailwindcss').Config} */
const token = (name) => `rgb(var(--t-${name}) / <alpha-value>)`;

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        page: token('page'),
        surface: token('surface'),
        raise: token('raise'),
        sunken: token('sunken'),
        line: token('line'),
        ink: token('ink'),
        'ink-soft': token('ink-soft'),
        'ink-faint': token('ink-faint'),
        accent: token('accent'),
        'accent-ink': token('accent-ink'),
        'accent-soft': token('accent-soft'),
        good: token('good'),
        warn: token('warn'),
        danger: token('danger'),
        // Legacy brand anchors retained as aliases so untouched files keep working.
        navy: token('surface'),
        cyan: token('accent'),
      },
      fontFamily: {
        sans: [
          'Inter var',
          'Inter',
          'system-ui',
          '-apple-system',
          'Segoe UI',
          'Roboto',
          'Helvetica Neue',
          'Arial',
          'sans-serif',
        ],
        display: [
          'Inter var',
          'Inter',
          'system-ui',
          '-apple-system',
          'Segoe UI',
          'Roboto',
          'sans-serif',
        ],
      },
      letterSpacing: {
        display: '-0.035em',
        tighter2: '-0.022em',
      },
      maxWidth: {
        prose2: '68ch',
        shell: '78rem',
      },
      borderRadius: {
        xl2: '1.25rem',
        card: '1rem',
      },
      boxShadow: {
        card: 'var(--t-shadow-card)',
        lift: 'var(--t-shadow-lift)',
        ring: 'var(--t-shadow-ring)',
      },
      transitionTimingFunction: {
        smooth: 'cubic-bezier(0.22, 1, 0.36, 1)',
        snap: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translate3d(0, 22px, 0)' },
          '100%': { opacity: '1', transform: 'none' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        float: {
          '0%,100%': { transform: 'translate3d(0,0,0)' },
          '50%': { transform: 'translate3d(0,-14px,0)' },
        },
        drift: {
          '0%': { transform: 'translate3d(0,0,0) scale(1)' },
          '50%': { transform: 'translate3d(3%, -4%, 0) scale(1.08)' },
          '100%': { transform: 'translate3d(0,0,0) scale(1)' },
        },
        'aurora-pan': {
          '0%': { transform: 'translate3d(-6%, -2%, 0) rotate(0deg)' },
          '50%': { transform: 'translate3d(6%, 3%, 0) rotate(6deg)' },
          '100%': { transform: 'translate3d(-6%, -2%, 0) rotate(0deg)' },
        },
        'veil-slide': {
          '0%': { backgroundPosition: '0 0' },
          '100%': { backgroundPosition: '64px 64px' },
        },
        sheen: {
          '0%': { transform: 'translateX(-120%)' },
          '100%': { transform: 'translateX(220%)' },
        },
        'pulse-ring': {
          '0%': { opacity: '0.55', transform: 'scale(0.85)' },
          '70%': { opacity: '0', transform: 'scale(1.9)' },
          '100%': { opacity: '0', transform: 'scale(1.9)' },
        },
        'sweep-in': {
          '0%': { clipPath: 'inset(0 100% 0 0)', opacity: '0.4' },
          '100%': { clipPath: 'inset(0 0 0 0)', opacity: '1' },
        },
        ticker: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'bar-grow': {
          '0%': { transform: 'scaleX(0)' },
          '100%': { transform: 'scaleX(1)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.7s cubic-bezier(0.22, 1, 0.36, 1) both',
        'fade-in': 'fade-in 0.6s ease-out both',
        float: 'float 7s ease-in-out infinite',
        drift: 'drift 18s ease-in-out infinite',
        'aurora-pan': 'aurora-pan 26s ease-in-out infinite',
        'veil-slide': 'veil-slide 18s linear infinite',
        sheen: 'sheen 1.6s cubic-bezier(0.22, 1, 0.36, 1)',
        'pulse-ring': 'pulse-ring 3s cubic-bezier(0.22, 1, 0.36, 1) infinite',
        'sweep-in': 'sweep-in 0.9s cubic-bezier(0.22, 1, 0.36, 1) both',
        ticker: 'ticker 38s linear infinite',
        'bar-grow': 'bar-grow 0.9s cubic-bezier(0.22, 1, 0.36, 1) both',
      },
    },
  },
  plugins: [],
};
