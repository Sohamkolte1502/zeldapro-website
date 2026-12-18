import type { Solution } from '../../../data'
import { industryBySlug } from '../../../data'
import { getDetailHeroCopy } from '../../../data/detailHeroCopy'
import { contactSolutionsPath } from '../../../utils/contactPaths'
import { servicesForSolution } from '../../../utils/relatedContent'
import { HomeNewClosing } from '../../../sections/home-new/HomeNewClosing'
import { DetailPageCurtain } from '../detail/DetailPageCurtain'
import { RelatedCarousel } from '../detail/RelatedCarousel'
import { RelevantServicesOfferingsPanel } from '../detail/RelevantServicesOfferingsPanel'
import { DetailSection } from '../detail/DetailSection'
import { HowItWorksFlow } from '../detail/HowItWorksFlow'
import { SolutionWhatItIs } from '../detail/SolutionWhatItIs'
import { getSolutionHeroImage } from '../detail/solutionHeroImages'
import { SectionNav, type SectionNavItem } from '../detail/SectionNav'
import { DETAIL_BRAND_ACCENT } from '../detail/detailBrandAccent'

type SolutionDetailTemplateProps = {
  solution: Solution
}

const BASE_SECTIONS: SectionNavItem[] = [
  { id: 'what-it-is', label: 'What it is' },
  { id: 'relevant-industries', label: 'Relevant industries' },
  { id: 'how-it-works', label: 'How it works' },
  { id: 'related-services', label: 'Related services' },
]

function sectionVisible(
  id: string,
  solution: Solution,
  relatedIndustriesCount: number,
  relatedServicesCount: number,
): boolean {
  switch (id) {
    case 'what-it-is':
      return Boolean(solution.whatItIs.trim())
    case 'how-it-works':
      return Boolean(solution.howItWorks.trim())
    case 'relevant-industries':
      return relatedIndustriesCount > 0
    case 'related-services':
      return relatedServicesCount > 0
    default:
      return false
  }
}

export function SolutionDetailTemplate({ solution }: SolutionDetailTemplateProps) {
  const heroCopy = getDetailHeroCopy(solution.slug)
  const relatedServices = servicesForSolution(solution)
  const relatedIndustries = solution.industries
    .map((slug) => industryBySlug[slug as keyof typeof industryBySlug])
    .filter(Boolean)

  const sectionNavItems = BASE_SECTIONS.filter((item) =>
    sectionVisible(
      item.id,
      solution,
      relatedIndustries.length,
      relatedServices.length,
    ),
  )

  const tones: Record<string, 'light' | 'muted'> = {}
  sectionNavItems.forEach((item, index) => {
    tones[item.id] = index % 2 === 0 ? 'light' : 'muted'
  })

  return (
    <DetailPageCurtain
      heroProps={{
        slug: solution.slug,
        headline: heroCopy.headline,
        description: heroCopy.description,
        resolveHeroImage: getSolutionHeroImage,
        heroBackgroundZoom: true,
        breadcrumb: {
          parentLabel: 'AI Solutions',
          currentLabel: solution.title,
        },
        contactHref: contactSolutionsPath(),
      }}
    >
      {sectionNavItems.length > 0 ? (
        <SectionNav items={sectionNavItems} accent={DETAIL_BRAND_ACCENT} />
      ) : null}

      {solution.whatItIs.trim() ? (
        <DetailSection
          id="what-it-is"
          title="What it is"
          description="What this solution pattern delivers—and the pressures it is designed to relieve."
          tone={tones['what-it-is']}
          accent={DETAIL_BRAND_ACCENT}
        >
          <SolutionWhatItIs solution={solution} accent={DETAIL_BRAND_ACCENT} />
        </DetailSection>
      ) : null}

      {relatedIndustries.length > 0 ? (
        <RelatedCarousel
          variant="peek"
          sectionId="relevant-industries"
          heading="Relevant industries"
          items={relatedIndustries.map((i) => ({
            slug: i.slug,
            title: i.title,
            description: i.howAiHelps[0],
            href: `/industries/${i.slug}`,
            linkLabel: 'Explore industry',
          }))}
          accent={DETAIL_BRAND_ACCENT}
        />
      ) : null}

      {solution.howItWorks.trim() ? (
        <DetailSection
          id="how-it-works"
          title="How it works"
          description="How we shape delivery—from data and controls to the teams who operate it."
          tone={tones['how-it-works']}
          accent={DETAIL_BRAND_ACCENT}
        >
          <HowItWorksFlow text={solution.howItWorks} accent={DETAIL_BRAND_ACCENT} />
        </DetailSection>
      ) : null}

      {relatedServices.length > 0 ? (
        <RelevantServicesOfferingsPanel
          sectionId="related-services"
          heading="Relevant Zeldapro services"
          description="Select a service line to review how we deliver—and start a focused conversation about your programme."
          services={relatedServices}
          bandTone={tones['related-services'] === 'muted' ? 'muted' : 'light'}
          accent={DETAIL_BRAND_ACCENT}
        />
      ) : null}

      <HomeNewClosing />
    </DetailPageCurtain>
  )
}