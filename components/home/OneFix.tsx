'use client'
import { useEffect, useRef, useState } from 'react'

// Real cues from Dime's fix library. All of them are good advice; the
// point is that you only get the one that matters for your rep.
const CUES = [
  'Get your hips lower.',
  'Thumbs together, arms straight.',
  'Keep your wrists level.',
  'Move your feet first.',
  'Keep your shoulders square.',
  'No swing, no scoop.',
  'Widen your base.',
  'Take the ball higher.',
  'Hands up before the ball arrives.',
  'Stop before you release.',
  'Load your legs, then drive.',
  'Same toss, every time.',
]
const KEEP = 3 // "Move your feet first."

type Particle = { x: number; y: number; vx: number; vy: number; delay: number; life: number }

export default function OneFix() {
  const box = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const items = useRef<(HTMLLIElement | null)[]>([])
  const [done, setDone] = useState(false)
  const [cleared, setCleared] = useState(false)

  useEffect(() => {
    const root = box.current, cv = canvas.current
    if (!root || !cv) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf = 0
    let fired = false

    const settle = () => setCleared(true)

    const burst = () => {
      if (fired) return
      fired = true
      if (reduce) { setDone(true); setCleared(true); return }

      const dpr = Math.min(2, window.devicePixelRatio || 1)
      const rb = root.getBoundingClientRect()
      cv.width = Math.round(rb.width * dpr)
      cv.height = Math.round(rb.height * dpr)
      const ctx = cv.getContext('2d')!
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      // Rasterise each line exactly where it sits, then turn its pixels into particles.
      const parts: Particle[] = []
      const scratch = document.createElement('canvas')
      const sctx = scratch.getContext('2d', { willReadFrequently: true })!
      let color = '#101114'
      items.current.forEach((li, i) => {
        if (!li || i === KEEP) return
        const r = li.getBoundingClientRect()
        const cs = getComputedStyle(li)
        color = cs.color
        scratch.width = Math.ceil(r.width); scratch.height = Math.ceil(r.height)
        sctx.clearRect(0, 0, scratch.width, scratch.height)
        // Canvas font shorthand can't take a % width, so set it separately.
        sctx.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`
        ;(sctx as CanvasRenderingContext2D & { fontStretch?: string }).fontStretch = 'semi-expanded'
        sctx.textBaseline = 'middle'
        sctx.fillStyle = '#000'
        sctx.fillText(li.textContent || '', 0, scratch.height / 2)
        const data = sctx.getImageData(0, 0, scratch.width, scratch.height).data
        // Cap the particle count so the break-up holds 24 fps on slow phones.
        const step = window.innerWidth < 600 ? 4 : 3 // ~3-12k particles
        const ox = r.left - rb.left, oy = r.top - rb.top
        for (let y = 0; y < scratch.height; y += step) {
          for (let x = 0; x < scratch.width; x += step) {
            if (data[(y * scratch.width + x) * 4 + 3] > 120) {
              parts.push({
                x: ox + x, y: oy + y,
                vx: 0.6 + Math.random() * 2.2,
                vy: -0.4 - Math.random() * 1.4,
                // Each line goes left to right, lines one after another.
                delay: i * 70 + (x / scratch.width) * 420 + Math.random() * 80,
                life: 1,
              })
            }
          }
        }
      })
      // Hold the wall's height so the page doesn't jump when the lines go.
      root.style.minHeight = `${rb.height}px`
      setDone(true) // hides the DOM lines; the particles take their place

      const start = performance.now()
      let prevT = start, slowFrames = 0
      const tick = (now: number) => {
        const t = now - start
        ctx.clearRect(0, 0, rb.width, rb.height)
        ctx.fillStyle = color
        // Group particles into 6 brightness buckets and fill each bucket as
        // one path: a few draw calls per frame instead of tens of thousands.
        const buckets: Path2D[] = Array.from({ length: 6 }, () => new Path2D())
        let alive = 0
        for (const p of parts) {
          if (t < p.delay) { buckets[5].rect(p.x, p.y, 2.2, 2.2); alive++; continue }
          p.vx += (Math.random() - 0.3) * 0.25
          p.vy -= 0.04
          p.x += p.vx; p.y += p.vy
          p.life -= 0.018
          if (p.life <= 0) continue
          alive++
          const sz = 2.2 * p.life + 0.6
          buckets[Math.min(5, Math.floor(p.life * 6))].rect(p.x, p.y, sz, sz)
        }
        for (let b = 0; b < 6; b++) { ctx.globalAlpha = (b + 1) / 6; ctx.fill(buckets[b]) }
        ctx.globalAlpha = 1
        // Too slow for smooth motion: finish now instead of stuttering.
        if (now - prevT > 1000 / 24 && t > 300) { slowFrames++ } else { slowFrames = 0 }
        prevT = now
        if (slowFrames > 6) { ctx.clearRect(0, 0, rb.width, rb.height); settle(); return }
        if (alive) raf = requestAnimationFrame(tick)
        else { ctx.clearRect(0, 0, rb.width, rb.height); settle() }
      }
      raf = requestAnimationFrame(tick)
    }

    // Let people read the whole list for a beat, then break it apart.
    let timer: ReturnType<typeof setTimeout> | undefined
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && e.intersectionRatio > 0.7) { if (!timer) timer = setTimeout(burst, 1100) }
      else if (!fired) { clearTimeout(timer); timer = undefined }
    }, { threshold: [0, 0.7, 0.9] })
    io.observe(root)
    return () => { io.disconnect(); clearTimeout(timer); cancelAnimationFrame(raf) }
  }, [])

  return (
    <section className="onefix" aria-labelledby="onefix-title">
      <div className="container-max">
        <h2 id="onefix-title" className="h-section">One fix. Not twenty.</h2>
        <p className="lede onefix-lede">
          Most feedback is a list. Dime looks across all your reps, finds the fault that keeps coming
          back, and gives you that one thing with a drill for it.
        </p>
        <div ref={box} className={`onefix-wall${done ? ' is-done' : ''}${cleared ? ' is-cleared' : ''}`}>
          <canvas ref={canvas} className="onefix-canvas" aria-hidden="true" />
          <ul>
            {CUES.map((c, i) => (
              <li key={c} ref={(el) => { items.current[i] = el }} className={i === KEEP ? 'keep' : undefined}>
                {c}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
