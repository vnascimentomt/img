import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: { extend: {
    colors: { navy: "#0B1F3A", blue: "#1459D9", pale: "#F4F7FB", ink: "#172B4D" },
    boxShadow: { soft: "0 18px 60px rgba(15, 39, 75, .09)" }
  }},
  plugins: []
};
export default config;