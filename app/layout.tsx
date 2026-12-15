import '@fontsource-variable/archivo/wdth.css'
import './globals.css'
import type { Metadata, Viewport } from 'next'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import Providers from '@/components/layout/Providers'
import CookieConsent from '@/components/layout/CookieConsent'

const TITLE = 'Dime: AI volleyball coach for passing and setting'
const DESCRIPTION =
  'Film a pass or a set on your phone and get a score out of 100, plus the one fix that matters most. AI feedback for volleyball passing and setting.'

export const metadata: Metadata = {
  metadataBase: new URL('https://virtusq.com'),
  title: { default: TITLE, template: '%s · Dime' },
  description: DESCRIPTION,
  applicationName: 'Dime',
  keywords: ['volleyball app', 'volleyball passing', 'volleyball setting', 'volleyball training', 'AI volleyball coach', 'Dime'],
  authors: [{ name: 'Orgil Dorjpurev' }],
  icons: {
    icon: [{ url: '/dime-icon.png', type: 'image/png' }],
    apple: '/dime-icon.png',
  },
  openGraph: {
    type: 'website',
    url: 'https://virtusq.com/',
    siteName: 'Dime',
    locale: 'en_AU',
    title: TITLE,
    description: 'See what a coach would see: every rep scored, and the one thing to fix next.',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'Dime: a volleyball court with a player, and the skeleton and score Dime sees underneath' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: 'See what a coach would see: every rep scored, and the one thing to fix next.',
    images: ['/og.png'],
  },
  alternates: { canonical: 'https://virtusq.com/' },
  formatDetection: { telephone: false },
}

export const viewport: Viewport = {
  themeColor: '#101114',
  colorScheme: 'dark',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a href="#main" className="skip-link">Skip to content</a>
        <Providers>
          <Navbar />
          <main id="main" tabIndex={-1}>{children}</main>
          <Footer />
          <CookieConsent />
        </Providers>
      </body>
    </html>
  )
}
