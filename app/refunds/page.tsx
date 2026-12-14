import type { Metadata } from 'next'
import LegalPage from '@/components/legal/LegalPage'
import { BUSINESS } from '@/lib/business'

export const metadata: Metadata = {
  title: 'Refund policy · VirtusQ',
  description: 'How refunds work for VirtusQ subscriptions.',
  alternates: { canonical: 'https://virtusq.com/refunds' },
}

export default function RefundsPage() {
  return (
    <LegalPage
      title="Refund policy"
      intro="VirtusQ subscriptions are sold through the Apple App Store and Google Play, so they process payments and refunds. Here's how to ask for one, and what we'll do to help."
    >
      <h2>Bought on iPhone or iPad</h2>
      <p>Request a refund from Apple at <a href="https://reportaproblem.apple.com" rel="noopener noreferrer" target="_blank">reportaproblem.apple.com</a>. Apple decides refunds under its own policy.</p>

      <h2>Bought on Android</h2>
      <p>Request a refund through Google Play (Play Store, then Profile, Payments &amp; subscriptions, then Budget &amp; history). Google may refund automatically within 48 hours of purchase. After that, Google decides under its own policy.</p>

      <h2>If something went wrong</h2>
      <p>If VirtusQ didn&apos;t work as it should, email <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a> with your account email and what happened. We&apos;ll try to fix it, and if we can&apos;t, we&apos;ll support your refund request with Apple or Google.</p>

      <h2>Cancelling</h2>
      <p>Cancel at any time in your Apple ID or Google Play subscription settings, at least 24 hours before renewal. You keep Elite until the end of the period you&apos;ve paid for. Deleting the app or your account doesn&apos;t cancel the subscription by itself.</p>

      <h2>Your consumer rights</h2>
      <p>Under the Australian Consumer Law, services come with guarantees that can&apos;t be excluded. If there&apos;s a major failure, you&apos;re entitled to a refund or other remedy. This policy doesn&apos;t limit those rights.</p>
    </LegalPage>
  )
}
