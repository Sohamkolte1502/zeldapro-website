import clsx from 'clsx'
import type { ReactNode } from 'react'
import type { Service } from '../../../data'
import { getDetailHeroCopy } from '../../../data/detailHeroCopy'
import { contactServicesPath } from '../../../utils/contactPaths'
import { solutionsForService } from '../../../utils/relatedContent'
import { DetailOverviewDiagram } from '../detail/DetailOverviewDiagram'
import { Container, Reveal } from '../../ui'
import { HomeNewClosing } from '../../../sections/home-new/HomeNewClosing'
import { DetailPageCurtain } from '../detail/DetailPageCurtain'
import { RelatedCarousel } from '../detail/RelatedCarousel'
import { DetailSection } from '../detail/DetailSection'
import { IconCardGrid } from '../detail/IconCardGrid'
import { getServiceHeroImage } from '../detail/serviceHeroImages'
import { SectionNav, type SectionNavItem } from '../detail/SectionNav'
import { DETAIL_BRAND_ACCENT } from '../detail/detailBrandAccent'
import { detailEyebrowClass, type DetailAccent } from '../detail/detailAccent'

const BG_WHITE = '#ffffff'

type ServiceDetailTemplateProps = {
  service: Service
}

const BASE_SECTIONS: SectionNavItem[] = [
  { id: 'service-overview', label: 'Overview' },
  { id: 'related-ai-solutions', label: 'Related AI solutions' },
  { id: 'key-capabilities', label: 'Key capabilities' },
]

function sectionVisible(
  id: string,
  service: Service,
  relatedSolutionsCount: number,
): boolean {
  switch (id) {
    case 'service-overview':
      return Boolean(service.overview.headline.trim())
    case 'key-capabilities':
      return service.capabilities.length > 0
    case 'related-ai-solutions':
      return relatedSolutionsCount > 0
    default:
      return false
  }
}

function ServiceBandSection({
  id,
  backgroundColor,
  children,
}: {
  id: string
  backgroundColor: string
  children: ReactNode
}) {
  return (
    <section
      id={id}
      className="scroll-mt-nav border-t border-[#E1E8F2] py-14 sm:py-16"
      style={{ backgroundColor }}
    >
      {children}
    </section>
  )
}

function ServiceOverview({
  service,
  accent,
}: {
  service: Service
  accent: DetailAccent
}) {
  const { headline, paragraphs } = service.overview

  return (
    <ServiceBandSection id="service-overview" backgroundColor={BG_WHITE}>
      <Container>
        <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(280px,400px)] lg:items-center lg:gap-x-10 xl:gap-x-14">
          <Reveal>
            <p className={detailEyebrowClass(accent)}>{service.title}</p>
            <h2
              className={clsx(
                'mt-4 max-w-4xl font-heading text-xl font-medium uppercase',
                'leading-snug tracking-wide text-brand-950 sm:text-2xl lg:max-w-none lg:text-[1.65rem]',
              )}
            >
              {headline}
            </h2>
            <div className="mt-8 max-w-3xl space-y-5 text-base leading-relaxed text-ink-muted sm:text-[1.05rem] lg:max-w-none">
              {paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 48)}>{paragraph}</p>
              ))}
            </div>
          </Reveal>
          <div className="mt-10 flex justify-center lg:mt-0 lg:justify-end">
            <DetailOverviewDiagram
              name={service.diagram}
              backgroundColor={BG_WHITE}
            />
          </div>
        </div>
      </Container>
    </ServiceBandSection>
  )
}

export function ServiceDetailTemplate({ service }: ServiceDetailTemplateProps) {
  const relatedSolutions = solutionsForService(service)
  const heroCopy = getDetailHeroCopy(service.slug)

  const sectionNavItems = BASE_SECTIONS.filter((item) =>
    sectionVisible(item.id, service, relatedSolutions.length),
  )

  return (
    <DetailPageCurtain
      heroProps={{
        slug: service.slug,
        headline: heroCopy.headline,
        description: heroCopy.description,
        resolveHeroImage: getServiceHeroImage,
        heroBackgroundZoom: true,
        breadcrumb: {
          parentLabel: 'Services',
          currentLabel: service.title,
        },
        contactHref: contactServicesPath(service.slug),
      }}
    >
      {sectionNavItems.length > 0 ? (
        <SectionNav items={sectionNavItems} accent={DETAIL_BRAND_ACCENT} />
      ) : null}

      <ServiceOverview service={service} accent={DETAIL_BRAND_ACCENT} />

      {relatedSolutions.length > 0 ? (
        <RelatedCarousel
          variant="peek"
          sectionId="related-ai-solutions"
          heading="Related AI solutions"
          description="Solution patterns often delivered alongside this service."
          items={relatedSolutions.map((s) => ({
            slug: s.slug,
            title: s.title,
            description: s.whatItIs,
            href: `/ai-solutions/${s.slug}`,
            linkLabel: 'Explore solution',
          }))}
          accent={DETAIL_BRAND_ACCENT}
        />
      ) : null}

      {service.capabilities.length > 0 ? (
        <DetailSection
          id="key-capabilities"
          title="Key capabilities"
          description="What we bring to programmes like this—from discovery through delivery."
          tone="light"
          accent={DETAIL_BRAND_ACCENT}
        >
          <IconCardGrid items={service.capabilities} accent={DETAIL_BRAND_ACCENT} />
        </DetailSection>
      ) : null}

      <HomeNewClosing />
    </DetailPageCurtain>
  )
}