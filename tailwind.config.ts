import type { Config } from "tailwindcss";
import animate from "tailwindcss-animate";

const config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Premium dark theme
        dark: {
          900: "#0a0e27",
          850: "#0f1429",
          800: "#141b2f",
          700: "#1a2240",
          600: "#242f45",
        },
        // Primary accents
        cyan: {
          300: "#22e3f8",
          400: "#06d9ff",
          500: "#00d4ff",
          600: "#00c7ff",
        },
        violet: {
          400: "#c084fc",
          500: "#a78bfa",
          600: "#9370db",
          700: "#7c3aed",
        },
        // Premium green accents
        emerald: {
          300: "#6ee7b7",
          400: "#34d399",
          500: "#10b981",
          600: "#059669",
        },
        teal: {
          300: "#5eead4",
          400: "#2dd4bf",
          500: "#14b8a6",
          600: "#0d9488",
        },
        // Complementary colors
        amber: {
          400: "#fbbf24",
          500: "#f59e0b",
        },
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "monospace"],
      },
      backdropBlur: {
        xs: "2px",
      },
      boxShadow: {
        "glow-cyan":
          "0 0 30px rgba(6, 217, 255, 0.4), 0 0 60px rgba(6, 217, 255, 0.2)",
        "glow-violet":
          "0 0 30px rgba(167, 139, 250, 0.4), 0 0 60px rgba(167, 139, 250, 0.2)",
        "glow-emerald":
          "0 0 30px rgba(52, 211, 153, 0.4), 0 0 60px rgba(52, 211, 153, 0.2)",
        "glow-teal":
          "0 0 30px rgba(45, 212, 191, 0.4), 0 0 60px rgba(45, 212, 191, 0.2)",
        spotlight:
          "0 0 80px rgba(6, 217, 255, 0.3), inset 0 0 80px rgba(6, 217, 255, 0.1)",
        "spotlight-emerald":
          "0 0 80px rgba(52, 211, 153, 0.3), inset 0 0 80px rgba(52, 211, 153, 0.1)",
      },
      animation: {
        "fade-in": "fadeIn 0.6s ease-out",
        "slide-up": "slideUp 0.8s ease-out",
        "slide-down": "slideDown 0.8s ease-out",
        "scale-in": "scaleIn 0.6s ease-out",
        float: "float 6s ease-in-out infinite",
        "glow-pulse": "glowPulse 3s ease-in-out infinite",
        "float-slow": "float 8s ease-in-out infinite",
        "float-large": "floatLarge 8s ease-in-out infinite",
        shimmer: "shimmer 8s infinite",
        "subtle-float": "subtleFloat 4s ease-in-out infinite",
        "pulse-glow": "pulseGlow 2s ease-in-out infinite",
        "gradient-shift": "gradientShift 6s ease-in-out infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { transform: "translateY(40px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        slideDown: {
          "0%": { transform: "translateY(-40px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        scaleIn: {
          "0%": { transform: "scale(0.9)", opacity: "0" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        floatLarge: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-30px)" },
        },
        subtleFloat: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
        glowPulse: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.7" },
        },
        pulseGlow: {
          "0%, 100%": { opacity: "0.5", transform: "scale(1)" },
          "50%": { opacity: "0.8", transform: "scale(1.05)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-1000px 0" },
          "100%": { backgroundPosition: "1000px 0" },
        },
        gradientShift: {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
      },
    },
  },
  plugins: [
    animate,
    // Reduce motion plugin
    ({ addVariant }) => {
      addVariant(
        "motion-safe",
        "@media (prefers-reduced-motion: no-preference)",
      );
      addVariant("motion-reduce", "@media (prefers-reduced-motion: reduce)");
    },
  ],
} satisfies Config;

export default config;
