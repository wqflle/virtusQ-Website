import type { Metadata } from 'next'
import Link from 'next/link'
import LegalPage from '@/components/legal/LegalPage'
import { BUSINESS } from '@/lib/business'

export const metadata: Metadata = {
  title: 'Contact · Dime',
  description: 'Contact Dime for support, clubs, privacy or account requests.',
  alternates: { canonical: 'https://virtusq.com/contact' },
}

export default function ContactPage() {
  return (
    <LegalPage title="Contact" intro="The fastest way to reach us is email. We aim to reply within 2 business days.">
      <h2>Email</h2>
      <p><a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a></p>
      <p>Include your account email and, for app problems, your phone model and app version.</p>

      <h2>Clubs and coaches</h2>
      <p>Want Dime for your team? Email us with your club name and roughly how many players you have.</p>

      <h2>Privacy and accounts</h2>
      <ul>
        <li>To delete your account, see <Link href="/delete-account">delete your account</Link>.</li>
        <li>For privacy questions or to access your data, email us with &quot;Privacy&quot; in the subject line.</li>
      </ul>

      <h2>Business details</h2>
      <ul>
        <li>Trading name: {BUSINESS.tradingName} (previously VirtusQ)</li>
        <li>Owner (sole trader): {BUSINESS.legalName}</li>
        <li>ABN: {BUSINESS.abn}</li>
        <li>Location: {BUSINESS.location}</li>
      </ul>
    </LegalPage>
  )
}
