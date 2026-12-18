import { Seo } from '../components/layout/Seo'
import { CatalogCardGrid } from '../components/catalog/CatalogCardGrid'
import { InnovationCyeraHero } from '../components/catalog/InnovationCyeraHero'
import { Container } from '../components/ui'
import { innovationFocusAreas, innovationPage } from '../data/innovation'
import { HomeNewClosing } from '../sections/home-new/HomeNewClosing'
import { contactHubPath } from '../utils/contactPaths'
import '../styles/catalog-index.css'
import '../styles/inner-theme.css'
import '../styles/innovation-page.css'

export default function InnovationPage() {
  const items = innovationFocusAreas.map((area) => ({
    slug: area.id,
    title: area.title,
    summary: area.description,
  }))

  return (
    <>
      <Seo title="Innovation & R&D" description={innovationPage.subtext} />
      <div className="zp-inner-page catalog-index catalog-index--innovation overflow-x-hidden pb-16 sm:pb-20">
        <InnovationCyeraHero />
        <Container className="zp-inner-section-tint relative z-10 px-4 pt-10 sm:pt-12">
          <CatalogCardGrid
            items={items}
            basePath="/innovation"
            getItemTo={() => contactHubPath()}
          />
        </Container>
      </div>
      <HomeNewClosing />
    </>
  )
}