import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { contactIndustryPath } from '../../utils/contactPaths'
import '../../styles/catalog-split-hero.css'

type IndustriesCyeraHeroProps = {
  description: string
}

export function IndustriesCyeraHero({ description }: IndustriesCyeraHeroProps) {
  return (
    <section className="catalog-split-hero" aria-labelledby="industries-hero-heading">
      <div className="catalog-split-hero__panels">
        <div className="catalog-split-hero__illust catalog-split-hero__illust--industries">
          <img
            src="/images/industries-hero.svg"
            alt="Hot-air balloons with different patterns rising over hills"
            className="block h-full min-h-full w-full object-cover object-center"
            width={600}
            height={760}
            decoding="async"
            fetchPriority="high"
          />
        </div>
        <div className="catalog-split-hero__content">
          <p className="catalog-split-hero__label">Industries</p>
          <h1 id="industries-hero-heading" className="catalog-split-hero__title">
            <b>Domain understanding.</b>{' '}
            <span className="catalog-split-hero__title-light">Technology that moves</span>{' '}
            <b>business forward.</b>
          </h1>
          <p className="catalog-split-hero__lead">{description}</p>
          <Link to={contactIndustryPath()} className="catalog-split-hero__cta group">
            <span className="catalog-split-hero__cta-label">Talk to our experts</span>
            <span className="catalog-split-hero__cta-icon" aria-hidden>
              <ArrowRight size={16} strokeWidth={2.25} className="text-[#0B1530]" />
            </span>
          </Link>
        </div>
      </div>
    </section>
  )
}