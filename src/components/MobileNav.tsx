'use client'

import React, { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

/* The navigation below 1200px.
 *
 * A full-height panel rather than a dropdown, because the nav has nested
 * sections and a dropdown inside a dropdown on a phone is unusable. It slides
 * in from the right with a hard edge, in keeping with the rest of the site:
 * things here move like mechanisms, not like paper.
 *
 * Sections are accordions that start closed, so the first thing a visitor sees
 * is the shape of the site rather than forty links.
 */
export function MobileNav({ nav }: { nav: any }) {
  const [open, setOpen] = useState(false)
  const [section, setSection] = useState<number | null>(null)
  const panel = useRef<HTMLDivElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const path = usePathname()

  /* navigating away closes it; without this the panel survives the route
     change and covers the page the visitor just asked for */
  useEffect(() => {
    setOpen(false)
    setSection(null)
  }, [path])

  useEffect(() => {
    if (!open) return

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        trigger.current?.focus()
        return
      }
      if (e.key !== 'Tab' || !panel.current) return

      /* keep focus inside the panel while it is open, or tabbing walks off
         into the page behind it, which a screen reader user cannot see */
      const focusable = panel.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])',
      )
      if (!focusable.length) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }

    /* hold the page still behind the panel, and compensate for the scrollbar
       so the layout does not jump as it disappears */
    const scrollbar = window.innerWidth - document.documentElement.clientWidth
    const prevOverflow = document.body.style.overflow
    const prevPadding = document.body.style.paddingRight
    document.body.style.overflow = 'hidden'
    if (scrollbar > 0) document.body.style.paddingRight = `${scrollbar}px`

    document.addEventListener('keydown', onKey)
    panel.current?.querySelector<HTMLElement>('a[href], button')?.focus()

    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
      document.body.style.paddingRight = prevPadding
    }
  }, [open])

  const items = nav?.items ?? []
  const actions = nav?.actions ?? []

  return (
    <>
      <button
        ref={trigger}
        type="button"
        className={`mnav-trigger${open ? ' on' : ''}`}
        aria-expanded={open}
        aria-controls="mobile-nav"
        aria-label={open ? 'Close menu' : 'Open menu'}
        onClick={() => setOpen((v) => !v)}
      >
        <span aria-hidden="true" />
        <span aria-hidden="true" />
        <span aria-hidden="true" />
      </button>

      <div
        id="mobile-nav"
        ref={panel}
        className={`mnav${open ? ' on' : ''}`}
        /* hidden from assistive tech and from tab order while closed.
           Spread rather than inert={!open}: React renders inert="false" as a
           present attribute, and in HTML presence alone makes it inert. */
        {...(open ? {} : { inert: true as any })}
        aria-hidden={!open}
      >
        <nav className="mnav-in" aria-label="Main">
          <ul className="mnav-list">
            {items.map((item: any, i: number) => (
              <li key={i}>
                {item.children?.length ? (
                  <>
                    <button
                      type="button"
                      className={`mnav-sec${section === i ? ' on' : ''}`}
                      aria-expanded={section === i}
                      onClick={() => setSection(section === i ? null : i)}
                    >
                      {item.label}
                      <span className="mnav-plus" aria-hidden="true">+</span>
                    </button>
                    {section === i && (
                      <ul className="mnav-sub">
                        {item.children.map((c: any, j: number) => (
                          <li key={j} style={{ ['--d' as any]: `${j * 30}ms` }}>
                            <Link href={c.href}>
                              <strong>{c.label}</strong>
                              {c.description && <span>{c.description}</span>}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </>
                ) : (
                  <Link className="mnav-link" href={item.href || '#'}>
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>

          {actions.length > 0 && (
            <div className="mnav-actions">
              {actions.map((act: any, i: number) => (
                <Link key={i} href={act.href} className={`btn btn-${act.style === 'filled' ? 'primary' : 'secondary'}`}>
                  {act.label}
                </Link>
              ))}
            </div>
          )}
        </nav>
      </div>
    </>
  )
}
