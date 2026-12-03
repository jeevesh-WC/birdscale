import type { MetadataRoute } from 'next'
import { isStaging } from '@/lib/site-env'

export default function robots(): MetadataRoute.Robots {
  if (isStaging) {
    /* nothing on a staging deploy should reach an index */
    return { rules: [{ userAgent: '*', disallow: '/' }] }
  }
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/admin', '/api'] }],
    sitemap: `${process.env.NEXT_PUBLIC_SERVER_URL ?? ''}/sitemap.xml`,
  }
}
