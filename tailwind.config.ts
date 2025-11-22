import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        mayinGold: "#d4af37",
        mayinDark: "#1c1c1e",
        mayinLight: "#f7f4eb"
      },
      fontFamily: {
        display: ["'Playfair Display'", "serif"],
        sans: ["'Inter'", "system-ui"]
      },
      boxShadow: {
        brand: "0 8px 30px rgba(212, 175, 55, 0.25)"
      }
    }
  },
  plugins: []
};

export default config;
