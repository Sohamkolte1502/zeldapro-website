import clsx from 'clsx'
import { forwardRef, useEffect, useRef, useState, type HTMLAttributes, type ReactNode } from 'react'

type SectionAtmosphereProps = HTMLAttributes<HTMLElement> & {
  children: ReactNode
  tone?: 'default' | 'muted' | 'capabilities'
  /** Hide floating shapes (triangle, frame, blurs) that sit behind content. */
  hideDecor?: boolean
}

export const SectionAtmosphere = forwardRef<HTMLElement, SectionAtmosphereProps>(function SectionAtmosphere({
  children,
  className,
  tone = 'default',
  hideDecor = false,
  ...props
}, ref) {
  const localRef = useRef<HTMLElement>(null)
  const mergedRef = (node: HTMLElement | null) => {
    localRef.current = node
    if (typeof ref === 'function') ref(node)
    else if (ref) ref.current = node
  }
  const [inView, setInView] = useState(true)
  const [tabHidden, setTabHidden] = useState(false)
  const animPaused = !inView || tabHidden

  useEffect(() => {
    const node = localRef.current
    if (!node || hideDecor) return
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), {
      threshold: 0.05,
      rootMargin: '48px 0px',
    })
    io.observe(node)
    return () => io.disconnect()
  }, [hideDecor])

  useEffect(() => {
    if (hideDecor) return
    const onVis = () => setTabHidden(document.hidden)
    document.addEventListener('visibilitychange', onVis)
    setTabHidden(document.hidden)
    return () => document.removeEventListener('visibilitychange', onVis)
  }, [hideDecor])

  const toneClass =
    tone === 'capabilities'
      ? 'hn-section-capabilities'
      : tone === 'muted'
        ? 'hn-section-tint'
        : 'hn-section-canvas'

  return (
    <section
      ref={mergedRef}
      {...props}
      className={clsx(
        'relative overflow-hidden',
        toneClass,
        animPaused && 'hn-section-atmosphere--paused',
        className,
      )}
    >
      {!hideDecor ? (
        <>
          <span
            className="hn-atmos-decor hn-atmos-decor--a hn-atmos-blur hn-float pointer-events-none absolute -left-16 top-20 h-56 w-56 rounded-full bg-[var(--hn-blue)]/[0.15] blur-3xl"
            aria-hidden
          />
          <span
            className="hn-atmos-decor hn-atmos-decor--b hn-atmos-blur hn-float pointer-events-none absolute -right-12 bottom-8 h-64 w-64 rounded-full bg-[var(--hn-teal)]/[0.15] blur-3xl"
            aria-hidden
            style={{ animationDelay: '-4s' }}
          />
          <svg
            className="hn-atmos-decor hn-atmos-decor--c hn-orbit pointer-events-none absolute right-[8%] top-[12%] h-40 w-40 opacity-30"
            viewBox="0 0 120 120"
            aria-hidden
          >
            <polygon points="60,8 108,95 12,95" fill="none" stroke="var(--hn-teal-mid)" strokeWidth="1" />
            <circle cx="60" cy="60" r="44" fill="none" stroke="var(--hn-blue)" strokeWidth="1" strokeDasharray="4 8" />
          </svg>
          <svg
            data-hn-atmosphere="frame"
            className="hn-atmos-decor hn-atmos-decor--d pointer-events-none absolute bottom-[18%] left-[6%] h-28 w-28 opacity-25"
            viewBox="0 0 100 100"
            aria-hidden
          >
            <rect
              x="20"
              y="20"
              width="60"
              height="60"
              rx="12"
              fill="none"
              stroke="var(--hn-navy)"
              strokeWidth="1"
              className="hn-float"
            />
          </svg>
          <span
            className="hn-atmos-decor hn-atmos-decor--e hn-float pointer-events-none absolute left-[42%] top-[38%] h-3 w-3 rounded-full bg-[var(--hn-blue)] opacity-35"
            aria-hidden
          />
        </>
      ) : null}
      <div className="relative z-[1]">{children}</div>
    </section>
  )
})