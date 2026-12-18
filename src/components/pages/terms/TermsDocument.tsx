import { Link } from 'react-router-dom'
import {
  termsContact,
  termsOfUseParagraphs,
  termsPolicyMeta,
} from '../../../data/termsPolicy'

export function TermsDocument() {
  return (
    <article className="tc-prose" aria-label="Terms and conditions text">
      <p>
        Welcome to our website, {termsPolicyMeta.website}. If you continue to browse and use
        this website, you are agreeing to comply with and be bound by the following terms and
        conditions of use, which together with our{' '}
        <Link to="/privacy">Privacy Policy</Link> govern the relationship between{' '}
        {termsPolicyMeta.legalEntity} and you in relation to this website. If you disagree
        with any part of these terms, please do not use our website.
      </p>
      <p>
        The terms &ldquo;Zeldapro&rdquo;, &ldquo;us&rdquo; or &ldquo;we&rdquo; refer to{' '}
        {termsPolicyMeta.legalEntity}, the owner of the website, registered in India at{' '}
        {termsPolicyMeta.registeredAddress}. The term &ldquo;you&rdquo; refers to the user or
        viewer of our website.
      </p>
      <h2>The use of this website is subject to the following terms of use:</h2>
      {termsOfUseParagraphs.slice(0, 7).map((paragraph) => (
        <p key={paragraph.slice(0, 48)}>{paragraph}</p>
      ))}
      <p>
        Any personal information you share with us through this website is handled in accordance
        with our Privacy Policy at{' '}
        <Link to="/privacy">{termsPolicyMeta.privacyPolicyUrl}</Link>.
      </p>
      {termsOfUseParagraphs.slice(7).map((paragraph) => (
        <p key={paragraph.slice(0, 48)}>{paragraph}</p>
      ))}
      <p>
        For any questions about these terms, contact us at{' '}
        <a href={`mailto:${termsContact.email}`}>{termsContact.email}</a> or{' '}
        <a href={`tel:${termsContact.phoneE164}`}>{termsContact.phone}</a> (
        {termsContact.phoneE164}).
      </p>
    </article>
  )
}