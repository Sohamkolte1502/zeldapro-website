import { services } from './services'
import { solutions } from './solutions'

export type ClothPiece = {
  id: string
  name: string
  description: string
}

export const GROUP_LABEL = {
  solutions: 'What we make',
  services: 'How we build it',
} as const

export const AI_SOLUTIONS: ClothPiece[] = solutions.map((s) => ({
  id: s.slug,
  name: s.title,
  description: s.whatItIs,
}))

export const SERVICES: ClothPiece[] = services.map((s) => ({
  id: s.slug,
  name: s.title,
  description: s.summary,
}))