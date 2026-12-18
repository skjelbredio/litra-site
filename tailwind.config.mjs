/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,ts,tsx,md,mdx}'],
  theme: {
    // Single hard breakpoint at 768px (md = canonical desktop switch).
    // Mobile-first: base styles = mobile, md: restores desktop layout.
    screens: {
      sm: '480px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
    },
    extend: {
      colors: {
        brand: {
          DEFAULT: '#27468F',
          blue: '#27468F',
          red: '#DF0032',
          tint: '#d9e0f2',
        },
        accent: {
          DEFAULT: '#DF0032',
        },
        ink: {
          900: '#0c1020',
          850: '#131a30',
          800: '#182138',
          700: '#1f2a45',
        },
        surface: {
          white: '#ffffff',
          light: '#f5f7f9',
        },
        line: {
          light: '#e6eaee',
          mid: '#d3d9df',
          hairline: '#eef1f4',
          breadcrumb: '#c4c8cd',
        },
        content: {
          strong: '#16181c',
          body: '#5d626a',
          'body-strong': '#3b4148',
          muted: '#5d626a',
          'on-dark': '#f4f5f6',
          'on-dark-body': '#b6bbc1',
          'on-dark-muted': '#9aa0a8',
        },
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'Helvetica', 'Arial', 'sans-serif'],
      },
      fontWeight: {
        normal: '400',
        medium: '500',
        semibold: '600',
        bold: '700',
        extrabold: '800',
      },
      fontSize: {
        label: ['11px', { lineHeight: '1.3' }],
        eyebrow: ['12px', { lineHeight: '1' }],
        nav: ['13px', { lineHeight: '1' }],
        'body-sm': ['14px', { lineHeight: '1.7' }],
        body: ['16px', { lineHeight: '1.7' }],
        'body-lg': ['18px', { lineHeight: '1.5' }],
        h6: ['20px', { lineHeight: '1.1' }],
        h5: ['22px', { lineHeight: '1.3' }],
        h4: ['26px', { lineHeight: '1.3' }],
        h3: ['30px', { lineHeight: '1.05' }],
        h2: ['38px', { lineHeight: '1' }],
        'h2-lg': ['42px', { lineHeight: '1.02' }],
        h1: ['40px', { lineHeight: '1.05' }],
        display: ['clamp(38px, 5.4vw, 72px)', { lineHeight: '1.2', letterSpacing: '0.005em' }],
      },
      letterSpacing: {
        display: '0.005em',
        label: '0.12em',
        eyebrow: '0.2em',
        group: '0.16em',
        button: '0.14em',
      },
      spacing: {
        'section-x': '56px',
        'section-y': '72px',
        'cta-y': '80px',
        18: '4.5rem',
      },
      maxWidth: {
        container: '1200px',
        prose: '46ch',
        'prose-narrow': '34ch',
        modal: '680px',
      },
      borderWidth: {
        DEFAULT: '1px',
        control: '1.5px',
        accent: '3px',
      },
      borderRadius: {
        xs: '2px',
        sm: '3px',
        md: '5px',
        lg: '6px',
        xl: '8px',
      },
      boxShadow: {
        dropdown: '0 14px 30px rgba(13,14,17,0.12)',
        'mobile-nav': '0 16px 30px rgba(13,14,17,0.10)',
        modal: '0 30px 80px rgba(0,0,0,0.5)',
        close: '0 2px 8px rgba(0,0,0,0.18)',
      },
      zIndex: {
        header: '50',
        dropdown: '60',
        modal: '1000',
        'modal-close': '1003',
        consent: '1100',
      },
      height: {
        hero: '560px',
      },
    },
  },
  plugins: [],
};
