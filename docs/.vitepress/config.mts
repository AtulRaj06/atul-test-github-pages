import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'atul-test-pages',
  description: 'A small site used to test GitHub Pages deployment with VitePress.',
  base: '/atul-test-github-pages/',
  lastUpdated: true,
  cleanUrls: true,

  head: [['link', { rel: 'icon', href: '/atul-test-github-pages/favicon.svg' }]],

  themeConfig: {
    siteTitle: 'atul-test-pages',

    nav: [
      { text: 'Home', link: '/' },
      { text: 'About', link: '/about' },
      { text: 'Skills', link: '/skills' },
      { text: 'Projects', link: '/projects' },
      { text: 'Blog', link: '/blog/' },
      { text: 'Uses', link: '/uses' },
      { text: 'Contact', link: '/contact' },
    ],

    sidebar: {
      '/blog/': [
        {
          text: 'Blog',
          items: [
            { text: 'All posts', link: '/blog/' },
            { text: 'Hello, VitePress', link: '/blog/hello-vitepress' },
            { text: 'Why static hosting still wins', link: '/blog/static-hosting' },
          ],
        },
      ],
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/AtulRaj06/atul-test-github-pages' },
    ],

    footer: {
      message: 'Built to test GitHub Pages · Powered by VitePress',
      copyright: `Copyright © ${new Date().getFullYear()} Atul Raj`,
    },

    search: {
      provider: 'local',
    },

    editLink: {
      pattern: 'https://github.com/AtulRaj06/atul-test-github-pages/edit/main/docs/:path',
      text: 'Edit this page on GitHub',
    },
  },
})
