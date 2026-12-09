import { Seo } from '../components/layout/Seo'
import { Container } from '../components/ui'

const DESCRIPTION =
  'Meet the Zeldapro management team—leaders driving enterprise AI, software engineering, and technology consulting with purpose and responsibility.'

export default function ManagementTeamPage() {
  return (
    <>
      <Seo title="Management Team" description={DESCRIPTION} />
      <Container className="py-16 sm:py-20">
        <h1 className="font-heading text-3xl font-medium text-brand-950 sm:text-4xl">
          Management Team
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-muted">
          {DESCRIPTION}
        </p>
      </Container>
    </>
  )
}