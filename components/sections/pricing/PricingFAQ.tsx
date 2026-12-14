'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Minus } from 'lucide-react'

const FAQS = [
  {
    q: 'What counts as a "video analysis"?',
    a: 'Each video you upload and submit for analysis counts as one analysis. A single clip can contain multiple repetitions — we analyze the full clip and identify patterns across all reps. New free accounts get 3 analyses to start, then 1 a day.',
  },
  {
    q: 'What kind of video works best?',
    a: 'Film in the app or upload a clip from your camera roll. For the best results, keep it short (around 5–30 seconds), film side-on in good light, and show one skill (a pass or a set) with your whole body in frame.',
  },
  {
    q: 'How accurate is the AI analysis?',
    a: 'The score comes from pose estimation, so it depends on the clip. Steady, well-lit, side-on footage with your whole body in frame gives the most reliable result. It’s a training aid, not a replacement for a coach.',
  },
  {
    q: 'Can I switch plans or cancel at any time?',
    a: 'Yes. Subscriptions are managed through the App Store or Google Play, so you cancel in your Apple ID or Google Play subscription settings. You keep Elite until the end of the period you’ve paid for. See our refund policy for refunds.',
  },
  {
    q: 'What is the Club plan and how does it work?',
    a: 'One Club subscription (bought in the app) gives Elite to up to 15 players. The coach creates the club, shares the club code, and players enter it in the app to join. Coaches also get a dashboard and a club leaderboard.',
  },
  {
    q: 'Which phones does it work on?',
    a: 'VirtusQ is on iPhone now, with Android coming soon. Your results are saved to your account.',
  },
  {
    q: 'Do you store my videos?',
    a: 'Clips are sent to our servers to be analysed, and your results are saved to your account. Clips are only kept to improve our AI if you turn that on in the app. We never sell your data. You can delete your account and data at any time. Full details are in our privacy policy.',
  },
]

export default function PricingFAQ() {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <section className="section-y" style={{ background: 'var(--surface)' }}>
      <div className="container-narrow">
        <div className="text-center mb-14">
          <motion.h2
            className="display-md text-white mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            Frequently asked
          </motion.h2>
          <motion.p
            className="text-base"
            style={{ color: 'var(--text-muted)' }}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.08 }}
          >
            Everything you need to know before you start.
          </motion.p>
        </div>

        <div className="space-y-3">
          {FAQS.map((faq, i) => (
            <motion.div
              key={i}
              className="rounded-2xl overflow-hidden"
              style={{ background: 'var(--void)', border: '1px solid rgba(255,255,255,0.06)' }}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
            >
              <button
                className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                style={{ background: 'transparent', border: 'none', cursor: 'pointer' }}
                onClick={() => setOpen(open === i ? null : i)}
                type="button"
                aria-expanded={open === i}
              >
                <span className="font-semibold text-white text-base">{faq.q}</span>
                <div
                  className="flex-shrink-0 flex items-center justify-center rounded-lg"
                  style={{
                    width: '28px',
                    height: '28px',
                    background: open === i ? 'rgba(0,212,255,0.12)' : 'rgba(255,255,255,0.05)',
                    border: open === i ? '1px solid rgba(0,212,255,0.2)' : '1px solid rgba(255,255,255,0.07)',
                    color: open === i ? 'var(--cyan)' : 'var(--text-muted)',
                    transition: 'all 0.2s',
                  }}
                >
                  {open === i ? <Minus size={14} /> : <Plus size={14} />}
                </div>
              </button>

              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div
                    key="content"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    style={{ overflow: 'hidden' }}
                  >
                    <div className="px-6 pb-5">
                      <div
                        className="h-px mb-4"
                        style={{ background: 'rgba(255,255,255,0.04)' }}
                      />
                      <p className="text-base leading-relaxed" style={{ color: 'var(--text-muted)' }}>{faq.a}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        <motion.p
          className="text-center text-sm mt-10"
          style={{ color: 'var(--text-muted)' }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          Still have questions?{' '}
          <a href="mailto:support@virtusq.com" style={{ color: 'var(--cyan)', textDecoration: 'none' }}>
            Email our team
          </a>{' '}
          — usually respond within a few hours.
        </motion.p>
      </div>
    </section>
  )
}
