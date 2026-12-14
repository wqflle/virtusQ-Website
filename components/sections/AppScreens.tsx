'use client'
import { motion } from 'framer-motion'

const SCREENS = [
  { src: '/screens/dime-1.webp', alt: 'Dime app screen 1' },
  { src: '/screens/dime-2.webp', alt: 'Dime app screen 2' },
  { src: '/screens/dime-3.webp', alt: 'Dime app screen 3' },
  { src: '/screens/dime-4.webp', alt: 'Dime app screen 4' },
  { src: '/screens/dime-5.webp', alt: 'Dime app screen 5' },
  { src: '/screens/dime-6.webp', alt: 'Dime app screen 6' },
]

export default function AppScreens() {
  return (
    <section aria-labelledby="app-screens-title" className="py-24" style={{ background: 'var(--void)' }}>
      <div className="container-max">
        <p className="text-[11px] font-mono font-bold tracking-[0.18em] uppercase mb-4" style={{ color: '#FF5B1F' }}>
          Inside the app
        </p>
        <h2 id="app-screens-title" className="display-md mb-10" style={{ color: 'var(--text)', maxWidth: '640px' }}>
          Film a rep. Get a score. Chase the dime.
        </h2>
      </div>
      <div
        className="flex gap-5 overflow-x-auto pb-6"
        style={{ scrollSnapType: 'x mandatory', paddingInline: 'max(1.5rem, calc((100vw - 1232px) / 2))', scrollPaddingInline: 'max(1.5rem, calc((100vw - 1232px) / 2))' }}
        tabIndex={0}
        aria-label="App screenshots, scroll sideways"
      >
        {SCREENS.map((s, i) => (
          <motion.div
            key={s.src}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: i * 0.06 }}
            style={{ flex: '0 0 auto', width: 'min(260px, 70vw)', scrollSnapAlign: 'start' }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={s.src}
              alt={s.alt}
              width={600}
              height={1304}
              loading="lazy"
              style={{ width: '100%', height: 'auto', borderRadius: '22px', border: '1px solid rgba(255,255,255,0.08)', display: 'block' }}
            />
          </motion.div>
        ))}
      </div>
    </section>
  )
}
