'use client'
import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import './motion.css'
import './interactions.css'

/**
 * One observer for the whole site.
 *
 * Server components just carry data attributes, so nothing needs wrapping in a
 * client component to animate:
 *
 *   data-reveal            fade and rise on enter
 *   data-reveal="stagger"  same, but children come in one after another
 *   data-reveal="wipe"     clip-path wipe, for figures
 *   data-count             count a number up when it enters view
 *
 * Everything is off under prefers-reduced-motion, and everything is visible
 * without JavaScript because the hidden state is only applied once this mounts.
 */
export function MotionRoot() {
  /* The layout persists across client navigations, so the observers must be
     rebuilt per route or the new page's [data-reveal] elements stay hidden. */
  const pathname = usePathname()

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    document.documentElement.classList.add('motion-ready')
    if (reduce) return

    /* ---------- reveal ---------- */
    const reveal = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return
          const el = e.target as HTMLElement
          el.classList.add('in')
          reveal.unobserve(el)
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
    )
    document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => {
      if (el.dataset.reveal === 'stagger') {
        Array.from(el.children).forEach((c, i) => {
          ;(c as HTMLElement).style.setProperty('--d', `${Math.min(i * 70, 420)}ms`)
        })
      }
      reveal.observe(el)
    })

    /* ---------- count up ---------- */
    const parse = (raw: string) => {
      const m = raw.match(/-?[\d,]*\.?\d+/)
      if (!m) return null
      const num = parseFloat(m[0].replace(/,/g, ''))
      if (Number.isNaN(num)) return null
      return { num, before: raw.slice(0, m.index), after: raw.slice((m.index ?? 0) + m[0].length), raw: m[0] }
    }

    const counters = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return
          const el = e.target as HTMLElement
          counters.unobserve(el)
          const parsed = parse(el.textContent ?? '')
          if (!parsed) return
          const { num, before, after, raw } = parsed
          const decimals = raw.includes('.') ? raw.split('.')[1].length : 0
          const grouped = raw.includes(',')
          const dur = 900
          const t0 = performance.now()
          const tick = (now: number) => {
            const k = Math.min(1, (now - t0) / dur)
            // ease-out cubic: fast first, settles rather than bounces
            const v = num * (1 - Math.pow(1 - k, 3))
            const shown = decimals
              ? v.toFixed(decimals)
              : grouped
                ? Math.round(v).toLocaleString('en-IN')
                : String(Math.round(v))
            el.textContent = before + shown + after
            if (k < 1) requestAnimationFrame(tick)
            else el.textContent = before + raw + after
          }
          el.style.fontVariantNumeric = 'tabular-nums'
          requestAnimationFrame(tick)
        })
      },
      { threshold: 0.6 },
    )
    document.querySelectorAll<HTMLElement>('[data-count]').forEach((el) => counters.observe(el))

    /* ---------- header condense ---------- */
    let ticking = false
    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        document.documentElement.classList.toggle('scrolled', window.scrollY > 24)
        ticking = false
      })
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      reveal.disconnect()
      counters.disconnect()
      window.removeEventListener('scroll', onScroll)
    }
  }, [pathname])

  return null
}
