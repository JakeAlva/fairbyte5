
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#eef4ff",
          100: "#d9e6ff",
          200: "#b4ccff",
          300: "#8db2ff",
          400: "#5f92f0",
          500: "#2e6ad6",
          600: "#2554aa",
          700: "#1e458c",
          800: "#17366e",
          900: "#102450"
        }
      },
      boxShadow: {
        soft: "0 10px 30px rgba(0,0,0,0.08)"
      },
      backgroundImage: {
        'grid': "linear-gradient(to right, rgba(0,0,0,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,0,0,0.05) 1px, transparent 1px)",
        'radial-fade': "radial-gradient(600px 300px at 20% -10%, rgba(46,106,214,0.25), transparent), radial-gradient(600px 300px at 80% 110%, rgba(46,106,214,0.25), transparent)"
      }
    },
    fontFamily: {
      sans: ["Inter", "ui-sans-serif", "system-ui"]
    }
  },
  plugins: []
};
