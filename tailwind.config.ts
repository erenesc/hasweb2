import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      screens: {
        /** Çok geniş masaüstü; container ve layout için ek üst sınır */
        "3xl": "1720px",
      },
      maxWidth: {
        /** max-w-7xl (1280px) üzeri, daha yayvan düzenler için */
        "8xl": "90rem",
        "9xl": "96rem",
      },
      colors: {
        primary: {
          DEFAULT: "#77a435",
          foreground: "#ffffff",
        },
        secondary: {
          DEFAULT: "#3071b7",
          foreground: "#ffffff",
        },
        accent: {
          DEFAULT: "#225295",
          foreground: "#ffffff",
        },
        background: "#ffffff",
        "surface-alt": "#f8f8f8",
        "on-surface": "#1a1d15",
        "on-surface-variant": "#434939",
        outline: "#737968",
        "outline-variant": "#c3c9b4",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
    },
    container: {
      center: true,
      /** Mobil/tablet: dar; masaüstü (2xl): 5.5rem — önceki eşleşmiş ayar */
      padding: {
        DEFAULT: "1rem",
        sm: "1.25rem",
        md: "1.75rem",
        lg: "3rem",
        xl: "4.25rem",
        "2xl": "5.5rem",
        "3xl": "5.5rem",
      },
      /** max-width: lg+ genişlesin; 2xl’de 1536px ile yayvan düzen */
      screens: {
        sm: "640px",
        md: "768px",
        lg: "1024px",
        xl: "1280px",
        "2xl": "1536px",
        "3xl": "1720px",
      },
    },
  },
  plugins: [],
};

export default config;
