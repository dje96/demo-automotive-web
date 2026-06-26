import type { Config } from "tailwindcss";

/**
 * NOMAD design tokens → Tailwind theme.
 * Generated from specs/design-tokens.json (Phase 2). Do not hand-edit token values here;
 * change specs/design-tokens.json and regenerate.
 *
 * Fonts (add to app CSS / next/font):
 *   Hanken Grotesk  — headings + body   (Google Fonts)
 *   Space Mono      — technical labels / spec values (Google Fonts)
 */
const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#151512",
        secondary: "#16231E",
        accent: "#E4572E",
        highlight: "#F2A33C",
        background: "#FFFFFF",
        surface: "#F4F3EF",
        "surface-alt": "#EBE9E3",
        border: "#E2E0DA",
        dark: "#16231E",
        "dark-alt": "#1F2A24",
        ink: "#151512",
        text: {
          primary: "#151512",
          secondary: "#6F6E68",
          muted: "#9A988F",
          inverse: "#FAFAF7",
        },
        success: "#3E7C4F",
        warning: "#F2A33C",
        error: "#C0402B",
        info: "#2E6F8E",
      },
      fontFamily: {
        heading: ["'Hanken Grotesk'", "'Helvetica Neue'", "Helvetica", "Arial", "sans-serif"],
        body: ["'Hanken Grotesk'", "'Helvetica Neue'", "Helvetica", "Arial", "sans-serif"],
        sans: ["'Hanken Grotesk'", "'Helvetica Neue'", "Helvetica", "Arial", "sans-serif"],
        mono: ["'Space Mono'", "'SFMono-Regular'", "Menlo", "monospace"],
      },
      fontSize: {
        display: ["clamp(3.5rem, 8vw, 7.5rem)", { lineHeight: "0.96", letterSpacing: "-0.03em" }],
        h1: ["clamp(2.75rem, 5vw, 4.5rem)", { lineHeight: "1.0", letterSpacing: "-0.025em" }],
        h2: ["clamp(2rem, 3.5vw, 3.5rem)", { lineHeight: "1.05", letterSpacing: "-0.02em" }],
        h3: ["clamp(1.5rem, 2vw, 2.25rem)", { lineHeight: "1.1", letterSpacing: "-0.015em" }],
        h4: ["1.5rem", { lineHeight: "1.2", letterSpacing: "-0.01em" }],
        h5: ["1.25rem", { lineHeight: "1.3" }],
        "body-lg": ["1.125rem", { lineHeight: "1.5" }],
        body: ["1rem", { lineHeight: "1.5", letterSpacing: "-0.01em" }],
        small: ["0.875rem", { lineHeight: "1.45" }],
        label: ["0.75rem", { lineHeight: "1", letterSpacing: "0.08em" }],
        nav: ["0.9375rem", { lineHeight: "1" }],
      },
      fontWeight: {
        light: "300",
        normal: "400",
        medium: "500",
        semibold: "600",
        bold: "700",
      },
      letterSpacing: {
        display: "-0.03em",
        heading: "-0.02em",
        label: "0.08em",
        body: "-0.01em",
      },
      spacing: {
        section: "7rem",
      },
      maxWidth: {
        page: "1440px",
        content: "1200px",
      },
      borderRadius: {
        sm: "4px",
        md: "12px",
        lg: "20px",
        xl: "40px",
        full: "9999px",
      },
      boxShadow: {
        sm: "0 1px 2px rgba(21, 21, 18, 0.06)",
        md: "0 8px 24px rgba(21, 21, 18, 0.08)",
        lg: "0 24px 60px rgba(21, 21, 18, 0.14)",
      },
    },
  },
  plugins: [],
};

export default config;
