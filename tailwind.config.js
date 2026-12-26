/** Configuração do Tailwind do site M7 (copiada do site antigo). */
const base = {
            theme: {
                extend: {
                    fontFamily: {
                        sans: ['Inter', 'sans-serif'],
                        display: ['Plus Jakarta Sans', 'sans-serif'],
                        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
                    },
                    colors: {
                        navy: {
                            900: '#0f172a',
                            800: '#1e293b',
                            700: '#334155',
                        },
                        whatsapp: {
                            500: '#25D366',
                            600: '#1ebe5d',
                        }
                    }
                }
            }
        };
module.exports = { ...base, content: ['./index.html', './js/**/*.js'] };
