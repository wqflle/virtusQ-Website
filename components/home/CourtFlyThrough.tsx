'use client'
import { useEffect, useRef } from 'react'

const SCREENS = [
  { src: '/screens/dime-2.webp', alt: 'A pass scored 74, with the technique breakdown' },
  { src: '/screens/dime-3.webp', alt: 'The one fix to work on, with a drill' },
  { src: '/screens/dime-4.webp', alt: 'A re-test scoring 86, up 12 since the last rep' },
  { src: '/screens/dime-5.webp', alt: 'Pattern finder showing the habit behind four reps' },
  { src: '/screens/dime-6.webp', alt: 'The AI coach answering a question about a rep' },
  { src: '/screens/dime-1.webp', alt: 'Dime app home screen' },
]

// As you scroll, the page tilts back until it lies flat as a court floor,
// and the app screens stand up on it like boards around a court.
export default function CourtFlyThrough() {
  const wrap = useRef<HTMLElement>(null)
  const stage = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = wrap.current, st = stage.current
    if (!el || !st) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      st.style.setProperty('--p', '0')
      return
    }
    let raf = 0
    const update = () => {
      raf = 0
      const r = el.getBoundingClientRect()
      const run = Math.max(1, r.height - window.innerHeight)
      const p = Math.min(1, Math.max(0, -r.top / run))
      st.style.setProperty('--p', p.toFixed(4))
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <section ref={wrap} className="fly" aria-labelledby="fly-title">
      <div className="fly-sticky">
        <div className="container-max fly-copy">
          <h2 id="fly-title" className="h-section">Every rep you film is scored and kept.</h2>
          <p className="lede" style={{ color: 'var(--text-muted)' }}>
            Your score, your fix, your re-test and the habit behind them, all in one place. Scroll to step onto the court.
          </p>
        </div>
        <div ref={stage} className="fly-stage">
          <div className="fly-court">
            <div className="fly-lines" aria-hidden="true" />
            <ul className="fly-screens">
              {SCREENS.map((s, i) => (
                <li key={s.src} style={{ ['--i' as string]: i }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={s.src} alt={s.alt} width={600} height={1304} loading="lazy" />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
