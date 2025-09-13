/** @type {import('tailwindcss').Config} */
export default {
content: ["./index.html", "./src/**/*.{ts,tsx}"],
theme: {
extend: {
colors: {
brand: {
500: "#8b5cf6" // açık mor
}
},
boxShadow: {
soft: "0 10px 30px rgba(0,0,0,0.08)"
},
borderRadius: {
xl2: "1.25rem"
}
}
},
plugins: []
}