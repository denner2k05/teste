import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        airbnb: {
          red: '#FF385C',
          'red-dark': '#E03152',
          'red-light': '#FF5A7A',
          gray: {
            50: '#F7F7F7',
            100: '#EBEBEB',
            200: '#DDDDDD',
            300: '#CCCCCC',
            400: '#B0B0B0',
            500: '#717171',
            600: '#484848',
            700: '#222222',
            800: '#1A1A1A',
            900: '#000000',
          },
        },
      },
      fontFamily: {
        airbnb: ['Circular', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'sans-serif'],
      },
      boxShadow: {
        'airbnb': '0 1px 2px rgba(0,0,0,0.08), 0 4px 12px rgba(0,0,0,0.05)',
        'airbnb-hover': '0 4px 20px rgba(0,0,0,0.1), 0 2px 6px rgba(0,0,0,0.06)',
        'airbnb-strong': '0 8px 30px rgba(0,0,0,0.12), 0 4px 12px rgba(0,0,0,0.08)',
      },
      borderRadius: {
        'airbnb': '12px',
        'airbnb-lg': '16px',
        'airbnb-xl': '24px',
      },
    },
  },
  plugins: [],
}
export default config