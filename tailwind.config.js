/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx}',
    './components/**/*.{js,ts,jsx}',
    './app/**/*.{js,ts,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        github: {
          bg: '#0d1117',
          'bg-secondary': '#161b22',
          'bg-tertiary': '#21262d',
          border: '#30363d',
          'border-secondary': '#21262d',
          text: '#e6edf3',
          'text-secondary': '#b1bac4',
          'text-muted': '#8b949e',
          accent: '#1f6feb',
          'accent-hover': '#388bfd',
          success: '#238636',
          warning: '#9e6a03',
          danger: '#da3633',
        },
        primary: {
          50: '#f0f6fc',
          100: '#c9d1d9',
          200: '#b1bac4',
          300: '#8b949e',
          400: '#6e7681',
          500: '#484f58',
          600: '#30363d',
          700: '#21262d',
          800: '#161b22',
          900: '#0d1117',
        },
        accent: {
          50: '#e7f5ff',
          100: '#b3d9ff',
          200: '#80bdff',
          300: '#4da1ff',
          400: '#1a85ff',
          500: '#1f6feb',
          600: '#388bfd',
          700: '#0969da',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 2px 15px -3px rgba(0, 0, 0, 0.07), 0 10px 20px -2px rgba(0, 0, 0, 0.04)',
        'medium': '0 4px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 30px -5px rgba(0, 0, 0, 0.05)',
        'large': '0 10px 40px -10px rgba(0, 0, 0, 0.15), 0 20px 50px -10px rgba(0, 0, 0, 0.1)',
      },
    },
  },
  plugins: [],
}

