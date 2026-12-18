import { gsap } from './gsap'
import { duration, gsapEase, stagger } from './motionConfig'

export type HeroIntroVariant =
  | 'catalog'
  | 'about'
  | 'detail'
  | 'enterprise'
  | 'contact'
  | 'carevie'
  | 'management'
  | 'home'

type HeroIntroOptions = {
  mobile: boolean
  variant: HeroIntroVariant
}

export function createHeroIntroTimeline(root: HTMLElement, options: HeroIntroOptions) {
  const { mobile, variant } = options
  const lineTravel = mobile ? '108%' : '120%'
  const lift = mobile ? 22 : 36

  const illust = root.querySelector('[data-hero="illust"]')
  const label = root.querySelector('[data-hero="label"]')
  const lines = gsap.utils.toArray<HTMLElement>('[data-hero="line"]', root)
  const lead = root.querySelector('[data-hero="lead"]')
  const extras = gsap.utils.toArray<HTMLElement>('[data-hero="extra"]', root)
  const ctas = gsap.utils.toArray<HTMLElement>('[data-hero="cta"]', root)

  const tl = gsap.timeline({
    defaults: { ease: gsapEase.out, overwrite: 'auto' },
  })

  const illustDuration = variant === 'home' ? duration.slow + 0.2 : duration.slow

  if (illust) {
    if (variant === 'home') {
      // Home scene must stay visible — backdrop uses absolute inset-0 on this node.
      tl.fromTo(
        illust,
        { scale: 1.045 },
        {
          scale: 1,
          duration: illustDuration,
          transformOrigin: 'center center',
          clearProps: 'transform',
        },
        0,
      )
    } else {
      tl.fromTo(
        illust,
        { scale: variant === 'detail' ? 1.12 : 1.08, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: illustDuration,
          transformOrigin: 'center center',
          clearProps: 'opacity',
        },
        0,
      )
    }
  }

  const copyStart = illust ? 0.18 : 0

  if (label) {
    tl.fromTo(
      label,
      { y: lineTravel, opacity: 0.001 },
      { y: '0%', opacity: 1, duration: duration.hero * 0.9 },
      copyStart,
    )
  }

  if (lines.length > 0) {
    tl.fromTo(
      lines,
      { y: lineTravel, opacity: 0.001 },
      {
        y: '0%',
        opacity: 1,
        duration: duration.hero,
        stagger:
          variant === 'home' || variant === 'management'
            ? stagger.heroLine
            : stagger.loose,
      },
      copyStart + 0.08,
    )
  }

  if (lead) {
    tl.fromTo(
      lead,
      { y: lift, opacity: 0 },
      { y: 0, opacity: 1, duration: duration.slow },
      '-=0.5',
    )
  }

  if (extras.length > 0) {
    tl.fromTo(
      extras,
      { y: lift * 0.75, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: duration.base,
        stagger: stagger.tight,
      },
      '-=0.42',
    )
  }

  if (ctas.length > 0) {
    tl.fromTo(
      ctas,
      { y: lift * 0.6, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: duration.base,
        stagger: 0.1,
      },
      '-=0.32',
    )
  }

  return tl
}