# AGENTS.md

- Static site, no build. Netlify publishes `public/` (see `netlify.toml`).
- `public/index.html`: all content. An SVG `<symbol>` sprite sits at the top of `<body>`; use icons with `<svg class="icon"><use href="#i-name"/></svg>`. Icons are stroke-based and inherit `currentColor`.
- `public/styles.css`: original minified styles first, then readable sections appended for icons, photos, steps, about, FAB and reveal animations. Later rules intentionally override earlier ones.
- `public/script.js`: mobile menu, WhatsApp order form (builds a wa.me message), scroll-reveal via IntersectionObserver.
- Images: originals in `public/img/*.jpg` (AI-generated). Always reference them via `/.netlify/images?url=/img/<file>&w=<width>&fm=webp` rather than the raw file.
- Business phone numbers: 0780 467 225 (WhatsApp) and 0759 613 639.
