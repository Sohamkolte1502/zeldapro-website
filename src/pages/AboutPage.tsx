import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import {
  ScrollRevealGroup,
  ScrollRevealHeading,
  ScrollRevealItem,
} from '../animations/ScrollReveal'
import { Seo } from '../components/layout/Seo'
import WordShapes from '../components/WordShapes'
import { HomeNewClosing } from '../sections/home-new/HomeNewClosing'
import { AboutQuantalHero } from '../components/pages/about/AboutQuantalHero'
import { AboutApproachValuesCards } from '../components/pages/about/AboutApproachValuesCards'
import { AboutScaleMarkers } from '../components/pages/about/AboutScaleMarkers'
import '../styles/about-page.css'
import '../styles/about-quantal-hero.css'
import { Container } from '../components/ui'
import { aboutCapabilityPillars, aboutPageMeta } from '../data/aboutPage'

export default function AboutPage() {
  return (
    <>
      <Seo title="About Us" description={aboutPageMeta.seoDescription} />
      <div className="about-page">
      <div className="about-quantal-fold">
        <AboutQuantalHero />
      </div>

      <section className="about-word-shapes" aria-label="Who we are">
        <WordShapes />
      </section>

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
                className="about-pillar-card zp-tilt group flex h-full flex-col rounded-2xl border border-line bg-surface-0 p-6 shadow-sm transition-shadow focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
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