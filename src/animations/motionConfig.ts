/**
 * Site-wide motion tokens — reuse across GSAP, Framer Motion, and CSS.
 * Toggle intensity or disable feature groups here for quick art direction passes.
 */

export const motionFeatures = {
  lenis: true,
  /** Reserved for Stage 4+ */
  customCursor: true,
  magneticButtons: true,
  cardTilt: true,
  pageTransitions: true,
  preloader: true,
} as const

/** Framer Motion cubic-bezier ≈ GSAP power3.out */
export const easeOutPremium = [0.22, 1, 0.36, 1] as const

export const gsapEase = {
  out: 'power3.out',
  inOut: 'power3.inOut',
  snap: 'power2.out',
} as const

export const duration = {
  instant: 0.2,
  fast: 0.35,
  base: 0.55,
  slow: 0.75,
  hero: 1.05,
  scrub: 1.2,
} as const

export const stagger = {
  tight: 0.05,
  base: 0.08,
  loose: 0.12,
  heroLine: 0.14,
} as const

export const offsetY = {
  mobile: 16,
  desktop: 32,
  heroMobile: 22,
  heroDesktop: 40,
} as const

export const viewport = {
  section: { once: true as const, margin: '0px 0px -10% 0px', amount: 0.2 as const },
  sectionMobile: { once: true as const, margin: '0px 0px -8% 0px', amount: 0.15 as const },
  home: { once: true as const, margin: '-12% 0px', amount: undefined },
  homeMobile: { once: true as const, margin: '-8% 0px', amount: undefined },
}

export const scrollReveal = {
  batchStart: 'top 88%',
  headingStart: 'top 86%',
} as const

export const lenisConfig = {
  /** Smooth scroll only at lg+; mobile uses native scrolling */
  desktopQuery: '(min-width: 1024px)',
  lerp: 0.09,
  wheelMultiplier: 0.95,
  touchMultiplier: 1.4,
  smoothWheel: true,
} as const

export type RevealPreset = 'section' | 'home'

export function revealMotion(preset: RevealPreset, mobile: boolean) {
  const isHome = preset === 'home'
  return {
    y: mobile
      ? isHome
        ? offsetY.mobile
        : 20
      : isHome
        ? offsetY.desktop
        : 20,
    duration: mobile
      ? isHome
        ? duration.fast + 0.1
        : duration.base
      : isHome
        ? duration.slow - 0.05
        : duration.base,
    delayScale: mobile ? 0.65 : 1,
    viewport: mobile
      ? isHome
        ? viewport.homeMobile
        : viewport.sectionMobile
      : isHome
        ? viewport.home
        : viewport.section,
  }
}