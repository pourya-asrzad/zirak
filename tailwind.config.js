/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: { sans: ["Plus Jakarta Sans", "system-ui", "sans-serif"] },
      colors: {
        teal: { DEFAULT: "#0F3D3E", 2: "#16595A", 3: "#1F5556" },
        sun: "#F2B705",
        mist: "#EEF3F1",
        paper: "#F8FAF9",
        ink: "#12201F",
        line: "#D5E0DC",
        mut: "#5C706C",
      },
      keyframes: { pulse2: { "50%": { opacity: ".3" } } },
      animation: { pulse2: "pulse2 1.6s infinite" },
    },
  },
  plugins: [],
};
