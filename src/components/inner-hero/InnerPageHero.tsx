import clsx from 'clsx'
import { useReducedMotion } from 'framer-motion'
import { useRef, type CSSProperties, type ReactNode } from 'react'
import '../../styles/inner-hero.css'
import { Container } from '../ui'
import { INNER_HERO_SCENES, type InnerHeroScene, type InnerHeroTint } from './innerHeroConfig'
import { InnerHeroSceneSvg } from './InnerHeroSceneSvg'
import { useInnerHeroAnimation } from './useInnerHeroAnimation'

type InnerPageHeroProps = {
  scene: InnerHeroScene
  tint?: Partial<InnerHeroTint>
  eyebrow?: string
  title: ReactNode
  description?: ReactNode
  children?: ReactNode
  headerSlot?: ReactNode
  align?: 'center' | 'start'
  className?: string
  stageClassName?: string
  copyClassName?: string
  compact?: boolean
}

export function InnerPageHero({
  scene,
  tint,
  eyebrow,
  title,
  description,
  children,
  headerSlot,
  align = 'center',
  className,
  stageClassName,
  copyClassName,
  compact = false,
}: InnerPageHeroProps) {
  const root = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const paused = useInnerHeroAnimation(root, scene, reduce)
  const cfg = INNER_HERO_SCENES[scene]
  const sky = { ...cfg.tint, ...tint }
  const style = {
    '--ih-sky-top': sky.top,
    '--ih-sky-mid': sky.mid,
    '--ih-sky-bottom': sky.bottom,
  } as CSSProperties

  return (
    <section
      ref={root}
      className={clsx(
        'inner-hero hero-bg text-[var(--ih-navy)]',
        compact ? 'inner-hero--compact' : 'inner-hero--viewport',
        paused && 'inner-hero--paused',
        align === 'center' ? 'inner-hero--align-center' : 'inner-hero--align-start',
        className,
      )}
      style={style}
    >
      <div className="inner-hero__grain" aria-hidden />
      <div className="inner-hero__scrim" aria-hidden />
      <div className="inner-hero__shell">
        {headerSlot ? (
          <Container className="inner-hero__header relative z-[3] px-4 sm:px-6">
            {headerSlot}
          </Container>
        ) : null}
        <Container
          className={clsx(
            'inner-hero__content relative z-[2] flex flex-1 flex-col px-4 sm:px-6',
            align === 'center' ? 'items-center text-center' : 'items-start text-left',
          )}
        >
          <div className={clsx('inner-hero__stage', stageClassName)}>
            <InnerHeroSceneSvg scene={scene} reduceMotion={!!reduce} />
          </div>
          <div
            className={clsx(
              'inner-hero__copy',
              align === 'center' && 'inner-hero__copy--center',
              compact && 'inner-hero__copy--compact',
              copyClassName,
            )}
          >
            {eyebrow ? <p className="inner-hero__eyebrow">{eyebrow}</p> : null}
            <h1
              className={clsx(
                'inner-hero__title',
                eyebrow ? 'mt-3 sm:mt-4' : 'mt-0',
                align === 'center' && 'inner-hero__title--center',
              )}
            >
              {title}
            </h1>
            {description ? (
              <p
                className={clsx(
                  'inner-hero__description mt-4 sm:mt-5',
                  align === 'center' && 'inner-hero__description--center',
                )}
              >
                {description}
              </p>
            ) : null}
            {children ? (
              <div
                className={clsx(
                  'inner-hero__actions mt-6 sm:mt-8',
                  align === 'center' && 'flex justify-center',
                )}
              >
                {children}
              </div>
            ) : null}
          </div>
        </Container>
      </div>
    </section>
  )
}