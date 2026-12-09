import clsx from 'clsx'
import { ArrowRight, Clock } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Seo } from '../components/layout/Seo'
import { InnerPageHero } from '../components/inner-hero/InnerPageHero'
import { Container } from '../components/ui'
import { insights } from '../data'
import {
  insightsMetaFields,
  insightsPageMeta,
  insightsTopicHighlights,
} from '../data/insightsPage'
import { HomeNewClosing } from '../sections/home-new/HomeNewClosing'
import '../styles/inner-theme.css'

export default function InsightsIndexPage() {
  const categories = useMemo(
    () => ['All', ...Array.from(new Set(insights.map((a) => a.category))).sort()],
    [],
  )
  const [activeCategory, setActiveCategory] = useState('All')

  const filtered =
    activeCategory === 'All'
      ? insights
      : insights.filter((a) => a.category === activeCategory)

  const featured = insights[0]

  return (
    <>
      <Seo title="Insights" description={insightsPageMeta.seoDescription} />
      <div className="zp-inner-page overflow-x-hidden">
        <div className="border-b border-line">
        <InnerPageHero
          scene="insights"
          eyebrow={insightsPageMeta.eyebrow}
          title={insightsPageMeta.title}
          description={insightsPageMeta.subtitle}
        />
        </div>

      <section className="border-b border-line bg-surface-0">
        <Container className="py-10 sm:py-12">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {insightsMetaFields.map((field) => (
              <div
                key={field.label}
                className="rounded-xl border border-line bg-surface-50 px-4 py-4 shadow-sm"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-subtle">
                  {field.label}
                </p>
                <p className="mt-2 text-sm font-medium leading-snug text-brand-950">
                  {field.value}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {insightsTopicHighlights.map((card) => (
              <div
                key={card.title}
                className="zp-inner-highlight-card rounded-xl border px-5 py-5 shadow-sm"
              >
                <h2 className="font-heading text-base text-brand-950">{card.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{card.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {featured ? (
        <section className="bg-surface-0 py-10 sm:py-12">
          <Container>
            <p className="zp-inner-eyebrow text-xs font-semibold uppercase tracking-[0.14em]">
              Featured draft
            </p>
            <Link
              to={`/insights/${featured.slug}`}
              className="group mt-4 block overflow-hidden rounded-2xl border border-line bg-surface-0 shadow-md transition-shadow hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--zp-cta-violet)] lg:grid lg:grid-cols-[1.15fr_1fr]"
            >
              <div className="zp-inner-featured-panel border-b border-white/15 p-8 lg:border-b-0 lg:border-r">
                <h2 className="mt-4 font-heading text-2xl text-white sm:text-3xl">
                  {featured.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-white/82">
                  {featured.summary}
                </p>
              </div>
              <div className="flex flex-col justify-center p-8">
                <p className="text-sm text-ink-muted">{featured.author}</p>
                <p className="mt-2 flex items-center gap-1.5 text-xs text-ink-subtle">
                  <Clock size={14} aria-hidden />
                  {featured.category} · {featured.readMinutes} min read
                </p>
                <span className="zp-inner-link-accent mt-6 inline-flex items-center gap-1 text-sm font-semibold">
                  Read preview
                  <ArrowRight size={16} aria-hidden />
                </span>
              </div>
            </Link>
          </Container>
        </section>
      ) : null}

      <section className="zp-inner-section-tint py-12 sm:py-14">
        <Container>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-heading text-2xl text-brand-950 sm:text-3xl">
                Latest perspectives
              </h2>
              <p className="mt-2 text-sm text-ink-muted">
                Perspectives on responsible AI, engineering, and enterprise transformation.
              </p>
            </div>
          </div>

          <div
            className="mt-8 flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter by category"
          >
            {categories.map((category) => {
              const selected = category === activeCategory
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  className={clsx(
                    'rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors',
                    selected
                      ? 'zp-inner-tab-active'
                      : 'zp-inner-tab-idle border-line bg-surface-0 text-ink-muted hover:text-brand-950',
                  )}
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              )
            })}
          </div>

          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((article) => (
              <li key={article.slug}>
                <Link
                  to={`/insights/${article.slug}`}
                  className="zp-inner-article-card group flex h-full flex-col rounded-2xl border border-line bg-surface-0 p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--zp-cta-violet)]"
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="zp-inner-article-card__meta text-xs font-medium uppercase tracking-wide text-ink-subtle">
                      {article.category}
                    </span>
                  </div>
                  <h3 className="zp-inner-article-card__title mt-3 font-heading text-lg text-brand-950">
                    {article.title}
                  </h3>
                  <p className="zp-inner-article-card__body mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-ink-muted">
                    {article.summary}
                  </p>
                  <p className="zp-inner-article-card__meta mt-4 flex items-center gap-1.5 text-xs text-ink-subtle">
                    <Clock size={14} aria-hidden />
                    {article.readMinutes} min read
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      </div>
      <HomeNewClosing />
    </>
  )
}