'use client'
import React, { useCallback, useRef, useState } from 'react'
import Image from 'next/image'
import { Head, Ctas } from './server'

type Mode = 'slider' | 'split' | 'blink'
const img = (m: any) => (typeof m === 'object' && m?.url ? m : null)

export function BeforeAfter({ b }: any) {
  const pairs = b.pairs ?? []
  const [pi, setPi] = useState(0)
  const [pos, setPos] = useState(50)
  const [mode, setMode] = useState<Mode>('slider')
  const [openPin, setOpenPin] = useState<number | null>(null)
  const [touched, setTouched] = useState(false)
  const stage = useRef<HTMLDivElement>(null)
  const dragging = useRef(false)

  const p = pairs[pi]
  const before = img(p?.beforeImage)
  const after = img(p?.afterImage)

  const fromEvent = useCallback((clientX: number) => {
    const r = stage.current?.getBoundingClientRect()
    if (!r) return
    setPos(Math.max(0, Math.min(100, ((clientX - r.left) / r.width) * 100)))
  }, [])

  if (!p || !before || !after) return null

  const onDown = (e: React.PointerEvent) => {
    if (mode !== 'slider') return
    if ((e.target as HTMLElement).closest('.ba-pin')) return
    dragging.current = true
    setTouched(true)
    stage.current?.setPointerCapture(e.pointerId)
    fromEvent(e.clientX)
  }

  const key = (e: React.KeyboardEvent) => {
    const step = e.shiftKey ? 10 : 2
    const m: Record<string, number> = {
      ArrowLeft: -step, ArrowDown: -step, ArrowRight: step, ArrowUp: step,
    }
    if (e.key in m) { e.preventDefault(); setTouched(true); setPos((v) => Math.max(0, Math.min(100, v + m[e.key]))) }
    if (e.key === 'Home') { e.preventDefault(); setPos(0) }
    if (e.key === 'End') { e.preventDefault(); setPos(100) }
  }

  return (
    <section className="section ba">
      <div className="wrap">
        <div className="ba-top">
          <Head {...b} />
          <div className="ba-modes" role="group" aria-label="Comparison mode">
            {(['slider', 'split', 'blink'] as Mode[]).map((m) => (
              <button key={m} type="button" aria-pressed={mode === m} onClick={() => { setMode(m); setPos(50) }}>
                {m === 'split' ? 'Side by side' : m[0].toUpperCase() + m.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <div
          ref={stage}
          className={`ba-stage m-${mode}${touched ? ' touched' : ''}`}
          style={{ ['--pos' as any]: `${pos}%` }}
          onPointerDown={onDown}
          onPointerMove={(e) => dragging.current && mode === 'slider' && fromEvent(e.clientX)}
          onPointerUp={() => { dragging.current = false }}
          onPointerCancel={() => { dragging.current = false }}
        >
          <span className="ba-tag l"><span className="w">{p.beforeTag || 'Before'}</span>{p.beforeDate && <span className="dt">{p.beforeDate}</span>}</span>
          <span className="ba-tag r"><span className="w">{p.afterTag || 'After'}</span>{p.afterDate && <span className="dt">{p.afterDate}</span>}</span>

          <Image className="ba-a" src={before.url} alt={before.alt ?? ''} width={1600} height={900} sizes="(max-width:1280px) 100vw, 1200px" priority={false} />

          <div className="ba-b">
            <Image src={after.url} alt={after.alt ?? ''} width={1600} height={900} sizes="(max-width:1280px) 100vw, 1200px" />
            <div className="ba-pins">
              {(p.pins ?? []).map((pin: any, i: number) => (
                <button
                  key={i}
                  type="button"
                  className={`ba-pin${pin.x > 72 ? ' flip' : ''}${openPin === i ? ' open' : ''}`}
                  style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
                  aria-label={`${pin.title}. ${pin.note}`}
                  onClick={(e) => { e.stopPropagation(); setOpenPin(openPin === i ? null : i) }}
                >
                  {i + 1}
                  <span className="ba-tip"><span className="t">{pin.title}</span><span className="n">{pin.note}</span></span>
                </button>
              ))}
            </div>
          </div>

          <span className="ba-line" aria-hidden="true" />
          <button
            type="button" className="ba-knob" role="slider" onKeyDown={key}
            aria-label="Compare before and after" aria-orientation="horizontal"
            aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(pos)}
          >
            <svg width="20" height="12" viewBox="0 0 24 14" aria-hidden="true">
              <path d="M9 1 3 7l6 6M15 1l6 6-6 6" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          {!touched && mode === 'slider' && <span className="ba-hint">Drag to compare</span>}
        </div>

        <div className="ba-meta">
          {p.caption && <p className="ba-cap">{p.caption}</p>}
          {p.specs?.length > 0 && (
            <div className="ba-spec">
              {p.specs.map((s: any, i: number) => (
                <div key={i}><span className="k">{s.key}</span><span className="v">{s.value}</span></div>
              ))}
            </div>
          )}
        </div>

        {pairs.length > 1 && (
          <div className="ba-picks" role="tablist">
            {pairs.map((x: any, i: number) => (
              <button key={i} role="tab" aria-selected={i === pi} onClick={() => { setPi(i); setPos(50); setOpenPin(null) }}>
                <span className="t">{x.label}</span>
                {x.sublabel && <span className="s">{x.sublabel}</span>}
              </button>
            ))}
          </div>
        )}

        <Ctas ctas={b.ctas} />
        {b.permissionNote && <p className="ba-perm">{b.permissionNote}</p>}
      </div>
    </section>
  )
}
