import type { InnerHeroScene } from '../inner-hero/innerHeroConfig'
import { InnerPageHero } from '../inner-hero/InnerPageHero'

type CatalogHeroProps = {
  eyebrow: string
  title: string
  description: string
  variant?: 'services' | 'solutions' | 'industries'
}

const sceneMap: Record<NonNullable<CatalogHeroProps['variant']>, InnerHeroScene> = {
  services: 'services',
  solutions: 'solutions',
  industries: 'industries',
}

export function CatalogHero({
  eyebrow,
  title,
  description,
  variant = 'services',
}: CatalogHeroProps) {
  return (
    <InnerPageHero
      scene={sceneMap[variant]}
      eyebrow={eyebrow}
      title={title}
      description={description}
    />
  )
}