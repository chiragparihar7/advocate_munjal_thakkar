/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      // Hex values (not CSS variables) so Tailwind opacity modifiers such as
      // `bg-navy/90` keep working. Mirrored as CSS variables in globals.css.
      colors: {
        navy: {
          DEFAULT: "#142B43",
          light: "#203D59",
          deep: "#0E2033",
        },
        gold: {
          DEFAULT: "#A98245", // decorative rules, icons, large display text
          light: "#C8A468", // text on navy backgrounds (AA compliant)
          deep: "#7F6132", // small text on light backgrounds (AA compliant)
        },
        ivory: "#F7F6F2",
        sand: "#EEECE6",
        ink: "#202B36",
        muted: "#65717C",
        line: "#E3E0D8",
        border: "#E3E0D8",
      },
      fontFamily: {
        heading: ["var(--font-heading)", "Georgia", "Times New Roman", "serif"],
        body: ["var(--font-body)", "Arial", "Helvetica", "sans-serif"],
      },
      maxWidth: {
        site: "1200px",
        prose: "68ch",
      },
      letterSpacing: {
        eyebrow: "0.18em",
      },
      boxShadow: {
        card: "0 1px 2px rgba(20, 43, 67, 0.04), 0 12px 32px -12px rgba(20, 43, 67, 0.12)",
        lift: "0 2px 4px rgba(20, 43, 67, 0.05), 0 24px 48px -20px rgba(20, 43, 67, 0.22)",
      },
      transitionTimingFunction: {
        refined: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      keyframes: {
        "fade-up": {
          from: { opacity: "0", transform: "translateY(18px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "menu-in": {
          from: { opacity: "0", transform: "translateY(-6px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "image-reveal": {
          from: { clipPath: "inset(100% 0 0 0)" },
          to: { clipPath: "inset(0 0 0 0)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.9s cubic-bezier(0.22, 1, 0.36, 1) both",
        "image-reveal": "image-reveal 1.4s cubic-bezier(0.22, 1, 0.36, 1) both",
        "menu-in": "menu-in 0.35s cubic-bezier(0.22, 1, 0.36, 1) both",
      },
    },
  },
  plugins: [],
};
