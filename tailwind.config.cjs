// /** @type {import('tailwindcss').Config} */
// module.exports = {
//   content: [
//     "./index.html",
//     "./src/**/*.{js,jsx,ts,tsx}",
//   ],
//   theme: {
//     extend: {
//       colors: {
//         stellaria: "#191c24",
//         accent: "#5eead4", // contoh aksen (bisa diganti)
//       },
//       keyframes: {
//         fadeUp: {
//           '0%': { opacity: 0, transform: 'translateY(8px)' },
//           '100%': { opacity: 1, transform: 'translateY(0)' },
//         },
//         glow: {
//           '0%': { boxShadow: '0 0 0px rgba(94,234,212,0)' },
//           '50%': { boxShadow: '0 0 12px rgba(94,234,212,0.12)' },
//           '100%': { boxShadow: '0 0 0px rgba(94,234,212,0)' },
//         }
//       },
//       animation: {
//         fadeUp: 'fadeUp 600ms ease-out both',
//         glow: 'glow 1800ms ease-in-out infinite',
//       }
//     },
//     fontFamily: {
//       sans: ['Poppins', 'ui-sans-serif', 'system-ui', 'sans-serif'],
//     }
//   },
//   plugins: [],
// }
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        stellaria: "#191c24", // warna background khas kamu
      },
    },
  },
  plugins: [],
}
