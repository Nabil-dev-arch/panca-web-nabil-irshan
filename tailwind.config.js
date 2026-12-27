/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Plus Jakarta Sans"', '"IBM Plex Sans"', 'system-ui', 'sans-serif'],
        sans: ['"IBM Plex Sans"', 'system-ui', 'sans-serif'],
        serif: ['"Source Serif 4"', 'Georgia', 'serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        paper: '#F9F8F5',
        stone: '#F2EFE9',
        ink: '#161616',
        muted: '#57534E',
        merdeka: {
          DEFAULT: '#B91C1C',
          hover: '#991B1B',
        },
        emas: '#8F6B24',
        nusantara: {
          ground: '#F9F8F5',
          surface: '#F2EFE9',
          pure: '#FFFFFF',
          ink: '#161616',
          muted: '#57534E',
          crimson: '#B91C1C',
          crimsonHover: '#991B1B',
          gold: '#8F6B24',
        },
      },
    },
  },
  plugins: [],
};
