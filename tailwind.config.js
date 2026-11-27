const c = (n) => `var(--${n})`;

module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: c("primary"),
        deep: c("deep"),
        deeper: c("deeper"),
        gold: c("gold"),
        "gold-light": c("gold-light"),
        "gold-text": c("gold-text"),
        ivory: c("ivory"),
        "hero-glow": c("hero-glow"),
        cream: c("cream"),
        blush: c("blush"),
        field: c("field"),
        ink: c("ink"),
        muted: c("muted"),
        line: c("line"),
        night: c("night"),
        correct: c("correct"),
      },
      fontFamily: {
        serifLux: ["Cormorant Garamond", "Georgia", "serif"],
        scriptLux: ["Pinyon Script", "cursive"],
        sans: ["Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
