import VideoHero from '@/components/home/VideoHero'
import RepBreakdown from '@/components/home/RepBreakdown'
import OneFix from '@/components/home/OneFix'
import StoryChapters from '@/components/home/StoryChapters'
import Scenes from '@/components/home/Scenes'
import { Clubs, Pricing, Faq, FinalCall } from '@/components/home/HomeSections'

// The page reads as one story: a rep is filmed, Dime reads it joint by joint,
// it keeps only the one fix, you use it, and here's who it's for.
export default function HomePage() {
  return (
    <>
      <VideoHero />
      <RepBreakdown />
      <OneFix />
      <StoryChapters />
      <Scenes />
      <Clubs />
      <Pricing />
      <Faq />
      <FinalCall />
    </>
  )
}
