'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'

// The site currently sets NO analytics, advertising or tracking cookies.
// This banner records the visitor's choice so any analytics added later
// can only load after they say yes: check hasAnalyticsConsent() first.
const KEY = 'vq_cookie_consent_v1'
export const OPEN_EVENT = 'vq:open-cookie-settings'

type Consent = { analytics: boolean; decidedAt: string }

export function readConsent(): Consent | null {
  try {
    const raw = window.localStorage.getItem(KEY)
    return raw ? (JSON.parse(raw) as Consent) : null
  } catch {
    return null
  }
}

export function hasAnalyticsConsent(): boolean {
  return readConsent()?.analytics === true
}

export default function CookieConsent() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!readConsent()) setOpen(true)
    const reopen = () => setOpen(true)
    window.addEventListener(OPEN_EVENT, reopen)
    return () => window.removeEventListener(OPEN_EVENT, reopen)
  }, [])

  const save = (analytics: boolean) => {
    try {
      window.localStorage.setItem(KEY, JSON.stringify({ analytics, decidedAt: new Date().toISOString() }))
    } catch {}
    setOpen(false)
  }

  if (!open) return null

  return (
    <div role="dialog" aria-modal="false" aria-labelledby="cookie-title" aria-describedby="cookie-desc" className="cookie-banner">
      <div>
        <p id="cookie-title" className="cookie-title">Cookies on this site</p>
        <p id="cookie-desc" className="cookie-desc">
          We only use what the site needs to work. We don&apos;t use advertising or tracking cookies. If we add
          analytics, it only runs if you allow it. <Link href="/cookies">Cookie policy</Link>
        </p>
      </div>
      <div className="cookie-actions">
        <button type="button" className="btn-secondary" onClick={() => save(false)}>
          Essential only
        </button>
        <button type="button" className="btn-primary" onClick={() => save(true)}>
          Allow analytics
        </button>
      </div>
    </div>
  )
}
