import Link from 'next/link'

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
          <Link href="/#pricing" className="btn-line">See pricing</Link>
        </div>
      </div>
    </section>
  )
}

const PLANS = [
  {
    name: 'Free',
    price: '$0',
    note: 'No card needed',
    points: ['3 analyses to start, then 1 a day', 'Score out of 100 and your one fix', 'Score change on every re-test', '3 AI coach messages'],
    cta: { label: 'Get the app', href: '/download', style: 'btn-line' },
  },
  {
    name: 'Elite',
    price: 'In the app',
    note: 'Monthly or yearly, in your local currency',
    points: ['Unlimited analyses', 'Unlimited AI coach on your own clips', 'Pattern Finder and matched drills', 'Progress history, weekly recaps'],
    cta: { label: 'Start Elite', href: '/download', style: 'btn-zone' },
    featured: true,
  },
  {
    name: 'Club',
    price: '$200',
    note: 'A month, up to 15 players',
    points: ['Elite for every player', 'Players join with your club code', 'Coach dashboard and leaderboard', 'Add or remove players any time'],
    cta: { label: 'Start a club', href: '/download', style: 'btn-line' },
  },
]

export function Pricing() {
  return (
    <section id="pricing" className="pricing" aria-labelledby="pricing-title">
      <div className="container-max">
        <h2 id="pricing-title" className="h-section">Pricing</h2>
        <ul className="plans">
          {PLANS.map((p) => (
            <li key={p.name} className={p.featured ? 'plan is-featured' : 'plan'}>
              <h3>{p.name}</h3>
              <p className="plan-price">{p.price}</p>
              <p className="plan-note">{p.note}</p>
              <ul>
                {p.points.map((x) => <li key={x}>{x}</li>)}
              </ul>
              <Link href={p.cta.href} className={p.cta.style}>{p.cta.label}</Link>
            </li>
          ))}
        </ul>
        <p className="plans-fine">
          Subscriptions are billed by the App Store or Google Play and you can cancel any time in your
          store settings. See the <Link href="/refunds">refund policy</Link>.
        </p>
      </div>
    </section>
  )
}

const FAQ = [
  ['What kind of video works best?', 'A short clip, 5 to 30 seconds, of one skill. Film side-on or front-on in good light with your whole body in frame.'],
  ['How accurate is it?', 'The score comes from tracking your body in the clip, so a steady, well-lit clip with your whole body in view gives the most reliable result. It’s a training aid, not a replacement for your coach.'],
  ['Which phones does it work on?', 'iPhone now. Android is coming soon.'],
  ['How does the Club plan work?', 'The coach buys Club in the app and shares the club code. Each player enters the code in the app and gets Elite, up to 15 players.'],
  ['Do you keep my videos?', 'Clips are sent to our servers to be analysed and your results are saved to your account. Clips are only kept to improve the AI if you turn that on. You can delete your account and data at any time.'],
]

export function Faq() {
  return (
    <section className="faq" aria-labelledby="faq-title">
      <div className="container-max faq-inner">
        <h2 id="faq-title" className="h-section">Questions</h2>
        <div>
          {FAQ.map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
