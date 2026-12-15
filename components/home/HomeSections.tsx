import Link from 'next/link'

const STEPS = [
  {
    title: 'Film one rep',
    body: 'Prop your phone up side-on or front-on, full body in frame. A pass or a set, from training or your backyard.',
  },
  {
    title: 'Get your score and your fix',
    body: 'You get a score out of 100, how your posture and control rated, and the one fix to work on, with a drill.',
  },
  {
    title: 'Re-test',
    body: 'Film the same skill again after a few sessions. Dime shows the change since your last rep, so you know the fix worked.',
  },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="how court-line-top" aria-labelledby="how-title">
      <div className="container-max">
        <h2 id="how-title" className="h-section">How it works</h2>
        <ol className="how-steps">
          {STEPS.map((s, i) => (
            <li key={s.title}>
              <span className="how-num" aria-hidden="true">{i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export function Clubs() {
  return (
    <section id="clubs" className="clubs" aria-labelledby="clubs-title">
      <div className="container-max clubs-grid">
        <div>
          <h2 id="clubs-title" className="h-section">One plan for the whole squad.</h2>
          <p className="lede">
            The Club plan gives up to 15 players everything in Elite. You buy it once in the app, share your club
            code, and each player enters it to join.
          </p>
          <div className="court-hero-ctas">
            <Link href="/download" className="btn-zone">Start a club</Link>
            <Link href="/contact" className="btn-ink">Talk to us</Link>
          </div>
        </div>
        <dl className="clubs-facts">
          <div>
            <dt>Price</dt>
            <dd><strong>$200</strong> a month, in the app. Local price may vary.</dd>
          </div>
          <div>
            <dt>Players</dt>
            <dd><strong>15</strong> on one subscription, each with their own scores and history.</dd>
          </div>
          <div>
            <dt>Joining</dt>
            <dd>Players enter your <strong>club code</strong> in the app. No forms, no invoices.</dd>
          </div>
        </dl>
      </div>
    </section>
  )
}

export function FinalCall() {
  return (
    <section className="final" aria-labelledby="final-title">
      <div className="container-max final-inner">
        <h2 id="final-title" className="h-display">Your next rep is the first data point.</h2>
        <div className="court-hero-ctas">
          <Link href="/download" className="btn-zone">Download Dime</Link>
          <Link href="/pricing" className="btn-line">See pricing</Link>
        </div>
      </div>
    </section>
  )
}
