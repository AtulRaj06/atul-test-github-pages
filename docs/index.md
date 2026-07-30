---
layout: home

hero:
  name: atul-test-pages
  text: Hello from GitHub Pages
  tagline: A small VitePress site used to verify that GitHub Pages deployment works end to end for this repository.
  actions:
    - theme: brand
      text: About this site
      link: /about
    - theme: alt
      text: View Projects
      link: /projects
    - theme: alt
      text: View on GitHub
      link: https://github.com/AtulRaj06/atul-test-github-pages

features:
  - icon: 📦
    title: Static Hosting
    details: Built with VitePress and served directly from GitHub Pages via GitHub Actions — no server required.
  - icon: 🕒
    title: Live Clock
    details: Client-side Vue runs fine on a statically generated page.
  - icon: 🔗
    title: Repo
    details: '<a href="https://github.com/AtulRaj06/atul-test-github-pages" target="_blank" rel="noopener">AtulRaj06/atul-test-github-pages</a>'
---

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const clock = ref('--:--:--')
let timer

function pad(n) {
  return String(n).padStart(2, '0')
}

function tick() {
  const d = new Date()
  clock.value = `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`
}

onMounted(() => {
  tick()
  timer = setInterval(tick, 1000)
})
onUnmounted(() => clearInterval(timer))
</script>

<div style="max-width: 960px; margin: 2rem auto 0; padding: 0 24px; text-align: center; color: var(--vp-c-text-2);">
  Current time: <strong style="color: var(--vp-c-brand-1); font-variant-numeric: tabular-nums;">{{ clock }}</strong>
</div>
