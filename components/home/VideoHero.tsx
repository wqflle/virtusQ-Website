'use client'
import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'

// Hero: a short, silent loop of a serve receive (made from Higgsfield
// keyframes), with Dime's read of the rep laid over it. A video costs the
// browser almost nothing to play, unlike a live simulation.
export default function VideoHero() {
  const video = useRef<HTMLVideoElement>(null)
  const [reduce, setReduce] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const apply = () => {
      setReduce(mq.matches)
      const v = video.current
      if (!v) return
      if (mq.matches) v.pause()
      else v.play().catch(() => { /* autoplay blocked: the poster stays */ })
    }
    apply()
    mq.addEventListener('change', apply)
    // Don't decode video frames while the hero is off screen.
    const io = new IntersectionObserver(([e]) => {
      const v = video.current
      if (!v || mq.matches) return
      if (e.isIntersecting) v.play().catch(() => {})
      else v.pause()
    })
    if (video.current) io.observe(video.current)
    return () => { mq.removeEventListener('change', apply); io.disconnect() }
  }, [])

  return (
    <section className="vhero" aria-labelledby="hero-title">
      <video
        ref={video}
        className="vhero-video"
        src="/hero.mp4"
        poster="/hero.jpg"
        muted
        loop
        playsInline
        autoPlay={!reduce}
        preload="metadata"
        aria-hidden="true"
      />
      <div className="vhero-shade" aria-hidden="true" />

      {/* The phone's viewfinder: the story starts with someone filming a rep */}
      <div className="vhero-finder" aria-hidden="true">
        <span className="vf-c vf-tl" /><span className="vf-c vf-tr" /><span className="vf-c vf-bl" /><span className="vf-c vf-br" />
        <span className="vf-rec"><i />Rec</span>
        <span className="vf-meta">Rep 14 · Passing</span>
      </div>

      <div className="container-max vhero-copy">
        <h1 id="hero-title" className="h-display">Film a rep. Dime sees the rest.</h1>
        <p className="lede">
          Point your phone at a pass or a set. Dime tracks 17 points on your body, scores the rep
          out of 100 and tells you the one thing to fix next.
        </p>
        <div className="court-hero-ctas">
          <Link href="/download" className="btn-zone">Download Dime</Link>
          <Link href="/#clubs" className="btn-line">For clubs</Link>
        </div>
      </div>

      {/* What Dime would tell this player, shown like the app's result card */}
      <aside className="vhero-read" aria-label="Example result from Dime">
        <p className="vhero-score">86</p>
        <p className="vhero-label">Serve receive, solid</p>
        <p className="vhero-fix"><span>Fix</span> Hands together sooner</p>
      </aside>
    </section>
  )
}
