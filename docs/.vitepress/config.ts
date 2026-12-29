import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'db-sync-tool',
  description: 'Database synchronization tool for MySQL/MariaDB with automatic credential extraction',

  base: '/db-sync-tool/',
  srcExclude: ['development/**'],
  rewrites: {
    'README.md': 'index.md'
  },

  markdown: {
    // `rewrites` does not apply to links, so README.md links would point at a page that is never built.
    config(md) {
      const linkOpen = md.renderer.rules.link_open!
      md.renderer.rules.link_open = (tokens, idx, options, env, self) => {
        const href = tokens[idx].attrGet('href')
        if (href && !/^[a-z]+:/i.test(href) && /(^|\/)README\.md(#|$)/.test(href)) {
          tokens[idx].attrSet('href', href.replace(/README\.md/, 'index.md'))
        }
        return linkOpen(tokens, idx, options, env, self)
      }
    },
  },

  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/db-sync-tool/logo.svg' }],
    ['meta', { name: 'theme-color', content: '#3eaf7c' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:title', content: 'db-sync-tool' }],
    ['meta', { property: 'og:description', content: 'Database synchronization tool for MySQL/MariaDB' }],
  ],

  themeConfig: {
    logo: '/logo.svg',

    nav: [
      { text: 'Usage', link: '/usage' },
      { text: 'Configuration', link: '/configuration' },
      { text: 'Reference', link: '/reference' },
      {
        text: 'Links',
        items: [
          { text: 'PyPI', link: 'https://pypi.org/project/db-sync-tool-kmi/' },
          { text: 'Packagist', link: 'https://packagist.org/packages/kmi/db-sync-tool' },
          { text: 'Changelog', link: 'https://github.com/konradmichalik/db-sync-tool/blob/main/CHANGELOG.md' }
        ]
      }
    ],

    sidebar: [
      {
        text: 'Usage',
        link: '/usage',
        items: [
          { text: 'TYPO3', link: '/usage/typo3' },
          { text: 'Symfony', link: '/usage/symfony' },
          { text: 'WordPress', link: '/usage/wordpress' },
          { text: 'Drupal', link: '/usage/drupal' },
          { text: 'Laravel', link: '/usage/laravel' }
        ]
      },
      {
        text: 'Configuration',
        link: '/configuration',
        items: [
          { text: 'Auto-discovery', link: '/configuration/auto-discovery' },
          { text: 'Configuration reference', link: '/configuration/config-file' },
          { text: 'Authentication', link: '/configuration/authentication' },
          { text: 'Advanced options', link: '/configuration/advanced' }
        ]
      },
      {
        text: 'Reference',
        link: '/reference',
        items: [
          { text: 'CLI reference', link: '/reference/cli' },
          { text: 'Sync modes', link: '/reference/sync-modes' }
        ]
      },
      { text: 'Migration', link: '/migration' },
      { text: 'Background', link: '/background' }
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/konradmichalik/db-sync-tool' }
    ],

    footer: {
      message: 'Released under the MIT License.',
      copyright: 'Copyright 2020-present'
    },

    search: {
      provider: 'local'
    },

    editLink: {
      pattern: 'https://github.com/konradmichalik/db-sync-tool/edit/main/docs/:path',
      text: 'Edit this page on GitHub'
    }
  }
})
