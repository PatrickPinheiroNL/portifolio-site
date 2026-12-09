/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Light blue / grey palette.
        sky: {
          50: '#f5f9fd', // page background
          100: '#eaf3ff', // bands, logo tiles, chips
          200: '#d6e6f2', // rules and borders
          300: '#b9cfe2', // stronger borders, hover
        },
        ink: '#1b2a3a', // headings and body text
        muted: '#56677a', // secondary text
        accent: {
          DEFAULT: '#1f5f99', // links, buttons
          dark: '#174a78', // button hover
        },
      },
      fontFamily: {
        sans: ['"Public Sans"', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        page: '88rem',
        prose: '40rem',
      },
      boxShadow: {
        card: '0 1px 2px rgb(27 42 58 / 0.04), 0 4px 16px -8px rgb(31 95 153 / 0.12)',
      },
    },
  },
  plugins: [],
}
