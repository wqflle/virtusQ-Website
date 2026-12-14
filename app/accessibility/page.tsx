import type { Metadata } from 'next'
import LegalPage from '@/components/legal/LegalPage'
import { BUSINESS } from '@/lib/business'

export const metadata: Metadata = {
  title: 'Accessibility · VirtusQ',
  description: 'Our commitment to making VirtusQ usable for everyone.',
  alternates: { canonical: 'https://virtusq.com/accessibility' },
}

export default function AccessibilityPage() {
  return (
    <LegalPage title="Accessibility" intro="We want everyone to be able to use VirtusQ. We aim to meet the Web Content Accessibility Guidelines (WCAG) 2.2 at level AA.">
      <h2>What we&apos;ve done</h2>
      <ul>
        <li>Text and buttons meet contrast guidelines against our dark background.</li>
        <li>You can use the whole site with a keyboard, and there&apos;s a visible focus outline and a &quot;skip to content&quot; link.</li>
        <li>Images have text descriptions. Decorative images are hidden from screen readers.</li>
        <li>Animations are reduced if your device is set to reduce motion.</li>
        <li>Buttons and links have clear labels.</li>
      </ul>

      <h2>Known limitations</h2>
      <ul>
        <li>Some animated diagrams on the site are illustrations. The same information is in the text around them.</li>
        <li>We&apos;re still improving screen-reader support in parts of the app.</li>
      </ul>

      <h2>Tell us</h2>
      <p>If something is hard to use, email <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a>. Tell us the page and what happened, and we aim to reply within 5 business days.</p>
    </LegalPage>
  )
}
