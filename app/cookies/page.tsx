import type { Metadata } from 'next'
import LegalPage from '@/components/legal/LegalPage'
import CookieSettingsButton from '@/components/layout/CookieSettingsButton'

export const metadata: Metadata = {
  title: 'Cookie policy · VirtusQ',
  description: 'What this website stores on your device and why.',
  alternates: { canonical: 'https://virtusq.com/cookies' },
}

export default function CookiesPage() {
  return (
    <LegalPage title="Cookie policy" intro="This website keeps tracking to an absolute minimum.">
      <h2>What we use now</h2>
      <ul>
        <li><strong>Your cookie choice:</strong> a small entry in your browser&apos;s local storage (<code>vq_cookie_consent_v1</code>) that remembers whether you chose &quot;Essential only&quot; or &quot;Allow analytics&quot;, so we don&apos;t ask you every visit. It never leaves your device.</li>
      </ul>
      <p>We don&apos;t use advertising cookies, tracking pixels, or social media embeds that track you. Our hosting provider (Vercel) keeps standard server logs, such as IP address and pages requested, to deliver and protect the site.</p>

      <h2>Analytics</h2>
      <p>The website doesn&apos;t run analytics at the moment. If we add it, it will only load if you choose &quot;Allow analytics&quot;, and we&apos;ll list the provider here first.</p>

      <h2>The app</h2>
      <p>The VirtusQ app doesn&apos;t use browser cookies. How the app handles data is explained in our privacy policy.</p>

      <h2>Change your choice</h2>
      <p>You can change your choice at any time:</p>
      <p><CookieSettingsButton /></p>
      <p>You can also clear site data in your browser settings.</p>
    </LegalPage>
  )
}
