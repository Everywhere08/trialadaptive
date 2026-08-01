import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: { "2xl": "1400px" },
    },
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        /* Roman palette */
        roman: {
          "50":  "#fdf8ed",
          "100": "#f9efcf",
          "200": "#f3db9a",
          "300": "#e9c465",
          "400": "#dba535",
          "500": "#c47f1e",
          "600": "#a36417",
          "700": "#824c14",
          "800": "#63390f",
          "900": "#432609",
          "950": "#251403",
        },
        terracotta: {
          "50":  "#fdf2ef",
          "100": "#fce2da",
          "200": "#f9c5b5",
          "300": "#f49f88",
          "400": "#ec7155",
          "500": "#d9522f",
          "600": "#b83e21",
          "700": "#94301b",
          "800": "#712519",
          "900": "#4d1a13",
          "950": "#290d09",
        },
        imperial: {
          "50":  "#f3eff8",
          "100": "#e7dff1",
          "200": "#d1bfe4",
          "300": "#b498d3",
          "400": "#9370bd",
          "500": "#6f48a3",
          "600": "#5a3987",
          "700": "#462c6b",
          "800": "#32204f",
          "900": "#201534",
          "950": "#0f0a1c",
        },
        marble: {
          "50":  "#fdfcfa",
          "100": "#f9f5ef",
          "200": "#f3ead9",
          "300": "#e9d9be",
          "400": "#dbc59d",
          "500": "#c9ac78",
          "600": "#ae8f58",
          "700": "#8d7044",
          "800": "#6b5333",
          "900": "#483824",
          "950": "#241c12",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
        xl: "calc(var(--radius) + 4px)",
        "2xl": "calc(var(--radius) + 8px)",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "Georgia", "serif"],
        display: ["var(--font-display)", "var(--font-sans)", "serif"],
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
        "float-slow": {
          "0%, 100%": { transform: "translateY(0) rotate(0deg)" },
          "50%": { transform: "translateY(-16px) rotate(6deg)" },
        },
        "pop-in": {
          "0%": { transform: "scale(0.8)", opacity: "0" },
          "70%": { transform: "scale(1.05)" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
        wiggle: {
          "0%, 100%": { transform: "rotate(-3deg)" },
          "50%": { transform: "rotate(3deg)" },
        },
        "bounce-soft": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-6px)" },
        },
        tada: {
          "0%": { transform: "scale(1) rotate(0deg)" },
          "15%": { transform: "scale(1.15) rotate(-6deg)" },
          "30%": { transform: "scale(1.15) rotate(6deg)" },
          "45%": { transform: "scale(1.1) rotate(-4deg)" },
          "60%": { transform: "scale(1.05) rotate(3deg)" },
          "100%": { transform: "scale(1) rotate(0deg)" },
        },
        "spin-slow": {
          to: { transform: "rotate(360deg)" },
        },
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        shimmer: {
          "100%": { transform: "translateX(100%)" },
        },
        /* Pillar rise: cards enter like columns being erected */
        "pillar-rise": {
          "0%": { transform: "translateY(20px) scaleY(0.95)", opacity: "0" },
          "100%": { transform: "translateY(0) scaleY(1)", opacity: "1" },
        },
        /* Torch flicker for the brand logo flame */
        flicker: {
          "0%, 100%": { opacity: "1", transform: "scaleY(1)" },
          "50%": { opacity: "0.85", transform: "scaleY(0.97) scaleX(1.02)" },
        },
        /* Squash-and-stretch tap feedback */
        jelly: {
          "0%, 100%": { transform: "scale(1, 1)" },
          "30%": { transform: "scale(1.12, 0.88)" },
          "50%": { transform: "scale(0.9, 1.1)" },
          "70%": { transform: "scale(1.04, 0.96)" },
        },
        /* Bouncy pop with a little overshoot */
        "pop-bounce": {
          "0%": { transform: "scale(0.85)", opacity: "0" },
          "60%": { transform: "scale(1.08)", opacity: "1" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
        /* Diagonal glare sweep across a surface */
        "shine-sweep": {
          "0%": { transform: "translateX(-120%) skewX(-20deg)" },
          "100%": { transform: "translateX(220%) skewX(-20deg)" },
        },
        /* Confetti / laurel falling */
        "confetti-fall": {
          "0%": { transform: "translateY(-10%) rotate(0deg)", opacity: "1" },
          "100%": { transform: "translateY(320px) rotate(360deg)", opacity: "0" },
        },
        /* Expanding attention ring */
        "pulse-ring": {
          "0%": { transform: "scale(0.8)", opacity: "0.6" },
          "100%": { transform: "scale(1.8)", opacity: "0" },
        },
        /* Gentle horizontal drift */
        "float-x": {
          "0%, 100%": { transform: "translateX(0)" },
          "50%": { transform: "translateX(8px)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        shimmer: "shimmer 1.5s infinite",
        float: "float 4s ease-in-out infinite",
        "float-slow": "float-slow 7s ease-in-out infinite",
        "pop-in": "pop-in 0.4s ease-out both",
        wiggle: "wiggle 0.6s ease-in-out infinite",
        "bounce-soft": "bounce-soft 1.6s ease-in-out infinite",
        tada: "tada 0.9s ease-in-out",
        "spin-slow": "spin-slow 18s linear infinite",
        "pillar-rise": "pillar-rise 0.5s ease-out both",
        flicker: "flicker 2s ease-in-out infinite",
        jelly: "jelly 0.5s ease-in-out",
        "pop-bounce": "pop-bounce 0.45s ease-out both",
        "shine-sweep": "shine-sweep 1.1s ease-in-out",
        "confetti-fall": "confetti-fall 1.6s ease-in forwards",
        "pulse-ring": "pulse-ring 1.4s ease-out infinite",
        "float-x": "float-x 5s ease-in-out infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
