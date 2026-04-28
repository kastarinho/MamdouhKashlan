import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        // Damascene palette
        ivory: {
          50: "#FBF7EF",
          100: "#F6EFE0",
          200: "#EFE3CB",
          300: "#E5D2AD",
          400: "#D8BD8A"
        },
        parchment: "#F4ECDC",
        sand: "#E8DCC2",
        clay: "#C9A977",
        gold: {
          DEFAULT: "#A8843E",
          light: "#C8A968",
          deep: "#8A6A2E"
        },
        burgundy: {
          DEFAULT: "#6E2A2A",
          deep: "#4A1A1A"
        },
        damascus: {
          green: "#2F4F3A",
          deepgreen: "#1F3527"
        },
        ink: {
          DEFAULT: "#1F1B16",
          soft: "#2A2520",
          muted: "#5C544A"
        }
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        arabic: ["var(--font-arabic)", "Tahoma", "serif"],
        display: ["var(--font-display)", "Georgia", "serif"]
      },
      letterSpacing: {
        widest2: "0.32em"
      },
      backgroundImage: {
        "paper-texture":
          "radial-gradient(circle at 20% 10%, rgba(168,132,62,0.06), transparent 50%), radial-gradient(circle at 80% 80%, rgba(110,42,42,0.05), transparent 50%)",
        "gold-line":
          "linear-gradient(90deg, transparent, rgba(168,132,62,0.6), transparent)"
      },
      boxShadow: {
        frame:
          "0 1px 0 rgba(168,132,62,0.25), 0 30px 60px -30px rgba(31,27,22,0.45)",
        card: "0 1px 0 rgba(168,132,62,0.18), 0 18px 40px -24px rgba(31,27,22,0.35)"
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        },
        slowZoom: {
          "0%": { transform: "scale(1.04)" },
          "100%": { transform: "scale(1)" }
        }
      },
      animation: {
        fadeUp: "fadeUp 0.9s ease-out both",
        slowZoom: "slowZoom 16s ease-out both"
      }
    }
  },
  plugins: []
};

export default config;
