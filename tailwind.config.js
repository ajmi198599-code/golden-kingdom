/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        kingdom: {
          black: "#0B0B0B",
          gold: "#D4AF37",
          sand: "#F5F1E8",
          bronze: "#8A6A3D",
          teal: "#0E3B43"
        }
      },
      fontFamily: {
        inter: ["Inter", "system-ui", "sans-serif"],
        tajawal: ["Tajawal", "Inter", "system-ui", "sans-serif"]
      },
      boxShadow: {
        gold: "0 20px 60px rgba(212, 175, 55, 0.18)"
      }
    }
  },
  plugins: []
};
