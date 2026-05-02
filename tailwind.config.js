/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Primary palette - aquatic teal tones
        primary: {
          DEFAULT: '#036573',
          dim: '#005865',
          container: '#9BE4F2',
          fixed: '#B5ECF7',
          'fixed-dim': '#84D3E3',
        },
        'on-primary': '#FFFFFF',
        'primary-container': '#B5ECF7',
        'on-primary-container': '#001F24',
        
        // Secondary - Saffron energy colors
        secondary: {
          DEFAULT: '#FFC64F',
          container: '#FFCA5D',
          'on-container': '#5E4300',
        },
        'on-secondary': '#3E2E00',
        'secondary-container': '#FFCA5D',
        'on-secondary-container': '#5E4300',
        
        // Tertiary
        tertiary: {
          DEFAULT: '#6B8B90',
          container: '#D0E1E4',
        },
        'on-tertiary': '#FFFFFF',
        'tertiary-container': '#D0E1E4',
        'on-tertiary-container': '#071F22',
        
        // Surface layers - light blue aquatic theme
        surface: {
          DEFAULT: '#E4FBFF',
          dim: '#B5DBE2',
          bright: '#FFFFFF',
          variant: '#DAF6FB',
        },
        'on-surface': '#1B3236',
        'on-surface-variant': '#485F64',
        
        // Container hierarchy
        'surface-container': '#DAF6FB',
        'surface-container-low': '#E4FBFF',
        'surface-container-lowest': '#FFFFFF',
        'surface-container-high': '#C5E9F0',
        'surface-container-highest': '#BFE3EA',
        
        // Utility colors
        outline: {
          DEFAULT: '#6F898F',
          variant: '#99B1B6',
        },
        
        // Semantic
        error: '#BA1A1A',
        'on-error': '#FFFFFF',
        success: '#2E7D32',
        warning: '#ED6C02',
        
        // Gunmetal for shadows
        gunmetal: '#20373B',
      },
      fontFamily: {
        headline: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        body: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        'sm': '0.5rem',
        'DEFAULT': '1rem',
        'lg': '2rem',
        'xl': '3rem',
        'full': '9999px',
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
      },
      boxShadow: {
        'ambient': '0 12px 32px rgba(32, 55, 59, 0.06)',
        'glass': '0 4px 30px rgba(32, 55, 59, 0.1)',
      },
      backdropBlur: {
        'glass': '24px',
      },
    },
  },
  plugins: [],
}
