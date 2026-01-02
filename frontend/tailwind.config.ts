import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      fontFamily: {
        display: ['Space Grotesk', 'sans-serif'],
        body: ['Plus Jakarta Sans', 'sans-serif'],
      },
      colors: {
        border: "214 32% 91%",
        input: "214 32% 91%",
        ring: "222 47% 20%",
        background: "210 20% 98%",
        foreground: "222 47% 11%",
        primary: {
          DEFAULT: "222 47% 20%",
          foreground: "210 40% 98%",
        },
        secondary: {
          DEFAULT: "210 20% 94%",
          foreground: "222 47% 11%",
        },
        destructive: {
          DEFAULT: "0 84% 60%",
          foreground: "210 40% 98%",
        },
        muted: {
          DEFAULT: "210 20% 96%",
          foreground: "215 16% 47%",
        },
        accent: {
          DEFAULT: "38 92% 50%",
          foreground: "0 0% 100%",
        },
        popover: {
          DEFAULT: "0 0% 100%",
          foreground: "222 47% 11%",
        },
        card: {
          DEFAULT: "0 0% 100%",
          foreground: "222 47% 11%",
        },
        success: {
          DEFAULT: "142 76% 36%",
          foreground: "0 0% 100%",
        },
        warning: {
          DEFAULT: "38 92% 50%",
          foreground: "0 0% 100%",
        },
        sidebar: {
          DEFAULT: "0 0% 98%",
          foreground: "240 5.3% 26.1%",
          primary: "240 5.9% 10%",
          "primary-foreground": "0 0% 98%",
          accent: "240 4.8% 95.9%",
          "accent-foreground": "240 5.9% 10%",
          border: "220 13% 91%",
          ring: "217.2 91.2% 59.8%",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "fade-in": {
          from: { opacity: "0", transform: "translateY(10px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "slide-in": {
          from: { opacity: "0", transform: "translateX(-10px)" },
          to: { opacity: "1", transform: "translateX(0)" },
        },
        "scale-in": {
          from: { opacity: "0", transform: "scale(0.95)" },
          to: { opacity: "1", transform: "scale(1)" },
        },
        "pulse-subtle": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.8" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "fade-in": "fade-in 0.5s ease-out forwards",
        "slide-in": "slide-in 0.3s ease-out forwards",
        "scale-in": "scale-in 0.3s ease-out forwards",
        "pulse-subtle": "pulse-subtle 2s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
