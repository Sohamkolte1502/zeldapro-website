export type InnerHeroScene =
  | 'industries'
  | 'solutions'
  | 'services'
  | 'about'
  | 'careers'
  | 'insights'
  | 'contact'

export type InnerHeroTint = {
  top: string
  mid: string
  bottom: string
}

type SceneConfig = {
  tint: InnerHeroTint
  eyebrow: string
}

export const INNER_HERO_SCENES: Record<InnerHeroScene, SceneConfig> = {
  industries: {
    tint: { top: '#A9C4FF', mid: '#DCE8FF', bottom: '#F4F7FB' },
    eyebrow: '#19B6A6',
  },
  solutions: {
    tint: { top: '#C3B8FF', mid: '#E6E0FF', bottom: '#F7F5FF' },
    eyebrow: '#7A6BFF',
  },
  services: {
    tint: { top: '#FFC9B0', mid: '#FFE9DC', bottom: '#FFF8F3' },
    eyebrow: '#2F4FE0',
  },
  about: {
    tint: { top: '#9FE8E0', mid: '#C5E4FF', bottom: '#F4F7FB' },
    eyebrow: '#19B6A6',
  },
  careers: {
    tint: { top: '#FFD0C4', mid: '#FFE4D6', bottom: '#FFF8F3' },
    eyebrow: '#FF7A8A',
  },
  insights: {
    tint: { top: '#B8D4FF', mid: '#E0D8FF', bottom: '#F5F3FF' },
    eyebrow: '#2F4FE0',
  },
  contact: {
    tint: { top: '#A8E6EE', mid: '#DDF3F6', bottom: '#F7FCFD' },
    eyebrow: '#2F4FE0',
  },
}