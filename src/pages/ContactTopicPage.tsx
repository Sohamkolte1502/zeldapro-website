import { Navigate, useParams, useSearchParams } from 'react-router-dom'
import { Seo } from '../components/layout/Seo'
import { contactTopicBySlug } from '../data/contactTopics'
import { contactFormPath, topicQueryFromSlug } from '../utils/contactPaths'
import { CareersTopicLayout } from '../sections/contact/CareersTopicLayout'
import NotFoundPage from './NotFoundPage'

export default function ContactTopicPage() {
  const { topic: topicSlug } = useParams()
  const [searchParams] = useSearchParams()
  const topic = topicSlug ? contactTopicBySlug(topicSlug) : undefined
  const serviceFromQuery = searchParams.get('service') ?? undefined

  if (!topic) return <NotFoundPage />

  if (topic.slug === 'careers') {
    return (
      <>
        <Seo title="Careers" description={topic.intro} />
        <CareersTopicLayout topic={topic} />
      </>
    )
  }

  return (
    <Navigate
      to={contactFormPath({
        topic: topicQueryFromSlug(topic.slug),
        service: serviceFromQuery,
      })}
      replace
    />
  )
}