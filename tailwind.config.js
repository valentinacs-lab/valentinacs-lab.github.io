/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          900: '#070B12', // fondo base
          800: '#0A0F1A', // fondo de sección
          700: '#0F1724', // superficie
          600: '#141E2E', // superficie elevada
          500: '#1C2838', // borde fuerte
          400: '#263348', // borde sutil
        },
        chalk: {
          DEFAULT: '#F2F0EC', // blanco cálido
          dim: '#C2CAD6',
          mute: '#8392A6',
          faint: '#5A6880',
        },
        volt: {
          DEFAULT: '#4A90FF', // azul eléctrico (igual a los dashboards)
          soft: '#7FB0FF',
          deep: '#1B4FD1',
        },
        mint: '#2DD4A7',
        amber: '#F5A623',
        coral: '#FF5C72',
      },
      fontFamily: {
        display: ['"Instrument Serif"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      letterSpacing: {
        label: '0.18em',
      },
      maxWidth: {
        shell: '1200px',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(14px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'sheen': {
          '0%': { transform: 'translateX(-120%)' },
          '100%': { transform: 'translateX(220%)' },
        },
      },
      animation: {
        'fade-up': 'fade-up .7s cubic-bezier(.22,.61,.36,1) both',
        'fade-in': 'fade-in .9s ease both',
      },
    },
  },
  plugins: [],
}
