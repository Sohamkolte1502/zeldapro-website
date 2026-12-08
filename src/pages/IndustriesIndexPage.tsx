import { Seo } from '../components/layout/Seo'
import { CatalogCardGrid } from '../components/catalog/CatalogCardGrid'
import { IndustriesCyeraHero } from '../components/catalog/IndustriesCyeraHero'
import { Container } from '../components/ui'
import { industries } from '../data'
import { HomeNewClosing } from '../sections/home-new/HomeNewClosing'
import '../styles/catalog-index.css'
import '../styles/inner-theme.css'

const DESCRIPTION =
  'We apply AI and modern engineering to the challenges that matter across complex, data-rich industries.'

export default function IndustriesIndexPage() {
  const items = industries.map((i) => ({
    slug: i.slug,
    title: i.title,
    summary: i.challenges[0],
  }))

  return (
    <>
      <Seo
        title="Industries"
        description="Domain understanding. Technology that moves business forward."
      />
      <div className="zp-inner-page catalog-index catalog-index--industries overflow-x-hidden pb-16 sm:pb-20">
        <IndustriesCyeraHero description={DESCRIPTION} />
        <Container className="zp-inner-section-tint relative z-10 px-4 pt-10 sm:pt-12">
          <CatalogCardGrid items={items} basePath="/industries" />
        </Container>
      </div>
      <HomeNewClosing />
    </>
  )
}