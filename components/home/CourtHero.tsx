'use client'
import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { createFluid } from './fluid'
import { drawCourtLayer, drawDimeLayer } from './courtArt'

export default function CourtHero() {
  const sectionRef = useRef<HTMLElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    const canvas = canvasRef.current
    if (!section || !canvas) return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const dpr = Math.min(1.5, window.devicePixelRatio || 1)
    const top = document.createElement('canvas')
    const bottom = document.createElement('canvas')

    const paintLayers = () => {
      const w = section.clientWidth, h = section.clientHeight
      canvas.width = top.width = bottom.width = Math.round(w * dpr)
      canvas.height = top.height = bottom.height = Math.round(h * dpr)
      const t = top.getContext('2d')!, b = bottom.getContext('2d')!
      t.setTransform(dpr, 0, 0, dpr, 0, 0); b.setTransform(dpr, 0, 0, dpr, 0, 0)
      drawCourtLayer(t, w, h)
      drawDimeLayer(b, w, h)
    }

    let fluid = reduce ? null : createFluid(canvas)
    let raf = 0
    let alive = true

    // No WebGL2 / float targets, or reduced motion: draw a still frame that
    // shows both layers, split down the player.
    const drawStill = () => {
      const ctx = canvas.getContext('2d')
      if (!ctx) return
      ctx.drawImage(top, 0, 0)
      ctx.save()
      ctx.beginPath()
      ctx.rect(canvas.width * 0.62, 0, canvas.width, canvas.height)
      ctx.clip()
      ctx.drawImage(bottom, 0, 0)
      ctx.restore()
    }

    let ready = false
    let slow = false
    const startLoop = () => {
      if (!fluid || !ready || raf || slow) return
      let last = performance.now()
      // Keep the effect at 24 fps or better: watch the frame time and cut
      // quality step by step; if even the cheapest setting is too slow,
      // stop simulating and leave the last frame on screen.
      let avg = 16, n = 0
      const loop = (now: number) => {
        if (!alive || !fluid) return
        const dt = now - last
        intro(now)
        applyInput()
        fluid.frame(dt / 1000)
        last = now
        // Nothing moving for 5 s: the liquid has settled, so stop drawing
        // until the next pointer move.
        if (now - lastInput > 5000 && now > introStart + 5000) { raf = 0; return }
        if (document.visibilityState === 'visible' && dt < 500) {
          avg = avg * 0.92 + dt * 0.08
          if (++n > 45 && avg > 1000 / 30) {
            n = 0
            if (!fluid.degrade() && avg > 1000 / 24) { cancelAnimationFrame(raf); raf = 0; slow = true; return }
          }
        }
        raf = requestAnimationFrame(loop)
      }
      raf = requestAnimationFrame(loop)
    }

    const setup = async () => {
      try { await document.fonts.ready } catch { /* fonts optional */ }
      if (!alive) return
      paintLayers()
      if (!fluid) { drawStill(); return }
      fluid.resize()
      fluid.setLayers(top, bottom)
      ready = true
      introStart = performance.now() + 400
      startLoop()
    }

    // One short sweep on load, so people see there is something underneath.
    let introStart = Infinity
    let introPrev: [number, number] | null = null
    const intro = (now: number) => {
      const t = (now - introStart) / 1500
      if (t < 0 || t > 1 || !fluid) return
      const w = canvas.width, h = canvas.height
      const wide = w / dpr >= 900
      const x = (wide ? 0.62 : 0.15) + (wide ? 0.26 : 0.7) * t
      const y = (wide ? 0.45 : 0.22) + 0.1 * Math.sin(t * Math.PI * 2)
      const px: [number, number] = [x * w, (1 - y) * h]
      if (introPrev) fluid.splat(x, y, px[0] - introPrev[0], -(px[1] - introPrev[1]))
      introPrev = px
    }

    // Pointer input is collected and applied once per frame. A gaming mouse
    // can send 1000 moves a second; splatting on every one queued thousands
    // of GPU passes a second and forced a layout read each time.
    let prev: [number, number] | null = null
    let pending: [number, number] | null = null
    let rect = canvas.getBoundingClientRect()
    let lastInput = performance.now()
    const onMove = (e: PointerEvent) => {
      if (!fluid) return
      pending = [(e.clientX - rect.left) * dpr, (e.clientY - rect.top) * dpr]
      lastInput = performance.now()
      if (!raf) startLoop()
    }
    const applyInput = () => {
      if (!fluid || !pending) return
      const [x, y] = pending
      pending = null
      if (prev) {
        const dx = x - prev[0], dy = y - prev[1]
        if (dx * dx + dy * dy > 1) fluid.splat(x / canvas.width, 1 - y / canvas.height, dx, -dy)
      }
      prev = [x, y]
    }
    const onScrollRect = () => { rect = canvas.getBoundingClientRect() }
    const onLeave = () => { prev = null }

    let resizeTimer: ReturnType<typeof setTimeout> | undefined
    const onResize = () => {
      clearTimeout(resizeTimer)
      resizeTimer = setTimeout(() => {
        paintLayers()
        rect = canvas.getBoundingClientRect()
        if (fluid) { fluid.resize(); fluid.setLayers(top, bottom) } else drawStill()
      }, 150)
    }

    // Pause the simulation while the hero is off screen.
    const io = new IntersectionObserver(([entry]) => {
      if (!fluid) return
      if (!entry.isIntersecting) { cancelAnimationFrame(raf); raf = 0 }
      else startLoop()
    })

    setup()
    io.observe(section)
    section.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('scroll', onScrollRect, { passive: true })
    section.addEventListener('pointerleave', onLeave)
    window.addEventListener('resize', onResize)
    return () => {
      alive = false
      cancelAnimationFrame(raf)
      io.disconnect()
      section.removeEventListener('pointermove', onMove)
      window.removeEventListener('scroll', onScrollRect)
      section.removeEventListener('pointerleave', onLeave)
      window.removeEventListener('resize', onResize)
      fluid?.destroy(); fluid = null
    }
  }, [])

  return (
    <section ref={sectionRef} className="court-hero" aria-labelledby="hero-title">
      <canvas ref={canvasRef} className="court-hero-canvas" aria-hidden="true" />
      <div className="container-max court-hero-copy">
        <h1 id="hero-title" className="h-display" style={{ color: 'var(--chalk)' }}>Film a rep. Dime sees the rest.</h1>
        <p className="lede" style={{ color: 'var(--text-muted)' }}>
          Point your phone at a pass or a set. Dime tracks 17 points on your body, scores the rep
          out of 100 and tells you the one thing to fix next.
        </p>
        <div className="court-hero-ctas">
          <Link href="/download" className="btn-zone">Download Dime</Link>
          <Link href="/#clubs" className="btn-line">For clubs</Link>
        </div>
        <p className="hint"><i aria-hidden="true" />Stir the court to see what Dime sees.</p>
      </div>
    </section>
  )
}
