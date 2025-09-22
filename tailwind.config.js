/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'royal-deep': '#0A0B1E',
        'royal-accent': '#6366F1',
        'ace-gold': '#F59E0B',
        'ace-platinum': '#E5E7EB',
        'neon-cyan': '#06B6D4',
        'success-emerald': '#10B981',
        'warning-amber': '#F97316',
        'danger-rose': '#EF4444',
      },
      fontFamily: {
        'display': ['Playfair Display', 'Georgia', 'serif'],
        'sans': ['Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-royal': 'linear-gradient(135deg, #0A0B1E 0%, #6366F1 100%)',
        'gradient-ace': 'linear-gradient(135deg, #F59E0B 0%, #FCD34D 100%)',
        'gradient-neon': 'linear-gradient(135deg, #06B6D4 0%, #6366F1 100%)',
        'gradient-success': 'linear-gradient(135deg, #10B981 0%, #34D399 100%)',
        'gradient-hero': 'linear-gradient(135deg, #0A0B1E 0%, #6366F1 50%, #06B6D4 100%)',
      },
      boxShadow: {
        'neon': '0 0 20px rgba(99, 102, 241, 0.3), 0 0 40px rgba(99, 102, 241, 0.1)',
        'gold': '0 0 20px rgba(245, 158, 11, 0.3), 0 0 40px rgba(245, 158, 11, 0.1)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 20px rgba(99, 102, 241, 0.3)' },
          '100%': { boxShadow: '0 0 30px rgba(99, 102, 241, 0.6)' },
        },
      },
    },
  },
  plugins: [],
}