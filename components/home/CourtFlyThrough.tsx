'use client'
import { useEffect, useRef, useState } from 'react'

const SCREENS = [
  { src: '/screens/dime-2.webp', alt: 'A pass scored 74, with the technique breakdown' },
  { src: '/screens/dime-3.webp', alt: 'The one fix to work on, with a drill' },
  { src: '/screens/dime-4.webp', alt: 'A re-test scoring 86, up 12 since the last rep' },
  { src: '/screens/dime-5.webp', alt: 'Pattern finder showing the habit behind four reps' },
  { src: '/screens/dime-6.webp', alt: 'The AI coach answering a question about a rep' },
  { src: '/screens/dime-1.webp', alt: 'Dime app home screen' },
]

// A regulation court in 3D. Scrolling flies the camera from the TV angle
// down to player height behind the end line, while the app screens stand up
// at the six rotation positions.
export default function CourtFlyThrough() {
  const wrap = useRef<HTMLElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const [mode, setMode] = useState<'loading' | '3d' | 'flat'>('loading')

  useEffect(() => {
    const el = wrap.current, cv = canvas.current
    if (!el || !cv) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let alive = true
    let raf = 0
    let court: import('./court3d').CourtScene | null = null

    const progress = () => {
      if (reduce) return 1
      const r = el.getBoundingClientRect()
      const run = Math.max(1, r.height - window.innerHeight)
      return Math.min(1, Math.max(0, -r.top / run))
    }
    const draw = () => {
      raf = 0
      if (!court) return
      court.setProgress(progress())
      court.render()
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(draw) }
    const onResize = () => { court?.resize(); onScroll() }

    // Load three.js only when the section is close to the screen.
    const io = new IntersectionObserver(async ([e]) => {
      if (!e.isIntersecting || court || !alive) return
      io.disconnect()
      try {
        const { createCourt } = await import('./court3d')
        const c = await createCourt(cv, () => {})
        if (!alive) { c?.dispose(); return }
        if (!c) { setMode('flat'); return }
        court = c
        setMode('3d')
        onResize()
      } catch {
        setMode('flat')
      }
    }, { rootMargin: '600px 0px' })
    io.observe(el)

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize)
    return () => {
      alive = false
      io.disconnect()
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
      court?.dispose()
    }
  }, [])

  return (
    <section ref={wrap} className={`fly is-${mode}`} aria-labelledby="fly-title">
      <div className="fly-sticky">
        <canvas ref={canvas} className="fly-canvas" aria-hidden="true" />
        <div className="container-max fly-copy">
          <h2 id="fly-title" className="h-section">Every rep you film is scored and kept.</h2>
          <p className="lede">
            Your score, your fix, your re-test and the habit behind them. Scroll to step onto the court.
          </p>
        </div>
        {mode === 'flat' && (
          <ul className="fly-flat">
            {SCREENS.map((s) => (
              <li key={s.src}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={s.src} alt={s.alt} width={600} height={1304} loading="lazy" />
              </li>
            ))}
          </ul>
        )}
        {mode !== 'flat' && (
          <ul className="sr-only">
            {SCREENS.map((s) => <li key={s.src}>{s.alt}</li>)}
          </ul>
        )}
      </div>
    </section>
  )
}
