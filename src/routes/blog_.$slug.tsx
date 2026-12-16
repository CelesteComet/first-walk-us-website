import { createFileRoute, Link, notFound } from '@tanstack/react-router'
import { posts } from '../data/blogPosts'

const SITE_URL = import.meta.env.VITE_SITE_URL ?? 'https://firstwalkus.com'

export const Route = createFileRoute('/blog_/$slug')({
  component: BlogPost,
  loader: ({ params }) => {
    const post = posts.find((p) => p.slug === params.slug)
    if (!post) throw notFound()
    return post
  },
  head: ({ loaderData: post, params }) => {
    if (!post) return {}
    const imageUrl = `${SITE_URL}${post.image}`
    const pageUrl = `${SITE_URL}/blog/${params.slug}`
    const title = post.seoTitle ? `${post.seoTitle} | FirstWalkUS` : post.title
    const description = post.seoDescription ?? post.summary
    const jsonLd = {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: post.seoTitle ?? post.title,
      description,
      image: [imageUrl],
      inLanguage: 'zh-Hant-TW',
      mainEntityOfPage: { '@type': 'WebPage', '@id': pageUrl },
      url: pageUrl,
      ...(post.publishedAt && { datePublished: post.publishedAt, dateModified: post.publishedAt }),
      ...(post.keywords && { keywords: post.keywords.join(', ') }),
      author: { '@type': 'Person', name: 'Alice', url: `${SITE_URL}/about` },
      publisher: {
        '@type': 'Organization',
        name: 'FirstWalkUS',
        url: SITE_URL,
        logo: { '@type': 'ImageObject', url: `${SITE_URL}/favicon.png` },
      },
    }
    return {
      meta: [
        { title },
        { name: 'description', content: description },
        ...(post.keywords ? [{ name: 'keywords', content: post.keywords.join(', ') }] : []),
        { property: 'og:title', content: post.seoTitle ?? post.title },
        { property: 'og:description', content: description },
        { property: 'og:image', content: imageUrl },
        { property: 'og:image:alt', content: post.title },
        { property: 'og:url', content: pageUrl },
        { property: 'og:type', content: 'article' },
        { property: 'og:locale', content: 'zh_TW' },
        { property: 'og:site_name', content: 'First Walk US' },
        ...(post.publishedAt ? [{ property: 'article:published_time', content: post.publishedAt }] : []),
        { property: 'article:section', content: post.tag },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:title', content: post.seoTitle ?? post.title },
        { name: 'twitter:description', content: description },
        { name: 'twitter:image', content: imageUrl },
      ],
      links: [{ rel: 'canonical', href: pageUrl }],
      scripts: [{ type: 'application/ld+json', children: JSON.stringify(jsonLd) }],
    }
  },
})

function BlogPost() {
  const post = Route.useLoaderData()

  return (
    <main className="pb-20">
      {/* Banner */}
      <div className="relative h-72 sm:h-96 overflow-hidden">
        <img src={post.image} alt={post.title} className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
        <div className="absolute inset-0 flex flex-col justify-end page-wrap px-4 pb-10">
          <div className="flex items-center gap-3 mb-3">
            <span className="rounded-full bg-gold px-3 py-1 text-xs font-semibold text-white">{post.tag}</span>
            <span className="text-xs text-white/70">{post.date}</span>
          </div>
          <h1 className="font-serif text-2xl font-bold text-white leading-snug sm:text-4xl max-w-2xl">
            {post.title}
          </h1>
        </div>
      </div>

      {/* Article body */}
      <article className="page-wrap px-4 py-12 max-w-2xl mx-auto">
        <p className="text-lg text-ink-soft leading-9 mb-10 border-l-2 border-gold pl-5">{post.summary}</p>
        <div className="flex flex-col gap-10">
          {post.content.map(({ heading, body, list, table, note, cta }) => (
            <div key={heading}>
              <h2 className="font-serif text-2xl font-bold text-ink mb-3">{heading}</h2>
              <span className="mb-4 block h-0.5 w-8 rounded-full bg-gold" />
              {body && <p className="text-lg text-ink-soft leading-9">{body}</p>}
              {list && (
                <ul className={`${body ? 'mt-4 ' : ''}flex flex-col gap-2 pl-6 list-disc marker:text-gold text-lg text-ink-soft leading-8`}>
                  {list.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
              {table && (
                <div className={`${body || list ? 'mt-5 ' : ''}overflow-x-auto rounded-xl border border-black/10`}>
                  <table className="w-full border-collapse text-left text-base">
                    <thead className="bg-gold/10">
                      <tr>
                        {table.headers.map((h) => (
                          <th key={h} className={`${table.headers.length > 3 ? 'px-3' : 'px-4'} py-3 font-semibold text-ink whitespace-nowrap`}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {table.rows.map((row, i) => (
                        <tr key={i} className="border-t border-black/10">
                          {row.map((cell, j) => (
                            <td key={j} className={`${table.headers.length > 3 ? 'px-3 whitespace-nowrap' : 'px-4'} py-3 align-top leading-7 ${j === 0 ? 'font-semibold text-ink whitespace-nowrap' : 'text-ink-soft'}`}>{cell}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              {note && <p className="mt-4 text-base text-ink-soft leading-8">{note}</p>}
              {cta && (
                <Link
                  to="/contact"
                  className="mt-5 inline-flex items-center rounded-full bg-gold px-6 py-3 text-base font-semibold text-white no-underline transition hover:bg-gold-deep"
                >
                  預約免費諮詢
                </Link>
              )}
            </div>
          ))}
        </div>

        <div className="mt-14 pt-8 border-t border-black/10">
          <Link to="/blog" className="inline-flex items-center gap-2 text-sm font-semibold text-gold no-underline hover:underline">
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5"/><path d="m12 19-7-7 7-7"/></svg>
            回到部落格
          </Link>
        </div>
      </article>
    </main>
  )
}
