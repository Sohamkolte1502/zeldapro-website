import { Seo } from '../components/layout/Seo'
import { CatalogCardGrid } from '../components/catalog/CatalogCardGrid'
import { ServicesCyeraHero } from '../components/catalog/ServicesCyeraHero'
import { ServicesFlowSection } from '../components/catalog/ServicesFlowSection'
import { Container } from '../components/ui'
import { services } from '../data'
import { HomeNewClosing } from '../sections/home-new/HomeNewClosing'
import '../styles/catalog-index.css'
import '../styles/inner-theme.css'

const DESCRIPTION =
  'A connected portfolio of advisory, engineering, and transformation services designed around real business outcomes.'

export default function ServicesIndexPage() {
  const items = services.map((s) => ({
    slug: s.slug,
    title: s.title,
    summary: s.summary,
  }))

  return (
    <>
      <Seo title="AI & Technology Services" description={DESCRIPTION} />
      <div className="zp-inner-page catalog-index catalog-index--services overflow-x-hidden pb-16 sm:pb-20">
        <ServicesCyeraHero description={DESCRIPTION} />
        <ServicesFlowSection />
        <Container className="zp-inner-section-tint relative z-10 px-4 pt-10 sm:pt-12">
          <CatalogCardGrid items={items} basePath="/services" />
        </Container>
      </div>
      <HomeNewClosing />
    </>
  )
}