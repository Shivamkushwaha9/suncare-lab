/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0056B8',
          dark: '#003D82',
          light: '#E8F4FD',
        },
        accent: {
          DEFAULT: '#F5A623',
          dark: '#D4891A',
          light: '#FFF3E0',
        },
        success: {
          DEFAULT: '#00984A',
          light: '#E8F5E9',
        },
        danger: {
          DEFAULT: '#E53935',
          light: '#FFEBEE',
        },
        customBg: '#F5F7FA',
        customText: '#1A1A2E',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'sans-serif'],
        heading: ['var(--font-outfit)', 'sans-serif'],
      },
      borderRadius: {
        'custom': '12px',
        'custom-lg': '20px',
      }
    },
  },
  plugins: [],
}
