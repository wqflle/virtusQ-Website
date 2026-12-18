'use client'
import { useActiveStep } from './useActiveStep'

// Chapter 3: what using it actually looks like, as a sequence. The phone
// stays put and its screen changes as you read down.
const CHAPTERS = [
  { title: 'Film it', body: 'Prop your phone up side-on or front-on with your whole body in frame. Training, the backyard, the beach.', src: '/screens/dime-2.webp', alt: 'A pass scored 74 with its breakdown' },
  { title: 'Get one fix', body: 'Not a list of twenty. The one change that moves your score most, with a drill for it.', src: '/screens/dime-3.webp', alt: 'The one fix to work on, with a drill' },
  { title: 'Re-test', body: 'Film the same skill after a few sessions. You see the change since last time, so you know it worked.', src: '/screens/dime-4.webp', alt: 'A re-test scoring 86, up 12' },
  { title: 'Find the habit', body: 'Pattern Finder looks across your reps for the thing you keep doing, so you fix the cause, not one bad pass.', src: '/screens/dime-5.webp', alt: 'Pattern Finder showing one habit behind four reps' },
]

export default function StoryChapters() {
  const { active, refs } = useActiveStep(CHAPTERS.length)
  return (
    <section id="how-it-works" className="chap" aria-labelledby="chap-title">
      <div className="container-max chap-grid">
        <div className="chap-copy">
          <h2 id="chap-title" className="h-section">How it works</h2>
          <ol>
            {CHAPTERS.map((c, i) => (
              <li key={c.title} ref={(el) => { refs.current[i] = el }} data-step={i} className={i === active ? 'is-now' : ''}>
                <span className="chap-count">{String(i + 1).padStart(2, '0')}/{String(CHAPTERS.length).padStart(2, '0')}</span>
                <h3>{c.title}</h3>
                <p>{c.body}</p>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className="chap-inline" src={c.src} alt={c.alt} width={600} height={1304} loading="lazy" decoding="async" />
              </li>
            ))}
          </ol>
        </div>
        <div className="chap-stage" aria-hidden="true">
          <div className="chap-phone">
            {CHAPTERS.map((c, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={c.src} src={c.src} alt="" width={600} height={1304} loading="lazy" decoding="async" className={i === active ? 'is-now' : ''} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
