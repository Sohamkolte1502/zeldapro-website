import privacyHero from '../assets/images/privacy-hero.jpg'
import { Seo } from '../components/layout/Seo'
import { EnterprisePageHero } from '../components/pages/EnterprisePageHero'
import { TermsDocument } from '../components/pages/terms/TermsDocument'
import { Container } from '../components/ui'
import { termsPolicyMeta } from '../data/termsPolicy'
import '../styles/terms-page.css'

export default function TermsPage() {
  return (
    <>
      <Seo
        title="Terms and Conditions"
        description={`Terms and conditions for use of ${termsPolicyMeta.website}. Last updated ${termsPolicyMeta.lastUpdated}.`}
      />
      <EnterprisePageHero
        eyebrow="Legal compliance"
        title={termsPolicyMeta.title}
        description={`Last updated: ${termsPolicyMeta.lastUpdated}`}
        backgroundImage={privacyHero}
        fullViewport
        imagePosition="68% center"
      />
      <section className="terms-doc-section">
        <Container>
          <TermsDocument />
        </Container>
      </section>
    </>
  )
}