import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { company } from '../../data'
import { contactFormPath } from '../../utils/contactPaths'
import { CtaClosingBackdrop } from '../cta/CtaClosingBackdrop'
import { Container } from '../ui'

type PageCtaProps = {
  heading?: string
  contactTo?: string
}

export function PageCta({
  heading = 'Have an enterprise challenge in mind?',
  contactTo = contactFormPath(),
}: PageCtaProps) {
  return (
    <section className="hn-closing-band hn-gradient-closing dark-surface relative overflow-hidden border-t border-white/10">
      <CtaClosingBackdrop />
      <Container className="relative z-[1] flex flex-col items-start justify-between gap-6 py-12 sm:flex-row sm:items-center sm:py-14">
        <div>
          <h2 className="font-heading text-2xl text-on-dark sm:text-3xl">{heading}</h2>
          <p className="mt-2 max-w-lg text-sm text-on-dark-muted sm:text-base">
            {company.contact.enquiriesNote}
          </p>
        </div>
        <Link
          to={contactTo}
          className="inline-flex items-center gap-2 rounded-md bg-white px-6 py-3 text-sm font-semibold text-brand-950 transition-colors hover:bg-white/92 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          Contact us
          <ArrowRight size={18} aria-hidden />
        </Link>
      </Container>
    </section>
  )
}