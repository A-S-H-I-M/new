/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'cyber-blue': '#00D4FF',
        'cyber-green': '#00FFD1', 
        'cyber-purple': '#8B5CF6',
        'cyber-pink': '#FF00FF',
        'neon-orange': '#FF6B35',
        'dark-bg': '#0A0A0F',
        'dark-surface': '#131318',
        'dark-border': '#1E1E28'
      },
      fontFamily: {
        'mono': ['JetBrains Mono', 'monospace'],
        'tech': ['Orbitron', 'sans-serif']
      },
      animation: {
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
        'slide-up': 'slide-up 0.8s ease-out',
        'slide-left': 'slide-left 0.8s ease-out',
        'slide-right': 'slide-right 0.8s ease-out',
        'fade-in': 'fade-in 0.6s ease-out',
        'bounce-glow': 'bounce-glow 3s ease-in-out infinite',
        'matrix-rain': 'matrix-rain 20s linear infinite',
        'scan-line': 'scan-line 2s linear infinite',
        'glitch': 'glitch 2s infinite',
        'float': 'float 6s ease-in-out infinite'
      },
      keyframes: {
        'pulse-glow': {
          '0%, 100%': {
            boxShadow: '0 0 5px rgba(0, 212, 255, 0.3)'
          },
          '50%': {
            boxShadow: '0 0 20px rgba(0, 212, 255, 0.8), 0 0 30px rgba(0, 212, 255, 0.4)'
          }
        },
        'slide-up': {
          from: {
            opacity: '0',
            transform: 'translateY(30px)'
          },
          to: {
            opacity: '1',
            transform: 'translateY(0)'
          }
        },
        'slide-left': {
          from: {
            opacity: '0',
            transform: 'translateX(-30px)'
          },
          to: {
            opacity: '1',
            transform: 'translateX(0)'
          }
        },
        'slide-right': {
          from: {
            opacity: '0',
            transform: 'translateX(30px)'
          },
          to: {
            opacity: '1',
            transform: 'translateX(0)'
          }
        },
        'fade-in': {
          from: {
            opacity: '0'
          },
          to: {
            opacity: '1'
          }
        },
        'bounce-glow': {
          '0%, 100%': {
            transform: 'translateY(0)',
            boxShadow: '0 0 10px rgba(0, 255, 209, 0.3)'
          },
          '50%': {
            transform: 'translateY(-10px)',
            boxShadow: '0 10px 25px rgba(0, 255, 209, 0.6)'
          }
        },
        'matrix-rain': {
          '0%': {
            transform: 'translateY(-100%)'
          },
          '100%': {
            transform: 'translateY(100vh)'
          }
        },
        'scan-line': {
          '0%': {
            transform: 'translateX(-100%)'
          },
          '100%': {
            transform: 'translateX(100vw)'
          }
        },
        'glitch': {
          '0%, 100%': {
            transform: 'translate(0)'
          },
          '10%': {
            transform: 'translate(-2px, -2px)'
          },
          '20%': {
            transform: 'translate(2px, 2px)'
          },
          '30%': {
            transform: 'translate(-2px, 2px)'
          },
          '40%': {
            transform: 'translate(2px, -2px)'
          },
          '50%': {
            transform: 'translate(-2px, -2px)'
          },
          '60%': {
            transform: 'translate(2px, 2px)'
          },
          '70%': {
            transform: 'translate(-2px, 2px)'
          },
          '80%': {
            transform: 'translate(2px, -2px)'
          },
          '90%': {
            transform: 'translate(-2px, -2px)'
          }
        },
        'float': {
          '0%, 100%': {
            transform: 'translateY(0px)'
          },
          '50%': {
            transform: 'translateY(-20px)'
          }
        }
      },
      backgroundImage: {
        'cyber-grid': 'linear-gradient(rgba(0, 212, 255, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 212, 255, 0.1) 1px, transparent 1px)',
        'matrix-bg': 'radial-gradient(circle, rgba(0, 255, 209, 0.1) 1px, transparent 1px)',
        'cyber-gradient': 'linear-gradient(135deg, rgba(0, 212, 255, 0.1) 0%, rgba(0, 255, 209, 0.1) 100%)'
      },
      backgroundSize: {
        'grid': '50px 50px',
        'matrix': '20px 20px'
      }
    }
  },
  plugins: [],
}