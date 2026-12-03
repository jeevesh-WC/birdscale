import React from 'react'
import Link from 'next/link'
import { MobileNav } from './MobileNav'
import './site-chrome.css'

export function SiteHeader({ settings, nav }: { settings: any; nav: any }) {
  const a = settings?.announcement
  return (
    <>
      {a?.show && a?.text && (
        <div className="announce">
          {/* Blurred radial glows at either end, red left and green right. */}
          <span className="announce-glow l" aria-hidden="true" />
          <span className="announce-glow r" aria-hidden="true" />
          <Link className="announce-in" href={a.href || '#'}>
            {a.text}{a.linkLabel && <> {a.linkLabel} ›</>}
          </Link>
        </div>
      )}
      <header className="hdr">
        <div className="wrap hdr-in">
          <Link className="brand" href="/">
            {/* Mark exported from the Figma file rather than redrawn. */}
            <svg width="32" height="18" viewBox="0 0 32 18" fill="none" aria-hidden="true">
              <path d="M0.8 1.8C6.4 4.2 11.2 5.8 16 5.8C20.8 5.8 25.6 4.2 31.2 1.8C26.4 5.8 21.6 9 18.4 10.6L16 17L13.6 10.6C10.4 9 5.6 5.8 0.8 1.8Z" fill="#E8343A" />
            </svg>
            <span>BIRDSCALE</span>
          </Link>

          <nav className="nav" aria-label="Main">
            <ul>
              {(nav?.items ?? []).map((item: any, i: number) => (
                <li key={i} className={item.children?.length ? 'has-menu' : ''}>
                  {item.children?.length ? (
                    <>
                      <button type="button" aria-expanded="false">
                        {item.label}
                        <svg width="9" height="9" viewBox="0 0 9 9" fill="none" aria-hidden="true">
                          <path d="M0.9 2.7L4.5 6.3L8.1 2.7" stroke="#C9CBCF" strokeWidth="1.35" opacity=".6" />
                        </svg>
                      </button>
                      <div className="menu">
                        {item.children.map((c: any, j: number) => (
                          <Link key={j} href={c.href}>
                            <strong>{c.label}</strong>
                            {c.description && <span>{c.description}</span>}
                          </Link>
                        ))}
                      </div>
                    </>
                  ) : (
                    <Link href={item.href || '#'}>{item.label}</Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <div className="hdr-actions">
            {(nav?.actions ?? []).map((act: any, i: number) => (
              <Link key={i} href={act.href} className={`act act-${act.style}`}>
                {act.label}
              </Link>
            ))}
            {/* takes over from .nav below 1200px, where the bar has no room */}
            <MobileNav nav={nav} />
          </div>
        </div>
      </header>
    </>
  )
}
