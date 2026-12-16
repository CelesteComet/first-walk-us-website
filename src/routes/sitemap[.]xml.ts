import { createFileRoute } from '@tanstack/react-router'
import { posts } from '../data/blogPosts'

const SITE_URL = import.meta.env.VITE_SITE_URL ?? 'https://firstwalkus.com'

// Public pages only; /test is intentionally excluded (noindex).
const STATIC_PAGES = ['/', '/about', '/services', '/blog', '/contact']

function buildSitemap() {
  const urls = [
    ...STATIC_PAGES.map((path) => `  <url><loc>${SITE_URL}${path === '/' ? '' : path}</loc></url>`),
    ...posts.map((post) => {
      const lastmod = post.publishedAt ? `<lastmod>${post.publishedAt}</lastmod>` : ''
      return `  <url><loc>${SITE_URL}/blog/${post.slug}</loc>${lastmod}</url>`
    }),
  ]
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`
}

export const Route = createFileRoute('/sitemap.xml')({
  server: {
    handlers: {
      GET: () =>
        new Response(buildSitemap(), {
          headers: {
            'Content-Type': 'application/xml; charset=utf-8',
            'Cache-Control': 'public, max-age=3600',
          },
        }),
    },
  },
})
