import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import {
  ScrollRevealGroup,
  ScrollRevealHeading,
  ScrollRevealItem,
} from '../animations/ScrollReveal'
import { Seo } from '../components/layout/Seo'
import { HomeNewClosing } from '../sections/home-new/HomeNewClosing'
import { AboutCyeraHero } from '../components/pages/about/AboutCyeraHero'
import { AboutFloatingGemsBand } from '../components/pages/about/AboutFloatingGemsBand'
import { AboutApproachValuesCards } from '../components/pages/about/AboutApproachValuesCards'
import { AboutScaleMarkers } from '../components/pages/about/AboutScaleMarkers'
import '../styles/about-page.css'
import { Container } from '../components/ui'
import { company } from '../data'
import {
  aboutCapabilityPillars,
  aboutPageMeta,
  aboutWhoWeAre,
} from '../data/aboutPage'

export default function AboutPage() {
  return (
    <>
      <Seo title="About Us" description={aboutPageMeta.seoDescription} />
      <div className="about-page">
      <div className="about-cyera-fold">
        <AboutCyeraHero />
        <AboutFloatingGemsBand />
      </div>

      <AboutWhoWeAreSection />

      <AboutScaleMarkers />

      <AboutApproachValuesCards />

      <section className="bg-surface-50 py-12 sm:py-16">
        <Container>
          <ScrollRevealHeading className="font-heading text-2xl text-brand-950 sm:text-3xl">
            What we bring to enterprises
          </ScrollRevealHeading>
          <ScrollRevealGroup className="mt-8 grid gap-5 sm:grid-cols-2">
            {aboutCapabilityPillars.map((pillar) => (
              <ScrollRevealItem key={pillar.href}>
              <Link
                to={pillar.href}
                className="about-pillar-card group flex h-full flex-col rounded-2xl border border-line bg-surface-0 p-6 shadow-sm transition-shadow hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                <h3 className="about-pillar-card__title font-heading text-lg font-medium tracking-tight">
                  {pillar.title}
                </h3>
                <p className="about-pillar-card__body mt-2 flex-1 text-sm leading-relaxed text-ink-muted">
                  {pillar.description}
                </p>
                <span className="about-link-accent mt-4 inline-flex items-center gap-1 text-sm font-semibold">
                  Explore
                  <ArrowRight size={16} aria-hidden />
                </span>
              </Link>
              </ScrollRevealItem>
            ))}
          </ScrollRevealGroup>
        </Container>
      </section>

      <HomeNewClosing />
      </div>
    </>
  )
}

function AboutWhoWeAreSection() {
  return (
    <section className="about-section-tint border-b border-line py-12 sm:py-16">
      <Container>
        <ScrollRevealGroup className="grid gap-8 lg:grid-cols-2 lg:items-stretch lg:gap-12">
          <ScrollRevealItem className="order-2 lg:order-1">
            <div className="overflow-hidden rounded-2xl border border-line bg-surface-100 shadow-md">
              <img
                src="/images/who-we-are-lighthouse.svg"
                alt="A lighthouse shining its beam on a small sailboat"
                className="aspect-[3/2] w-full object-cover lg:h-full lg:min-h-[min(520px,70vh)] lg:max-h-[560px] lg:aspect-auto"
                width={900}
                height={600}
                decoding="async"
              />
            </div>
          </ScrollRevealItem>
          <ScrollRevealItem className="order-1 flex flex-col justify-center lg:order-2">
            <p className="about-eyebrow text-xs font-semibold uppercase tracking-[0.14em]">
              {aboutWhoWeAre.eyebrow}
            </p>
            <ScrollRevealHeading className="mt-3 font-heading text-3xl text-brand-950 sm:text-4xl">
              {company.tagline}
            </ScrollRevealHeading>
            <p className="mt-2 text-sm font-medium text-ink-muted">
              Technology with purpose. Intelligence with impact.
            </p>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-ink-muted">
              {aboutWhoWeAre.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 40)}>{paragraph}</p>
              ))}
            </div>
          </ScrollRevealItem>
        </ScrollRevealGroup>
      </Container>
    </section>
  )
}
