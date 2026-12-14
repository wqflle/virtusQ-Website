import type { Metadata } from 'next'
import Link from 'next/link'
import LegalPage from '@/components/legal/LegalPage'
import { BUSINESS } from '@/lib/business'

export const metadata: Metadata = {
  title: 'Delete your account · VirtusQ',
  description: 'How to delete your VirtusQ account and data.',
  alternates: { canonical: 'https://virtusq.com/delete-account' },
}

export default function DeleteAccountPage() {
  return (
    <LegalPage title="Delete your account" intro="You can delete your VirtusQ account and its data at any time.">
      <h2>In the app (fastest)</h2>
      <ol>
        <li>Open VirtusQ and go to your Profile.</li>
        <li>Open Settings, then Privacy.</li>
        <li>Tap &quot;Delete account permanently&quot; and confirm.</li>
      </ol>

      <h2>By email</h2>
      <p>If you can&apos;t get into the app, email <a href={`mailto:${BUSINESS.email}?subject=Delete%20my%20account`}>{BUSINESS.email}</a> from your account&apos;s email address with the subject &quot;Delete my account&quot;. We&apos;ll confirm within 7 days.</p>

      <h2>What gets deleted</h2>
      <ul>
        <li>Your account, profile and username</li>
        <li>Your videos, scores, analysis history and AI coach messages</li>
        <li>Your leaderboard entries, club membership and referral codes</li>
      </ul>
      <p>Some records may be kept where the law requires, such as purchase records held by Apple, Google and RevenueCat. Clips you allowed us to use for AI training are deleted as well. See our <Link href="/privacy">privacy policy</Link>.</p>

      <h2>Cancel your subscription first</h2>
      <p>Deleting your account doesn&apos;t cancel an Elite subscription. Cancel it in your Apple ID or Google Play subscription settings so you&apos;re not charged again.</p>
    </LegalPage>
  )
}
