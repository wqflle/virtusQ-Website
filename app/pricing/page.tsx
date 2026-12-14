import type { Metadata } from 'next'
import PricingSection from '@/components/sections/PricingSection'
import FinalCTA from '@/components/sections/FinalCTA'
import PricingHero from '@/components/sections/pricing/PricingHero'
import PricingFAQ from '@/components/sections/pricing/PricingFAQ'

export const metadata: Metadata = {
  title: 'Pricing — VirtusQ',
  description: 'Start free with 3 analyses. Upgrade to Elite in the app for unlimited analyses and the AI coach.',
}

export default function PricingPage() {
  return (
    <>
      <PricingHero />
      <PricingSection />
      <PricingFAQ />
      <FinalCTA />
    </>
  )
}
