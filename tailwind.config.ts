import type { Config } from "tailwindcss";
import forms from "@tailwindcss/forms";
const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}", "./lib/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: { extend: {
    colors: {
      honey: { 50: "#FFF9E8", 100: "#FFF0C2", 200: "#F9DE8B", 300: "#EFC65A", 400: "#DDA52E", 500: "#C58A1B", 600: "#A86E13", 700: "#805112" },
      forest: { 50: "#EFF5EF", 100: "#DCE9DC", 500: "#47724F", 600: "#315B3B", 700: "#24472F", 800: "#183522", 900: "#102719" },
      cream: "#FAF7EF", charcoal: "#262820", muted: "#77796E", line: "#E9E3D6"
    },
    fontFamily: { sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"] },
    boxShadow: { card: "0 10px 30px rgba(38,40,32,.06)" },
    borderRadius: { xl2: "1.25rem" }
  }},
  plugins: [forms],
};
export default config;
