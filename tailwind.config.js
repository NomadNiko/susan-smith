/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
        "./pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",

        // Or if using `src` directory:
        "./src/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            gridTemplateColumns: {
                'auto': 'repeat(auto-fit, minmax(200px, 1fr))'
            },
            fontFamily: {
                Outfit: ["Outfit", "sans-serif"],
                Ovo: ["Ovo", "serif"]
            },
            animation: {
                spin_slow: 'spin 6s linear infinite'
            },
            colors: {
                // Yellow palette
                primaryYellow: '#FFD700',
                lightYellow: '#FFF4CC',
                darkYellow: '#FFA500',

                // Violet palette
                primaryViolet: '#7C3AED',
                lightViolet: '#EDE9FE',
                darkViolet: '#5B21B6',
                deepViolet: '#4C1D95',

                // Theme colors
                lightHover: '#FFF9E6',
                darkHover: '#5B21B6',
                darkTheme: '#1E0A3A'
            },
            boxShadow: {
                'black': '4px 4px 0 #000',
                'white': '4px 4px 0 #fff',
            }
        },
    },
    darkMode: 'selector',
    plugins: [],
}