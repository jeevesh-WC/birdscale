'use client'
import React, { useMemo, useState } from 'react'
import Link from 'next/link'
import { Head, Ctas } from './server'

const inr = (n: number) =>
  '₹' + Math.round(n).toLocaleString('en-IN')

export function PricingCards({ b }: any) {
  return (
    <section className="section prc">
      <div className="wrap">
        <Head {...b} />
        <div className="prc-grid" data-reveal="stagger">
          {(b.plans ?? []).map((p: any, i: number) => (
            <article key={i} className="prc-card">
              <h3>{p.name}</h3>
              <p className="prc-price">
                {p.price && p.priceApproved ? p.price : <span className="prc-quoted">Quoted</span>}
              </p>
              <p className="prc-basis">{p.basis}</p>
              <ul>
                {(p.includes ?? []).map((x: any, j: number) => <li key={j}>{x.item}</li>)}
              </ul>
              <Link href={p.href} className="prc-link">{p.linkLabel} →</Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export function PricingEstimator({ b }: any) {
  const [product, setProduct] = useState('Build')
  const [sites, setSites] = useState(3)
  const [cadence, setCadence] = useState('Monthly')
  const [ownCapture, setOwnCapture] = useState(false)
  const [term, setTerm] = useState(12)

  const visits = cadence === 'Monthly' ? 12 : cadence === 'Quarterly' ? 4 : 2

  const figures = useMemo(() => {
    if (!b.showFigures || !b.rates?.platformPerSitePerMonth) return null
    const platform = b.rates.platformPerSitePerMonth * sites * (term)
    const capture = ownCapture ? 0 : (b.rates.capturePerVisit ?? 0) * visits * sites * (term / 12)
    const taper = Math.min(0.2, ((b.rates.taperPercentPerExtraSite ?? 2) / 100) * Math.max(0, sites - 1))
    const mid = (platform + capture) * (1 - taper)
    return { platform, capture, taper, mid, low: mid * 0.82, high: mid * 1.18 }
  }, [b, sites, term, visits, ownCapture])

  return (
    <section className="section est">
      <div className="wrap">
        <Head {...b} />
        <div className="est-grid" data-reveal>
          <div className="est-controls">
            <fieldset>
              <legend>What are you pricing</legend>
              <div className="est-seg">
                {['Build', 'Earth', 'Landlord'].map((p) => (
                  <button key={p} type="button" className={product === p ? 'on' : ''} onClick={() => setProduct(p)}>{p}</button>
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend>How many sites</legend>
              <div className="est-range">
                <input type="range" min={1} max={25} value={sites} onChange={(e) => setSites(+e.target.value)} aria-label="Number of sites" />
                <output>{sites} <span>sites</span></output>
              </div>
            </fieldset>

            <fieldset>
              <legend>Capture cadence</legend>
              <div className="est-seg">
                {['Monthly', 'Quarterly', 'Twice a year'].map((c) => (
                  <button key={c} type="button" className={cadence === c ? 'on' : ''} onClick={() => setCadence(c)}>{c}</button>
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend>Who flies it</legend>
              <label className="est-check">
                <input type="checkbox" checked={ownCapture} onChange={(e) => setOwnCapture(e.target.checked)} />
                <span>We bring our own captures or another vendor&apos;s. Capture by the Birdscale team is not needed.</span>
              </label>
            </fieldset>

            <fieldset>
              <legend>Term</legend>
              <div className="est-seg">
                {[12, 24, 36].map((t) => (
                  <button key={t} type="button" className={term === t ? 'on' : ''} onClick={() => setTerm(t)}>{t} months</button>
                ))}
              </div>
            </fieldset>
          </div>

          <aside className="est-out">
            {figures ? (
              <>
                <p className="est-range-v">{inr(figures.low)} to {inr(figures.high)}</p>
                <p className="est-sub">Indicative annual range, plus GST</p>
                <dl className="est-lines">
                  <div><dt>Platform, {sites} sites, {term} months</dt><dd>{inr(figures.platform)}</dd></div>
                  <div><dt>Capture, {ownCapture ? 'your own' : `${visits} visits a year`}</dt><dd>{ownCapture ? 'included' : inr(figures.capture)}</dd></div>
                  <div><dt>Scale taper applied</dt><dd>−{Math.round(figures.taper * 100)}%</dd></div>
                  <div className="est-mid"><dt>Midpoint</dt><dd>{inr(figures.mid)}</dd></div>
                </dl>
              </>
            ) : (
              <div className="est-pending">
                <p className="est-range-v est-hold">Your shape, not your number</p>
                <p className="est-sub">
                  {product}, {sites} {sites === 1 ? 'site' : 'sites'}, {cadence.toLowerCase()}, {term} months
                  {ownCapture ? ', your own capture' : ''}
                </p>
                <p className="est-why">
                  Rates are not published yet, so this page will not show you a figure it cannot stand behind.
                  Send the shape above and the real number comes back within one working day.
                </p>
              </div>
            )}

            <div className="est-note">
              <strong>{b.notAQuoteTitle}</strong>
              <p>{b.notAQuoteBody}</p>
            </div>
            <Ctas ctas={b.ctas} />
          </aside>
        </div>
      </div>
    </section>
  )
}

const STATES = ['Andhra Pradesh','Arunachal Pradesh','Assam','Bihar','Chhattisgarh','Goa','Gujarat','Haryana','Himachal Pradesh','Jharkhand','Karnataka','Kerala','Madhya Pradesh','Maharashtra','Manipur','Meghalaya','Mizoram','Nagaland','Odisha','Punjab','Rajasthan','Sikkim','Tamil Nadu','Telangana','Tripura','Uttar Pradesh','Uttarakhand','West Bengal','Delhi','Jammu and Kashmir','Puducherry','More than one state','Outside India']

export function ContactForm({ b }: any) {
  const [step, setStep] = useState(1)
  const [sending, setSending] = useState(false)
  const [err, setErr] = useState<Record<string, boolean>>({})
  const [f, setF] = useState<any>({ topic: '', message: '', sector: '', state: '', name: '', email: '', phone: '', organisation: '', role: '' })
  const set = (k: string) => (e: any) => { setF({ ...f, [k]: e.target.value }); setErr({ ...err, [k]: false }) }

  const next = () => {
    const e: any = { topic: !f.topic, sector: !f.sector, state: !f.state }
    setErr(e)
    if (!e.topic && !e.sector && !e.state) setStep(2)
  }

  const submit = async (ev: React.FormEvent) => {
    ev.preventDefault()
    const okMail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())
    const e: any = { name: !f.name.trim(), email: !okMail, organisation: !f.organisation.trim() }
    setErr(e)
    if (e.name || e.email || e.organisation) return
    setSending(true)
    try {
      await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...f, source: typeof window !== 'undefined' ? window.location.pathname : '' }),
      })
      setStep(3)
    } catch {
      setStep(3)
    } finally {
      setSending(false)
    }
  }

  return (
    <section className="section cx">
      <div className="wrap cx-grid" data-reveal>
        <div className="cx-rail">
          {(b.rail ?? []).map((card: any, i: number) => (
            <div key={i} className="cx-card">
              <h3>{card.title}</h3>
              {(card.rows ?? []).map((r: any, j: number) => (
                <div key={j} className="cx-row">
                  {r.key && <span className="k">{r.key}</span>}
                  <span className="v">{r.value}</span>
                  {r.note && <span className="n">{r.note}</span>}
                </div>
              ))}
            </div>
          ))}
        </div>

        <div className="cx-form">
          {step === 1 && (
            <>
              <h2>{b.heading}</h2>
              {b.lead && <p className="cx-lede">{b.lead}</p>}
              <div className="cx-prog"><span>Step 1 of 2</span><i className="on" /><i /></div>
              <div className="cx-fields">
                <label className={err.topic ? 'bad' : ''}>
                  <span>What would you like to know more about?<i>*</i></span>
                  <select value={f.topic} onChange={set('topic')}>
                    <option value="">Select a topic</option>
                    {(b.topics ?? []).map((t: any, i: number) => <option key={i}>{t.label}</option>)}
                  </select>
                  <em>Pick one. It decides who reads this.</em>
                </label>
                <label>
                  <span>Could you tell us more? <b>(optional)</b></span>
                  <textarea value={f.message} onChange={set('message')} placeholder="What is on the site, what you are trying to find out, and any dates you are working to." />
                </label>
                <div className="cx-two">
                  <label className={err.sector ? 'bad' : ''}>
                    <span>Which sector do you work in?<i>*</i></span>
                    <select value={f.sector} onChange={set('sector')}>
                      <option value="">Select a sector</option>
                      {(b.sectors ?? []).map((t: any, i: number) => <option key={i}>{t.label}</option>)}
                    </select>
                    <em>Pick one.</em>
                  </label>
                  <label className={err.state ? 'bad' : ''}>
                    <span>Where is the site?<i>*</i></span>
                    <select value={f.state} onChange={set('state')}>
                      <option value="">Select a state</option>
                      {STATES.map((s) => <option key={s}>{s}</option>)}
                    </select>
                    <em>Pick one.</em>
                  </label>
                </div>
              </div>
              <div className="cx-act">
                <button type="button" className="btn btn-primary" onClick={next}>Next →</button>
                <span className="cx-note">Three answers, then your details.</span>
              </div>
            </>
          )}

          {step === 2 && (
            <form onSubmit={submit}>
              <h2>How do we reach you?</h2>
              <p className="cx-lede">Last step. We use these only to reply.</p>
              <div className="cx-prog"><span>Step 2 of 2</span><i className="on" /><i className="on" /></div>
              <div className="cx-pick">You picked <b>{f.topic}</b><button type="button" onClick={() => setStep(1)}>Change</button></div>
              <div className="cx-fields">
                <div className="cx-two">
                  <label className={err.name ? 'bad' : ''}>
                    <span>Your name<i>*</i></span>
                    <input value={f.name} onChange={set('name')} autoComplete="name" placeholder="Full name" />
                    <em>We need a name to reply to.</em>
                  </label>
                  <label className={err.email ? 'bad' : ''}>
                    <span>Work email<i>*</i></span>
                    <input value={f.email} onChange={set('email')} type="email" autoComplete="email" placeholder="you@company.com" />
                    <em>Check the email address.</em>
                  </label>
                </div>
                <div className="cx-two">
                  <label>
                    <span>Phone <b>(optional)</b></span>
                    <input value={f.phone} onChange={set('phone')} type="tel" placeholder="+91" />
                  </label>
                  <label className={err.organisation ? 'bad' : ''}>
                    <span>Organisation<i>*</i></span>
                    <input value={f.organisation} onChange={set('organisation')} placeholder="Company, firm or department" />
                    <em>Tell us who you are with.</em>
                  </label>
                </div>
                <label>
                  <span>Your role <b>(optional)</b></span>
                  <input value={f.role} onChange={set('role')} placeholder="Project manager, landowner, consultant" />
                </label>
              </div>
              <div className="cx-act">
                <button type="submit" className="btn btn-primary" disabled={sending}>{sending ? 'Sending…' : 'Send'}</button>
                <button type="button" className="btn btn-secondary" onClick={() => setStep(1)}>Back</button>
              </div>
            </form>
          )}

          {step === 3 && (
            <div className="cx-done">
              <h2>Thanks. It is with the right team.</h2>
              <p className="lede">You will hear back within one working day. If it is urgent, message us on WhatsApp and say you have already filled the form.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
