/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
    "./node_modules/flowbite/**/*.js", // ADD THIS 👈
  ],
  theme: {
    extend: {},
  },
  plugins: [
    require("flowbite/plugin"), // ADD THIS 👈
  ],
};
