import type { ReactNode } from 'react'
import { HeroMaskLine } from '../../animations/HeroIntroParts'

type CatalogHeroLabelProps = {
  children: ReactNode
}

export function CatalogHeroLabel({ children }: CatalogHeroLabelProps) {
  return (
    <p className="catalog-split-hero__label">
      <HeroMaskLine role="label">{children}</HeroMaskLine>
    </p>
  )
}

type CatalogHeroTitleProps = {
  id: string
  children: ReactNode
}

export function CatalogHeroTitle({ id, children }: CatalogHeroTitleProps) {
  return (
    <h1 id={id} className="catalog-split-hero__title">
      {children}
    </h1>
  )
}

export function CatalogHeroBoldChunk({ children }: { children: ReactNode }) {
  return (
    <HeroMaskLine className="zp-hero-mask--inline" as="span">
      <b>{children}</b>
    </HeroMaskLine>
  )
}

export function CatalogHeroLightChunk({ children }: { children: ReactNode }) {
  return (
    <HeroMaskLine className="zp-hero-mask--inline" as="span">
      <span className="catalog-split-hero__title-light">{children}</span>
    </HeroMaskLine>
  )
}