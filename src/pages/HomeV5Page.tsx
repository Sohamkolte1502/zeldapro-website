import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { motion } from 'framer-motion'
import {
  lazy,
  Suspense,
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from 'react'
import { createPortal } from 'react-dom'
import { Link } from 'react-router-dom'
import { Navbar } from '../components/layout/Navbar'
import { useHeroMode } from '../components/cloth/useHeroMode'
import { FallbackZCut } from '../components/cloth/FallbackZCut'
import { PiecesLayer } from '../components/cloth/PiecesLayer'
import { StoryLayer } from '../components/cloth/StoryLayer'
import {
  CUT_JOURNEY_END,
  scrollState,
  STORY_JOURNEY_START,
} from '../components/cloth/scrollState'

function clamp(v: number, lo: number, hi: number): number {
  return Math.max(lo, Math.min(hi, v))
}

gsap.registerPlugin(ScrollTrigger)

const ClothScene = lazy(() =>
  import('../components/cloth/ClothScene').then((m) => ({ default: m.ClothScene })),
)
const HeroFallback = lazy(() =>
  import('../components/cloth/HeroFallback').then((m) => ({ default: m.HeroFallback })),
)

const clothPortalStyle: CSSProperties = {
  position: 'fixed',
  inset: 0,
  zIndex: 0,
  pointerEvents: 'none',
}

export default function HomeV5Page() {
  const mode = useHeroMode()
  const [heroReady, setHeroReady] = useState(false)
  const onComplete = useCallback(() => setHeroReady(true), [])
  const heroContentRef = useRef<HTMLDivElement>(null)
  const cutSectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const prevScrollRestoration = history.scrollRestoration
    history.scrollRestoration = 'manual'
    window.scrollTo(0, 0)
    const prevBg = document.body.style.backgroundColor
    document.body.style.backgroundColor = '#F7F7F4'
    return () => {
      history.scrollRestoration = prevScrollRestoration
      document.body.style.backgroundColor = prevBg
    }
  }, [])

  useEffect(() => {
    if (!cutSectionRef.current) return
    const trigger = ScrollTrigger.create({
      trigger: cutSectionRef.current,
      start: 'top top',
      end: '+=1100%',
      pin: true,
      scrub: 0.6,
      onUpdate: (self) => {
        const p = self.progress
        scrollState.journey = p
        scrollState.story = clamp(
          (p - STORY_JOURNEY_START) / (0.7 - STORY_JOURNEY_START),
          0,
          1,
        )
        scrollState.cut =
          p < CUT_JOURNEY_END
            ? (p / CUT_JOURNEY_END) * 0.5
            : p < 0.7
              ? 0.5
              : 0.5 + ((p - 0.7) / 0.3) * 0.5
      },
    })
    let cancelled = false
    void document.fonts.ready.then(() => {
      if (!cancelled) ScrollTrigger.refresh()
    })
    return () => {
      cancelled = true
      trigger.kill()
    }
  }, [mode])

  useEffect(() => {
    let raf = 0
    const tick = () => {
      const cut = scrollState.cut
      const scrollT = Math.min(1, cut / 0.15)
      const heroEl = heroContentRef.current
      if (heroEl) {
        const base = heroReady ? 1 : 0
        heroEl.style.opacity = String(base * (1 - scrollT))
        heroEl.style.transform = `translateY(${12 * (1 - Number(heroReady)) - 24 * scrollT}px)`
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [heroReady])

  const clothLayer =
    typeof document !== 'undefined'
      ? createPortal(
          <div style={clothPortalStyle}>
            <Suspense fallback={null}>
              {mode === 'live' ? (
                <ClothScene onComplete={onComplete} />
              ) : (
                <>
                  <HeroFallback onComplete={onComplete} />
                  <FallbackZCut />
                </>
              )}
            </Suspense>
          </div>,
          document.body,
        )
      : null

  return (
    <>
      {clothLayer}
      <div className="relative z-10">
        <div className="relative z-50 bg-[#F7F7F4] pointer-events-auto">
          <Navbar />
        </div>

        <main className="relative z-10 pointer-events-none">
          <section className="relative z-10 flex min-h-[100svh] flex-col justify-end px-6 pb-12 pt-28 md:justify-center md:px-12 md:pb-0">
            <motion.div
              ref={heroContentRef}
              className="pointer-events-none w-full md:absolute md:left-[52%] md:top-1/2 md:max-w-xl md:-translate-y-1/2"
              initial={{ opacity: 0, y: 12 }}
              animate={heroReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <p
                className="mb-3 text-sm font-medium tracking-wide text-[#B51224]"
                style={{ fontFamily: "var(--font-body, 'Inter Variable', Inter, system-ui, sans-serif)" }}
              >
                Made to measure
              </p>
              <h1
                className="mb-4 text-[clamp(2rem,4vw,3.4rem)] font-semibold leading-tight text-[#202329]"
                style={{
                  fontFamily: "var(--font-heading, 'Sora Variable', Sora, system-ui, sans-serif)",
                }}
              >
                AI, cut to fit your business.
              </h1>
              <p
                className="mb-8 max-w-md text-[18px] leading-relaxed text-[#4a4d54]"
                style={{ fontFamily: "var(--font-body, 'Inter Variable', Inter, system-ui, sans-serif)" }}
              >
                We design and engineer AI and software around your data, workflows and controls.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <Link
                  to="/contact#contact-form"
                  className="pointer-events-auto inline-flex items-center justify-center rounded-full bg-[#B51224] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#9a0f1f]"
                >
                  Book a fitting
                </Link>
                <a
                  href="#what-we-do"
                  className="pointer-events-auto text-sm font-medium text-[#202329] underline-offset-4 hover:underline"
                >
                  See what we build
                </a>
              </div>
            </motion.div>
          </section>

          {mode === 'live' ? (
            <section
              id="what-we-do"
              ref={cutSectionRef}
              className="relative z-10 overflow-hidden"
              style={{ paddingTop: 'calc(var(--nav-h, 64px) + 32px)' }}
              aria-label="Scroll journey"
            >
              <div className="h-px w-px shrink-0" aria-hidden />
              <StoryLayer variant="live" />
              <PiecesLayer variant="live" />
            </section>
          ) : (
            <section
              id="what-we-do"
              ref={cutSectionRef}
              className="relative z-10 overflow-hidden"
              style={{ paddingTop: 'calc(var(--nav-h, 64px) + 32px)' }}
              aria-label="Scroll journey"
            >
              <div className="h-px w-px shrink-0" aria-hidden />
              <StoryLayer variant="fallback" />
              <PiecesLayer variant="fallback" />
            </section>
          )}
        </main>
      </div>
    </>
  )
}