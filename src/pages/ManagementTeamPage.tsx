import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { HeroIntroScope, HeroMaskLine } from '../animations/HeroIntroParts'
import neelamPortrait from '../assets/team/neelamupdated.jpeg'
import anandiPortrait from '../assets/team/anandi.png'
import { Seo } from '../components/layout/Seo'
import { managementTeamMeta } from '../data/managementTeam'
import { useManagementTeamPageEffects } from '../hooks/useManagementTeamPageEffects'
import { contactFormPath } from '../utils/contactPaths'
import '../styles/management-team.css'

const DESCRIPTION =
  'Meet the Zeldapro management team—leaders driving enterprise AI, software engineering, and technology consulting with purpose and responsibility.'

function MtContainer({
  className = '',
  children,
}: {
  className?: string
  children: ReactNode
}) {
  return (
    <div className={`container${className ? ` ${className}` : ''}`}>
      {children}
    </div>
  )
}

export default function ManagementTeamPage() {
  useManagementTeamPageEffects()

  const meta = managementTeamMeta

  return (
    <>
      <Seo title={`${meta.title} | Zeldapro`} description={DESCRIPTION} />
      <div className="mt-page">
        <section className="mt-hero" aria-labelledby="mt-hero-heading">
          <div className="mt-hero__decor mt-hero__decor--circle" aria-hidden />
          <div className="mt-hero__decor mt-hero__decor--dots" aria-hidden />
          <MtContainer className="mt-hero__inner">
            <HeroIntroScope variant="management" className="mt-hero__layout">
              <div className="mt-hero__copy">
                <p className="mt-eyebrow">
                  <HeroMaskLine role="label">{meta.heroEyebrow}</HeroMaskLine>
                </p>
                <h1 id="mt-hero-heading" className="mt-hero__title">
                  <span className="mt-hero__title-line">
                    <HeroMaskLine as="span">Leaders who</HeroMaskLine>
                  </span>{' '}
                  <span className="mt-hero__title-line">
                    <HeroMaskLine as="span">build with</HeroMaskLine>
                  </span>{' '}
                  <span className="mt-hero__title-line mt-hero__title-line--mint">
                    <HeroMaskLine as="span">purpose.</HeroMaskLine>
                  </span>
                </h1>
              </div>
              <div
                data-hero="illust"
                className="mt-hero__portraits mt-reveal"
                aria-hidden={false}
              >
                <figure className="mt-hero-photo mt-hero-photo--a">
                  <div className="mt-frame mt-frame--neelam">
                    <img
                      className="mt-portrait mt-portrait--neelam"
                      src={neelamPortrait}
                      alt="Neelam, Founder of Zeldapro, professional portrait"
                      width={960}
                      height={1200}
                      decoding="async"
                      fetchPriority="high"
                    />
                    <span className="mt-frame__monogram" hidden aria-hidden>
                      N
                    </span>
                  </div>
                  <figcaption className="mt-founder-name">
                    <span className="mt-founder-name__person">{meta.neelam.name}</span>
                    <span className="mt-founder-name__role">Founder</span>
                  </figcaption>
                </figure>
                <figure className="mt-hero-photo mt-hero-photo--b">
                  <div className="mt-frame mt-frame--anandi">
                    <img
                      className="mt-portrait mt-portrait--anandi"
                      src={anandiPortrait}
                      alt="Anandi, Co-founder of Zeldapro, professional portrait"
                      width={417}
                      height={494}
                      decoding="async"
                      fetchPriority="high"
                    />
                    <span className="mt-frame__monogram" hidden aria-hidden>
                      A
                    </span>
                  </div>
                  <figcaption className="mt-founder-name">
                    <span className="mt-founder-name__person">{meta.anandi.name}</span>
                    <span className="mt-founder-name__role">Co-Founder</span>
                  </figcaption>
                </figure>
              </div>
            </HeroIntroScope>
          </MtContainer>
        </section>

        <section className="mt-statement" aria-labelledby="mt-statement-heading">
          <MtContainer>
            <h2 id="mt-statement-heading" className="visually-hidden">
              Founder statement
            </h2>
            <div className="mt-statement__grid mt-reveal-stagger">
              <div className="mt-counter">
                <span
                  className="mt-counter__num"
                  data-mt-counter="25"
                  aria-label="25 years"
                >
                  0
                </span>
                <span className="mt-counter__label">{meta.statementYearsLabel}</span>
              </div>
              <blockquote className="mt-quote">
                <span className="mt-quote__mark" aria-hidden>
                  &ldquo;
                </span>
                <p className="mt-quote__text">
                  {meta.founderQuote}
                  <span className="mt-quote__close-anchor" aria-hidden>
                    <span className="mt-quote__mark-close">&rdquo;</span>
                  </span>
                </p>
                <cite className="mt-quote__attr">{meta.founderQuoteAttr}</cite>
              </blockquote>
            </div>
          </MtContainer>
        </section>

        <section className="mt-section" aria-labelledby="mt-neelam-heading">
          <MtContainer>
            <div className="mt-profile mt-reveal">
              <div className="mt-profile__media">
                <figure>
                  <p className="mt-profile__caption-name">{meta.neelam.name}</p>
                  <div className="mt-frame mt-frame--neelam">
                    <img
                      className="mt-portrait mt-portrait--neelam"
                      src={neelamPortrait}
                      alt="Neelam, Founder of Zeldapro, professional portrait"
                      width={960}
                      height={1200}
                      loading="lazy"
                      decoding="async"
                    />
                    <span className="mt-frame__monogram" hidden aria-hidden>
                      N
                    </span>
                  </div>
                  <p className="mt-profile__caption-role">Founder</p>
                </figure>
              </div>
              <div className="mt-profile__copy">
                <h2 id="mt-neelam-heading" className="mt-display-heading">
                  {meta.neelam.visionHeading}
                </h2>
                <p className="mt-body">
                  At Zeldapro, we are building a scalable technology company with a clear
                  enterprise mission. We demonstrate that{' '}
                  <span className="mt-highlight mt-reveal">
                    women can lead innovation
                    <span className="mt-highlight__line" aria-hidden />
                  </span>{' '}
                  in AI, software engineering, and complex technology sectors.
                </p>
              </div>
            </div>
          </MtContainer>
        </section>

        <section className="mt-section mt-section--soft" aria-labelledby="mt-anandi-heading">
          <MtContainer>
            <div className="mt-profile mt-profile--mirror mt-reveal">
              <div className="mt-profile__media">
                <figure>
                  <p className="mt-profile__caption-name">{meta.anandi.name}</p>
                  <div className="mt-frame mt-frame--anandi">
                    <img
                      className="mt-portrait mt-portrait--anandi"
                      src={anandiPortrait}
                      alt="Anandi, Co-founder of Zeldapro, professional portrait"
                      width={417}
                      height={494}
                      loading="lazy"
                      decoding="async"
                    />
                    <span className="mt-frame__monogram" hidden aria-hidden>
                      A
                    </span>
                  </div>
                  <p className="mt-profile__caption-role">Co-founder</p>
                </figure>
              </div>
              <div className="mt-profile__copy">
                <h2 id="mt-anandi-heading" className="visually-hidden">
                  Co-founder profile
                </h2>
                <p className="mt-pull-quote">{meta.anandi.pullQuote}</p>
              </div>
            </div>
          </MtContainer>
        </section>

        <section className="mt-tagline" aria-labelledby="mt-tagline-heading">
          <MtContainer>
            <h2 id="mt-tagline-heading" className="visually-hidden">
              Zeldapro tagline
            </h2>
            <p className="mt-tagline__intro mt-reveal">{meta.taglineIntro}</p>
            <div className="mt-tagline__lockup mt-reveal-stagger">
              <p className="mt-tagline__brand">
                <span className="mt-tagline__brand-crimson">
                  {meta.taglineBrandParts.crimson}
                </span>
                <span className="mt-tagline__brand-navy">{meta.taglineBrandParts.navy}</span>
              </p>
              <p className="mt-tagline__script">{meta.taglineScript}</p>
            </div>
            <svg
              className="mt-tagline__svg mt-reveal"
              viewBox="0 0 280 48"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden
            >
              <path d="M20 36 C60 8, 120 8, 140 24 C160 40, 220 40, 260 12" />
              <path
                d="M248 12 L260 12 L260 24"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </MtContainer>
        </section>

        <section className="section mt-cta-wrap">
          <MtContainer>
            <div className="cta-band">
              <div>
                <div className="tagline">{meta.cta.eyebrow}</div>
                <h2>{meta.cta.heading}</h2>
                <p>{meta.cta.body}</p>
              </div>
              <Link className="btn btn-primary" to={contactFormPath()}>
                {meta.cta.button} ↗
              </Link>
            </div>
          </MtContainer>
        </section>
      </div>
    </>
  )
}