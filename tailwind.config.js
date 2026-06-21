/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{vue,js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          "Manrope",
          "ui-sans-serif",
          "system-ui",
          "sans-serif",
          '"Apple Color Emoji"',
          '"Segoe UI Emoji"',
          '"Segoe UI Symbol"',
          '"Noto Color Emoji"',
        ],
      },
      // Cores de tema como string `rgb(var(--x))` SEM <alpha-value> → a utility
      // base sai limpa (`rgb(var(--main))`), sem a maquinaria --tw-*-opacity. As
      // variáveis ficam no :root (defaults em style.css) e são sobrescritas por
      // registerTheme via document.documentElement.
      colors: {
        main: "rgb(var(--main))",
        mainText: "rgb(var(--mainText))",
        mainHover: "rgb(var(--mainHover))",
      },
      backgroundImage: {
        default:
          "linear-gradient(to top, rgb(var(--from) / var(--tw-bg-opacity, 0.9)), rgb(var(--to) / 0) 80%)",
        "shadow-circle":
          "radial-gradient(circle, rgb(var(--main)), rgb(var(--main) / 0) 75%)",
        "shadow-circle-grayscale":
          "radial-gradient(circle, #c8c8c8, #c8c8c800 75%)",
      },
      keyframes: {
        heartbeat: {
          "0%": { clipPath: "polygon(0 0, 0 0, 0 100%, 0 100%)" },
          "10%": {
            clipPath:
              "polygon(0 0, 33.33333333335% 0, 33.33333333335% 100%, 0 100%)",
          },
          "38%": {
            clipPath:
              "polygon(0 0, 66.66666666665% 0, 66.66666666665% 100%, 0 100%)",
          },
          "48%": { clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)" },
          "52%": { clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)" },
          "62%": {
            clipPath:
              "polygon(33.33333333335% 0, 100% 0, 100% 100%, 33.33333333335% 100%)",
          },
          "90%": {
            clipPath:
              "polygon(66.66666666665% 0, 100% 0, 100% 100%, 66.66666666665% 100%)",
          },
          "100%": { clipPath: "polygon(100% 0, 100% 0, 100% 100%, 100% 100%)" },
        },
      },
      animation: {
        heartbeat: "heartbeat 2s infinite linear",
        "heartbeat-reverse": "heartbeat 2s infinite linear reverse",
      },
    },
  },
  plugins: [],
};
