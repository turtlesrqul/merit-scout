import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}", "./data/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#101828",
          900: "#182230",
          800: "#243447",
          700: "#344054",
          600: "#475467",
          500: "#667085",
          300: "#98a2b3",
          200: "#d0d5dd",
          100: "#eaecf0",
          50: "#f9fafb"
        },
        sun: {
          50: "#fffdf2",
          100: "#fff7cc",
          200: "#ffe999",
          300: "#ffd54d",
          400: "#ffc21a",
          500: "#f5b301",
          600: "#d99600",
          700: "#a86e00"
        },
        mint: {
          50: "#ecfdf3",
          600: "#039855",
          700: "#027a48"
        },
        coral: {
          50: "#fff1f0",
          500: "#f04438"
        }
      },
      boxShadow: {
        merit: "0 1px 2px rgba(16,24,40,0.06), 0 12px 28px rgba(16,24,40,0.08)"
      }
    }
  },
  plugins: []
};

export default config;
