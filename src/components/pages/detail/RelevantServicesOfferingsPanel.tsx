import clsx from 'clsx'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { createElement, useId, useState } from 'react'
import { Link } from 'react-router-dom'
import type { Service } from '../../../data'
import { iconForServiceSlug } from '../../catalog/catalogIcons'
import { Container } from '../../ui'
import { contactServicesPath } from '../../../utils/contactPaths'
import { getServiceHeroImage } from './serviceHeroImages'
import {
  detailFocusOutline,
  detailSectionTitleClass,
  offeringsIconAccent,
  offeringsNumberClass,
  offeringsDiscussButtonClass,
  offeringsOutlineButtonClass,
  offeringsTabSelectedClass,
  type DetailAccent,
} from './detailAccent'

type RelevantServicesOfferingsPanelProps = {
  sectionId: string
  heading: string
  description: string
  services: Service[]
  /** Background band behind the tray (`light` = white page, `muted` = #F5F7FA). */
  bandTone?: 'light' | 'muted' | 'lavender'
  accent?: DetailAccent
}

const OFFERING_IMAGE_COLUMN =
  'relative w-full shrink-0 self-stretch overflow-hidden aspect-[16/10] lg:aspect-auto lg:min-h-[320px] lg:rounded-l-2xl'

const OFFERING_IMAGE =
  'absolute inset-0 block h-full w-full object-cover object-[center_30%]'

function ServiceHeroVisual({
  service,
  accent,
}: {
  service: Service
  accent: DetailAccent
}) {
  const iconColor = offeringsIconAccent(accent)
  const imageUrl = getServiceHeroImage(service.slug)

  if (imageUrl) {
    return (
      <div className={OFFERING_IMAGE_COLUMN}>
        <img
          src={imageUrl}
          alt=""
          width={2400}
          height={1100}
          loading="lazy"
          decoding="async"
          className={OFFERING_IMAGE}
        />
      </div>
    )
  }

  return (
    <div
      className={clsx(
        OFFERING_IMAGE_COLUMN,
        'flex items-center justify-center bg-[#0B1424]',
      )}
    >
      <svg
        className="absolute inset-0 h-full w-full opacity-40"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden
      >
        <defs>
          <pattern
            id={`offerings-grid-${service.slug}`}
            width="40"
            height="40"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 40 0 L 0 0 0 40"
              fill="none"
              stroke={iconColor}
              strokeOpacity="0.15"
              strokeWidth="0.75"
            />
          </pattern>
        </defs>
        <rect
          width="100%"
          height="100%"
          fill={`url(#offerings-grid-${service.slug})`}
        />
      </svg>
      {createElement(iconForServiceSlug(service.slug), {
        size: 48,
        className: clsx('relative z-10', offeringsNumberClass(accent)),
        'aria-hidden': true,
      })}
    </div>
  )
}

function OfferingCardBody({
  service,
  accent,
}: {
  service: Service
  accent: DetailAccent
}) {
  const highlights = service.capabilities.slice(0, 4)

  return (
    <div className="flex flex-col px-6 py-6 sm:px-8 sm:py-7 lg:px-9 lg:py-8">
      <p className="text-sm leading-relaxed text-ink-muted sm:text-base">
        {service.summary}
      </p>

      {highlights.length > 0 ? (
        <ol className="mt-4 grid gap-2.5 lg:mt-5 lg:grid-cols-2 lg:gap-x-6 lg:gap-y-2.5">
          {highlights.map((line, i) => (
            <li
              key={line}
              className="flex gap-2 text-sm leading-snug text-brand-950"
            >
              <span
                className={clsx(
                  'shrink-0 font-semibold tabular-nums',
                  offeringsNumberClass(accent),
                )}
                aria-hidden
              >
                {String(i + 1).padStart(2, '0')}.
              </span>
              <span>{line}</span>
            </li>
          ))}
        </ol>
      ) : null}

      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center lg:mt-6">
        <Link
          to={`/services/${service.slug}`}
          className={clsx(
            'inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors',
            accent !== 'brand' && 'border bg-white',
            offeringsOutlineButtonClass(accent),
          )}
        >
          View service detail
          <ArrowRight size={16} aria-hidden />
        </Link>
        <Link
          to={contactServicesPath(service.slug)}
          className={clsx(
            'inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors',
            offeringsDiscussButtonClass(accent),
          )}
        >
          Discuss with Zeldapro
          <ArrowRight size={16} aria-hidden />
        </Link>
      </div>
    </div>
  )
}

export function RelevantServicesOfferingsPanel({
  sectionId,
  heading,
  description,
  services,
  bandTone = 'light',
  accent = 'brand',
}: RelevantServicesOfferingsPanelProps) {
  const reduceMotion = useReducedMotion()
  const tabListId = useId()
  const [activeIndex, setActiveIndex] = useState(0)
  const active = services[activeIndex] ?? services[0]
  if (!active) return null

  return (
    <section
      id={sectionId}
      className="scroll-mt-nav border-t border-[#E1E8F2] py-14 sm:py-16"
      style={{
        backgroundColor:
          bandTone === 'lavender'
            ? '#F4F3F9'
            : bandTone === 'muted'
              ? '#F5F7FA'
              : '#ffffff',
      }}
    >
      <Container>
        <div className="max-w-3xl">
          <h2 className={detailSectionTitleClass(accent)}>{heading}</h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
            {description}
          </p>
        </div>

        {services.length > 1 ? (
          <ul
            role="tablist"
            aria-labelledby={`${tabListId}-label`}
            className="mt-6 flex gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] sm:mt-8 sm:gap-2.5 [&::-webkit-scrollbar]:hidden"
          >
            <span id={`${tabListId}-label`} className="sr-only">
              {heading}
            </span>
            {services.map((service, index) => {
              const selected = index === activeIndex
              return (
                <li key={service.slug} role="presentation" className="shrink-0">
                  <button
                    type="button"
                    role="tab"
                    id={`${tabListId}-tab-${service.slug}`}
                    aria-selected={selected}
                    aria-controls={`${tabListId}-panel`}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setActiveIndex(index)}
                    className={clsx(
                      'whitespace-nowrap rounded-lg px-4 py-2.5 text-left text-sm font-medium transition-colors sm:text-[0.95rem]',
                      'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2',
                      detailFocusOutline(accent),
                      selected
                        ? offeringsTabSelectedClass(accent)
                        : 'text-ink-muted hover:text-brand-950',
                    )}
                  >
                    {service.title}
                  </button>
                </li>
              )
            })}
          </ul>
        ) : (
          <p className="mt-6 text-sm font-medium text-brand-950 sm:mt-8">
            {active.title}
          </p>
        )}

        <div
          role="tabpanel"
          id={`${tabListId}-panel`}
          aria-labelledby={`${tabListId}-tab-${active.slug}`}
          className="mt-4 w-full overflow-hidden rounded-2xl border border-[#E1E8F2] bg-white shadow-[0_8px_32px_rgb(8_29_41/0.08)] sm:mt-5"
        >
          {reduceMotion ? (
            <div className="grid grid-cols-1 items-stretch lg:grid-cols-[2fr_3fr]">
              <ServiceHeroVisual service={active} accent={accent} />
              <OfferingCardBody service={active} accent={accent} />
            </div>
          ) : (
            <motion.div
              key={active.slug}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.2 }}
              className="grid grid-cols-1 items-stretch lg:grid-cols-[2fr_3fr]"
            >
              <ServiceHeroVisual service={active} accent={accent} />
              <OfferingCardBody service={active} accent={accent} />
            </motion.div>
          )}
        </div>
      </Container>
    </section>
  )
}