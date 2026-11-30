import type { Config } from "tailwindcss";

// Design tokens — Claude Design re-skin.
// `brand.*` is the source palette from the new design. The legacy token
// aliases (primary/secondary/accent/peach/ink/surface) are mapped onto the
// new values so existing components keep rendering while sections migrate.
const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./content/**/*.{ts,tsx,json}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          // Same hues as before, pushed to richer, more saturated shades.
          orange: "#FF6A13",
          orangeDark: "#E8540A",
          orangeLight: "#FFC9A3",
          orangeBg: "#FFF3EA",
          amber: "#FFA23A",
          coral: "#FF5A36",
          navy: "#0F2463",
          navyDeep: "#091A4D",
          blue: "#1E4FE0",
          sky: "#6E9BFF",
          footer: "#0A1845",
          // Warm editorial neutrals.
          cream: "#FBF7F1",
          sand: "#F3EADF",
          line: "#E7DCCD",
          green: "#22B455",
        },
        // ---- Legacy aliases mapped onto the new palette ----
        primary: {
          DEFAULT: "#FF6A13",
          50: "#FFF3EA",
          100: "#FDE3D1",
          200: "#FDCFAF",
          300: "#F9B384",
          400: "#F39559",
          500: "#FF6A13",
          600: "#E8540A",
          700: "#C25A16",
          800: "#9A4711",
          900: "#6B310B",
        },
        secondary: {
          DEFAULT: "#0F2463",
          50: "#E7EAF1",
          100: "#C3CADC",
          200: "#8B97BA",
          300: "#566691",
          400: "#2C3D6E",
          500: "#0F2463",
          600: "#131F40",
          700: "#0F1833",
          800: "#0B1226",
          900: "#070C19",
        },
        accent: {
          DEFAULT: "#22B455",
          50: "#EAF8EF",
          100: "#C9EED6",
          500: "#22B455",
          600: "#3A9019",
          700: "#2F7714",
        },
        peach: {
          50: "#FFF9F6",
          100: "#FFF5F1",
          200: "#FDE3D1",
          300: "#FDCFAF",
        },
        ink: {
          DEFAULT: "#000000",
          muted: "#454545",
          subtle: "#808080",
          inverse: "#FFFFFF",
        },
        surface: {
          DEFAULT: "#FFFFFF",
          alt: "#FAFAFA",
          peach: "#FFF5F1",
          navy: "#0F2463",
        },
        muted: "#454545",
        subtle: "#808080",
        divider: "#E5E7EB",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["var(--font-serif)", "Georgia", "serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
      },
      spacing: {
        section: "4rem",
        "section-lg": "6rem",
        "section-xl": "8rem",
      },
      borderRadius: {
        sm: "0.375rem",
        DEFAULT: "0.5rem",
        md: "0.75rem",
        lg: "1rem",
        xl: "1.25rem",
        "2xl": "1.5rem",
        "3xl": "2rem",
        card: "11px",
        panel: "14px",
        pill: "9999px",
      },
      maxWidth: {
        container: "1280px",
        site: "1180px",
      },
      boxShadow: {
        card: "0 4px 18px rgba(0,0,0,0.08)",
        panel: "0 8px 30px rgba(0,0,0,0.07)",
        glow: "0 10px 28px -6px rgba(255,106,19,0.55)",
        "glow-lg": "0 18px 40px -8px rgba(255,106,19,0.6)",
        lift: "0 22px 44px -12px rgba(15,36,99,0.28)",
      },
      keyframes: {
        "fade-up": {
          from: { opacity: "0", transform: "translateY(14px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
        blob: {
          "0%, 100%": { transform: "translate(0,0) scale(1)" },
          "33%": { transform: "translate(30px,-40px) scale(1.08)" },
          "66%": { transform: "translate(-24px,20px) scale(0.95)" },
        },
        "gradient-x": {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        "word-in": {
          from: { opacity: "0", transform: "translateY(60%)", filter: "blur(4px)" },
          to: { opacity: "1", transform: "translateY(0)", filter: "blur(0)" },
        },
        "pulse-ring": {
          "0%": { transform: "scale(0.9)", opacity: "0.7" },
          "100%": { transform: "scale(1.6)", opacity: "0" },
        },
      },
      animation: {
        "fade-up": "fade-up 1.1s cubic-bezier(0.22,1,0.36,1) both",
        marquee: "marquee 40s linear infinite",
        "marquee-slow": "marquee 70s linear infinite",
        float: "float 6s ease-in-out infinite",
        "float-slow": "float 9s ease-in-out infinite",
        blob: "blob 18s ease-in-out infinite",
        "gradient-x": "gradient-x 8s ease infinite",
        "word-in": "word-in 0.6s cubic-bezier(0.22,1,0.36,1) both",
        "pulse-ring": "pulse-ring 2.2s cubic-bezier(0.22,1,0.36,1) infinite",
      },
    },
  },
  plugins: [],
};

export default config;
