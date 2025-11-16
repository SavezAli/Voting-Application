/** @type {import('tailwindcss').Config} */
const flowbite = require("flowbite-react/tailwind");

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    flowbite.content(),
  ],
  theme: {
    extend: {
      colors: {
        neonPurple: '#9b59b6',
        neonCyan: '#00bcd4',
      },
      boxShadow: {
        neonPurple: '0 4px 20px rgba(155, 89, 182, 0.7)',
        neonCyan: '0 4px 20px rgba(0, 188, 212, 0.7)',
      },
      backgroundImage: {
        'gradient-to-r': 'linear-gradient(to right, var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [
    flowbite.plugin(),
  ],
}
