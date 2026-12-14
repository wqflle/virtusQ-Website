import type { Metadata } from 'next'
import Link from 'next/link'
import LegalPage from '@/components/legal/LegalPage'
import { BUSINESS } from '@/lib/business'

export const metadata: Metadata = {
  title: 'Terms of use · VirtusQ',
  description: 'The terms for using the VirtusQ app and website.',
  alternates: { canonical: 'https://virtusq.com/terms' },
}

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of use"
      intro={`These terms apply when you use the VirtusQ app or website, which are provided by ${BUSINESS.legalName} (ABN ${BUSINESS.abn}). By using VirtusQ, you agree to them.`}
    >
      <h2>Who can use VirtusQ</h2>
      <p>You must be 13 or older. If you&apos;re under 18, you need permission from a parent or guardian, and they should read these terms with you. A parent or guardian must agree to any purchase made by someone under 18.</p>

      <h2>Your account</h2>
      <p>Keep your sign-in details safe, and tell us if you think someone else is using your account. You&apos;re responsible for what happens on your account.</p>

      <h2>Your videos</h2>
      <ul>
        <li>You keep ownership of the videos you upload.</li>
        <li>You give us permission to store and process them to provide the service. If you&apos;ve turned on &quot;help improve the AI&quot;, you also give us permission to use them to improve our models, as explained in our <Link href="/privacy">privacy policy</Link>.</li>
        <li>Only upload videos of yourself, or of people who have agreed to it. Get a parent&apos;s permission before filming anyone under 18.</li>
        <li>Don&apos;t upload anything unlawful, offensive, or that infringes someone else&apos;s rights.</li>
      </ul>

      <h2>About the AI feedback</h2>
      <p>Scores, feedback, drills and AI coach replies are generated automatically. They&apos;re a training aid and can be wrong. They aren&apos;t professional coaching, medical or physiotherapy advice. Train within your ability, warm up properly, and stop and see a health professional if something hurts. Results depend on the clip quality and how consistently you train, and we can&apos;t promise any particular improvement.</p>

      <h2>Subscriptions and free trials</h2>
      <ul>
        <li>Elite is a paid subscription bought through the Apple App Store or Google Play. The price is shown in the app before you pay and may vary by country.</li>
        <li>Subscriptions renew automatically until you cancel. Cancel at least 24 hours before the renewal date in your Apple ID or Google Play subscription settings. Deleting the app doesn&apos;t cancel your subscription.</li>
        <li>If you start a free trial, it turns into a paid subscription when it ends unless you cancel before then.</li>
        <li>Refunds are covered in our <Link href="/refunds">refund policy</Link>.</li>
      </ul>

      <h2>Fair use</h2>
      <p>Don&apos;t misuse VirtusQ. That includes reverse-engineering it, getting around usage limits, scraping data, using bots, or interfering with other users. We may suspend or close accounts that break these terms.</p>

      <h2>Leaderboards and clubs</h2>
      <p>Choose a username that isn&apos;t offensive and doesn&apos;t impersonate anyone. We may remove usernames or entries that break these terms.</p>

      <h2>Our content</h2>
      <p>The app, website, branding, drills and software belong to us. You may use them only to use VirtusQ for your own training.</p>

      <h2>Your rights under Australian Consumer Law</h2>
      <p>Nothing in these terms excludes, restricts or changes any rights or remedies you have under the Australian Consumer Law or other laws that can&apos;t be excluded. Subject to those rights, and to the extent the law allows, we aren&apos;t liable for indirect or consequential loss, and our total liability to you is limited to resupplying the service or the amount you paid us in the 12 months before the claim.</p>

      <h2>Changes and ending</h2>
      <p>We may update these terms. If a change matters, we&apos;ll tell you in the app before it applies. You can stop using VirtusQ and delete your account at any time.</p>

      <h2>Governing law</h2>
      <p>These terms are governed by the laws of the Australian Capital Territory, Australia.</p>
    </LegalPage>
  )
}
