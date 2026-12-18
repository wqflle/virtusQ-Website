'use client'
import { useActiveStep } from './useActiveStep'

// Chapter 1 of the story: one rep, read joint by joint. Each block of copy
// lights up one point on the player; the last one is the fix.
const POINTS = [
  { x: 78, y: 53, label: 'Platform', score: 81, title: 'The platform is solid.', body: 'Arms locked, thumbs level, a flat surface for the ball. Dime checks the angle at contact.' },
  { x: 54, y: 66, label: 'Knees', score: 77, title: 'Knees are loaded.', body: 'Low enough to absorb a hard serve. It measures the bend against your height, so it works for any player.' },
  { x: 42, y: 38, label: 'Posture', score: 74, title: 'Chest is a touch high.', body: 'Shoulders over the knees keeps the ball in front of you. Small thing. Not the main thing.' },
  { x: 32, y: 90, label: 'Feet', score: 58, title: 'The feet were still.', body: 'The ball came to her instead of her going to the ball. That’s the one fix: move your feet first.', fix: true },
]

export default function RepBreakdown() {
  const { active, refs } = useActiveStep(POINTS.length)
  return (
    <section className="rep" aria-labelledby="rep-title">
      <div className="container-max rep-grid">
        <div className="rep-stage">
          <figure className="rep-figure">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/rep.webp" alt="A player in a low passing stance, side on, with the ball arriving at her forearms" width={1100} height={1375} loading="lazy" decoding="async" />
            <svg className="rep-lines" viewBox="0 0 100 125" preserveAspectRatio="none" aria-hidden="true">
              {POINTS.map((p, i) => (
                <circle key={p.label} cx={p.x} cy={p.y * 1.25} r={i === active ? 1.6 : 1} className={i <= active ? (p.fix && i === active ? 'pt is-fix' : 'pt is-on') : 'pt'} />
              ))}
            </svg>
            {POINTS.map((p, i) => (
              <span
                key={p.label}
                className={`rep-tag${i <= active ? ' is-on' : ''}${i === active ? ' is-now' : ''}${p.fix ? ' is-fix' : ''}`}
                style={{ left: `${p.x}%`, top: `${p.y}%` }}
                aria-hidden="true"
              >
                {p.label} <b>{p.score}</b>
              </span>
            ))}
          </figure>
        </div>
        <div className="rep-copy">
          <h2 id="rep-title" className="h-section rep-intro">One rep.<br />Read joint by joint.</h2>
          {POINTS.map((p, i) => (
            <div key={p.label} ref={(el) => { refs.current[i] = el }} data-step={i} className={`rep-step${i === active ? ' is-now' : ''}`}>
              <p className="rep-step-score">{p.label} <span>{p.score}</span></p>
              <h3>{p.title}</h3>
              <p>{p.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
