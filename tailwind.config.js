/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./App.{js,jsx,ts,tsx}",
    "./src/**/*.{js,jsx,ts,tsx}",
    "./app/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        background: "#F5F5F4", // Cream
        surface: "#FFFFFF",
        primaryText: "#171717",
        secondaryText: "#737373",
        action: "#0A0E27", // Deep Navy
        actionText: "#FFFFFF",
      },
      fontFamily: {
        // Use system fonts for now to avoid needing custom font loading logic at start
        sans: ["System"], 
        serif: ["System"]
      }
    },
  },
  plugins: [],
}
