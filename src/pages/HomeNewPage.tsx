import { Seo } from '../components/layout/Seo'
import { homeNewMeta } from '../data/homeNew'
import { HomeNewAdvantage } from '../sections/home-new/HomeNewAdvantage'
import { HomeNewCapabilities } from '../sections/home-new/HomeNewCapabilities'
import { HomeNewClosing } from '../sections/home-new/HomeNewClosing'
import { HomeNewHero } from '../sections/home-new/HomeNewHero'
import { HomeNewJourney } from '../sections/home-new/HomeNewJourney'
import { HomeNewOutcomes } from '../sections/home-new/HomeNewOutcomes'
import { HomeNewProblem } from '../sections/home-new/HomeNewProblem'
import { HomeNewShift } from '../sections/home-new/HomeNewShift'
export default function HomeNewPage() {
  return (
    <div className="home-new -mt-[var(--nav-h)]">
      <Seo title={homeNewMeta.title} description={homeNewMeta.description} />
      <HomeNewHero />
      <HomeNewProblem />
      <HomeNewShift />
      <HomeNewCapabilities />
      <HomeNewAdvantage />
      <HomeNewJourney />
      <HomeNewOutcomes />
      <HomeNewClosing />
    </div>
  )
}
