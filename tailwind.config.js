/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
    "./data/**/*.{js,jsx}",
    "./utils/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0c2b2e",
        slate: "#496366",
        mist: "#f4fbfb",
        foam: "#e4f5f4",
        teal: {
          50: "#f0fdfc",
          100: "#ccfbf1",
          200: "#99f6e4",
          300: "#5eead4",
          400: "#2dd4bf",
          500: "#14b8a6",
          600: "#0d9488",
          700: "#0f766e",
          800: "#115e59",
          900: "#134e4a"
        }
      },
      boxShadow: {
        soft: "0 24px 60px rgba(8, 48, 54, 0.10)",
        float: "0 18px 45px rgba(13, 148, 136, 0.16)"
      },
      fontFamily: {
        display: ["var(--font-space)", "sans-serif"],
        sans: ["var(--font-manrope)", "sans-serif"]
      },
      backgroundImage: {
        aurora:
          "radial-gradient(circle at top left, rgba(45,212,191,0.18), transparent 34%), radial-gradient(circle at top right, rgba(20,184,166,0.16), transparent 28%), linear-gradient(180deg, #f7fffe 0%, #effaf8 48%, #f8fdfd 100%)"
      },
      keyframes: {
        drift: {
          "0%, 100%": { transform: "translate3d(0, 0, 0)" },
          "50%": { transform: "translate3d(0, -10px, 0)" }
        },
        pulseGlow: {
          "0%, 100%": { opacity: "0.55" },
          "50%": { opacity: "1" }
        },
        fadeInUp: {
          "0%": { opacity: "0", transform: "translate3d(0, 10px, 0)" },
          "100%": { opacity: "1", transform: "translate3d(0, 0, 0)" }
        }
      },
      animation: {
        drift: "drift 7s ease-in-out infinite",
        "pulse-glow": "pulseGlow 2s ease-in-out infinite",
        "fade-in-up": "fadeInUp 450ms ease-out"
      }
    }
  },
  plugins: []
};
