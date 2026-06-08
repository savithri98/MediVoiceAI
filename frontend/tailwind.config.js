/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: "#2563EB",       // Royal Blue
                secondary: "#F97316",     // Vibrant Orange
                accent: "#FB923C",        // Soft Orange
                background: "#FAFBFF",    // Near-white blue tint
                surface: "#FFFFFF",       // Pure white cards
                card: "#FFFFFF",
                muted: "#E8EFFE",         // Light blue-grey border
                'text-primary': "#1A2B4B",
                'text-muted': "#6B7FA3",
                border: "#D9E4FF",
            },
            fontFamily: {
                sans: ['Plus Jakarta Sans', 'system-ui', 'sans-serif'],
                display: ['Space Grotesk', 'sans-serif'],
            },
            borderRadius: {
                'xl': '16px',
                '2xl': '24px',
                '3xl': '32px',
            },
            backgroundImage: {
                'hero-gradient': 'radial-gradient(ellipse at 50% 0%, rgba(139,92,246,0.2) 0%, rgba(10,10,15,0) 70%)',
                'card-gradient': 'linear-gradient(135deg, rgba(26,26,46,0.8) 0%, rgba(20,20,31,0.6) 100%)',
                'violet-orange': 'linear-gradient(135deg, #8B5CF6 0%, #F97316 100%)',
                'dark-glow': 'radial-gradient(ellipse at center, rgba(139,92,246,0.1) 0%, transparent 60%)',
            },
            animation: {
                'float': 'float 6s ease-in-out infinite',
                'shimmer': 'shimmer 2.5s linear infinite',
            },
            keyframes: {
                float: {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-8px)' },
                },
                shimmer: {
                    '0%': { backgroundPosition: '-200% center' },
                    '100%': { backgroundPosition: '200% center' },
                }
            }
        },
    },
    plugins: [],
}
