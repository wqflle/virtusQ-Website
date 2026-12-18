import type { Metadata } from 'next'

const APP_STORE_URL = 'https://apps.apple.com/au/app/virtusq/id6761644948'

export const metadata: Metadata = {
  title: 'Download',
  description: 'Get Dime on iPhone. Film a pass or a set, get a score out of 100 and the one fix that matters. Free to start.',
}

export default function DownloadPage() {
  return (
    <section className="dl" aria-labelledby="dl-title">
      <div className="container-max dl-inner">
        <div>
          <h1 id="dl-title" className="h-display">Get Dime.</h1>
          <p className="lede">Free to start: 3 analyses, then 1 a day. Upgrade to Elite in the app whenever you want more.</p>
          <div className="court-hero-ctas">
            <a href={APP_STORE_URL} className="btn-zone" rel="noopener">Download on the App Store</a>
          </div>
          <p className="dl-note">Android is coming soon.</p>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="dl-phone" src="/screens/dime-2.webp" alt="Dime showing a pass scored 74 with its breakdown" width={600} height={1304} />
      </div>
    </section>
  )
}
