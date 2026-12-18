import type { LucideIcon } from 'lucide-react'
import {
  iconForIndustrySlug,
  iconForServiceSlug,
  iconForSolutionSlug,
} from '../../catalog/catalogIcons'
import { getIndustryHeroImage } from './industryHeroImages'
import { getServiceHeroImage } from './serviceHeroImages'
import { getSolutionHeroImage } from './solutionHeroImages'
import type { RelatedCarouselItem } from './relatedCarouselTypes'

export function resolveCarouselImage(item: RelatedCarouselItem): string | null {
  if (item.image) return item.image
  if (item.href.startsWith('/services/')) {
    return getServiceHeroImage(item.slug)
  }
  if (item.href.startsWith('/industries/')) {
    return getIndustryHeroImage(item.slug)
  }
  return getSolutionHeroImage(item.slug)
}

export function resolveCarouselIcon(item: RelatedCarouselItem): LucideIcon {
  if (item.href.startsWith('/services/')) {
    return iconForServiceSlug(item.slug)
  }
  if (item.href.startsWith('/industries/')) {
    return iconForIndustrySlug(item.slug)
  }
  return iconForSolutionSlug(item.slug)
}