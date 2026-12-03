'use client'
import React, { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Head, Ctas } from './server'

const img = (m: any) => (typeof m === 'object' && m?.url ? m : null)

/* Annotated product view with numbered pins and a legend strip */
export function AnnotatedVisual({ b }: any) {
  const [open, setOpen] = useState<number | null>(null)
  const m = img(b.image)
  return (
    <section className="av">
      <div className="wrap">
        <div className="av-head" data-reveal>
          <h1>{b.heading}</h1>
          <Ctas ctas={b.ctas} />
        </div>

        <div className="av-stage" data-reveal>
          {m ? (
            <Image src={m.url} alt={m.alt ?? ''} width={1600} height={686} sizes="(max-width:1280px) 100vw, 1200px" priority />
          ) : (
            <div className="av-ph">Image placeholder · the product view</div>
          )}
          {b.viewLabel && (
            <div className="av-label">
              <span className="av-l">{b.viewLabel}</span>
              {b.viewCaption && <span className="av-c">{b.viewCaption}</span>}
            </div>
          )}
          {(b.pins ?? []).map((p: any, i: number) => (
            <button
              key={i} type="button" className={`av-pin${open === i ? ' open' : ''}${p.x > 70 ? ' flip' : ''}`}
              style={{ left: `${p.x}%`, top: `${p.y}%` }}
              aria-label={p.note}
              onClick={() => setOpen(open === i ? null : i)}
            >
              {i + 1}
              <span className="av-tip">{p.note}</span>
            </button>
          ))}
        </div>

        {b.legend?.length > 0 && (
          <div className="av-legend" data-reveal="stagger">
            {b.legend.map((l: any, i: number) => (
              <div key={i}><strong>{l.title}</strong><p>{l.body}</p></div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

/* "What you see, in the order you meet it" */
export function StepperList({ b }: any) {
  const steps = b.steps ?? []
  const [i, setI] = useState(0)
  const s = steps[i]
  const m = img(s?.image)
  return (
    <section className="section stp">
      <div className="wrap">
        <Head {...b} />
        <div className="stp-grid" data-reveal>
          <div>
            {b.lead && <p className="stp-lead">{b.lead}</p>}
            <ul className="stp-list">
              {steps.map((x: any, k: number) => (
                <li key={k}>
                  <button type="button" onClick={() => setI(k)} className={k === i ? 'on' : ''} aria-expanded={k === i}>
                    <span className="stp-q">{x.question}</span>
                    {k === i && x.answer && <span className="stp-a">{x.answer}</span>}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <figure className="stp-media">
            {m ? (
              <Image src={m.url} alt={m.alt ?? ''} width={1200} height={800} sizes="(max-width:860px) 100vw, 55vw" />
            ) : (
              <div className="stp-ph">{s?.overlay || 'Image placeholder'}</div>
            )}
            {s?.caption && <figcaption>{s.caption}</figcaption>}
          </figure>
        </div>
      </div>
    </section>
  )
}

export function CycleStrip({ b }: any) {
  return (
    <section className="section cyc">
      <div className="wrap">
        <Head {...b} />
        <ol className="cyc-row" data-reveal="stagger">
          {(b.beats ?? []).map((x: any, i: number) => (
            <li key={i}><h3>{x.title}</h3><p>{x.body}</p></li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export function StateCards({ b }: any) {
  return (
    <section className="section stc">
      <div className="wrap stc-grid" data-reveal="stagger">
        {(b.cards ?? []).map((c: any, i: number) => {
          const m = img(c.image)
          return (
            <article key={i} className="stc-card">
              <div className="stc-media">
                {m ? (
                  <Image src={m.url} alt={m.alt ?? ''} width={600} height={450} sizes="(max-width:860px) 100vw, 25vw" />
                ) : (
                  <div className="stc-ph">{c.overlay || 'Image placeholder'}</div>
                )}
              </div>
              <div className="stc-copy">
                <p className="stc-state"><i className={`dot d-${c.dot ?? 'neutral'}`} />{c.state}</p>
                <p className="stc-body">{c.body}</p>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}

export function OutputsBento({ b }: any) {
  const outs = b.outputs ?? []
  const large = outs.filter((o: any) => o.size === 'large')
  const small = outs.filter((o: any) => o.size !== 'large')
  const Tile = ({ o }: any) => (
    <div className="bnt-tile">
      <h3>{o.title}</h3>
      <p>{o.body}</p>
      <code>{o.formats}</code>
    </div>
  )
  return (
    <section className="section bnt">
      <div className="wrap">
        <Head {...b} />
        {large.length > 0 && <div className="bnt-row bnt-lg" data-reveal="stagger">{large.map((o: any, i: number) => <Tile key={i} o={o} />)}</div>}
        {small.length > 0 && <div className="bnt-row bnt-sm" data-reveal="stagger">{small.map((o: any, i: number) => <Tile key={i} o={o} />)}</div>}
      </div>
    </section>
  )
}

export function TwoColumnLists({ b }: any) {
  const Col = ({ c, linked }: any) => (
    <div className="tcl-col">
      <h3>{c.title}</h3>
      <ul>
        {(c.items ?? []).map((it: any, i: number) => (
          <li key={i}>
            {linked && it.href ? (
              <Link href={it.href}><span className="tcl-ar" aria-hidden="true">→</span><strong>{it.title}</strong><p>{it.body}</p></Link>
            ) : (
              <><strong>{it.title}</strong><p>{it.body}</p></>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
  return (
    <section className="section tcl">
      <div className="wrap">
        <Head {...b} />
        <div className="tcl-grid" data-reveal>
          <Col c={b.left} />
          <Col c={b.right} linked />
        </div>
      </div>
    </section>
  )
}
