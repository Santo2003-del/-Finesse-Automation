/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                sans: ['Outfit', 'sans-serif'],
                display: ['Manrope', 'sans-serif'],
            },
            colors: {
                // Premium "Luxury Industrial" Palette
                // Base (Dark Charcoal/Graphite)
                bg: {
                    DEFAULT: '#0F1110', // Deep Charcoal
                    dark: '#080908',
                    light: '#151816', // Graphite
                    accent: '#191C1A'
                },
                // Surface (Glass/Panels)
                surface: {
                    DEFAULT: '#1E211F',
                    light: '#252926',
                    glass: 'rgba(30, 33, 31, 0.7)',
                    goldGlass: 'rgba(201, 162, 39, 0.1)',
                },
                // Text (Ivory/Warm Gray)
                text: {
                    primary: '#F3F1EC', // Ivory
                    secondary: '#B7B1A6', // Warm Gray
                    muted: '#6B6862'
                },
                // Accents (Brass/Gold/Terracotta)
                primary: {
                    DEFAULT: '#C9A227', // Brass
                    50: '#FBF7E9',
                    100: '#F5EECB',
                    200: '#EBDD9F',
                    300: '#E0CC73',
                    400: '#D4BC4A',
                    500: '#C9A227', // Base
                    600: '#A1821F',
                    700: '#796117',
                    800: '#51410F',
                    900: '#282008',
                    glow: 'rgba(201, 162, 39, 0.5)',
                },
                secondary: {
                    DEFAULT: '#B86B3E', // Terracotta
                    500: '#B86B3E',
                    600: '#945632'
                },
                // Status
                success: '#2E8B57', // Sea Green (Natural)
                warning: '#D4A017', // Gold
                error: '#CD5C5C', // Indian Red
            },
            backgroundImage: {
                'premium-gradient': 'linear-gradient(to bottom right, #0F1110, #151816)',
                'glass-gradient': 'linear-gradient(145deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.02) 100%)',
                'brass-gradient': 'linear-gradient(135deg, #C9A227 0%, #E7D7A8 50%, #B86B3E 100%)',
                'shiny-card': 'linear-gradient(145deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.0) 100%)',
                'radial-glow': 'radial-gradient(circle at center, rgba(201,162,39,0.15) 0%, transparent 70%)',
            },
            animation: {
                'float': 'float 6s ease-in-out infinite',
                'shine': 'shine 2s infinite',
                'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
            },
            keyframes: {
                float: {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-10px)' },
                },
                shine: {
                    '0%': { backgroundPosition: '200% center' },
                    '100%': { backgroundPosition: '-200% center' },
                }
            }
        },
    },
    plugins: [],
}
