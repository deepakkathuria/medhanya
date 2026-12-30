/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0f2744",
        navy: "#1d4e89",
        brass: "#d97706",
        sand: "#f7fbff",
        paper: "#ffffff",
        line: "#e2e8f0",
        mist: "#526277",
      },
      fontFamily: {
        sans: ["Segoe UI", "system-ui", "sans-serif"],
        display: ["Segoe UI", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 16px 40px rgba(29, 78, 137, 0.08)",
      },
    },
  },
  plugins: [],
};
