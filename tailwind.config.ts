import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#2ECC71',
        primaryDark: '#27AE60',
        grayLight: '#ECF0F1',
      },
    },
  },
  plugins: [],
}

export default config
