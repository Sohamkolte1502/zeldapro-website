import { Link } from 'react-router-dom'
import { HeroVisual } from '../../components/HeroVisual.jsx'
import { Container } from '../../components/ui'
import { homeNewHero } from '../../data/homeNew'
import styles from './HomeHero.module.css'

const HEADLINE_LINES = [
  'Engineering',
  'intelligence for a',
  'smarter enterprise.',
] as const

export function HomeHero() {
  return (
    <section className={styles.hero} aria-label="Hero">
      <Container className={styles.shell}>
        <div className={styles.grid}>
          <div className={styles.copy}>
            <h1 className={styles.headline} id="home-hero-heading">
              {HEADLINE_LINES.map((line) => (
                <span key={line} className={styles.headlineLine}>
                  {line}
                </span>
              ))}
            </h1>
            <p className={styles.subcopy}>{homeNewHero.subline}</p>
            <div className={styles.actions}>
              <Link to={homeNewHero.primary.href} className={styles.btnPrimary}>
                <span>{homeNewHero.primary.label}</span>
                <span aria-hidden="true">↗</span>
              </Link>
              <Link to={homeNewHero.secondary.href} className={styles.btnSecondary}>
                {homeNewHero.secondary.label}
              </Link>
            </div>
          </div>

          <div className={styles.visualCol}>
            <HeroVisual />
          </div>
        </div>
      </Container>
    </section>
  )
}