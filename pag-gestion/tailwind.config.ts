/** @type {import('tailwindcss').Config} */
export default {
    content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
    theme: {
        extend: {
            fontFamily: {
                sans: ['Onest', 'sans-serif'],
            },
            colors: {
                brand: {
                    dark: '#0F071A', // Fondo casi negro morado
                    purple: '#7C3AED', // Morado principal
                    accent: '#C026D3', // Fucsia para degradados
                }
            },
            keyframes: {
                floatLeft: {
                    '0%, 100%': { transform: 'translate(0, 0)' },
                    '50%': { transform: 'translate(40px, -60px)' }, // Movimiento amplio
                },
                floatRight: {
                    '0%, 100%': { transform: 'translate(0, 0)' },
                    '50%': { transform: 'translate(-50px, 40px)' }, // Movimiento amplio
                },
                'laser-scan': {
                    '0%': { left: '5%', opacity: '0.8' },
                    '50%': { left: '95%', opacity: '0.5' },
                    '100%': { left: '5%', opacity: '0.8' },
                },
            },
            animation: {
                // 'infinite' es clave para que no se detenga
                'burbuja-lenta': 'floatLeft 8s ease-in-out infinite',
                'burbuja-rapida': 'floatRight 11s ease-in-out infinite',
                'laser-scan': 'laser-scan 4s linear infinite', // Velocidad y tipo de movimiento
            }
        },
    },
    plugins: [],
}