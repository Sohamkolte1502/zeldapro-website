import { Seo } from '../components/layout/Seo'
import { ContactCyeraHero } from '../components/contact/ContactCyeraHero'
import '../styles/contact-page.css'
import '../styles/contact-cyera-hero.css'
import '../styles/inner-theme.css'

export default function ContactPage() {
  return (
    <>
      <Seo
        title="Contact"
        description="Choose how you would like to connect with Zeldapro for enterprise AI, technology, and software enquiries."
      />
      <div className="contact-page zp-inner-page">
        <ContactCyeraHero />
      </div>
    </>
  )
}