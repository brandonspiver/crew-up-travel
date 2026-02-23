/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        gold: "#B8A47C",
        "gold-light": "#D4C9A8",
        "gold-dark": "#8B7B54",
        charcoal: "#3D3D3D",
        cream: "#F8F6F0",
        "cream-dark": "#EDE9E0",
        text: "#3D3D3D",
        "text-light": "#6B6B6B",
        border: "#E5E2DA"
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', "serif"],
        sans: ["Lato", "system-ui", "sans-serif"]
      },
      letterSpacing: {
        wide2: "0.15em",
        wide3: "0.25em"
      },
      transitionTimingFunction: {
        dramatic: "cubic-bezier(0.87, 0, 0.13, 1)",
        expoOut: "cubic-bezier(0.16, 1, 0.3, 1)"
      }
    }
  },
  plugins: []
};
