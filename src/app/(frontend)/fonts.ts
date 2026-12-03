import { Urbanist, Inter, Anek_Tamil } from 'next/font/google'

/**
 * Two families only.
 *   Urbanist  primary. Headings, nav, buttons, labels, numbers.
 *   Inter     secondary. Body copy and anything long enough to read.
 * Self-hosted at build time, so no runtime request and no layout shift.
 */
export const display = Urbanist({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
})

export const sans = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-sans',
  display: 'swap',
})

/** Tamil strings on the Landlord pages. */
export const tamil = Anek_Tamil({
  subsets: ['tamil'],
  weight: ['400', '500'],
  variable: '--font-tamil',
  display: 'swap',
})

export const fontVars = [display.variable, sans.variable, tamil.variable].join(' ')
