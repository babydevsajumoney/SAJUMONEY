import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          yellow: "#FFD233",
          green: "#03C75A",
          pink: "#E91E63",
          fab: "#7C3AED",
        },
      },
      boxShadow: {
        nav: "0 -4px 20px rgba(0,0,0,0.06)",
      },
    },
  },
  plugins: [],
};

export default config;
