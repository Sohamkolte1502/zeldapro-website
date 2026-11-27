import { company } from '../../data'

export type ApproachStageMeta = {
  index: number
  number: string
  slug: string
  title: string
  summary: string
  activities: [string, string, string]
  rangeStart: number
  rangeEnd: number
  focusProgress: number
}

const stageActivities: Record<string, [string, string, string]> = {
  discover: [
    'Stakeholder & goal alignment',
    'Data & readiness assessment',
    'Integration landscape mapping',
  ],
  design: [
    'Target system architecture',
    'Experience & governance design',
    'Success metrics & KPIs',
  ],
  engineer: [
    'Iterative software & AI builds',
    'Automated testing & QA gates',
    'Security & operational docs',
  ],
  integrate: [
    'App, data & infra connection',
    'Live data-flow validation',
    'Runbooks & team enablement',
  ],
  evolve: [
    'Continuous performance monitoring',
    'Model & workflow refinement',
    'Capability expansion at scale',
  ],
}

export const approachCopy = {
  eyebrow: 'How we work',
  heading: 'Great technology is built through a journey.',
  subline:
    'Explore how we transform business challenges into intelligent solutions.',
} as const

export const approachStages: ApproachStageMeta[] = company.approachSteps.map(
  (step, index) => ({
    index,
    number: String(index + 1).padStart(2, '0'),
    slug: step.slug,
    title: step.title,
    summary: step.summary,
    activities: stageActivities[step.slug] ?? [
      'Structured discovery',
      'Disciplined engineering',
      'Measurable outcomes',
    ],
    rangeStart: index * 0.2,
    rangeEnd: (index + 1) * 0.2,
    focusProgress: index * 0.2 + 0.1,
  }),
)
