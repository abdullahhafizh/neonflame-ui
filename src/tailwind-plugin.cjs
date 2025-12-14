/**
 * NeonFlame UI - Tailwind CSS Plugin (CommonJS)
 * Adds custom utilities and components to Tailwind CSS
 */

const plugin = require('tailwindcss/plugin')

module.exports = plugin(function({ addBase, addComponents, addUtilities, theme }) {
  // Add CSS custom properties
  addBase({
    ':root, [data-theme="light"], .flames-light': {
      '--flames-bg': '#f8fafc',
      '--flames-bg-secondary': '#ffffff',
      '--flames-bg-tertiary': '#f1f5f9',
      '--flames-text': '#0f172a',
      '--flames-text-secondary': '#334155',
      '--flames-text-muted': '#64748b',
      '--flames-border': '#e2e8f0',
      '--flames-card-bg': '#ffffff',
      '--flames-input-bg': '#ffffff',
      '--flames-neon-cyan': '#00f5ff',
      '--flames-neon-purple': '#a855f7',
      '--flames-neon-pink': '#ec4899',
      '--flames-neon-green': '#22c55e',
      '--flames-neon-blue': '#3b82f6',
      '--flames-neon-orange': '#f97316',
    },
    '[data-theme="dark"], .flames-dark': {
      '--flames-bg': '#020617',
      '--flames-bg-secondary': '#0f172a',
      '--flames-bg-tertiary': '#1e293b',
      '--flames-text': '#f8fafc',
      '--flames-text-secondary': '#e2e8f0',
      '--flames-text-muted': '#94a3b8',
      '--flames-border': '#334155',
      '--flames-card-bg': 'rgba(15, 23, 42, 0.8)',
      '--flames-input-bg': 'rgba(30, 41, 59, 0.5)',
    },
    '@media (prefers-color-scheme: dark)': {
      ':root:not([data-theme="light"]):not(.flames-light)': {
        '--flames-bg': '#020617',
        '--flames-bg-secondary': '#0f172a',
        '--flames-bg-tertiary': '#1e293b',
        '--flames-text': '#f8fafc',
        '--flames-text-secondary': '#e2e8f0',
        '--flames-text-muted': '#94a3b8',
        '--flames-border': '#334155',
        '--flames-card-bg': 'rgba(15, 23, 42, 0.8)',
        '--flames-input-bg': 'rgba(30, 41, 59, 0.5)',
      },
    },
  })

  // Add component classes
  addComponents({
    '.flames-card': {
      backgroundColor: 'var(--flames-card-bg)',
      backdropFilter: 'blur(24px)',
      borderRadius: theme('borderRadius.xl'),
      border: '1px solid var(--flames-border)',
      boxShadow: theme('boxShadow.glass'),
      transition: 'all 300ms ease',
    },
    '.flames-card-hover': {
      backgroundColor: 'var(--flames-card-bg)',
      backdropFilter: 'blur(24px)',
      borderRadius: theme('borderRadius.xl'),
      border: '1px solid var(--flames-border)',
      boxShadow: theme('boxShadow.glass'),
      transition: 'all 300ms ease',
      '&:hover': {
        borderColor: 'rgba(0, 245, 255, 0.3)',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.12), 0 0 20px rgba(0, 245, 255, 0.1)',
        transform: 'translateY(-2px)',
      },
    },
    '.flames-btn': {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: theme('spacing.2'),
      padding: `${theme('spacing.3')} ${theme('spacing.6')}`,
      fontSize: theme('fontSize.sm'),
      fontWeight: '600',
      lineHeight: '1.25rem',
      borderRadius: theme('borderRadius.xl'),
      transition: 'all 300ms ease',
      cursor: 'pointer',
      userSelect: 'none',
      whiteSpace: 'nowrap',
    },
    '.flames-btn-neon': {
      position: 'relative',
      padding: `${theme('spacing.3')} ${theme('spacing.6')}`,
      fontWeight: '600',
      color: 'white',
      borderRadius: theme('borderRadius.xl'),
      overflow: 'hidden',
      background: 'linear-gradient(135deg, #00f5ff 0%, #a855f7 50%, #ec4899 100%)',
      backgroundSize: '200% 200%',
      transition: 'all 300ms ease',
      '&:hover': {
        backgroundPosition: '100% 0',
        boxShadow: '0 0 30px rgba(0, 245, 255, 0.4), 0 0 60px rgba(168, 85, 247, 0.2)',
      },
    },
    '.flames-btn-ghost': {
      background: 'transparent',
      color: 'var(--flames-text)',
      border: '1px solid var(--flames-border)',
      '&:hover': {
        backgroundColor: 'var(--flames-bg-tertiary)',
        borderColor: 'var(--flames-neon-cyan)',
        color: 'var(--flames-neon-cyan)',
      },
    },
    '.flames-btn-outline-cyan': {
      background: 'transparent',
      color: 'var(--flames-neon-cyan)',
      border: '1px solid var(--flames-neon-cyan)',
      '&:hover': {
        backgroundColor: 'rgba(0, 245, 255, 0.1)',
        boxShadow: theme('boxShadow.neon-cyan'),
      },
    },
    '.flames-btn-outline-purple': {
      background: 'transparent',
      color: 'var(--flames-neon-purple)',
      border: '1px solid var(--flames-neon-purple)',
      '&:hover': {
        backgroundColor: 'rgba(168, 85, 247, 0.1)',
        boxShadow: theme('boxShadow.neon-purple'),
      },
    },
    '.flames-btn-outline-pink': {
      background: 'transparent',
      color: 'var(--flames-neon-pink)',
      border: '1px solid var(--flames-neon-pink)',
      '&:hover': {
        backgroundColor: 'rgba(236, 72, 153, 0.1)',
        boxShadow: theme('boxShadow.neon-pink'),
      },
    },
    '.flames-input': {
      width: '100%',
      padding: `${theme('spacing.3')} ${theme('spacing.4')}`,
      backgroundColor: 'var(--flames-input-bg)',
      border: '1px solid var(--flames-border)',
      borderRadius: theme('borderRadius.lg'),
      color: 'var(--flames-text)',
      fontSize: theme('fontSize.sm'),
      transition: 'all 300ms ease',
      '&::placeholder': {
        color: 'var(--flames-text-muted)',
      },
      '&:focus': {
        outline: 'none',
        borderColor: 'rgba(0, 245, 255, 0.5)',
        boxShadow: '0 0 0 2px rgba(0, 245, 255, 0.2)',
      },
    },
    '.flames-textarea': {
      width: '100%',
      minHeight: '100px',
      padding: `${theme('spacing.3')} ${theme('spacing.4')}`,
      backgroundColor: 'var(--flames-input-bg)',
      border: '1px solid var(--flames-border)',
      borderRadius: theme('borderRadius.lg'),
      color: 'var(--flames-text)',
      fontSize: theme('fontSize.sm'),
      resize: 'vertical',
      transition: 'all 300ms ease',
      '&:focus': {
        outline: 'none',
        borderColor: 'rgba(0, 245, 255, 0.5)',
        boxShadow: '0 0 0 2px rgba(0, 245, 255, 0.2)',
      },
    },
    '.flames-select': {
      width: '100%',
      padding: `${theme('spacing.3')} ${theme('spacing.4')}`,
      paddingRight: theme('spacing.10'),
      backgroundColor: 'var(--flames-input-bg)',
      border: '1px solid var(--flames-border)',
      borderRadius: theme('borderRadius.lg'),
      color: 'var(--flames-text)',
      fontSize: theme('fontSize.sm'),
      appearance: 'none',
      cursor: 'pointer',
      backgroundImage: "url(\"data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%2364748b' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e\")",
      backgroundPosition: `right ${theme('spacing.3')} center`,
      backgroundRepeat: 'no-repeat',
      backgroundSize: '1.5em 1.5em',
      transition: 'all 300ms ease',
      '&:focus': {
        outline: 'none',
        borderColor: 'rgba(0, 245, 255, 0.5)',
        boxShadow: '0 0 0 2px rgba(0, 245, 255, 0.2)',
      },
    },
    '.flames-sidebar-link': {
      display: 'flex',
      alignItems: 'center',
      gap: theme('spacing.3'),
      padding: `${theme('spacing.3')} ${theme('spacing.4')}`,
      borderRadius: theme('borderRadius.lg'),
      color: 'var(--flames-text-muted)',
      textDecoration: 'none',
      transition: 'all 150ms ease',
      '&:hover': {
        backgroundColor: 'var(--flames-bg-tertiary)',
        color: 'var(--flames-text)',
      },
      '&.active': {
        background: 'linear-gradient(to right, rgba(0, 245, 255, 0.1), rgba(168, 85, 247, 0.1))',
        color: 'var(--flames-neon-cyan)',
        borderLeft: '2px solid var(--flames-neon-cyan)',
      },
    },
    '.flames-tabs': {
      display: 'flex',
      borderBottom: '1px solid var(--flames-border)',
    },
    '.flames-tab': {
      padding: `${theme('spacing.3')} ${theme('spacing.4')}`,
      color: 'var(--flames-text-muted)',
      fontSize: theme('fontSize.sm'),
      fontWeight: '500',
      cursor: 'pointer',
      borderBottom: '2px solid transparent',
      marginBottom: '-1px',
      transition: 'all 150ms ease',
      '&:hover': {
        color: 'var(--flames-text)',
      },
      '&.active': {
        color: 'var(--flames-neon-cyan)',
        borderBottomColor: 'var(--flames-neon-cyan)',
      },
    },
  })

  // Add utility classes
  addUtilities({
    '.flames-text-gradient': {
      background: 'linear-gradient(to right, #00f5ff, #a855f7, #ec4899)',
      '-webkit-background-clip': 'text',
      'background-clip': 'text',
      '-webkit-text-fill-color': 'transparent',
      'color': 'transparent',
    },
    '.flames-glow-cyan': {
      boxShadow: theme('boxShadow.neon-cyan'),
    },
    '.flames-glow-purple': {
      boxShadow: theme('boxShadow.neon-purple'),
    },
    '.flames-glow-pink': {
      boxShadow: theme('boxShadow.neon-pink'),
    },
    '.flames-glass': {
      backgroundColor: 'var(--flames-card-bg)',
      backdropFilter: 'blur(24px)',
      '-webkit-backdrop-filter': 'blur(24px)',
      border: '1px solid var(--flames-border)',
    },
    '.flames-neon-border-cyan': {
      border: '1px solid rgba(0, 245, 255, 0.5)',
      boxShadow: '0 0 15px rgba(0, 245, 255, 0.2), inset 0 0 15px rgba(0, 245, 255, 0.05)',
    },
    '.flames-neon-border-purple': {
      border: '1px solid rgba(168, 85, 247, 0.5)',
      boxShadow: '0 0 15px rgba(168, 85, 247, 0.2), inset 0 0 15px rgba(168, 85, 247, 0.05)',
    },
    '.flames-neon-border-pink': {
      border: '1px solid rgba(236, 72, 153, 0.5)',
      boxShadow: '0 0 15px rgba(236, 72, 153, 0.2), inset 0 0 15px rgba(236, 72, 153, 0.05)',
    },
    '.flames-bg-mesh': {
      backgroundImage: 'radial-gradient(at 40% 20%, rgba(0, 245, 255, 0.15) 0px, transparent 50%), radial-gradient(at 80% 0%, rgba(168, 85, 247, 0.15) 0px, transparent 50%), radial-gradient(at 0% 50%, rgba(236, 72, 153, 0.1) 0px, transparent 50%), radial-gradient(at 80% 80%, rgba(0, 245, 255, 0.1) 0px, transparent 50%)',
    },
    '.flames-animate-glow': {
      animation: 'flames-glow 2s ease-in-out infinite alternate',
    },
    '.flames-animate-float': {
      animation: 'flames-float 6s ease-in-out infinite',
    },
    '.flames-animate-pulse-neon': {
      animation: 'flames-pulse-neon 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
    },
    '.flames-hover-lift': {
      transition: 'transform 300ms ease',
      '&:hover': {
        transform: 'translateY(-4px)',
      },
    },
    '.flames-hover-scale': {
      transition: 'transform 300ms ease',
      '&:hover': {
        transform: 'scale(1.02)',
      },
    },
  })
}, {
  // Plugin config - extends the theme
  theme: {
    extend: {
      colors: {
        neon: {
          cyan: '#00f5ff',
          purple: '#a855f7',
          pink: '#ec4899',
          green: '#22c55e',
          blue: '#3b82f6',
          orange: '#f97316',
        },
        surface: {
          50: '#f8fafc',
          100: '#f1f5f9',
          200: '#e2e8f0',
          300: '#cbd5e1',
          400: '#94a3b8',
          500: '#64748b',
          600: '#475569',
          700: '#334155',
          800: '#1e293b',
          900: '#0f172a',
          950: '#020617',
        },
      },
      boxShadow: {
        'neo': '8px 8px 16px rgba(0, 0, 0, 0.25), -4px -4px 12px rgba(255, 255, 255, 0.03)',
        'neo-sm': '4px 4px 8px rgba(0, 0, 0, 0.2), -2px -2px 6px rgba(255, 255, 255, 0.02)',
        'neon-cyan': '0 0 20px rgba(0, 245, 255, 0.3), 0 0 40px rgba(0, 245, 255, 0.1)',
        'neon-purple': '0 0 20px rgba(168, 85, 247, 0.3), 0 0 40px rgba(168, 85, 247, 0.1)',
        'neon-pink': '0 0 20px rgba(236, 72, 153, 0.3), 0 0 40px rgba(236, 72, 153, 0.1)',
        'glass': '0 8px 32px rgba(0, 0, 0, 0.12)',
      },
    },
  },
})
