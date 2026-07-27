/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        void: "#06060f",
        panel: "#0d0e22",
        panel2: "#11132a",
        line: "#242649",
        lineSoft: "#1a1c38",
        violet: "#8b7cf6",
        aqua: "#45e0d0",
        ember: "#ff6b81",
        textHi: "#eef0fb",
        textLo: "#8d90b3",
      },
      fontFamily: {
        display: ["Orbitron", "sans-serif"],
        body: ["Space Grotesk", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
    },
  },
  plugins: [],
};
