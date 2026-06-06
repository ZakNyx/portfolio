/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  mode: "jit",
  content: ["./src/**/*.{jsx,js,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        montserrat: ["Montserrat"],
        lato: ["Lato"],
        garamond: ["Garamond"],
        cal: ["Cal", "sans"],
        semical: ["semiCal", "sans"],
        ultracal: ["ultraCal", "sans"],
        inter: ["Inter", "sans-serif"],
      },
      colors: {
        // Dark mode palette
        "npc-bg":       "#09090f",
        "npc-surface":  "#0f0f1a",
        "npc-border":   "rgba(139,92,246,0.15)",
        "npc-purple":   "#8b5cf6",
        "npc-violet":   "#7c3aed",
        "npc-indigo":   "#6366f1",
        "npc-pink":     "#ec4899",
        "npc-text":     "#f0f0ff",
        "npc-muted":    "#94a3b8",
        // Light mode
        "npc-gray":     "#F0F0F0",
        "light-bg":     "#fafafa",
        "light-surface":"#ffffff",
        "light-text":   "#0f0f1a",
        "light-muted":  "#64748b",
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-mesh":
          "radial-gradient(at 40% 20%, hsl(270,90%,30%) 0px, transparent 50%), radial-gradient(at 80% 0%, hsl(280,80%,25%) 0px, transparent 50%), radial-gradient(at 0% 50%, hsl(250,70%,20%) 0px, transparent 50%)",
      },
      animation: {
        "spin-slow": "spin 8s linear infinite",
        "float": "float 6s ease-in-out infinite",
        "pulse-slow": "pulse 4s cubic-bezier(0.4,0,0.6,1) infinite",
        "gradient-shift": "gradientShift 8s ease infinite",
        "shimmer": "shimmer 2.5s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%":       { transform: "translateY(-12px)" },
        },
        gradientShift: {
          "0%, 100%": { "background-position": "0% 50%" },
          "50%":       { "background-position": "100% 50%" },
        },
        shimmer: {
          "0%":   { "background-position": "-200% 0" },
          "100%": { "background-position": "200% 0" },
        },
      },
      backdropBlur: {
        xs: "2px",
      },
      boxShadow: {
        "glow-purple": "0 0 40px rgba(139,92,246,0.35)",
        "glow-sm":     "0 0 20px rgba(139,92,246,0.2)",
        "card":        "0 8px 32px rgba(0,0,0,0.4)",
        "card-hover":  "0 16px 48px rgba(0,0,0,0.6), 0 0 24px rgba(139,92,246,0.3)",
      },
    },
  },
  plugins: [require("tailwindcss-animated")],
};
