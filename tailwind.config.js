/* Tailwind theme for the site. One accent (amber) on cool navy neutrals;
   text greys come from Tailwind's slate scale so every neutral shares one hue.
   The compiled output, css/tailwind.css, is committed, so hosting needs no build.
   Rebuild it after adding or changing Tailwind classes:
     npx tailwindcss@3 -i css/tailwind.input.css -o css/tailwind.css --minify */
module.exports = {
  darkMode: 'class',
  content: ['./index.html', './project.html', './404.html', './js/**/*.js'],
  theme: {
    extend: {
      colors: {
        surface: {
          DEFAULT: '#0a0e17',
          raised: '#111723',   // cards, panels
          hover: '#161d2b',    // raised surface on hover
          sunken: '#070a10',   // footer
          line: '#1d2533',     // hairlines and borders
        },
        accent: {
          DEFAULT: '#e8a640',  // amber, ~79% saturation
          bright: '#f2bb63',   // hover on accent fills
          dim: '#b98431',      // pressed / low-emphasis accent
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      // one strong ease-out curve for every Tailwind `transition` utility
      transitionTimingFunction: { DEFAULT: 'cubic-bezier(0.23, 1, 0.32, 1)' },
      transitionDuration: { DEFAULT: '200ms' },
    },
  },
};
