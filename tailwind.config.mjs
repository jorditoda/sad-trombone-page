import defaultTheme from "tailwindcss/defaultTheme";

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{astro,html,js,ts,md}"],
  theme: {
    extend: {
      // Same palette as the store screenshots: warm yellow to orange, with a
      // dark brown for text.
      colors: {
        cream: "#FFF8E6",
        sun: {
          100: "#FFF1C2",
          200: "#FFE38A",
          300: "#FFD54A",
          400: "#FFC531",
          500: "#F5A623",
          600: "#E08A0B",
        },
        ink: { DEFAULT: "#2A1A0E", soft: "#5C4430", muted: "#8A6E52" },
        chat: "#2E7D32",
      },
      fontFamily: {
        sans: ["Inter Variable", ...defaultTheme.fontFamily.sans],
      },
      boxShadow: {
        phone: "0 30px 60px -20px rgba(120, 70, 0, 0.45)",
        card: "0 10px 30px -12px rgba(120, 70, 0, 0.25)",
      },
      keyframes: {
        wobble: {
          "0%, 100%": { transform: "rotate(-4deg)" },
          "50%": { transform: "rotate(4deg) translateY(-4px)" },
        },
      },
      animation: { wobble: "wobble 3s ease-in-out infinite" },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};
