import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ScrollRevealGroup } from '../../animations/ScrollReveal'
import { CatalogWireIcon } from './CatalogWireIcon'

export type CatalogCardItem = {
  slug: string
  title: string
  summary: string
}

type CatalogCardGridProps = {
  items: CatalogCardItem[]
  basePath: string
  linkLabel?: string
  /** Defaults to `${basePath}/${item.slug}` */
  getItemTo?: (item: CatalogCardItem) => string
}

export function CatalogCardGrid({
  items,
  basePath,
  linkLabel = 'Learn more',
  getItemTo,
}: CatalogCardGridProps) {
  return (
    <ScrollRevealGroup as="ul" className="grid gap-5 sm:gap-6 lg:grid-cols-2">
      {items.map((item, index) => (
        <li
          key={item.slug}
          id={item.slug}
          data-scroll-item
          className="scroll-mt-nav"
        >
          <Link
            to={getItemTo ? getItemTo(item) : `${basePath}/${item.slug}`}
            className="catalog-card catalog-card__link zp-tilt group flex h-full gap-5 rounded-[1.35rem] p-6 sm:gap-6 sm:p-8"
          >
            <CatalogWireIcon index={index} />
            <span className="flex min-w-0 flex-1 flex-col">
              <span className="catalog-card__title font-heading text-xl font-semibold tracking-tight text-black sm:text-[1.35rem]">
                {item.title}
              </span>
              <span className="catalog-card__summary mt-3 flex-1 text-sm leading-relaxed text-black sm:text-[0.95rem]">
                {item.summary}
              </span>
              <span className="catalog-card__cta zp-inner-link-accent mt-5 inline-flex items-center gap-2 text-sm font-semibold text-black transition group-hover:gap-2.5">
                {linkLabel}
                <ArrowRight size={16} aria-hidden className="transition group-hover:translate-x-0.5" />
              </span>
            </span>
          </Link>
        </li>
      ))}
    </ScrollRevealGroup>
  )
}