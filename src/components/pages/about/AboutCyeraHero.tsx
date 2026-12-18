import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { HeroIntroScope, HeroMaskLine } from '../../../animations/HeroIntroParts'
import { Container } from '../../ui'
import { aboutPageMeta } from '../../../data/aboutPage'

export function AboutCyeraHero() {
  return (
    <section className="about-cyera-hero" aria-labelledby="about-cyera-hero-title">
      <Container className="about-cyera-hero__container">
        <HeroIntroScope variant="about">
          <h1 id="about-cyera-hero-title" className="about-cyera-hero__title">
            <span className="about-cyera-hero__title-line">
              <HeroMaskLine as="span">
                <b>We do not just build</b>{' '}
                <span className="about-cyera-hero__title-light">technology.</span>
              </HeroMaskLine>
            </span>
            <span className="about-cyera-hero__title-line">
              <HeroMaskLine as="span">
                <b>We build</b>{' '}
                <span className="about-cyera-hero__title-light">possibilities.</span>
              </HeroMaskLine>
            </span>
          </h1>
          <p data-hero="lead" className="about-cyera-hero__lead">
            {aboutPageMeta.subtitle}
          </p>
          <Link
            data-hero="cta"
            to="/contact"
            className="about-cyera-hero__cta zp-magnetic group"
          >
            <span className="about-cyera-hero__cta-label">Contact Us</span>
            <span className="about-cyera-hero__cta-icon" aria-hidden>
              <ArrowRight size={16} strokeWidth={2.25} className="text-[#0B1530]" />
            </span>
          </Link>
        </HeroIntroScope>
      </Container>
    </section>
  )
}