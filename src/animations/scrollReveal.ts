import { duration, gsapEase, stagger } from './motionConfig'
import { gsap, ScrollTrigger } from './gsap'

export type ScrollRevealBatchOptions = {
  mobile: boolean
  /** Selector for stagger children */
  itemSelector?: string
  start?: string
}

export function mountScrollRevealBatch(
  root: HTMLElement,
  options: ScrollRevealBatchOptions,
) {
  const {
    mobile,
    itemSelector = '[data-scroll-item]',
    start = 'top 88%',
  } = options

  const items = gsap.utils.toArray<HTMLElement>(itemSelector, root)
  if (items.length === 0) return () => {}

  const y = mobile ? 26 : 44
  const dur = mobile ? duration.base : duration.slow

  const triggers = ScrollTrigger.batch(items, {
    start,
    once: true,
    onEnter: (batch) => {
      gsap.fromTo(
        batch,
        { y, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: dur,
          stagger: mobile ? stagger.tight : stagger.base,
          ease: gsapEase.out,
          overwrite: 'auto',
          clearProps: 'opacity,transform',
        },
      )
    },
  })

  return () => {
    triggers.forEach((t) => t.kill())
  }
}

export type ScrollRevealHeadingOptions = {
  mobile: boolean
  start?: string
}

/** Masked line rise on scroll (inner `.zp-scroll-mask__inner`). */
export function mountScrollHeadingReveal(
  heading: HTMLElement,
  options: ScrollRevealHeadingOptions,
) {
  const inner = heading.querySelector<HTMLElement>('.zp-scroll-mask__inner')
  if (!inner) return () => {}

  const { mobile, start = 'top 86%' } = options
  const travel = mobile ? '108%' : '118%'

  const trigger = ScrollTrigger.create({
    trigger: heading,
    start,
    once: true,
    onEnter: () => {
      gsap.fromTo(
        inner,
        { y: travel, opacity: 0.001 },
        {
          y: '0%',
          opacity: 1,
          duration: duration.hero,
          ease: gsapEase.out,
          clearProps: 'opacity,transform',
        },
      )
    },
  })

  return () => {
    trigger.kill()
  }
}