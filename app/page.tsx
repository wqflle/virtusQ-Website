import CourtHero from '@/components/home/CourtHero'
import CourtFlyThrough from '@/components/home/CourtFlyThrough'
import OneFix from '@/components/home/OneFix'
import { HowItWorks, Clubs, FinalCall } from '@/components/home/HomeSections'

export default function HomePage() {
  return (
    <>
      <CourtHero />
      <OneFix />
      <CourtFlyThrough />
      <HowItWorks />
      <Clubs />
      <FinalCall />
    </>
  )
}
