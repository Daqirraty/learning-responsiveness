/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend:{
      display: ["group-hover"],
      // screens: {
      //   // xl: { max: "9999px" }, // default
      //   lg: { max: "1280px" },
      //   md: { max: "1023px" },
      //   sm: { max: "640px" },
      // },
    }
  },
  plugins: [],
}
