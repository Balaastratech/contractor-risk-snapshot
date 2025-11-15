/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        risklow: "#22c55e",
        riskmedium: "#eab308",
        riskhigh: "#f97316",
        riskcritical: "#ef4444"
      }
    }
  },
  plugins: []
};
