import { contactTopicBySlug } from '../data/contactTopics'

export const CONTACT_FORM_HASH = 'contact-form'

export type ContactFormPathOptions = {
  topic?: string
  service?: string
  blueprint?: string
}

/** Lead capture entry points used across CTAs. */
export function contactFormPath(options?: ContactFormPathOptions): string {
  const params = new URLSearchParams()
  if (options?.topic) params.set('topic', options.topic)
  if (options?.service) params.set('service', options.service)
  if (options?.blueprint) params.set('blueprint', options.blueprint)
  const qs = params.toString()
  return qs ? `/contact?${qs}#${CONTACT_FORM_HASH}` : `/contact#${CONTACT_FORM_HASH}`
}

export function contactHubPath(): string {
  return contactFormPath()
}

const TOPIC_QUERY_ALIASES: Record<string, string> = {
  services: 'request-for-services',
  'ai-solutions': 'ai-solutions-enquiry',
  industries: 'industry-enquiry',
}

const SLUG_TO_TOPIC_QUERY: Record<string, string> = {
  'request-for-services': 'services',
  'ai-solutions-enquiry': 'ai-solutions',
  'industry-enquiry': 'industries',
}

export function slugFromTopicQuery(
  query: string | null | undefined,
): string | undefined {
  if (!query?.trim()) return undefined
  const normalized = query.trim().toLowerCase()
  const slug = TOPIC_QUERY_ALIASES[normalized] ?? normalized
  return contactTopicBySlug(slug) ? slug : undefined
}

export function topicQueryFromSlug(slug: string): string {
  return SLUG_TO_TOPIC_QUERY[slug] ?? slug
}

export function contactServicesPath(serviceSlug?: string): string {
  return contactFormPath({
    topic: 'services',
    service: serviceSlug,
  })
}

export function contactSolutionsPath(): string {
  return contactFormPath({ topic: 'ai-solutions' })
}

export function contactIndustryPath(): string {
  return contactFormPath({ topic: 'industries' })
}

export function contactTopicPath(topicSlug: string): string {
  if (topicSlug === 'careers') {
    return '/contact/careers'
  }
  return contactFormPath({ topic: topicQueryFromSlug(topicSlug) })
}