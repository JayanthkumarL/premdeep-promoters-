import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

function getSiteUrl() {
  const raw = process.env.SITE_URL || 'https://premdeeppromoters.in'
  return raw.replace(/\/+$/, '')
}

function securityAndSeoPlugin() {
  let isBuild = false

  return {
    name: 'premdeep-security-headers',
    configResolved(config) {
      isBuild = config.command === 'build'
    },
    transformIndexHtml(html) {
      const siteUrl = getSiteUrl()
      const allowIndexing = process.env.VITE_ALLOW_INDEXING !== 'false'
      const cspContent = isBuild
        ? "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; frame-src https://www.google.com https://maps.google.com; object-src 'none'; base-uri 'self'; form-action 'self';"
        : "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self' ws: wss:; frame-src https://www.google.com https://maps.google.com; object-src 'none'; base-uri 'self'; form-action 'self';"

      const tags = [
        {
          tag: 'meta',
          attrs: { 'http-equiv': 'Content-Security-Policy', content: cspContent },
          injectTo: 'head-prepend',
        },
        {
          tag: 'meta',
          attrs: { name: 'referrer', content: 'strict-origin-when-cross-origin' },
          injectTo: 'head-prepend',
        },
      ]

      if (!allowIndexing) {
        tags.push({
          tag: 'meta',
          attrs: { name: 'robots', content: 'noindex, nofollow' },
          injectTo: 'head-prepend',
        })
      }

      return {
        html: html.replaceAll('__SITE_URL__', siteUrl),
        tags,
      }
    },
  }
}

export default defineConfig({
  plugins: [react(), securityAndSeoPlugin()],
})
