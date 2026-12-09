import clsx from 'clsx'
import { useReducedMotion } from 'framer-motion'
import { useRef, type ReactNode } from 'react'
import heroBg from '../../assets/hero.png'
import { InnerHeroBackdrop } from '../inner-hero/InnerHeroBackdrop'
import type { InnerHeroScene } from '../inner-hero/innerHeroConfig'
import { useInnerHeroAnimation } from '../inner-hero/useInnerHeroAnimation'
import { Container } from '../ui'
import { ContactBreadcrumb } from './ContactBreadcrumb'

type ContactBannerProps = {
  variant: 'media' | 'gradient'
  heading: ReactNode
  breadcrumbLinkHub?: boolean
  breadcrumbCurrent?: string
  backgroundSrc?: string
  className?: string
  innerHeroScene?: InnerHeroScene
}

export function ContactBanner(props: ContactBannerProps) {
  if (props.innerHeroScene) {
    return <ContactBannerScene {...props} scene={props.innerHeroScene} />
  }
  return <ContactBannerClassic {...props} />
}

function ContactBannerScene({
  heading,
  breadcrumbLinkHub = true,
  breadcrumbCurrent,
  className,
  scene,
}: ContactBannerProps & { scene: InnerHeroScene }) {
  const shellRef = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const paused = useInnerHeroAnimation(shellRef, scene, reduce)

  return (
    <section
      className={clsx('relative px-4 pb-6 pt-6 sm:px-6 sm:pt-8', className)}
    >
      <Container>
        <div
          ref={shellRef}
          className={clsx(
            'relative min-h-[clamp(18rem,44vw,24rem)] overflow-hidden rounded-3xl',
            'shadow-[0_16px_40px_rgb(11_31_92/0.1)]',
            paused && 'inner-hero--paused',
          )}
        >
          <InnerHeroBackdrop scene={scene} />
          <div className="relative flex h-full min-h-[inherit] flex-col justify-between p-6 sm:p-10 lg:p-12">
            <ContactBreadcrumb
              linkHub={breadcrumbLinkHub}
              current={breadcrumbCurrent}
              tone="light"
            />
            <div className="flex flex-1 flex-col items-center justify-end gap-4 pb-2 text-center sm:gap-6 sm:pb-4">
              <div className="h-[clamp(6.5rem,20vw,9.5rem)] w-full shrink-0" aria-hidden />
              <div className="text-[#0B1F5C]">{heading}</div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}

function ContactBannerClassic({
  variant,
  heading,
  breadcrumbLinkHub = true,
  breadcrumbCurrent,
  backgroundSrc,
  className,
}: ContactBannerProps) {
  const mediaSrc = backgroundSrc ?? heroBg
  return (
    <section
      className={clsx(
        'dark-surface relative px-4 pb-6 pt-6 sm:px-6 sm:pt-8',
        className,
      )}
    >
      <Container>
        <div
          className={clsx(
            'relative min-h-[clamp(16rem,42vw,22rem)] overflow-hidden rounded-3xl',
            'shadow-[0_20px_50px_rgb(8_29_41/0.25)]',
          )}
        >
          {variant === 'media' ? (
            <div className="absolute inset-0" aria-hidden>
              <img
                src={mediaSrc}
                alt=""
                className="absolute inset-0 h-full w-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-brand-950/75" />
              <div className="absolute inset-0 bg-gradient-to-br from-brand-950/90 via-brand-950/60 to-electric-600/25" />
            </div>
          ) : (
            <div
              className="absolute inset-0 bg-gradient-to-br from-brand-950 via-brand-800 to-electric-600/80"
              aria-hidden
            />
          )}

          <div className="relative flex h-full min-h-[inherit] flex-col justify-between p-6 sm:p-10 lg:p-12">
            <ContactBreadcrumb
              linkHub={breadcrumbLinkHub}
              current={breadcrumbCurrent}
            />
            <div className="flex flex-1 flex-col items-center justify-center py-8 text-center sm:py-10">
              {heading}
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}