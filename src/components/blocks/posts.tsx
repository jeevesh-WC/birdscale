import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { getPayload } from 'payload'
import config from '@payload-config'
import { RichText as LexicalRichText } from '@payloadcms/richtext-lexical/react'
import { Head } from './server'

const img = (m: any) => (typeof m === 'object' && m?.url ? m : null)

const fmt = (d?: string) =>
  d ? new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) : ''

function Card({ p, featured = false }: any) {
  const cover = img(p.coverImage)
  return (
    <Link href={`/resources/blog/${p.slug}`} className={`pcard${featured ? ' feat' : ''}`}>
      <div className="pcard-media">
        {cover ? (
          <Image src={cover.url} alt={cover.alt ?? ''} width={1200} height={750} sizes={featured ? '100vw' : '(max-width:860px) 100vw, 33vw'} />
        ) : (
          <div className="pcard-ph">Image placeholder</div>
        )}
      </div>
      <div className="pcard-copy">
        <span className="pcard-meta">
          {typeof p.topic === 'object' && p.topic?.name && <b>{p.topic.name}</b>}
          {p.publishedOn && <>{fmt(p.publishedOn)}</>}
          {p.readingMinutes ? <>{p.readingMinutes} min read</> : null}
        </span>
        <h3>{p.title}</h3>
        {p.excerpt && <p>{p.excerpt}</p>}
        <span className="pcard-go">Read article →</span>
      </div>
    </Link>
  )
}

export async function PostList({ b }: any) {
  const payload = await getPayload({ config })
  const res = await payload.find({
    collection: 'posts',
    limit: b.limit ?? 9,
    depth: 1,
    sort: '-publishedOn',
  })
  const posts = res.docs as any[]
  if (!posts.length) {
    return (
      <section className="section plist">
        <div className="wrap">
          <Head {...b} />
          <p className="lede">No articles published yet.</p>
        </div>
      </section>
    )
  }
  const [first, ...rest] = posts
  const feature = b.featureFirst !== false
  return (
    <section className="section plist">
      <div className="wrap">
        <Head {...b} />
        {feature && <Card p={first} featured />}
        <div className="plist-grid" data-reveal="stagger">
          {(feature ? rest : posts).map((p) => <Card key={p.id} p={p} />)}
        </div>
      </div>
    </section>
  )
}

export function RichTextBlock({ b }: any) {
  if (!b.content) return null
  return (
    <section className={`section rtx is-${b.width ?? 'prose'}`}>
      <div className="wrap">
        <div className="rtx-body">
          <LexicalRichText data={b.content} />
        </div>
      </div>
    </section>
  )
}
