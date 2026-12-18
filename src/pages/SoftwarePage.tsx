import { ScrollRevealHeading } from '../animations/ScrollReveal'
import { Seo } from '../components/layout/Seo'
import { CatalogCardGrid } from '../components/catalog/CatalogCardGrid'
import { SoftwareCyeraHero } from '../components/catalog/SoftwareCyeraHero'
import { Container } from '../components/ui'
import { softwareCapabilities, softwarePage } from '../data/software'
import { HomeNewClosing } from '../sections/home-new/HomeNewClosing'
import { contactServicesPath } from '../utils/contactPaths'
import '../styles/catalog-index.css'
import '../styles/inner-theme.css'

export default function SoftwarePage() {
  const items = softwareCapabilities.map((c) => ({
    slug: c.id,
    title: c.title,
    summary: c.description,
  }))

  return (
    <>
      <Seo title="Software Engineering" description={softwarePage.subtext} />
      <div className="zp-inner-page catalog-index catalog-index--software overflow-x-hidden pb-16 sm:pb-20">
        <SoftwareCyeraHero />
        <Container className="zp-inner-section-tint relative z-10 px-4 pt-10 sm:pt-12">
          <ScrollRevealHeading className="mb-8 font-heading text-2xl font-semibold tracking-tight text-black sm:mb-10 sm:text-3xl">
            {softwarePage.sectionTitle}
          </ScrollRevealHeading>
          <CatalogCardGrid
            items={items}
            basePath="/software"
            getItemTo={() => contactServicesPath()}
          />
        </Container>
      </div>
      <HomeNewClosing />
    </>
  )
}