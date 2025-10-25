import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        midnight: "#0f172a",
        aurora: {
          start: "#8b5cf6",
          mid: "#ec4899",
          end: "#f97316",
        },
        ocean: {
          start: "#2563eb",
          mid: "#22d3ee",
          end: "#0ea5e9",
        },
        ember: {
          start: "#facc15",
          end: "#fb7185",
        },
      },
      backgroundImage: {
        "grid-radial":
          "radial-gradient(circle at center, rgba(148, 163, 184, 0.25) 0, transparent 60%)",
        "noise-texture":
          "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='xMidYMid slice' width='400' height='400' viewBox='0 0 400 400'%3E%3Cg opacity='.15'%3E%3Ccircle fill='%23fff' cx='3' cy='3' r='1'/%3E%3C/g%3E%3C/svg%3E\")",
      },
      keyframes: {
        "slow-spin": {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        "float-y": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
        "pulse-glow": {
          "0%, 100%": { opacity: "0.45" },
          "50%": { opacity: "0.8" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        "slow-spin": "slow-spin 22s linear infinite",
        "float-y": "float-y 6s ease-in-out infinite",
        "pulse-glow": "pulse-glow 10s ease-in-out infinite",
        shimmer: "shimmer 14s ease-in-out infinite",
      },
      boxShadow: {
        aurora: "0 25px 70px -20px rgba(124, 58, 237, 0.35)",
        ocean: "0 25px 70px -20px rgba(14, 165, 233, 0.35)",
      },
    },
  },
  plugins: [],
};

export default config;
