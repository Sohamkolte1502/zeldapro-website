import HeroBackground from '../../HeroBackground'
import { QuantalParticleHero } from '../../ui/quantal-hero'
import { aboutQuantalHeroSettings } from '../../../data/aboutQuantalHero'

export function AboutQuantalHero() {
  const s = aboutQuantalHeroSettings

  return (
    <div className="about-quantal-hero-shell">
      <HeroBackground />
      <QuantalParticleHero
        title={
          <>
            {s.headlineLines.map((line) => (
              <span key={line.bold} className="about-cyera-hero__title-line">
                <span>
                  <b>{line.bold}</b>{' '}
                  <span className="about-cyera-hero__title-light">{line.light}</span>
                </span>
              </span>
            ))}
          </>
        }
        subtitle={s.subtitle}
        primaryCta={{ label: s.primaryCtaLabel, href: s.primaryCtaHref }}
        particleCount={s.particleCount}
        initialShape={s.initialShape}
        autoCycleShapes={s.autoCycleShapes}
        interactive={s.interactive}
        showGeometryDock={false}
        ctaStyle="glass"
        className="about-quantal-hero"
      />
    </div>
  )
}