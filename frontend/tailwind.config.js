/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      screens: {
        // Phone held sideways (e.g. iPhone 15 landscape, 852 x 393)
        short: { raw: '(orientation: landscape) and (max-height: 500px)' },
      },
      colors: {
        'forest-ink': '#0a1d08',
        'olive-press': '#2b390a',
        'sage-leaf': '#4a6d47',
        'deep-teal': '#2b6b5e',
        'crimson-specimen': '#991e4b',
        'amber-pin': '#80581c',
        linen: '#f8f9f5',
        bone: '#eff2e8',
        mist: '#e1e6df',
        'slate-hollow': '#2a332a',
        'sage-gray': '#6b7860',
        'sage-mist': '#a5ac9f',
        eucalyptus: '#c9d5c5',
        lichen: '#c5ccb6',
        blush: '#e3c9d0',
        sand: '#ad9d80',
        'sage-foam': '#729d92',
        'rose-clay': '#c27c93',
        'surface-glow': '#fdfefb',
      },
      fontFamily: {
        sans: [
          'var(--font-akkurat)',
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'Roboto',
          'sans-serif',
        ],
        serif: [
          'var(--font-newsreader)',
          'Newsreader',
          'Cormorant Garamond',
          'EB Garamond',
          'Georgia',
          'serif',
        ],
        mono: [
          'var(--font-fragment-mono)',
          'Fragment Mono',
          'ui-monospace',
          'SFMono-Regular',
          'Menlo',
          'Monaco',
          'Consolas',
          'monospace',
        ],
      },
      borderRadius: {
        specimen: '10px',
        pill: '20px',
      },
      boxShadow: {
        subtle: 'rgb(153, 30, 75) 0px 0px 0px 1px',
        'subtle-2': 'rgba(99, 143, 61, 0.1) 0px 0px 0px 1px',
      },
    },
  },
  plugins: [],
};
