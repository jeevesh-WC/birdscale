import React from 'react'
import Link from 'next/link'
import Image from 'next/image'

export const Ctas = ({ ctas }: { ctas?: any[] }) =>
  ctas?.length ? (
    <div className="btn-row">
      {ctas.map((c, i) => (
        <Link key={i} href={c.href} className={`btn btn-${c.style ?? 'primary'}`}>{c.label}</Link>
      ))}
    </div>
  ) : null

/* Figma lays a section heading out as two columns: the heading on the left,
   the intro right-aligned against it and bottom-aligned, not stacked under it. */
export const Head = ({ eyebrow, heading, intro }: any) => (
  <div className="sec-head" data-reveal>
    <div className="sec-head-l">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      {heading && <h2>{heading}</h2>}
    </div>
    {intro && (
      <div className="sec-head-r">
        <p className="lede">{intro}</p>
      </div>
    )}
  </div>
)

const img = (m: any) => (typeof m === 'object' && m?.url ? m : null)

/* 1 ─ HERO */
export const Hero = ({ b }: any) => {
  const bg = img(b.backgroundImage)
  return (
    <section className="hero">
      {bg && (
        <div className="hero-bg">
          <Image src={bg.url} alt={bg.alt ?? ''} fill priority sizes="100vw" style={{ objectFit: 'cover' }} />
        </div>
      )}
      <div className="wrap hero-in" data-reveal>
        {b.eyebrow && <p className="hero-eyebrow">{b.eyebrow}</p>}
        <h1>
          {b.heading}
          {/* Figma breaks the heading across two lines, with the second one
              carrying the dashed underline. On a phone that forced break
              orphans the last word or two, so the break itself is dropped by
              CSS and the accent simply continues the sentence. */}
          {b.headingAccent && <><br className="hero-br" /><em>{b.headingAccent}</em></>}
        </h1>
        {b.body && <p className="hero-body">{b.body}</p>}
        <Ctas ctas={b.ctas} />
      </div>
    </section>
  )
}

/* 2 ─ PROCESS STEPS */
export const ProcessSteps = ({ b }: any) => (
  <section className="steps">
    <div className="wrap">
      <ol className="steps-row" data-reveal="stagger">
        {(b.steps ?? []).map((s: any, i: number) => (
          <li key={i}>
            <span className="steps-n">{String(i + 1).padStart(2, '0')} · {s.kicker}</span>
            <h3>{s.title}</h3>
            <p>{s.body}</p>
          </li>
        ))}
      </ol>
      {b.trustedBy?.show && (
        <div className="trusted" data-reveal>
          <div className="trusted-k">
            <span>{b.trustedBy.label}</span>
            {b.trustedBy.count && <strong>{b.trustedBy.count}</strong>}
          </div>
          <ul>
            {(b.trustedBy.customers ?? []).map((c: any, i: number) => <li key={i}>{c.name}</li>)}
          </ul>
        </div>
      )}
    </div>
  </section>
)

/* 3 ─ TWO PANELS */
/* Figma sets the second line of a panel title in the panel's accent colour and
   breaks it onto its own line, so the two halves are separate editable fields. */
const Panel = ({ p, side }: { p: any; side: 'l' | 'r' }) => {
  return (
    <div className={`panel panel-${side}`}>
      <img
        className="panel-glow"
        src={`/figma/panel-glow-${side === 'l' ? 'left' : 'right'}.svg`}
        alt=""
        aria-hidden="true"
      />
      <h3>
        {p.title}
        {p.titleAccent && <em>{p.titleAccent}</em>}
      </h3>
      <ul className="panel-list">
        {(p.items ?? []).map((it: any, i: number) => (
          <li key={i}>
            <Link href={it.href}>
              <span className="panel-t">{it.title}</span>
              <span className="panel-b">{it.body}</span>
              <img className="panel-arrow" src="/figma/chevron.svg" alt="" aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
      <Ctas ctas={p.ctas} />
    </div>
  )
}

export const TwoPanels = ({ b }: any) => (
  <section className="section twoPanels">
    <div className="wrap">
      <Head {...b} />
      <div className="twoPanels-grid" data-reveal="stagger">
        <Panel p={b.left} side="l" />
        <Panel p={b.right} side="r" />
      </div>
      {b.footnote?.title && (
        <div className="twoPanels-foot">
          <div className="twoPanels-foot-t">
            <strong>{b.footnote.title}</strong>
            <p>
              {(() => {
                const t: string = b.footnote.body ?? ''
                const i = t.indexOf('. ')
                return i === -1 ? t : <><b>{t.slice(0, i + 1)}</b>{' ' + t.slice(i + 2)}</>
              })()}
            </p>
          </div>
          {b.footnote.linkHref && (
            <Link href={b.footnote.linkHref} className="btn btn-secondary">{b.footnote.linkLabel}</Link>
          )}
        </div>
      )}
    </div>
  </section>
)

/* 4 ─ ALTITUDE SCALE */
export const AltitudeScale = ({ b }: any) => {
  const tiers = b.tiers ?? []
  const half = Math.ceil(tiers.length / 2)
  const rows = [tiers.slice(0, half), tiers.slice(half)]
  return (
    <section className="section alt">
      <div className="wrap">
        <Head {...b} />
        {rows.map((row, r) => (
          <div className="alt-row" key={r} data-reveal="stagger">
            {row.map((t: any, i: number) => (
              <div className="alt-tile" key={i} style={{ flexGrow: t.weight ?? 2 }}>
                {img(t.image) && (
                  <Image
                    src={t.image.url}
                    alt={t.image.alt ?? ''}
                    fill
                    sizes="(max-width:860px) 50vw, 33vw"
                    style={{ objectFit: 'cover' }}
                  />
                )}
                <span className="alt-v">{t.value}</span>
                <span className="alt-l">{t.label}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}

/* 7 ─ CASE BAND */
export const CaseBand = ({ b }: any) => {
  const before = img(b.before?.image)
  const after = img(b.after?.image)
  return (
    <section className="section case">
      <div className="wrap">
        <Head {...b} />
        <div className="case-grid">
          <ul className="case-views">
            {(b.views ?? []).map((v: any, i: number) => <li key={i}>{v.label}</li>)}
          </ul>
          <div className="case-main">
            <div className="case-pair" data-reveal="stagger">
              {[{ d: b.before, m: before, k: 'before' }, { d: b.after, m: after, k: 'after' }].map(({ d, m, k }) => (
                <figure key={k} className="case-fig">
                  {m ? (
                    <Image src={m.url} alt={m.alt ?? ''} width={900} height={563} sizes="(max-width:860px) 100vw, 45vw" />
                  ) : (
                    <div className="case-ph">Image placeholder · {k}</div>
                  )}
                  <figcaption>{d?.caption}</figcaption>
                </figure>
              ))}
            </div>
            {b.method?.length > 0 && (
              <ol className="case-method">
                {b.method.map((m: any, i: number) => <li key={i}>{m.step}</li>)}
              </ol>
            )}
            {b.stats?.length > 0 && (
              <div className="case-stats" data-reveal="stagger">
                {b.stats.map((s: any, i: number) => (
                  <div key={i}><strong data-count>{s.value}</strong><span>{s.label}</span></div>
                ))}
              </div>
            )}
            {b.body && <p className="lede case-body">{b.body}</p>}
            <Ctas ctas={b.ctas} />
          </div>
        </div>
      </div>
    </section>
  )
}

/* 8b ─ RESULTS ROW — measured from Figma 6:692.
   Four outcomes divided by vertical rules. The kicker sits above a 40px
   figure, with the sentence pushed to the bottom of the cell. */
export const ResultsRow = ({ b }: any) => (
  <section className="section results">
    <div className="wrap">
      <div className="results-row" data-reveal="stagger">
        {(b.items ?? []).map((it: any, i: number) => (
          <div className="results-cell" key={i}>
            <div className="results-t">
              <span className="results-k">{it.kicker}</span>
              <strong>{it.value}</strong>
            </div>
            <p>{it.body}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
)

/* 9 ─ STATEMENT BAND */
/* Figma 6:721. The icons ship with the design; a point can override its own
   from the media library, and the index falls back to the Figma set. */
export const StatementBand = ({ b }: any) => (
  <section className={`section statement tone-${b.tone ?? 'mint'}`}>
    <span className="statement-glow" aria-hidden="true" />
    <div className="wrap">
      <div className="statement-head" data-reveal>
        {b.heading && <h2>{b.heading}</h2>}
        <div className="statement-head-r">
          {b.intro && <p className="lede">{b.intro}</p>}
          <Ctas ctas={b.ctas} />
        </div>
      </div>
      <div className="statement-grid" data-reveal="stagger">
        {(b.points ?? []).map((p: any, i: number) => (
          <div className="statement-card" key={i}>
            <img
              className="statement-ico"
              src={img(p.icon)?.url ?? `/figma/why-icon-${(i % 4) + 1}.svg`}
              alt=""
              aria-hidden="true"
            />
            <div className="statement-card-t">
              <h3>{p.title}</h3>
              <p>{p.body}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
)

/* 10 ─ RESOURCE CARDS */
export const ResourceCards = ({ b }: any) => (
  <section className="section res">
    <div className="wrap">
      <Head {...b} />
      <div className="res-grid" data-reveal="stagger">
        {(b.cards ?? []).map((c: any, i: number) => (
          <Link key={i} href={c.href} className="res-card">
            {c.kicker && <span className="res-k">{c.kicker}</span>}
            <h3>{c.title}</h3>
            {c.body && <p>{c.body}</p>}
            <span className="res-go" aria-hidden="true">→</span>
          </Link>
        ))}
      </div>
    </div>
  </section>
)

/* 12 ─ FAQ. Unanswered questions are not rendered. */
export const Faq = ({ b }: any) => {
  const qs = (b.questions ?? []).filter((q: any) => typeof q === 'object' && q?.answer)
  if (!qs.length) return null
  return (
    <section className="section faq">
      <div className="wrap">
        <Head {...b} />
        <div className="faq-list" data-reveal>
          {qs.map((q: any) => (
            <details key={q.id}>
              <summary>{q.question}<span aria-hidden="true">+</span></summary>
              <p>{q.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

/* 13 ─ CTA BAND */
/* Figma 6:4: the final CTA sits on its own mint terrain panel inside the page
   frame, with the second sentence of the body dropped to grey. */
export const CtaBand = ({ b }: any) => {
  const body: string = b.body ?? ''
  const cut = body.indexOf('. ')
  return (
    <section className="section ctaband">
      <div className="wrap">
        <div className="ctaband-panel" data-reveal>
          <div className="ctaband-t">
            <h2>{b.heading}</h2>
            {body && (
              <p>
                {cut === -1 ? body : <>{body.slice(0, cut + 1)} <span>{body.slice(cut + 2)}</span></>}
              </p>
            )}
          </div>
          <Ctas ctas={b.ctas} />
        </div>
      </div>
    </section>
  )
}
