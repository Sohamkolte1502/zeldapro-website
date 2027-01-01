import contactLandscape from '../../assets/contact/contact-lowpoly-landscape.jpg'
import { HeroIntroScope, HeroMaskLine } from '../../animations/HeroIntroParts'
import { ContactCompanyCard } from './ContactCompanyCard'
import { ContactHubFormSection } from './ContactHubFormSection'

const LEAD = 'Tell us what you want to make possible.'

export function ContactCyeraHero() {
  return (
    <section className="contact-cyera-hero" aria-labelledby="contact-hero-title">
      <div
        className="contact-cyera-hero__media"
        style={{ backgroundImage: `url(${contactLandscape})` }}
        aria-hidden="true"
      />
      <div className="contact-cyera-hero__atmo" aria-hidden="true" />
      <div className="contact-cyera-hero__grain" aria-hidden="true" />

      <div className="contact-cyera-hero__inner">
        <HeroIntroScope variant="contact" className="contact-cyera-hero__copy">
          <h1 id="contact-hero-title" className="contact-cyera-hero__title">
            <HeroMaskLine as="span">Contact us</HeroMaskLine>
          </h1>
          <p data-hero="lead" className="contact-cyera-hero__lead">
            {LEAD}
          </p>
          <ContactCompanyCard />
        </HeroIntroScope>
        <div
          className="contact-cyera-hero__card contact-cyera-hero__panel"
          data-no-cursor
        >
          <ContactHubFormSection layout="hero" />
        </div>
      </div>
    </section>
  )
}