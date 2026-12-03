import React from 'react'
import type { Metadata } from 'next'
import { getPayload } from 'payload'
import config from '@payload-config'
import './tokens.css'
import { fontVars } from './fonts'
import { SiteHeader } from '@/components/SiteHeader'
import { SiteFooter } from '@/components/SiteFooter'
import { MotionRoot } from '@/components/motion/MotionRoot'
import { isStaging, robotsFor } from '@/lib/site-env'

export async function generateMetadata(): Promise<Metadata> {
  const payload = await getPayload({ config })
  const s = await payload.findGlobal({ slug: 'site-settings' }).catch(() => null)
  return {
    title: { default: s?.siteName ?? 'Birdscale', template: `%s · ${s?.siteName ?? 'Birdscale'}` },
    description: s?.defaultMetaDescription ?? undefined,
    /* belt and braces alongside robots.txt: a crawler that ignores the file
       still sees this, and a page shared as a link does not get previewed */
    robots: robotsFor(),
  }
}

export default async function FrontendLayout({ children }: { children: React.ReactNode }) {
  const payload = await getPayload({ config })
  const [settings, nav, footer] = await Promise.all([
    payload.findGlobal({ slug: 'site-settings' }).catch(() => null),
    payload.findGlobal({ slug: 'navigation' }).catch(() => null),
    payload.findGlobal({ slug: 'footer' }).catch(() => null),
  ])

  return (
    <html lang="en" className={fontVars}>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <MotionRoot />
        {isStaging && (
          <div className="staging-band" role="status">
            Staging. Placeholder figures, no real imagery, legal pages not written.
            Not indexed.
          </div>
        )}
        <SiteHeader settings={settings} nav={nav} />
        <main id="main">{children}</main>
        <SiteFooter footer={footer} />
      </body>
    </html>
  )
}
