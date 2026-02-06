/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                cyber: {
                    900: '#0f172a', // Slate 900 (Deep Background)
                    800: '#1e293b', // Slate 800 (Panel Background)
                    700: '#334155', // Slate 700 (Card Background)
                    600: '#475569', // Slate 600 (Borders)
                    accent: '#38bdf8', // Sky 400 (Electric Blue Accent)
                    primary: '#22d3ee', // Cyan 400 (Primary Action)
                    danger: '#fb7185', // Rose 400 (Error)
                    warning: '#fbbf24', // Amber 400 (Warning)
                },
            },
            animation: {
                'spin-slow': 'spin 3s linear infinite',
                'pulse-fast': 'pulse 1.5s cubic-bezier(0.4, 0, 0.6, 1) infinite',
            },
        },
    },
    plugins: [],
}
