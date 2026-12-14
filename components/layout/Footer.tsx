import Link from 'next/link'
import { BUSINESS } from '@/lib/business'
import CookieSettingsButton from './CookieSettingsButton'

const LINKS = {
  Product: [
    { label: 'Features', href: '/features' },
    { label: 'Download', href: '/download' },
    { label: 'Pricing', href: '/pricing' },
    { label: 'How it works', href: '/#how-it-works' },
  ],
  Company: [
    { label: 'Contact', href: '/contact' },
    { label: 'Accessibility', href: '/accessibility' },
    { label: 'Delete your account', href: '/delete-account' },
  ],
  Legal: [
    { label: 'Privacy policy', href: '/privacy' },
    { label: 'Terms of use', href: '/terms' },
    { label: 'Refund policy', href: '/refunds' },
    { label: 'Cookie policy', href: '/cookies' },
  ],
}

export default function Footer() {
  return (
    <footer style={{ borderTop: '1px solid rgba(255,255,255,0.08)', background: 'var(--void)' }}>
      <div className="container-max py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-14">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2.5 mb-5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/dime-icon.png" alt="" width={30} height={30} style={{ borderRadius: '6px' }} />
              <span className="font-black text-[17px] tracking-tight text-white" style={{ letterSpacing: '-0.02em' }}>
                DIME
              </span>
            </div>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)', maxWidth: '220px' }}>
              AI feedback on your volleyball passing and setting.
            </p>
          </div>

          {Object.entries(LINKS).map(([category, items]) => (
            <nav key={category} aria-label={category}>
              <h2 className="text-[11px] font-mono font-bold tracking-[0.18em] uppercase mb-5" style={{ color: 'var(--text-subtle)' }}>
                {category}
              </h2>
              <ul className="space-y-3.5">
                {items.map((item) => (
                  <li key={item.label}>
                    <Link href={item.href} className="footer-link text-sm">
                      {item.label}
                    </Link>
                  </li>
                ))}
                {category === 'Legal' && (
                  <li>
                    <CookieSettingsButton />
                  </li>
                )}
              </ul>
            </nav>
          ))}
        </div>

        <div className="divider mb-8" />

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs" style={{ color: 'var(--text-subtle)' }}>
          <p>
            © 2026 {BUSINESS.tradingName}, operated by {BUSINESS.legalName} · ABN {BUSINESS.abn} · {BUSINESS.location}
          </p>
          <p>
            <a className="footer-link" href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a>
          </p>
        </div>
      </div>
    </footer>
  )
}
