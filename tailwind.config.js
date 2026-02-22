/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#0B0F14",
        surface: "#111820",
        "surface-2": "#161E27",
        body: "#E6EDF3",
        muted: "#8B949E",
        "muted-2": "#4A5568",
        accent: "#3B82F6",
        "accent-dim": "#1D4ED8",
        "accent-glow": "rgba(59,130,246,0.15)",
        border: "rgba(230,237,243,0.07)",
        "border-accent": "rgba(59,130,246,0.35)",
      },
      fontFamily: {
        display: ["'Syne'", "sans-serif"],
        body: ["'DM Sans'", "sans-serif"],
        mono: ["'IBM Plex Mono'", "monospace"],
      },
      spacing: {
        section: "7rem",
        "section-sm": "4rem",
      },
      maxWidth: {
        content: "1100px",
      },
      boxShadow: {
        card: "0 4px 32px rgba(0,0,0,0.45)",
        "card-hover": "0 12px 48px rgba(0,0,0,0.7), 0 0 0 1px rgba(59,130,246,0.3)",
        glow: "0 0 24px rgba(59,130,246,0.2)",
      },
      animation: {
        "fade-in": "fadeIn 0.6s ease forwards",
      },
      keyframes: {
        fadeIn: {
          from: { opacity: "0", transform: "translateY(20px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};
