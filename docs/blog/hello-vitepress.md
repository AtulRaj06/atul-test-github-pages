---
outline: deep
---

# Hello, VitePress

This site used to be four hand-written HTML files sharing a `style.css` and a `main.js`. That was fine for testing GitHub Pages, but it made adding pages, navigation, and search tedious — every new page meant copy-pasting the sidebar markup by hand.

Switching to [VitePress](https://vitepress.dev) gets a few things for free:

- **Markdown-first authoring** — new pages are just `.md` files.
- **A shared nav + sidebar** — defined once in `docs/.vitepress/config.mts`.
- **Local search, dark mode, and edit links** — built into the default theme.
- **Vue when needed** — pages like the [contact form](/contact) still use small bits of interactivity via `<script setup>`.

The build output still deploys to GitHub Pages the same way as before, just via a `npm run docs:build` step in the Actions workflow instead of uploading raw files.
