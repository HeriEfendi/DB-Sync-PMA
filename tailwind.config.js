/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas: 'var(--bg-deep)',
        surface: {
          DEFAULT: 'var(--bg-card)',
          chrome: 'var(--bg-dark)',
          hover: 'var(--bg-card-hover)',
          input: 'var(--bg-input)',
          console: 'var(--bg-console)',
          strong: 'var(--bg-surface-strong)',
        },
        line: {
          DEFAULT: 'var(--border-color)',
          hover: 'var(--border-color-hover)',
          strong: 'var(--border-strong)',
        },
        ink: {
          DEFAULT: 'var(--text-main)',
          body: 'var(--text-body)',
          muted: 'var(--text-muted)',
          dim: 'var(--text-dim)',
        },
        primary: {
          DEFAULT: 'var(--primary)',
          hover: 'var(--primary-hover)',
          foreground: 'var(--on-primary)',
          soft: 'var(--primary-light)',
        },
        status: {
          info: 'var(--accent-cyan)',
          success: 'var(--accent-emerald)',
          warning: 'var(--accent-amber)',
          sunset: 'var(--accent-sunset)',
          danger: 'var(--accent-rose)',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', "'Segoe UI'", 'sans-serif'],
        mono: ["'JetBrains Mono'", 'ui-monospace', "'Cascadia Mono'", 'monospace'],
      },
      borderRadius: {
        sm: 'var(--radius-sm)',
        md: 'var(--radius-md)',
        lg: 'var(--radius-lg)',
      },
    },
  },
  plugins: [],
};
