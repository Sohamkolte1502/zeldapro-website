import clsx from 'clsx'
import type { ElementType, ReactNode } from 'react'
import { useRef } from 'react'
import { useScrollRevealBatch, useScrollRevealHeading } from './useScrollReveal'

type ScrollRevealGroupProps = {
  children: ReactNode
  className?: string
  as?: ElementType
  itemSelector?: string
  start?: string
}

/** Staggers `[data-scroll-item]` children when they enter the viewport. */
export function ScrollRevealGroup({
  children,
  className,
  as: Tag = 'div',
  itemSelector,
  start,
}: ScrollRevealGroupProps) {
  const ref = useRef<HTMLElement>(null)
  useScrollRevealBatch(ref, { itemSelector, start })

  return (
    <Tag ref={ref as never} className={clsx('scroll-reveal-group', className)}>
      {children}
    </Tag>
  )
}

type ScrollRevealItemProps = {
  children: ReactNode
  className?: string
  as?: ElementType
}

export function ScrollRevealItem({
  children,
  className,
  as: Tag = 'div',
}: ScrollRevealItemProps) {
  return (
    <Tag data-scroll-item className={className}>
      {children}
    </Tag>
  )
}

type ScrollRevealHeadingProps = {
  children: ReactNode
  className?: string
  as?: ElementType
  id?: string
}

export function ScrollRevealHeading({
  children,
  className,
  as: Tag = 'h2',
  id,
}: ScrollRevealHeadingProps) {
  const ref = useRef<HTMLElement>(null)
  useScrollRevealHeading(ref)

  return (
    <Tag
      id={id}
      ref={ref as never}
      className={clsx('scroll-reveal-heading', className)}
    >
      <span className="zp-scroll-mask">
        <span className="zp-scroll-mask__inner">{children}</span>
      </span>
    </Tag>
  )
}