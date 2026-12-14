import type { Metadata } from 'next'
import Link from 'next/link'
import LegalPage from '@/components/legal/LegalPage'
import { BUSINESS } from '@/lib/business'

export const metadata: Metadata = {
  title: 'Privacy policy · VirtusQ',
  description: 'How VirtusQ collects, uses, shares and protects your personal information.',
  alternates: { canonical: 'https://virtusq.com/privacy' },
}

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy policy"
      intro={`This policy explains how ${BUSINESS.tradingName} (ABN ${BUSINESS.abn}, "we", "us") handles your personal information when you use the VirtusQ app and this website. We follow the Australian Privacy Principles in the Privacy Act 1988 (Cth).`}
    >
      <h2>The short version</h2>
      <ul>
        <li>We collect what we need to score your reps and run your account.</li>
        <li>Your videos are used to analyse your technique. They are only kept to improve our AI if you turn that on.</li>
        <li>We don&apos;t sell your information, and this website doesn&apos;t use tracking or advertising cookies.</li>
        <li>You can delete your account and data at any time.</li>
      </ul>

      <h2>What we collect</h2>
      <ul>
        <li><strong>Account details:</strong> your name, email address and sign-in provider (Google, Apple or email), or an anonymous guest ID if you use the app without signing in.</li>
        <li><strong>Profile details you choose to give:</strong> username, playing position, experience level and height.</li>
        <li><strong>Videos you upload</strong> and the results we generate from them: scores, body-position data, feedback and drills.</li>
        <li><strong>AI coach messages</strong> you send and the replies.</li>
        <li><strong>Usage and device information:</strong> how many analyses you&apos;ve used, app version, device type, an app-generated device or install ID, and a push-notification token if you allow notifications.</li>
        <li><strong>Purchase information:</strong> your subscription status and history. Payments are handled by Apple or Google. We never see your card details.</li>
        <li><strong>Product analytics:</strong> events such as &quot;analysis completed&quot; or &quot;paywall viewed&quot;, used to understand how the app is used.</li>
        <li><strong>Messages you send us</strong>, for example support emails.</li>
      </ul>
      <p>This website doesn&apos;t ask for personal information and doesn&apos;t use analytics or advertising cookies. See our <Link href="/cookies">cookie policy</Link>.</p>

      <h2>How we use it</h2>
      <ul>
        <li>To analyse your videos, score your technique and give you feedback, drills and progress tracking.</li>
        <li>To run your account, subscriptions, free-analysis limits, leaderboards, clubs and referrals.</li>
        <li>To power the AI coach, using your recent results to answer your questions.</li>
        <li>To send notifications you&apos;ve allowed, such as weekly recaps.</li>
        <li>To keep the service secure, fix problems and improve the app.</li>
        <li>To meet our legal obligations.</li>
      </ul>

      <h2>Your videos and AI training</h2>
      <p>When you upload a clip, it&apos;s sent to our servers, analysed, and the results are saved to your account. In the app you can choose whether to help improve our AI. If you say yes, some clips and their results may be kept to train and test our models. If you say no, your clips aren&apos;t kept for training. You can change this choice in the app at any time.</p>

      <h2>Who we share it with</h2>
      <p>We don&apos;t sell or rent personal information. We share it only with service providers who help us run VirtusQ, and only for that purpose:</p>
      <ul>
        <li>Google Firebase (sign-in)</li>
        <li>Apple and Google (app stores and payments), and RevenueCat (subscription management)</li>
        <li>Railway (servers and database)</li>
        <li>Cloudflare (file storage for clips you allow us to keep)</li>
        <li>Anthropic (powers the AI coach. Your coach messages and recent results are sent to generate replies. Under its API terms, Anthropic doesn&apos;t use this data to train its models.)</li>
        <li>PostHog (product analytics in the app)</li>
        <li>Expo (push notifications)</li>
        <li>Vercel (hosts this website)</li>
      </ul>
      <p>Your username, position and best scores may appear on leaderboards that other users can see. If you join a club, the club owner and members can see your club stats. We may also disclose information if the law requires it.</p>

      <h2>Overseas storage</h2>
      <p>Most of our providers store data outside Australia, mainly in the United States. We choose providers that protect information to a standard similar to the Australian Privacy Principles.</p>

      <h2>Children and teens</h2>
      <p>VirtusQ is for players aged 13 and over. If you&apos;re under 18, please get a parent or guardian&apos;s permission before you use the app or buy a subscription. We don&apos;t knowingly collect information from children under 13. If you think a child under 13 has used VirtusQ, contact us and we&apos;ll delete their information.</p>

      <h2>How long we keep it</h2>
      <p>We keep your information while your account is active. If you delete your account, we delete or de-identify your personal information within a reasonable time, unless we must keep it to meet a legal obligation. Apple, Google and RevenueCat keep their own purchase records under their policies.</p>

      <h2>Security</h2>
      <p>We take reasonable steps to protect your information, including encrypted connections (HTTPS) and access controls. No online service is completely secure. If a data breach is likely to cause you serious harm, we&apos;ll notify you and the Office of the Australian Information Commissioner as the law requires.</p>

      <h2>Your choices and rights</h2>
      <ul>
        <li>Access or correct your information by emailing us.</li>
        <li>Delete your account in the app or through our <Link href="/delete-account">account deletion page</Link>.</li>
        <li>Turn AI-training consent, notifications and analytics on or off in the app or your phone settings.</li>
        <li>If you&apos;re in the EU, UK or California, you also have rights under local law (such as access, deletion, portability and objection). Email us to use them.</li>
      </ul>
      <p>We reply to privacy requests within 30 days.</p>

      <h2>Complaints</h2>
      <p>Email us first at <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a> and we&apos;ll try to fix it. If you&apos;re not satisfied, you can complain to the Office of the Australian Information Commissioner at <a href="https://www.oaic.gov.au" rel="noopener noreferrer" target="_blank">oaic.gov.au</a>.</p>

      <h2>Changes</h2>
      <p>If we change this policy in a way that matters, we&apos;ll update the date above and tell you in the app.</p>
    </LegalPage>
  )
}
