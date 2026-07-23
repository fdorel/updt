/** @type {import('tailwindcss').Config} */
export const content = [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
];
export const theme = {
    extend: {
        colors: {
            dark: {
                base: '#0B0F19',
                card: '#151B28',
                elevated: '#1E2638',
                border: '#2A3447'
            },
            accent: {
                purple: '#8B5CF6',
                cyan: '#06B6D4',
                pink: '#EC4899',
                green: '#10B981'
            }
        },
        fontFamily: {
            'inter': ['Inter', 'sans-serif'],
            'jakarta': ['Plus Jakarta Sans', 'sans-serif']
        },
        animation: {
            'fade-in': 'fadeIn 0.5s ease-out forwards',
            'slide-up': 'slideUp 0.6s ease-out forwards',
            'float': 'float 3s ease-in-out infinite',
            'pulse-glow': 'pulseGlow 2s ease-in-out infinite'
        },
        keyframes: {
            fadeIn: {
                '0%': { opacity: '0' },
                '100%': { opacity: '1' }
            },
            slideUp: {
                '0%': { transform: 'translateY(30px)', opacity: '0' },
                '100%': { transform: 'translateY(0)', opacity: '1' }
            },
            float: {
                '0%, 100%': { transform: 'translateY(0)' },
                '50%': { transform: 'translateY(-10px)' }
            },
            pulseGlow: {
                '0%, 100%': { boxShadow: '0 0 20px rgba(139, 92, 246, 0.3)' },
                '50%': { boxShadow: '0 0 40px rgba(139, 92, 246, 0.6)' }
            }
        }
    }
};
export const plugins = [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography')
];
