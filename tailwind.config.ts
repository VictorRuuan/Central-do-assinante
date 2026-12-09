import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f1f6ff",
          100: "#dae8ff",
          500: "#2557e5",
          600: "#2244c7",
          700: "#1c319e",
          950: "#101449",
        },
      },
      boxShadow: {
        soft: "0 10px 30px rgba(16, 20, 73, 0.08)",
      },
    },
  },
  plugins: [],
};

export default config;
