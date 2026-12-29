# Cloudflare Pages Deployment Guide — Premdeep Promoters

## Build Configuration
- **Framework preset**: Vite (React)
- **Root directory**: `PDP` (if deploying from the monorepo root)
- **Build command**: `npm run build`
- **Build output directory**: `dist`
- **Node.js version**: `22` (set `NODE_VERSION=22` in Cloudflare Pages environment variables)

## Environment Variables
| Variable | Value | Purpose |
|---|---|---|
| `SITE_URL` | `https://premdeeppromoters.in` (update to final custom domain) | Sets canonical URLs, `og:url`, `og:image`, `sitemap.xml`, `robots.txt`, and JSON-LD URLs at build time. |
| `VITE_ALLOW_INDEXING` | `true` (default) | Set to `false` only if you want `<meta name="robots" content="noindex, nofollow">` in HTML. |
| `NODE_VERSION` | `22` | Matches local Node `v22.22.1`. |

## Security, Caching & Indexing Rules (`public/_headers` & `public/_redirects`)
- **Security Headers**: HSTS (`max-age=31536000; includeSubDomains`), `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, and `Content-Security-Policy` (`frame-ancestors 'none'`, `base-uri 'self'`, `form-action 'self'`, `frame-src` scoped to Google Maps embed).
- **Caching**: `/assets/*` cached for 1 year (`immutable`); `/` and `/*.html` set to `max-age=0, must-revalidate`.
- **`*.pages.dev` & Preview Deploys**: `X-Robots-Tag: noindex` is applied to `https://:project.pages.dev/*` and `https://:version.:project.pages.dev/*` so preview/staging URLs never compete with your custom domain.
- **SPA Fallback**: `public/_redirects` routes `/* /index.html 200`, while `scripts/postbuild-seo.mjs` generates per-route HTML shells (`dist/<route>/index.html`) for accurate WhatsApp/social link previews and Google Search snippets.

## Post-Deploy Verification Checklist
Run these external checks immediately after connecting your custom domain:
1. **Security Headers**: Scan `https://<your-domain>` at https://securityheaders.com/ (expect A/A+).
2. **TLS / SSL**: Scan `https://<your-domain>` at https://www.ssllabs.com/ssltest/ (expect A/A+).
3. **Structured Data**: Test `https://<your-domain>` at https://search.google.com/test/rich-results (confirm `Organization` and `WebSite` valid with 0 errors).
4. **Google Search Console**:
   - Verify domain ownership via DNS TXT record.
   - Submit `https://<your-domain>/sitemap.xml`.
   - Request indexing for `/` and key project pages.
   - Verify `https://<project>.pages.dev` returns `X-Robots-Tag: noindex`.
5. **WhatsApp Link Preview**: Send `https://<your-domain>` and a deep link (e.g. `https://<your-domain>/projects/sai-arcade`) in a WhatsApp chat and confirm the `1200×630` preview image, title, and description render cleanly.
