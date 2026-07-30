# About this site

A minimal multi-page site built with [VitePress](https://vitepress.dev), used to test navigation and deployment on GitHub Pages.

## Purpose

Verify GitHub Pages handles a VitePress build — client-side routing, relative links, and shared assets — correctly.

## Stack

VitePress (Vite + Vue 3), Markdown content, and a small amount of custom theme CSS. No backend, no database.

## Structure

Every page lives under [`docs/`](https://github.com/AtulRaj06/atul-test-github-pages/tree/main/docs) as a Markdown file. Navigation and sidebar are configured once in [`docs/.vitepress/config.mts`](https://github.com/AtulRaj06/atul-test-github-pages/blob/main/docs/.vitepress/config.mts) and shared across every page automatically.
