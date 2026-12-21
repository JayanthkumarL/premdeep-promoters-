import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

function securityAndRobotsPlugin() {
  let isBuild = false

  return {
    name: 'premdeep-security-headers',
    configResolved(config) {
      isBuild = config.command === 'build'
    },
    transformIndexHtml(html) {
      const allowIndexing = process.env.VITE_ALLOW_INDEXING === 'true'
      const robotsContent = allowIndexing ? 'index, follow' : 'noindex, nofollow'
      const cspContent = isBuild
        ? "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; frame-src https://www.google.com https://maps.google.com; object-src 'none'; base-uri 'self'; form-action 'none';"
        : "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self' ws: wss:; frame-src https://www.google.com https://maps.google.com; object-src 'none'; base-uri 'self'; form-action 'none';"

      return {
        html,
        tags: [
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
          {
            tag: 'meta',
            attrs: { name: 'robots', content: robotsContent },
            injectTo: 'head-prepend',
          },
        ],
      }
    },
  }
}

export default defineConfig({
  plugins: [react(), securityAndRobotsPlugin()],
})
