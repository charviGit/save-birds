/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: '#2D5A3D',
          dark: '#1E3E2A',
          light: '#417A54',
        },
        moss: {
          DEFAULT: '#7A8F5C',
          light: '#9CB07E',
        },
        clay: {
          DEFAULT: '#B5754C',
          light: '#D3A17A',
        },
        cream: {
          DEFAULT: '#FBF7EE',
          dark: '#F2ECDD',
        },
        sky: {
          DEFAULT: '#A9D2DD',
          light: '#D4E9EE',
        },
        ink: '#26301F',
      },
      fontFamily: {
        display: ['"Fraunces"', 'serif'],
        body: ['"Manrope"', 'sans-serif'],
      },
      borderRadius: {
        xl2: '1.25rem',
      },
      boxShadow: {
        soft: '0 4px 24px rgba(38, 48, 31, 0.08)',
        card: '0 2px 12px rgba(38, 48, 31, 0.06)',
      },
      backgroundImage: {
        'feather-pattern': "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%232D5A3D' fill-opacity='0.04'%3E%3Cpath d='M30 0c-4 8-16 12-16 24s12 16 16 24c4-8 16-12 16-24S34 8 30 0z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
      },
    },
  },
  plugins: [],
}
