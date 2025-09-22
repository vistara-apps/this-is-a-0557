/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg': 'hsl(220, 20%, 8%)',
        'surface': 'hsl(220, 20%, 12%)',
        'primary': 'hsl(216, 84%, 50%)',
        'accent': 'hsl(10, 90%, 55%)',
        'text-primary': 'hsl(0, 0%, 95%)',
        'text-secondary': 'hsl(0, 0%, 70%)',
        'green': 'hsl(130, 60%, 50%)',
        'red': 'hsl(0, 70%, 55%)',
      },
      fontFamily: {
        'mono': ['ui-monospace', 'SFMono-Regular', 'Monaco', 'Consolas', 'Liberation Mono', 'Courier New', 'monospace'],
      },
      boxShadow: {
        'card': '0 4px 12px hsla(0, 0%, 0%, 0.2)',
        'modal': '0 12px 32px hsla(0, 0%, 0%, 0.3)',
      },
    },
  },
  plugins: [],
}