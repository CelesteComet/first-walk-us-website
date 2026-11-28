import { createFileRoute } from '@tanstack/react-router'

// Hidden route: not linked anywhere and kept out of search engines.
// Deliberately NOT listed in robots.txt, since that file is public and
// would advertise the URL to anyone who reads it.
export const Route = createFileRoute('/test')({
  head: () => ({
    meta: [
      { title: 'Test' },
      { name: 'robots', content: 'noindex, nofollow, noarchive, nosnippet' },
      { name: 'googlebot', content: 'noindex, nofollow' },
    ],
  }),
  headers: () => ({
    'X-Robots-Tag': 'noindex, nofollow, noarchive, nosnippet',
  }),
  component: TestPage,
})

function TestPage() {
  return (
    <main className="page-wrap px-4 py-16">
      <h1 className="font-serif text-3xl font-bold text-ink mb-4">Test</h1>
      <p className="text-ink-soft">This page is hidden from search engines.</p>
    </main>
  )
}
