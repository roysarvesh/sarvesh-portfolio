/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        obsidian: "#09090B",
        surface: "#121216",
        surfaceElevated: "#18181D",
        indigoAccent: "#6366F1",
        emeraldAccent: "#10B981",
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      boxShadow: {
        hairline: "0 0 0 1px rgba(255, 255, 255, 0.08)",
        indigoGlow: "0 0 32px -8px rgba(99, 102, 241, 0.35)",
        emeraldGlow: "0 0 32px -8px rgba(16, 185, 129, 0.3)",
      },
    },
  },
  plugins: [],
};
