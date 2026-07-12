/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#3B82F6", // Team Blue
        teamBlue: "#3B82F6",
        secondary: "#EF4444", // Team Red
        teamRed: "#EF4444",
        accent: "#F97316", // Accent Orange
        success: "#84cc16", // Success Green
        background: "#F8FAFC",
        surface: "#FFFFFF",
        textDark: "#0F172A", // Slate 900
        textLight: "#475569", // Slate 600
      },
      fontFamily: {
        sans: ["Nunito", "sans-serif"],
        display: ["Luckiest Guy", "cursive"],
        secondary: ["Baloo 2", "cursive"],
      },
      boxShadow: {
        'soft-3d': '0 8px 24px rgba(59, 130, 246, 0.15), 0 4px 8px rgba(59, 130, 246, 0.1), inset 0 -4px 0 rgba(0, 0, 0, 0.1)',
        'soft-3d-hover': '0 12px 28px rgba(59, 130, 246, 0.25), 0 6px 12px rgba(59, 130, 246, 0.15), inset 0 -4px 0 rgba(0, 0, 0, 0.1)',
        'soft-3d-active': '0 2px 4px rgba(59, 130, 246, 0.1), inset 0 4px 8px rgba(0, 0, 0, 0.1)',
        'glow-primary': '0 0 20px rgba(59, 130, 246, 0.5)',
        'glow-secondary': '0 0 20px rgba(239, 68, 68, 0.5)',
        'glow-success': '0 0 20px rgba(132, 204, 22, 0.5)',
      },
      animation: {
        blob: "blob 10s infinite",
        timerTick: "timerTick 1s infinite",
        urgentPulse: "urgentPulse 0.5s infinite",
        correctPulse: "correctPulse 0.6s ease-out forwards",
        wrongShake: "wrongShake 0.4s ease-in-out",
        floatUp: "floatUp 1s ease-out forwards",
        modalPop: "modalPop 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards",
      },
      keyframes: {
        blob: {
          "0%": { transform: "translate(0px, 0px) scale(1)", opacity: "0.8" },
          "33%": { transform: "translate(40px, -60px) scale(1.2)", opacity: "0.6" },
          "66%": { transform: "translate(-30px, 30px) scale(0.9)", opacity: "0.9" },
          "100%": { transform: "translate(0px, 0px) scale(1)", opacity: "0.8" },
        },
        timerTick: {
          "0%, 100%": { transform: "scale(1)" },
          "50%": { transform: "scale(1.05)" },
        },
        urgentPulse: {
          "0%, 100%": { transform: "scale(1)", color: "#EF4444", textShadow: "0 0 10px rgba(239,68,68,0.5)" },
          "50%": { transform: "scale(1.15)", color: "#dc2626", textShadow: "0 0 20px rgba(239,68,68,0.8)" },
        },
        correctPulse: {
          "0%": { transform: "scale(1)", opacity: "0.8", boxShadow: "0 0 0 0 rgba(132, 204, 22, 0.7)" },
          "70%": { transform: "scale(1.05)", opacity: "1", boxShadow: "0 0 0 20px rgba(132, 204, 22, 0)" },
          "100%": { transform: "scale(1)", opacity: "1", boxShadow: "0 0 0 0 rgba(132, 204, 22, 0)" },
        },
        wrongShake: {
          "0%, 100%": { transform: "translateX(0)" },
          "20%, 60%": { transform: "translateX(-8px)" },
          "40%, 80%": { transform: "translateX(8px)" },
        },
        floatUp: {
          "0%": { transform: "translateY(0) scale(1)", opacity: "1" },
          "100%": { transform: "translateY(-40px) scale(1.2)", opacity: "0" },
        },
        modalPop: {
          "0%": { transform: "scale(0.9) translateY(20px)", opacity: "0" },
          "100%": { transform: "scale(1) translateY(0)", opacity: "1" },
        }
      }
    },
  },
  plugins: [],
}
