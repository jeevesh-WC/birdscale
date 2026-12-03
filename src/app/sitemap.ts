import type { MetadataRoute } from 'next'
import { getPayload } from 'payload'
import config from '@payload-config'
import { isStaging } from '@/lib/site-env'

/* Built from the database, so a page added in the admin appears here without
   anybody remembering to update a list. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  /* a staging deploy has nothing anyone should crawl */
  if (isStaging) return []

  const base = process.env.NEXT_PUBLIC_SERVER_URL ?? ''

  try {
    const payload = await getPayload({ config })
    const [pages, posts] = await Promise.all([
      payload.find({ collection: 'pages', limit: 200, depth: 0 }),
      payload.find({ collection: 'posts', limit: 500, depth: 0 }),
    ])

    const pageUrls = (pages.docs as any[])
      /* a page that opts out of indexing does not belong in the sitemap
         either, or the two contradict each other */
      .filter((p) => !p.noIndex)
      .map((p) => ({
        url: `${base}${p.slug === 'home' ? '' : '/' + p.slug}`,
        lastModified: p.updatedAt ? new Date(p.updatedAt) : undefined,
        changeFrequency: 'monthly' as const,
        priority: p.slug === 'home' ? 1 : 0.7,
      }))

    const postUrls = (posts.docs as any[]).map((p) => ({
      url: `${base}/resources/blog/${p.slug}`,
      lastModified: p.updatedAt ? new Date(p.updatedAt) : undefined,
      changeFrequency: 'yearly' as const,
      priority: 0.5,
    }))

    return [...pageUrls, ...postUrls]
  } catch {
    /* a sitemap is not worth failing a build or a request over */
    return []
  }
}
