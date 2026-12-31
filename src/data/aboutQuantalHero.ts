import type { ParticleShape } from '../components/ui/quantal-hero'
import { aboutPageMeta } from './aboutPage'

/** About fold: particle canvas + Zeldapro hero copy from `aboutPageMeta`. */
export const aboutQuantalHeroSettings = {
  initialShape: 'torus' as ParticleShape,
  autoCycleShapes: true,
  particleCount: 2800,
  interactive: true,
  headlineLines: [
    { bold: 'We do not just build', light: 'technology.' },
    { bold: 'We build', light: 'possibilities.' },
  ] as const,
  subtitle: aboutPageMeta.subtitle,
  primaryCtaLabel: 'Contact Us',
  primaryCtaHref: '/contact',
} as const