/** @type {import("tailwindcss").Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        kinetic: {
          50: "#fff4f2",
          100: "#ffe4de",
          200: "#ffcfc4",
          300: "#ffaf9b",
          400: "#ff8568",
          500: "#ff5d38",
          600: "#ed3f16",
          700: "#c83310",
          800: "#bb0100",
          900: "#7e1307"
        },
        ember: "#ffc884",
        canvas: "#f6f6f6",
        ink: "#2f2f2f"
      },
      boxShadow: {
        glow: "0 32px 64px -24px rgba(0,0,0,0.12)"
      },
      fontFamily: {
        sans: ["Plus Jakarta Sans", "sans-serif"]
      },
      borderRadius: {
        kinetic: "28px"
      }
    }
  },
  plugins: []
};
