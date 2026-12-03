import { getPayload } from 'payload'
import config from '@payload-config'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { RichText } from '@payloadcms/richtext-lexical/react'
import './article.css'

type Args = { params: Promise<{ slug: string }> }

async function getPost(slug: string) {
  const payload = await getPayload({ config })
  const res = await payload.find({ collection: 'posts', where: { slug: { equals: slug } }, depth: 2, limit: 1 })
  return res.docs[0] as any ?? null
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const p = await getPost((await params).slug)
  return p ? { title: p.title, description: p.excerpt ?? undefined } : {}
}

export default async function Article({ params }: Args) {
  const p = await getPost((await params).slug)
  if (!p) notFound()
  const cover = typeof p.coverImage === 'object' && p.coverImage?.url ? p.coverImage : null
  const author = typeof p.author === 'object' ? p.author : null
  const topic = typeof p.topic === 'object' ? p.topic : null
  return (
    <article className="art">
      <div className="wrap">
        <nav className="art-crumb"><Link href="/resources/blog">Resources</Link> / <span>{topic?.name ?? 'Article'}</span></nav>
        <h1>{p.title}</h1>
        {p.excerpt && <p className="art-sub">{p.excerpt}</p>}
        <div className="art-by">
          {author && <span><b>{author.name}</b>{author.role ? `, ${author.role}` : ''}</span>}
          {p.publishedOn && <span>{new Date(p.publishedOn).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</span>}
          {p.readingMinutes ? <span>{p.readingMinutes} min read</span> : null}
        </div>
      </div>

      {cover && (
        <div className="wrap art-lead">
          <Image src={cover.url} alt={cover.alt ?? ''} width={1600} height={686} sizes="(max-width:1280px) 100vw, 1200px" priority />
        </div>
      )}

      <div className="wrap art-body">
        <div className="art-prose">
          {p.body ? <RichText data={p.body} /> : <p>This article has no body yet.</p>}
          {p.disclaimer && <p className="art-disc">{p.disclaimer}</p>}
        </div>
      </div>
    </article>
  )
}
