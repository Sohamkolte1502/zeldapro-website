import clsx from 'clsx'
import { useEffect, useState } from 'react'
import { detailFocusOutline, detailNavActiveClass, type DetailAccent } from './detailAccent'

export type SectionNavItem = {
  id: string
  label: string
}

type SectionNavProps = {
  items: SectionNavItem[]
  accent?: DetailAccent
}

export function SectionNav({ items, accent = 'blue' }: SectionNavProps) {
  const [activeId, setActiveId] = useState(items[0]?.id ?? '')

  useEffect(() => {
    const sections = items
      .map((item) => document.getElementById(item.id))
      .filter(Boolean) as HTMLElement[]
    if (sections.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id)
        }
      },
      {
        rootMargin: '-40% 0px -45% 0px',
        threshold: [0, 0.25, 0.5],
      },
    )

    sections.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [items])

  return (
    <nav
      aria-label="On this page"
      className="detail-section-nav sticky top-[var(--nav-h)] z-40 border-b border-[#DCE5EA] bg-[#F6F8F9]/95 backdrop-blur-sm"
    >
      <div className="mx-auto w-full max-w-content px-5 sm:px-6 lg:px-8">
        <ul className="flex gap-1 overflow-x-auto py-2.5 [-ms-overflow-style:none] [scrollbar-width:none] sm:gap-2 [&::-webkit-scrollbar]:hidden">
          {items.map((item) => {
            const active = item.id === activeId
            return (
              <li key={item.id} className="shrink-0">
                <a
                  href={`#${item.id}`}
                  className={clsx(
                    'inline-flex min-h-12 items-center whitespace-nowrap rounded-full px-4 py-2.5 text-sm font-medium transition-colors lg:min-h-0 lg:px-3 lg:py-1.5',
                    active
                      ? detailNavActiveClass(accent)
                      : 'text-brand-950 hover:bg-[#F5F7FA]',
                    'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2',
                    detailFocusOutline(accent),
                  )}
                  aria-current={active ? 'location' : undefined}
                >
                  {item.label}
                </a>
              </li>
            )
          })}
        </ul>
      </div>
    </nav>
  )
}