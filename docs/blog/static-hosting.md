---
outline: deep
---

# Why static hosting still wins

For small sites like this one, static hosting keeps the moving parts to a minimum:

1. **No server to babysit.** GitHub Pages serves pre-built files over a CDN.
2. **Cheap deploys.** A GitHub Actions workflow builds the site and uploads the artifact — no infrastructure to provision.
3. **Fast by default.** Pre-rendered HTML with a small amount of client-side JS (here, Vue via VitePress) loads quickly and degrades gracefully.

The trade-off is that anything requiring real server-side logic — like actually sending the [contact form](/contact) somewhere — needs a separate service. For a test/demo repo like this one, that's a feature, not a bug.
