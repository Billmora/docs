import { createContentLoader, defineConfig, HeadConfig } from 'vitepress'
import { SitemapStream } from 'sitemap'
import { createWriteStream } from 'node:fs'
import { resolve } from 'node:path'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  lang: "en-US",
  title: "Billmora",
  description: "Billmora is a free, open-source alternative to WHMCS or Blesta. Automate billing, manage clients, and provision servers with DirectAdmin, cPanel, Pterodactyl, and more.",
  head: [
    [
      'meta', { property: 'og:image', content: 'https://media.billmora.com/logo/main-bgnone.png' }
    ],
    [
      'link', { rel: 'icon', href: 'https://media.billmora.com/logo/main-bgnone.svg' }
    ],
    [
      'script',
      { async: '', src: 'https://www.googletagmanager.com/gtag/js?id=G-N4GJBPSEJN' }
    ],
    [
      'script',
      {},
      `window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', 'G-N4GJBPSEJN');`
    ]
  ],
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    logo: 'https://media.billmora.com/logo/main-bgnone.png',
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Demo', link: '/demo' },
      { text: 'Docs', link: '/docs/introduction' },
      { text: 'Development', link: '/development/introduction' },
      { text: 'API', link: '/api/introduction' },
      { text: 'Marketplace', link: '#' }
    ],
    search: {
      provider: 'local'
    },
    sidebar: {
      '/docs/': [
        {
          text: 'Getting Started',
          items: [
            { text: 'Introduction', link: '/docs/introduction' },
          ]
        },
        {
          text: 'Installation',
          items: [
            { text: 'Linux Server', link: '/docs/installation/linux-server' },
            { text: 'Web Hosting', link: '/docs/installation/web-hosting' }
          ]
        },
        {
          text: 'Updating',
          items: [
            { text: 'One-Click Update (Recommended)', link: '/docs/updating/one-click' },
            { text: 'Linux Server', link: '/docs/updating/linux-server' },
            { text: 'Web Hosting', link: '/docs/updating/web-hosting' }
          ]
        },
        {
          text: 'Migration',
          items: [
            { text: 'Introduction', link: '/docs/migration/introduction' }
          ]
        },
        {
          text: 'Core Concepts',
          items: [
            { text: 'Introduction', link: '/docs/core-concepts/introduction' },
            { text: 'Catalogs', link: '/docs/core-concepts/catalogs' },
            { text: 'Packages', link: '/docs/core-concepts/packages' },
            { text: 'Variants', link: '/docs/core-concepts/variants' },
            { text: 'Domains', link: '/docs/core-concepts/domains' },
            { text: 'Coupons', link: '/docs/core-concepts/coupons' },
            { 
              text: 'Provisionings',
              link: '/docs/core-concepts/provisionings',
              collapsed: false,
              items: [
                { text: 'Proxmox', link: '/docs/core-concepts/provisionings/proxmox' },
                { text: 'Pterodactyl', link: '/docs/core-concepts/provisionings/pterodactyl' },
                { text: 'DirectAdmin', link: '/docs/core-concepts/provisionings/directadmin' }
              ]
            },
            { 
              text: 'Registrars',
              link: '/docs/core-concepts/registrars',
              collapsed: false,
              items: [
                { text: 'Namecheap', link: '/docs/core-concepts/registrars/namecheap' },
                { text: 'ResellerClub', link: '/docs/core-concepts/registrars/resellerclub' },
                { text: 'RDASH (RNA.id)', link: '/docs/core-concepts/registrars/rdash' },
                { text: 'Handreg', link: '/docs/core-concepts/registrars/handreg' }
              ]
            },
            { 
              text: 'Gateways',
              link: '/docs/core-concepts/gateways',
              collapsed: false,
              items: [
                { text: 'PayPal', link: '/docs/core-concepts/gateways/paypal' },
                { text: 'Duitku', link: '/docs/core-concepts/gateways/duitku' }
              ]
            },
            { 
              text: 'Modules',
              link: '/docs/core-concepts/modules',
              collapsed: false,
              items: [
                { text: 'Affiliate', link: '/docs/core-concepts/modules/affiliate' },
                { text: 'Announcement', link: '/docs/core-concepts/modules/announcement' }
              ]
            }
          ]
        }
      ],
      '/development/': [
        {
          text: 'Getting Started',
          items: [
            { text: 'Introduction', link: '/development/introduction' },
          ]
        },
        {
          text: 'Plugin',
          items: [
            {
              text: 'Reference',
              collapsed: true,
              items: [
                { text: 'Conventions', link: '/development/plugins/reference/conventions' },
                { text: 'Schema', link: '/development/plugins/reference/schema' },
                { text: 'Events', link: '/development/plugins/reference/events' },
                { text: 'Capabilities', link: '/development/plugins/reference/capabilities' },
              ]
            },
            { text: 'Gateway', link: '/development/plugins/gateway' },
            { text: 'Provisioning', link: '/development/plugins/provisioning' },
            { text: 'Registrar', link: '/development/plugins/registrar' },
            { text: 'Module', link: '/development/plugins/module' },
          ]
        },
        {
          text: 'Themes',
          items: [
            { text: 'Environment Setup', link: '/development/themes/environment-setup' },
            {
              text: 'Reference',
              collapsed: true,
              items: [
                { text: 'Conventions', link: '/development/themes/reference/conventions' },
                { text: 'Vite Config', link: '/development/themes/reference/vite-config' },
                { text: 'Configure', link: '/development/themes/reference/config' },
                { text: 'Packaging', link: '/development/themes/reference/packaging' },
              ]
            },
            { text: 'Admin', link: '/development/themes/admin' },
            { text: 'Client', link: '/development/themes/client' },
            { text: 'Portal', link: '/development/themes/portal' },
            { text: 'Email', link: '/development/themes/email' },
            { text: 'Invoice', link: '/development/themes/invoice' },
          ]
        },
      ],
      '/api/': [
        {
          text: 'API Reference',
          items: [
            { text: 'Introduction', link: '/api/introduction' },
            { text: 'Interactive Reference', link: '/api/reference' },
          ]
        }
      ],
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/Billmora/billmora' },
      { icon: 'discord', link: 'https://dsc.gg/billmora' }
    ]
  },
  cleanUrls: true,
  lastUpdated: true,
  buildEnd: async ({ outDir }) => {
    const sitemap = new SitemapStream({ hostname: 'https://billmora.com/' })
    const pages = await createContentLoader('**/*.md').load()
    const writeStream = createWriteStream(resolve(outDir, 'sitemap.xml'))

    sitemap.pipe(writeStream)
    pages.forEach((page) => sitemap.write(
        page.url
        .replace(/index$/g, '')
    ))
    sitemap.end()

    await new Promise<void>((r) => writeStream.on('finish', () => r()))
  },
  transformHead: ({ pageData }) => {
    const head: HeadConfig[] = []

    const title = pageData.frontmatter?.title
    const description = pageData.frontmatter?.description

    if (title) head.push(['meta', { property: 'og:title', content: title }])
    if (description) head.push(['meta', { property: 'og:description', content: description }])

    return head
  },
})
