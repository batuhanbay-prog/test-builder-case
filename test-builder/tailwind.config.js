/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'builder-bg': '#f3f4f6',
        'sidebar-bg': '#1e293b',
        'accent': '#3b82f6',
      }
    },
  },
  plugins: [],
}