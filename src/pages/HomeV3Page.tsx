import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { contactFormPath } from '../utils/contactPaths'
import { Logo } from '../components/layout/Logo'
import type { ProgressStore } from '../components/z/ZAnatomy'
import './homeV3.css'

gsap.registerPlugin(ScrollTrigger)

const ZAnatomy = lazy(() =>
  import('../components/z/ZAnatomy').then((m) => ({ default: m.ZAnatomy })),
)

function useHeroQuality() {
  const [lite, setLite] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const mqMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const mqWidth = window.matchMedia('(max-width: 767px)')
    const sync = () => {
      setReducedMotion(mqMotion.matches)
      setIsMobile(mqWidth.matches)
      setLite(mqMotion.matches || mqWidth.matches)
    }
    sync()
    mqMotion.addEventListener('change', sync)
    mqWidth.addEventListener('change', sync)
    return () => {
      mqMotion.removeEventListener('change', sync)
      mqWidth.removeEventListener('change', sync)
    }
  }, [])

  return {
    lite,
    reducedMotion,
    isMobile,
    quality: lite ? ('lite' as const) : ('full' as const),
  }
}

export default function HomeV3Page() {
  const scrollRef = useRef<HTMLDivElement>(null)
  const heroTextRef = useRef<HTMLDivElement>(null)
  const aboutTextRef = useRef<HTMLDivElement>(null)
  const progressRef = useRef<ProgressStore>({ p: 0 })
  const { lite, isMobile, quality } = useHeroQuality()

  useEffect(() => {
    const el = scrollRef.current
    const heroEl = heroTextRef.current
    const aboutEl = aboutTextRef.current
    if (!el) return

    const st = ScrollTrigger.create({
      trigger: el,
      start: 'top top',
      end: '+=250%',
      scrub: 0.6,
      onUpdate: (self) => {
        const p = self.progress
        progressRef.current.p = p
        if (heroEl) {
          let opacity = 1
          let y = 0
          let pe: 'auto' | 'none' = 'auto'
          if (p < 0.15) {
            opacity = 1
            y = 0
            pe = 'auto'
          } else if (p > 0.4) {
            opacity = 0
            y = -24
            pe = 'none'
          } else {
            const t = (p - 0.15) / (0.4 - 0.15)
            opacity = 1 - t
            y = -24 * t
            pe = 'none'
          }
          gsap.set(heroEl, { opacity, y, pointerEvents: pe })
        }
        if (aboutEl) {
          let opacity = 0
          let pe: 'auto' | 'none' = 'none'
          if (p < 0.5) {
            opacity = 0
            pe = 'none'
          } else if (p >= 0.75) {
            opacity = 1
            pe = 'auto'
          } else {
            opacity = (p - 0.5) / 0.25
            pe = opacity > 0.6 ? 'auto' : 'none'
          }
          gsap.set(aboutEl, { opacity, pointerEvents: pe })
        }
      },
    })

    return () => {
      st.kill()
    }
  }, [])

  useEffect(() => {
    const onRefresh = () => ScrollTrigger.refresh()
    window.addEventListener('resize', onRefresh)
    return () => window.removeEventListener('resize', onRefresh)
  }, [])

  return (
    <div className="hv3-page">
      <header className="hv3-topbar">
        <Logo />
        <Link to={contactFormPath()} className="hv3-topbar__contact">
          Contact
        </Link>
      </header>

      <div ref={scrollRef} className="hv3-scroll">
        <section className="hv3-hero" aria-label="Hero">
          <div className="hv3-hero__inner">
            <div className="hv3-hero__canvas">
              <Suspense
                fallback={<div className="hv3-canvas-placeholder" aria-hidden />}
              >
                <ZAnatomy
                  progressRef={progressRef}
                  interactive={!lite}
                  quality={quality}
                  placement={isMobile ? 'mobile' : 'desktop'}
                  className="hv3-canvas-mount"
                />
              </Suspense>
            </div>
            <div className="hv3-hero__text hv3-hero__text--enter">
              <div ref={heroTextRef} className="hv3-hero__text-scroll">
                <span className="hv3-rule" aria-hidden />
                <p className="hv3-eyebrow">ZELDAPRO</p>
                <h1 className="hv3-h1">Intelligence takes shape.</h1>
                <h2 className="hv3-h2">We engineer what comes next.</h2>
                <p className="hv3-lead">
                  Zeldapro brings AI, engineering, data and emerging technologies
                  together to create meaningful business solutions.
                </p>
                <div className="hv3-actions">
                  <a href="/contact" className="hv3-btn hv3-btn--solid">
                    Explore our work
                  </a>
                  <Link to={contactFormPath()} className="hv3-btn hv3-btn--outline">
                    Talk to us
                  </Link>
                </div>
              </div>
              <div
                ref={aboutTextRef}
                className="hv3-hero__about"
                style={{ opacity: 0, pointerEvents: 'none' }}
              >
                <p className="hv3-about__label">01 / ABOUT</p>
                <h2 className="hv3-about__headline">
                  Technology needs direction. Intelligence needs purpose.
                </h2>
                <p className="hv3-about__body">
                  Red is intelligence. Blue is technology. Zeldapro locks them
                  together: AI, data, software and infrastructure, engineered as
                  one system.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>

      <div className="hv3-tail-spacer" aria-hidden />
    </div>
  )
}