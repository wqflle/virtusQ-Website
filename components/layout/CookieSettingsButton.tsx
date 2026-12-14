'use client'
import { OPEN_EVENT } from './CookieConsent'

export default function CookieSettingsButton() {
  return (
    <button type="button" className="footer-link link-button" onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}>
      Cookie settings
    </button>
  )
}
