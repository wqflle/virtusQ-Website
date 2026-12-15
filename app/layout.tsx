import '@fontsource-variable/archivo/wdth.css'
import './globals.css'
import type { Metadata } from 'next'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import Providers from '@/components/layout/Providers'
import CookieConsent from '@/components/layout/CookieConsent'

export const metadata: Metadata = {
  metadataBase: new URL('https://virtusq.com'),
  title: 'Dime: AI volleyball coach for passing and setting',
  description: 'Film a pass or a set on your phone and get a score out of 100, plus the one fix that matters most. AI feedback for volleyball passing and setting.',
  keywords: 'volleyball app, volleyball passing, volleyball setting, volleyball training, AI volleyball coach',
  icons: {
    icon: '/dime-icon.png',
    shortcut: '/dime-icon.png',
    apple: '/dime-icon.png',
  },
  openGraph: {
    type: 'website',
    url: 'https://virtusq.com/',
    title: 'Dime: AI volleyball coach for passing and setting',
    description: 'See exactly why your technique breaks down — frame by frame.',
    images: [{ url: '/og.png', width: 1024, height: 500 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Dime: AI volleyball coach for passing and setting',
    description: 'See exactly why your technique breaks down — frame by frame.',
  },
  alternates: { canonical: 'https://virtusq.com/' },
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
