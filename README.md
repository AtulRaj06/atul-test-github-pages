# atul-test-github-pages

A small [VitePress](https://vitepress.dev) site used to test GitHub Pages deployment.

## Pages

- Home, About, Skills, Projects, Uses, Contact
- A `/blog/` section with its own sidebar

## Develop

```sh
npm install
npm run docs:dev
```

## Build

```sh
npm run docs:build
npm run docs:preview   # preview the production build locally
```

## Deploy

1. Push this repo to GitHub.
2. In the repo settings, go to **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. The included workflow ([.github/workflows/pages.yml](.github/workflows/pages.yml)) installs dependencies, runs `npm run docs:build`, and deploys `docs/.vitepress/dist` automatically on every push to `master`.

Once deployed, the site will be available at:

`https://atulraj06.github.io/atul-test-github-pages/`
