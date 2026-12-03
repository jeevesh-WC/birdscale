import { getPayload } from 'payload'
import config from '@payload-config'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { robotsFor } from '@/lib/site-env'
import { RenderBlocks } from '@/components/blocks/RenderBlocks'

type Args = { params: Promise<{ slug?: string[] }> }

const slugOf = (s?: string[]) => (!s || s.length === 0 ? 'home' : s.join('/'))

async function getPage(slug: string) {
  const payload = await getPayload({ config })
  const res = await payload.find({
    collection: 'pages',
    where: { slug: { equals: slug } },
    depth: 2,
    limit: 1,
  })
  return res.docs[0] ?? null
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const page = await getPage(slugOf((await params).slug))
  if (!page) return {}
  return {
    title: page.metaTitle || page.title,
    description: page.metaDescription || undefined,
    robots: robotsFor(page.noIndex),
  }
}

export default async function Page({ params }: Args) {
  const page = await getPage(slugOf((await params).slug))
  if (!page) notFound()
  return <RenderBlocks layout={page.layout as any[]} />
}
