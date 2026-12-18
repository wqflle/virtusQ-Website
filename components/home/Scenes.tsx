// Chapter 4: who it's for. Real places, not feature cards.
const SCENES = [
  { src: '/scene-player.webp', alt: 'A player propping his phone on a water bottle to film himself in an empty gym', where: 'After training', who: 'The player', body: 'Stays back ten minutes, films a few reps, goes home knowing what to work on.' },
  { src: '/scene-coach.webp', alt: 'A coach showing three players a result on her phone at courtside', where: 'Courtside', who: 'The coach', body: 'Twelve players, one coach. Dime gives every one of them a second look between drills.' },
  { src: '/scene-squad.webp', alt: 'A club squad huddled together laughing at the end of a session', where: 'Club night', who: 'The club', body: 'One plan, one code, fifteen players. Scores on a leaderboard the squad actually checks.' },
]

export default function Scenes() {
  return (
    <section className="scenes" aria-labelledby="scenes-title">
      <div className="container-max">
        <h2 id="scenes-title" className="h-section">Behind every rep is someone trying to get better.</h2>
        <ul className="scenes-grid">
          {SCENES.map((s) => (
            <li key={s.who}>
              <figure>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={s.src} alt={s.alt} width={900} height={1125} loading="lazy" decoding="async" />
                <figcaption>{s.where}</figcaption>
              </figure>
              <h3>{s.who}</h3>
              <p>{s.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
