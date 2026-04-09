/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        system: ["'Rajdhani'", "sans-serif"],
        mono: ["'Share Tech Mono'", "monospace"],
        display: ["'Bebas Neue'", "cursive"],
      },
      colors: {
        void: "#04050f",
        abyss: "#080c1a",
        shadow: "#0d1225",
        panel: "#0a0e1f",
        border: "#1a2040",
        glow: "#6366f1",
        "glow-blue": "#3b82f6",
        "glow-purple": "#8b5cf6",
        "rank-e": "#9ca3af",
        "rank-d": "#22c55e",
        "rank-c": "#3b82f6",
        "rank-b": "#a855f7",
        "rank-a": "#f59e0b",
        "rank-s": "#ef4444",
        "rank-ss": "#ec4899",
        "rank-sss": "#fbbf24",
      },
      animation: {
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        flicker: "flicker 0.15s infinite",
        scanline: "scanline 8s linear infinite",
        "fade-in": "fadeIn 0.6s ease forwards",
        "slide-up": "slideUp 0.5s ease forwards",
        "glow-pulse": "glowPulse 2s ease-in-out infinite",
        float: "float 6s ease-in-out infinite",
        "system-boot": "systemBoot 0.3s steps(1) infinite",
      },
      keyframes: {
        flicker: {
          "0%, 100%": { opacity: 1 },
          "50%": { opacity: 0.85 },
        },
        scanline: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100vh)" },
        },
        fadeIn: {
          from: { opacity: 0 },
          to: { opacity: 1 },
        },
        slideUp: {
          from: { opacity: 0, transform: "translateY(20px)" },
          to: { opacity: 1, transform: "translateY(0)" },
        },
        glowPulse: {
          "0%, 100%": { boxShadow: "0 0 20px rgba(99,102,241,0.4)" },
          "50%": { boxShadow: "0 0 60px rgba(99,102,241,0.8)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        systemBoot: {
          "0%, 49%": { opacity: 1 },
          "50%, 100%": { opacity: 0 },
        },
      },
    },
  },
  plugins: [],
}
