import plugin from 'tailwindcss/plugin'

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    screens: {
      lg: '1024px',
    },
    borderRadius: {
      none: '0px',
      sm: '2px',
      md: '8px',
      lg: '12px',
      full: '9999px',
    },
    extend: {
      colors: {
        surface: '#F6F2E9',
        'bone-white': '#F6F2E9',
        'surface-container-low': '#EDE7DA',
        'stone-grey': '#EDE7DA',
        'surface-container': '#E4DDD0',
        'surface-container-high': '#DBD3C4',
        'on-surface': '#1E2A25',
        'on-bone-white': '#1E2A25',
        'on-surface-variant': '#55605A',
        'surface-dark': '#0F2A22',
        'forest-charcoal': '#0F2A22',
        primary: '#0F2A22',
        scrim: '#0F2A22',
        'surface-dark-elevated': '#16362C',
        'on-surface-dark': '#F6F2E9',
        'on-surface-dark-muted': '#B7CBC4',
        'muted-bronze': '#B08A4A',
        'on-muted-bronze': '#0F2A22',
        'bronze-deep': '#7A5C25',
        'outline-variant': '#D3D4CB',
        'outline-dark': '#244239',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        container: '1280px',
      },
      transitionTimingFunction: {
        editorial: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [
    plugin(({ addUtilities }) => {
      addUtilities({
        '.text-display-xl': {
          fontFamily: '"Cormorant Garamond", Georgia, serif',
          fontSize: '44px',
          lineHeight: '50px',
          letterSpacing: '-0.8px',
          fontWeight: '400',
          '@media (min-width: 1024px)': {
            fontSize: '88px',
            lineHeight: '92px',
            letterSpacing: '-1.6px',
          },
        },
        '.text-headline-lg': {
          fontFamily: '"Cormorant Garamond", Georgia, serif',
          fontSize: '38px',
          lineHeight: '44px',
          letterSpacing: '-0.5px',
          fontWeight: '400',
          '@media (min-width: 1024px)': {
            fontSize: '64px',
            lineHeight: '70px',
            letterSpacing: '-1px',
          },
        },
        '.text-display-lg': {
          fontFamily: '"Cormorant Garamond", Georgia, serif',
          fontSize: '30px',
          lineHeight: '38px',
          letterSpacing: '-0.3px',
          fontWeight: '400',
          '@media (min-width: 1024px)': {
            fontSize: '44px',
            lineHeight: '52px',
            letterSpacing: '-0.6px',
          },
        },
        '.text-headline-md': {
          fontFamily: '"Cormorant Garamond", Georgia, serif',
          fontSize: '22px',
          lineHeight: '30px',
          letterSpacing: '0px',
          fontWeight: '400',
          '@media (min-width: 1024px)': {
            fontSize: '28px',
            lineHeight: '36px',
            letterSpacing: '-0.2px',
          },
        },
        '.text-headline-sm': {
          fontFamily: '"Cormorant Garamond", Georgia, serif',
          fontSize: '20px',
          lineHeight: '28px',
          letterSpacing: '0.4px',
          fontWeight: '500',
        },
        '.text-numeral-lg': {
          fontFamily: '"Cormorant Garamond", Georgia, serif',
          fontSize: '36px',
          lineHeight: '40px',
          letterSpacing: '-0.5px',
          fontWeight: '400',
          fontVariantNumeric: 'tabular-nums',
          '@media (min-width: 1024px)': {
            fontSize: '56px',
            lineHeight: '60px',
            letterSpacing: '-0.8px',
          },
        },
        '.text-body-lg': {
          fontFamily: '"Inter", system-ui, sans-serif',
          fontSize: '17px',
          lineHeight: '28px',
          fontWeight: '400',
          '@media (min-width: 1024px)': {
            fontSize: '18px',
            lineHeight: '30px',
          },
        },
        '.text-body-md': {
          fontFamily: '"Inter", system-ui, sans-serif',
          fontSize: '15px',
          lineHeight: '24px',
          fontWeight: '400',
        },
        '.text-label-lg': {
          fontFamily: '"Inter", system-ui, sans-serif',
          fontSize: '13px',
          lineHeight: '20px',
          letterSpacing: '1.56px',
          fontWeight: '500',
          textTransform: 'uppercase',
        },
        '.text-label-eyebrow': {
          fontFamily: '"Inter", system-ui, sans-serif',
          fontSize: '12px',
          lineHeight: '16px',
          letterSpacing: '2.16px',
          fontWeight: '500',
          textTransform: 'uppercase',
        },
      })
    }),
  ],
}
