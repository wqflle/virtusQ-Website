import Link from 'next/link'
import { BUSINESS } from '@/lib/business'

export default function LegalPage({
  title,
  intro,
  children,
}: {
  title: string
  intro?: string
  children: React.ReactNode
}) {
  return (
    <div className="container-max legal" style={{ paddingTop: '8rem', paddingBottom: '6rem', maxWidth: '760px' }}>
      <p className="legal-meta">Last updated {BUSINESS.legalUpdated}</p>
      <h1 className="legal-title">{title}</h1>
      {intro && <p className="legal-intro">{intro}</p>}
      <div className="legal-body">{children}</div>
      <p className="legal-meta" style={{ marginTop: '3rem' }}>
        Questions? Email <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a> or see our{' '}
        <Link href="/contact">contact page</Link>.
      </p>
    </div>
  )
}
