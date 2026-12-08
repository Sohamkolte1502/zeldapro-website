import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import aboutCollaboration from '../assets/images/about-collaboration.png'
import { Seo } from '../components/layout/Seo'
import { HomeNewClosing } from '../sections/home-new/HomeNewClosing'
import { AboutCyeraHero } from '../components/pages/about/AboutCyeraHero'
import { AboutFloatingGemsBand } from '../components/pages/about/AboutFloatingGemsBand'
import { AboutScaleMarkers } from '../components/pages/about/AboutScaleMarkers'
import '../styles/about-page.css'
import { Container } from '../components/ui'
import { company } from '../data'
import {
  aboutCapabilityPillars,
  aboutHighlights,
  aboutMetaFields,
  aboutPageMeta,
  aboutWhoWeAre,
} from '../data/aboutPage'

export default function AboutPage() {
  return (
    <>
      <Seo title="About Us" description={aboutPageMeta.seoDescription} />
      <div className="about-page">
      <div className="about-cyera-fold overflow-x-hidden">
        <AboutCyeraHero />
        <AboutFloatingGemsBand />
      </div>

      <AboutWhoWeAreSection />

      <section className="border-b border-line bg-surface-0">
        <Container className="py-10 sm:py-12">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {aboutMetaFields.map((field) => (
              <div
                key={field.label}
                className="rounded-xl border border-line bg-surface-50 px-4 py-4 shadow-sm"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-subtle">
                  {field.label}
                </p>
                <p className="mt-2 text-sm font-medium leading-snug text-brand-950">
                  {field.value}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {aboutHighlights.map((card) => (
              <div
                key={card.title}
                className="about-highlight-card rounded-xl border px-5 py-5 shadow-sm"
              >
                <h2 className="font-heading text-base text-brand-950">{card.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{card.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <AboutScaleMarkers />

      <section className="bg-surface-50 py-12 sm:py-16">
        <Container>
          <h2 className="font-heading text-2xl text-brand-950 sm:text-3xl">Core values</h2>
          <p className="mt-2 max-w-2xl text-sm text-ink-muted">
            Principles that shape how we advise, build, and support enterprise programmes.
          </p>
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {company.values.map((value) => (
              <li
                key={value.title}
                className="rounded-2xl border border-line bg-surface-0 p-6 shadow-sm"
              >
                <h3 className="font-heading text-lg text-brand-950">{value.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  {value.description}
                </p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="bg-surface-0 py-12 sm:py-16">
        <Container>
          <div className="max-w-2xl">
            <h2 className="font-heading text-2xl text-brand-950 sm:text-3xl">Our approach</h2>
            <p className="mt-2 text-ink-muted">
              Discover → Design → Engineer → Integrate → Evolve.
            </p>
          </div>
          <ol className="mt-10 grid gap-4 lg:grid-cols-5">
            {company.approachSteps.map((step, index) => (
              <li
                key={step.slug}
                className="about-approach-card relative rounded-2xl border border-line bg-surface-50 p-5"
              >
                <span className="about-approach-index font-heading text-sm font-semibold">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-2 font-heading text-base text-brand-950">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{step.summary}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="bg-surface-50 py-12 sm:py-16">
        <Container>
          <h2 className="font-heading text-2xl text-brand-950 sm:text-3xl">
            What we bring to enterprises
          </h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {aboutCapabilityPillars.map((pillar) => (
              <Link
                key={pillar.href}
                to={pillar.href}
                className="about-pillar-card group flex flex-col rounded-2xl border border-line bg-surface-0 p-6 shadow-sm transition-shadow hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                <h3 className="about-pillar-card__title font-heading text-lg text-brand-950">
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
            ))}
          </div>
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
        <div className="grid gap-8 lg:grid-cols-2 lg:items-stretch lg:gap-12">
          <div className="order-2 lg:order-1">
            <div className="overflow-hidden rounded-2xl border border-line bg-surface-100 shadow-md">
              <img
                src={aboutCollaboration}
                alt=""
                className="aspect-[4/3] w-full object-cover object-[center_38%] sm:aspect-[5/4] lg:h-full lg:min-h-[min(520px,70vh)] lg:max-h-[560px] lg:aspect-auto"
                width={900}
                height={600}
                decoding="async"
              />
            </div>
          </div>
          <div className="order-1 flex flex-col justify-center lg:order-2">
            <p className="about-eyebrow text-xs font-semibold uppercase tracking-[0.14em]">
              {aboutWhoWeAre.eyebrow}
            </p>
            <h2 className="mt-3 font-heading text-3xl text-brand-950 sm:text-4xl">
              {company.tagline}
            </h2>
            <p className="mt-2 text-sm font-medium text-ink-muted">
              Technology with purpose. Intelligence with impact.
            </p>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-ink-muted">
              {aboutWhoWeAre.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 40)}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
