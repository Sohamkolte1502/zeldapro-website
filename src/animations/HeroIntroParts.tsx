import clsx from 'clsx'
import type { ElementType, ReactNode } from 'react'
import { useRef } from 'react'
import { useHeroIntro } from './useHeroIntro'
import type { HeroIntroVariant } from './heroIntroTimeline'

type HeroIntroScopeProps = {
  children: ReactNode
  className?: string
  variant: HeroIntroVariant
  as?: ElementType
} & Record<string, unknown>

export function HeroIntroScope({
  children,
  className,
  variant,
  as: Tag = 'div',
  ...rest
}: HeroIntroScopeProps) {
  const rootRef = useRef<HTMLElement>(null)
  useHeroIntro(rootRef, variant)

  return (
    <Tag
      ref={rootRef as never}
      className={clsx('hero-intro-scope', className)}
      {...rest}
    >
      {children}
    </Tag>
  )
}

type HeroMaskLineProps = {
  children: ReactNode
  className?: string
  as?: ElementType
  role?: 'line' | 'label'
}

/** Overflow mask — content stays in DOM for no-JS visibility. */
export function HeroMaskLine({
  children,
  className,
  as: Tag = 'span',
  role = 'line',
}: HeroMaskLineProps) {
  return (
    <Tag className={clsx('zp-hero-mask', className)}>
      <span className="zp-hero-mask__inner" data-hero={role}>
        {children}
      </span>
    </Tag>
  )
}