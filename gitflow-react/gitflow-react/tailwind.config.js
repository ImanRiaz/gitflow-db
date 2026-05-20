/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        gf: {
          green: '#1a7f37',
          'green-lt': '#2ea043',
          'green-pale': '#d4edda',
          'green-glow': 'rgba(30,167,67,.12)',
          bg: '#f6f8fa',
          bg2: '#ffffff',
          bg3: '#eaeef2',
          border: '#d0d7de',
          border2: '#e8ecf0',
          text: '#1f2328',
          text2: '#57606a',
          text3: '#8c959f',
          accent: '#0969da',
          danger: '#d1242f',
          warn: '#9a6700',
        },
        vsc: {
          bg: '#1e1e1e',
          sidebar: '#252526',
          border: '#333333',
          text: '#d4d4d4',
          blue: '#007acc',
          comment: '#4a4a4a',
          string: '#ce9178',
          keyword: '#569cd6',
          fn: '#dcdcaa',
          type: '#4ec9b0',
          var: '#9cdcfe',
        },
      },
      fontFamily: {
        outfit: ['Outfit', 'sans-serif'],
        mono: ['DM Mono', 'monospace'],
        playfair: ['Playfair Display', 'serif'],
      },
      borderRadius: {
        gf: '8px',
        'gf-lg': '12px',
      },
      boxShadow: {
        'gf-sm': '0 1px 3px rgba(31,35,40,.06), 0 1px 2px rgba(31,35,40,.04)',
        'gf-md': '0 4px 12px rgba(31,35,40,.10), 0 2px 4px rgba(31,35,40,.06)',
        'gf-lg': '0 16px 40px rgba(31,35,40,.14), 0 4px 12px rgba(31,35,40,.08)',
      },
    },
  },
  plugins: [],
}
