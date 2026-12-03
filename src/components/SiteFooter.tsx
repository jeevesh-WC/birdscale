import React from 'react'
import Link from 'next/link'

/* Measured from Figma 6:17.
   A brand column that flexes, then fixed 190px link columns, then a rule and
   the legal row. Contact details live in a column like any other. */
export function SiteFooter({ footer }: { footer: any }) {
  if (!footer) return null
  const policy = footer.policyLinks ?? []
  return (
    <footer className="ftr">
      <div className="wrap ftr-in">
        <div className="ftr-top">
          <div className="ftr-brand">
            <Link href="/" className="ftr-mark">
              <svg width="32" height="18" viewBox="0 0 32 18" fill="none" aria-hidden="true">
                <path
                  d="M0.8 1.8C6.4 4.2 11.2 5.8 16 5.8C20.8 5.8 25.6 4.2 31.2 1.8C26.4 5.8 21.6 9 18.4 10.6L16 17L13.6 10.6C10.4 9 5.6 5.8 0.8 1.8Z"
                  fill="#E8343A"
                />
              </svg>
              <span>BIRDSCALE</span>
            </Link>
            {footer.blurb && <p className="ftr-blurb">{footer.blurb}</p>}
          </div>

          <div className="ftr-cols">
            {(footer.columns ?? []).map((col: any, i: number) => (
              <div className="ftr-col" key={i}>
                <h4>{col.title}</h4>
                <ul>
                  {(col.links ?? []).map((l: any, j: number) => (
                    <li key={j}>
                      {l.href ? <Link href={l.href}>{l.label}</Link> : <span>{l.label}</span>}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="ftr-bot">
          <span>{footer.legalLine}</span>
          <p className="ftr-policy">
            {policy.map((l: any, i: number) => (
              <React.Fragment key={i}>
                {i > 0 && <span aria-hidden="true"> · </span>}
                <Link href={l.href}>{l.label}</Link>
              </React.Fragment>
            ))}
          </p>
        </div>
      </div>
    </footer>
  )
}
