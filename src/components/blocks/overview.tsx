import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Head, Ctas } from './server'

const img = (m: any) => (typeof m === 'object' && m?.url ? m : null)

const Fig = ({ f, className = '', ...rest }: any) => {
  const m = img(f?.image)
  return (
    <figure className={`fig ${className}`} {...rest}>
      {m ? (
        <Image src={m.url} alt={m.alt ?? ''} width={1200} height={800} sizes="(max-width:860px) 100vw, 50vw" />
      ) : (
        <div className="fig-ph">{f?.overlay || 'Image placeholder'}</div>
      )}
      {f?.overlay && m && <span className="fig-ov">{f.overlay}</span>}
      {f?.caption && <figcaption>{f.caption}</figcaption>}
    </figure>
  )
}

export const SplitHero = ({ b }: any) => (
  <section className="shero">
    <div className="wrap shero-in">
      <div className="shero-copy" data-reveal>
        {b.eyebrow && <p className="eyebrow">{b.eyebrow}</p>}
        <h1>{b.heading}</h1>
        {b.body && <p className="lede">{b.body}</p>}
        <Ctas ctas={b.ctas} />
      </div>
      <Fig f={b.media} className="shero-media" data-reveal="wipe" />
    </div>
    {b.stats?.length > 0 && (
      <div className="wrap shero-strip" data-reveal="stagger">
        {b.stats.map((s: any, i: number) => (
          <div key={i}><strong>{s.title}</strong>{s.meta && <span>{s.meta}</span>}</div>
        ))}
      </div>
    )}
  </section>
)

export const ProcessArticles = ({ b }: any) => (
  <section className="section parts">
    <div className="wrap">
      <Head {...b} />
      {(b.articles ?? []).map((a: any, i: number) => (
        <article key={i} className={`part${i % 2 ? ' flip' : ''}`}>
          <div className="part-copy" data-reveal>
            <h3>{a.title}</h3>
            {a.lead && <p className="part-lead">{a.lead}</p>}
            {a.points?.length > 0 && (
              <ul className="part-points">
                {a.points.map((p: any, j: number) => <li key={j}>{p.point}</li>)}
              </ul>
            )}
          </div>
          <div className="part-media" data-reveal="stagger">
            <Fig f={a.primary} className="part-a" />
            <Fig f={a.secondary} className="part-b" />
          </div>
        </article>
      ))}
    </div>
  </section>
)

export const ComparisonTable = ({ b }: any) => (
  <section className="section cmp2">
    <div className="wrap">
      <Head {...b} />
      <div className="cmp2-grid" data-reveal>
        <div className="cmp2-col">
          <h3>{b.leftTitle}</h3>
          <ul>
            {(b.rows ?? []).map((r: any, i: number) => (
              <li key={i}>
                <span aria-hidden="true" className="x">×</span>
                <div>{r.leftTitle && <strong>{r.leftTitle}</strong>}<p>{r.left}</p></div>
              </li>
            ))}
          </ul>
        </div>
        <div className="cmp2-col on">
          <h3>{b.rightTitle}</h3>
          <ul>
            {(b.rows ?? []).map((r: any, i: number) => (
              <li key={i}>
                <span aria-hidden="true" className="a">→</span>
                <div>{r.rightTitle && <strong>{r.rightTitle}</strong>}<p>{r.right}</p></div>
              </li>
            ))}
          </ul>
        </div>
      </div>
      {b.footnote && <p className="cmp2-foot lede">{b.footnote}</p>}
    </div>
  </section>
)

export const ModuleGrid = ({ b }: any) => (
  <section className="section mods">
    <div className="wrap">
      <Head {...b} />
      <div className="mods-grid" data-reveal="stagger">
        {(b.modules ?? []).map((m: any, i: number) => {
          const inner = (
            <>
              <div className="mods-top">
                <h3>{m.name}</h3>
                {m.status !== 'live' && (
                  <span className={`mods-s s-${m.status}`}>{m.status === 'dev' ? 'In development' : 'To confirm'}</span>
                )}
              </div>
              <p>{m.body}</p>
            </>
          )
          return m.href
            ? <Link key={i} href={m.href} className="mods-card">{inner}</Link>
            : <div key={i} className="mods-card">{inner}</div>
        })}
      </div>
    </div>
  </section>
)

export const FigureGrid = ({ b }: any) => (
  <section className="section figs">
    <div className="wrap">
      <Head {...b} />
      <div className="figs-grid" data-reveal="stagger">
        {(b.figures ?? []).map((f: any, i: number) => (
          <div key={i} className={`figs-cell is-${f.size ?? 'small'}`}>
            <Fig f={f} />
            {(f.title || f.body) && (
              <div className="figs-copy">
                {f.title && <strong>{f.title}</strong>}
                {f.body && <p>{f.body}</p>}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  </section>
)

export const StatsRow = ({ b }: any) => (
  <section className="section srow">
    <div className="wrap srow-grid" data-reveal="stagger">
      {(b.stats ?? []).map((s: any, i: number) => (
        <div key={i}>
          <strong data-count>{s.value}</strong>
          <span>{s.label}</span>
          {!s.approved && <em className="srow-tbc">to confirm</em>}
        </div>
      ))}
    </div>
  </section>
)

export const CrossSell = ({ b }: any) => (
  <section className="section xsell">
    <div className="wrap">
      <Head {...b} />
      <div className="xsell-grid" data-reveal="stagger">
        {(b.cards ?? []).map((c: any, i: number) => (
          <Link key={i} href={c.href} className="xsell-card">
            <h3>{c.product}</h3>
            <div className="xsell-chip">
              <span>{c.chipLeft}</span>
              <span>{c.chipRight}</span>
            </div>
            {c.body && <p>{c.body}</p>}
            <span className="xsell-go">{c.linkLabel} →</span>
          </Link>
        ))}
      </div>
    </div>
  </section>
)
