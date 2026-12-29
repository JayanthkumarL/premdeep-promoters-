import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { categoriesContent } from '../src/content/categories.js'
import { projectsContent } from '../src/content/projects.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const rootDir = path.resolve(__dirname, '..')
const distDir = path.join(rootDir, 'dist')
const appPath = path.join(rootDir, 'src', 'App.jsx')

const siteUrl = (process.env.SITE_URL || 'https://premdeeppromoters.in').replace(/\/+$/, '')

// Extract public routes directly from src/App.jsx
function getPublicRoutesFromRouter() {
  const source = fs.readFileSync(appPath, 'utf8')
  const matches = [...source.matchAll(/<Route\s+[^>]*path="([^"]+)"/g)]
  return matches
    .map((m) => m[1])
    .filter((route) => route !== '*' && route !== '/dev')
}

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
}

function getRouteMeta(route) {
  if (route === '/') {
    return {
      title: 'Premdeep Promoters | Builders & Developers',
      description:
        'Premdeep Promoters develops farm houses, commercial buildings and layouts. Explore our projects and visit a site with our team.',
    }
  }

  const catSlug = route.replace(/^\//, '')
  if (categoriesContent[catSlug]) {
    return {
      title: categoriesContent[catSlug].metaTitle,
      description: categoriesContent[catSlug].metaDescription,
    }
  }

  if (route.startsWith('/projects/')) {
    const projSlug = route.replace('/projects/', '')
    if (projectsContent[projSlug]) {
      return {
        title: projectsContent[projSlug].metaTitle,
        description: projectsContent[projSlug].metaDescription,
      }
    }
  }

  return {
    title: 'Premdeep Promoters | Builders & Developers',
    description:
      'Premdeep Promoters develops farm houses, commercial buildings and layouts. Explore our projects and visit a site with our team.',
  }
}

function buildRouteHtml(baseHtml, route, meta) {
  const canonicalUrl = route === '/' ? `${siteUrl}/` : `${siteUrl}${route}`
  const safeTitle = escapeHtml(meta.title)
  const safeDesc = escapeHtml(meta.description)

  return baseHtml
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
      `<meta name="description" content="${safeDesc}" />`,
    )
    .replace(
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/,
      `<link rel="canonical" href="${canonicalUrl}" />`,
    )
    .replace(
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/,
      `<meta property="og:title" content="${safeTitle}" />`,
    )
    .replace(
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/,
      `<meta property="og:description" content="${safeDesc}" />`,
    )
    .replace(
      /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/,
      `<meta property="og:url" content="${canonicalUrl}" />`,
    )
    .replace(
      /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/,
      `<meta name="twitter:title" content="${safeTitle}" />`,
    )
    .replace(
      /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/,
      `<meta name="twitter:description" content="${safeDesc}" />`,
    )
}

function run() {
  const routes = getPublicRoutesFromRouter()
  const baseHtmlPath = path.join(distDir, 'index.html')
  const baseHtml = fs.readFileSync(baseHtmlPath, 'utf8')

  // 1. Generate per-route HTML shells for static crawlers (WhatsApp, Google, LinkedIn, X)
  for (const route of routes) {
    if (route === '/') continue
    const meta = getRouteMeta(route)
    const routeDir = path.join(distDir, route.replace(/^\//, ''))
    fs.mkdirSync(routeDir, { recursive: true })
    fs.writeFileSync(path.join(routeDir, 'index.html'), buildRouteHtml(baseHtml, route, meta))
  }

  // 2. Generate robots.txt
  const robotsTxt = [
    'User-agent: *',
    'Allow: /',
    '',
    `Sitemap: ${siteUrl}/sitemap.xml`,
    '',
  ].join('\n')
  fs.writeFileSync(path.join(distDir, 'robots.txt'), robotsTxt)

  // 3. Generate sitemap.xml from router routes
  const urlEntries = routes
    .map((route) => {
      const loc = route === '/' ? `${siteUrl}/` : `${siteUrl}${route}`
      const priority = route === '/' ? '1.0' : route.startsWith('/projects/') ? '0.8' : '0.9'
      return `  <url>\n    <loc>${loc}</loc>\n    <priority>${priority}</priority>\n  </url>`
    })
    .join('\n')

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlEntries}\n</urlset>\n`
  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml)

  console.log(`Postbuild SEO complete for ${routes.length} routes (SITE_URL=${siteUrl}).`)
}

run()
