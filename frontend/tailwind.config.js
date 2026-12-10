/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        obsidian: "#040711",
        midnight: "#070B18",
        surface: "#0C1326",
        electric: "#3B82F6",
        cyanSoft: "#38BDF8",
        violetAccent: "#8B5CF6",
      },
      fontFamily: {
        display: ['"Space Grotesk"', "Inter", "system-ui", "sans-serif"],
        sans: ['"Inter"', "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "monospace"],
      },
      boxShadow: {
        glass: "0 20px 50px -20px rgba(4, 7, 17, 0.85), inset 0 1px 0 0 rgba(255, 255, 255, 0.08)",
        accent: "0 0 40px -12px rgba(59, 130, 246, 0.45)",
      },
    },
  },
  plugins: [],
};
