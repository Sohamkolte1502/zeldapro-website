import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { company } from '../../data'
import { contactFormPath } from '../../utils/contactPaths'
import { Container } from '../ui'

type ConversationCtaProps = {
  heading: string
  buttonLabel: string
  contactTo?: string
}

export function ConversationCta({
  heading,
  buttonLabel,
  contactTo = contactFormPath(),
}: ConversationCtaProps) {
  return (
    <section className="zp-gradient-closing dark-surface border-t border-white/10">
      <Container className="flex flex-col items-start justify-between gap-6 py-12 sm:flex-row sm:items-center sm:py-14">
        <div>
          <h2 className="font-heading text-2xl text-on-dark sm:text-3xl">
            {heading}
          </h2>
          <p className="mt-2 max-w-lg text-sm text-on-dark-muted sm:text-base">
            {company.contact.enquiriesNote}
          </p>
        </div>
        <Link
          to={contactTo}
          className="inline-flex items-center gap-2 rounded-md bg-white px-6 py-3 text-sm font-semibold text-brand-950 transition-colors hover:bg-white/92 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          {buttonLabel}
          <ArrowRight size={18} aria-hidden />
        </Link>
      </Container>
    </section>
  )
}