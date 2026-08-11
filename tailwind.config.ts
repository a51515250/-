import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        milk: {
          50: "#FFFDF9",
          100: "#FAF6F1",
          200: "#F5EDE3",
          300: "#E8DDD0",
          400: "#D4C4B0",
          500: "#C8956C",
          600: "#A67B52",
          700: "#8B6914",
          800: "#5C4A3A",
          900: "#3D3225",
          950: "#2C2417",
        },
        wood: {
          light: "#E0D5C7",
          DEFAULT: "#C8956C",
          dark: "#5A4D3F",
        },
      },
      fontFamily: {
        jhenghei: ['"Microsoft JhengHei"', '"PingFang TC"', '"Noto Sans TC"', 'sans-serif'],
      },
      animation: {
        "float": "float 3s ease-in-out infinite",
        "wave": "wave 1s ease-in-out infinite",
        "leaf-fall": "leafFall 8s linear infinite",
        "note-float": "noteFloat 6s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
        wave: {
          "0%, 100%": { transform: "rotate(0deg)" },
          "25%": { transform: "rotate(10deg)" },
          "75%": { transform: "rotate(-10deg)" },
        },
        leafFall: {
          "0%": { transform: "translateY(-10px) rotate(0deg)", opacity: "0" },
          "10%": { opacity: "1" },
          "90%": { opacity: "1" },
          "100%": { transform: "translateY(100vh) rotate(360deg)", opacity: "0" },
        },
        noteFloat: {
          "0%, 100%": { transform: "translateY(0) translateX(0)", opacity: "0.6" },
          "50%": { transform: "translateY(-20px) translateX(10px)", opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
