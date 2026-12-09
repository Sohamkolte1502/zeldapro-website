import { Seo } from '../components/layout/Seo'
import { CatalogCardGrid } from '../components/catalog/CatalogCardGrid'
import { SolutionsCyeraHero } from '../components/catalog/SolutionsCyeraHero'
import { Container } from '../components/ui'
import { solutions } from '../data'
import { HomeNewClosing } from '../sections/home-new/HomeNewClosing'
import '../styles/catalog-index.css'
import '../styles/inner-theme.css'

const DESCRIPTION =
  'Adaptable AI capabilities shaped to your data, workflows, and operating environment.'

export default function SolutionsIndexPage() {
  const items = solutions.map((s) => ({
    slug: s.slug,
    title: s.title,
    summary: s.whatItIs,
  }))

  return (
    <>
      <Seo
        title="AI Solutions"
        description="Intelligence built around the way your business works."
      />
      <div className="zp-inner-page catalog-index catalog-index--solutions overflow-x-hidden pb-16 sm:pb-20">
        <SolutionsCyeraHero description={DESCRIPTION} />
        <Container className="zp-inner-section-tint relative z-10 px-4 pt-10 sm:pt-12">
          <CatalogCardGrid items={items} basePath="/ai-solutions" />
        </Container>
      </div>
      <HomeNewClosing />
    </>
  )
}