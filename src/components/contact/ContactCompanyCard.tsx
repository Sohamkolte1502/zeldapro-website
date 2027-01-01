import { contactCompanyBox } from '../../data/contactPage'

export function ContactCompanyCard() {
  const { title, email, emailHref, phoneDisplay, phoneHref, address } =
    contactCompanyBox

  return (
    <aside
      className="contact-company-card contact-cyera-hero__panel"
      aria-labelledby="contact-company-card-title"
    >
      <h2 id="contact-company-card-title" className="contact-company-card__title">
        {title}
      </h2>
      <dl className="contact-company-card__list">
        <div className="contact-company-card__row">
          <dt>Email</dt>
          <dd>
            <a href={emailHref}>{email}</a>
          </dd>
        </div>
        <div className="contact-company-card__row">
          <dt>Phone</dt>
          <dd>
            <a href={phoneHref}>{phoneDisplay}</a>
          </dd>
        </div>
        <div className="contact-company-card__row">
          <dt>Address</dt>
          <dd>{address}</dd>
        </div>
      </dl>
    </aside>
  )
}