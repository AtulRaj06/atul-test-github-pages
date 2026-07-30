# Skills

A quick snapshot of the tools and technologies this sandbox is built with.

## Frontend

- Markdown-driven content with [VitePress](https://vitepress.dev)
- Vue 3 (`<script setup>` in Markdown) for small interactive bits like the live clock and contact form
- Custom CSS variables layered on top of the default VitePress theme

## Tooling

- Node.js + npm scripts (`docs:dev`, `docs:build`, `docs:preview`)
- GitHub Actions for CI/CD, deploying straight to GitHub Pages

## Practices

- Keep pages as plain Markdown wherever possible; reach for Vue only when a page needs real interactivity
- Prefer built-in VitePress features (nav, sidebar, local search, dark mode) over custom implementations
