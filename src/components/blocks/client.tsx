'use client'
import React, { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Head, Ctas } from './server'

const img = (m: any) => (typeof m === 'object' && m?.url ? m : null)

/* 5 ─ SITE SELECTOR — measured from Figma 6:488.
   Three columns at 260 / 492 / 400 with 24px gutters: the option list, the
   capture for the selected option, and the answer panel. */
export function SiteSelector({ b }: any) {
  const opts = b.options ?? []
  const [i, setI] = useState(0)
  const a = opts[i]
  if (!a) return null
  const shot = img(a.media)
  return (
    <section className="section sel">
      <div className="wrap">
        <Head {...b} />
        <div className="sel-grid">
          <ul className="sel-list" role="tablist" aria-orientation="vertical">
            {opts.map((o: any, k: number) => (
              <li key={k}>
                <button
                  role="tab"
                  aria-selected={k === i}
                  onClick={() => setI(k)}
                  className={k === i ? 'on' : ''}
                >
                  <span className="sel-l">{o.label}</span>
                  <span className="sel-p">{o.product}</span>
                </button>
              </li>
            ))}
          </ul>

          <figure className="sel-media">
            {shot && (
              <Image src={shot.url} alt={shot.alt ?? ''} fill sizes="492px" style={{ objectFit: 'cover' }} />
            )}
          </figure>

          <div className="sel-panel" role="tabpanel">
            <div className="sel-bar">
              <span>zone / {a.slug}</span>
              <span aria-hidden="true">⋯</span>
            </div>
            <div className="sel-body">
              <p className="sel-q">{a.question}</p>
              <div className="sel-ans">
                <div className="sel-ans-t">
                  <h3>{a.title}</h3>
                  <p className="sel-s">{a.summary}</p>
                </div>
                <dl className="sel-rows">
                  {(a.rows ?? []).map((r: any, k: number) => (
                    <div key={k}>
                      <dt>{r.term}</dt>
                      <dd>{r.detail}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <Ctas ctas={a.ctas} />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}


/* 6 ─ PRODUCT TABS */
export function ProductTabs({ b }: any) {
  const tabs = b.tabs ?? []
  const [i, setI] = useState(0)
  const t = tabs[i]
  const shot = img(t?.image)
  return (
    <section className="section ptabs">
      <div className="wrap">
        <Head {...b} />
        <div className="ptabs-shell">
          <div className="ptabs-bar">
            <div className="ptabs-tabs" role="tablist">
              {tabs.map((x: any, k: number) => (
                <button key={k} role="tab" aria-selected={k === i} onClick={() => setI(k)} className={k === i ? 'on' : ''}>
                  {x.label}
                </button>
              ))}
            </div>
            {b.breadcrumb && <span className="ptabs-url">{b.breadcrumb}</span>}
          </div>
          <div className="ptabs-panel" role="tabpanel">
            <figure className="ptabs-fig">
              {shot && (
                <>
                  <Image src={shot.url} alt={shot.alt ?? ''} fill sizes="(max-width:1280px) 100vw, 1178px" style={{ objectFit: 'cover' }} />
                  <span className="ptabs-scrim" aria-hidden="true" />
                </>
              )}
              <span className="ptabs-corner" aria-hidden="true" />
              {(t?.overlays ?? []).map((o: any, k: number) => (
                <span
                  key={k}
                  className={`ptabs-ann ptabs-ann-${o.tone ?? 'alert'}`}
                  style={{ top: `${o.top}%`, left: `${o.left}%`, width: `${o.width}%`, height: `${o.height}%` }}
                >
                  {o.label}
                </span>
              ))}
              <figcaption>
                {t?.caption && <span className="ptabs-cap">{t.caption}</span>}
                {t?.meta && <span className="ptabs-meta">{t.meta}</span>}
              </figcaption>
            </figure>

            {t?.stats?.length > 0 && (
              <div className="ptabs-stats">
                {t.stats.map((s: any, k: number) => (
                  <div key={k}>
                    <strong data-count>{s.value}</strong>
                    <span>{s.label}</span>
                  </div>
                ))}
              </div>
            )}

            {b.disclaimer && <p className="ptabs-note">{b.disclaimer}</p>}
          </div>
        </div>
      </div>
    </section>
  )
}


/* 8 ─ TABBED PATHS */
/* Measured from Figma 6:656: capture on the left, copy on the right, a boxed
   tab strip above and the standards note with its buttons below. */
export function TabbedPaths({ b }: any) {
  const paths = b.paths ?? []
  const [i, setI] = useState(0)
  const p = paths[i]
  if (!p) return null
  const shot = img(p.image)
  return (
    <section className="section paths">
      <div className="wrap">
        <Head {...b} />
        <div className="paths-tabs" role="tablist">
          {paths.map((x: any, k: number) => (
            <button key={k} role="tab" aria-selected={k === i} onClick={() => setI(k)} className={k === i ? 'on' : ''}>
              {x.label}
            </button>
          ))}
        </div>

        <div className="paths-panel" role="tabpanel">
          <figure className="paths-media">
            {shot && (
              <Image src={shot.url} alt={shot.alt ?? ''} fill sizes="(max-width:980px) 100vw, 720px" style={{ objectFit: 'cover' }} />
            )}
            <figcaption>
              {p.caption && <span className="paths-cap">{p.caption}</span>}
              {p.meta && <span className="paths-meta">{p.meta}</span>}
            </figcaption>
          </figure>

          <div className="paths-copy">
            <div className="paths-copy-t">
              {p.eyebrow && <p className="eyebrow">{p.eyebrow}</p>}
              <h3>{p.title}</h3>
              <p className="paths-body">{p.body}</p>
            </div>
            <Ctas ctas={p.ctas} />
          </div>
        </div>

        {(b.alignmentNote || b.ctas?.length) && (
          <div className="paths-foot">
            {b.alignmentNote && <p className="paths-note">{b.alignmentNote}</p>}
            <Ctas ctas={b.ctas} />
          </div>
        )}
      </div>
    </section>
  )
}

