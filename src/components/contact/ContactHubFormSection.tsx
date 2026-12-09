import { ArrowRight, Loader2 } from 'lucide-react'
import {
  type FormEvent,
  type ReactNode,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from 'react'
import { Link, useLocation, useSearchParams } from 'react-router-dom'
import { services } from '../../data'
import { careerRoleAreas } from '../../data/careersForm'
import {
  contactTopicBySlug,
  contactTopics,
  type ContactTopic,
} from '../../data/contactTopics'
import { contactHubPath, slugFromTopicQuery } from '../../utils/contactPaths'
import { Container } from '../ui'
import '../../styles/contact-hub-form.css'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const SERVICE_OTHER = 'other-not-sure'

type FieldKey =
  | 'firstName'
  | 'lastName'
  | 'email'
  | 'company'
  | 'phone'
  | 'topicSlug'
  | 'message'
  | 'service'
  | 'roleArea'
  | 'location'
  | 'linkedinUrl'
  | 'privacyAgreed'

function serviceOptions() {
  return [
    ...services.map((s) => ({ value: s.slug, label: s.title })),
    { value: SERVICE_OTHER, label: 'Other / Not sure' },
  ]
}

function resolveInitialService(slug?: string): string {
  if (!slug) return ''
  const valid = services.some((s) => s.slug === slug)
  return valid ? slug : SERVICE_OTHER
}

function useContactFormAnchor() {
  const location = useLocation()
  useEffect(() => {
    if (location.hash !== '#contact-form') return
    document.getElementById('contact-form')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    })
    const root = document.getElementById('contact-form')
    const first = root?.querySelector<HTMLElement>(
      'input:not([type="hidden"]):not([disabled]), select:not([disabled]), textarea:not([disabled])',
    )
    first?.focus({ preventScroll: true })
  }, [location.hash, location.pathname, location.search])
}

type ContactHubFormSectionProps = {
  layout?: 'page' | 'hero'
}

export function ContactHubFormSection({
  layout = 'page',
}: ContactHubFormSectionProps) {
  const hero = layout === 'hero'
  const formId = useId()
  const statusId = `${formId}-status`
  const formRef = useRef<HTMLFormElement>(null)
  const [searchParams] = useSearchParams()
  const queryTopic = searchParams.get('topic')
  const serviceFromQuery = searchParams.get('service') ?? undefined

  const querySlug = slugFromTopicQuery(queryTopic) ?? ''
  const serviceOptionsList = useMemo(() => serviceOptions(), [])
  const roleOptions = useMemo(() => careerRoleAreas, [])

  const [values, setValues] = useState({
    firstName: '',
    lastName: '',
    email: '',
    company: '',
    phone: '',
    topicSlug: querySlug,
    message: '',
    service: resolveInitialService(serviceFromQuery),
    roleArea: '',
    location: '',
    linkedinUrl: '',
    marketingOptIn: false,
    privacyAgreed: false,
  })
  const [blur, setBlur] = useState<Partial<Record<FieldKey, boolean>>>({})
  const [submittedAttempt, setSubmittedAttempt] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [submitted, setSubmitted] = useState(false)
  const [honeypot, setHoneypot] = useState('')

  useContactFormAnchor()

  useEffect(() => {
    const form = formRef.current
    if (!form) return
    const mq = window.matchMedia('(max-width: 1023px)')
    const onFocusIn = (event: FocusEvent) => {
      if (!mq.matches) return
      const target = event.target
      if (!(target instanceof HTMLElement)) return
      if (!target.matches('input, textarea, select')) return
      window.requestAnimationFrame(() => {
        target.scrollIntoView({ block: 'center', behavior: 'smooth' })
      })
    }
    form.addEventListener('focusin', onFocusIn)
    return () => form.removeEventListener('focusin', onFocusIn)
  }, [submitted, hero])

  useEffect(() => {
    setValues((v) => ({
      ...v,
      topicSlug: slugFromTopicQuery(queryTopic) ?? '',
      service: resolveInitialService(serviceFromQuery),
    }))
  }, [queryTopic, serviceFromQuery])

  const topic = values.topicSlug
    ? contactTopicBySlug(values.topicSlug)
    : undefined
  const isCareers = values.topicSlug === 'careers'

  const errors = useMemo(() => {
    const next: Partial<Record<FieldKey, string>> = {}
    if (!values.firstName.trim()) next.firstName = 'Enter your first name.'
    if (!values.lastName.trim()) next.lastName = 'Enter your last name.'
    if (!values.email.trim()) next.email = 'Enter your business email.'
    else if (!EMAIL_PATTERN.test(values.email.trim()))
      next.email = 'Enter a valid email address.'
    if (!isCareers && !values.company.trim())
      next.company = 'Enter your company name.'
    if (!values.topicSlug) next.topicSlug = 'Select an option.'
    if (!values.message.trim()) next.message = 'Enter a message.'
    else if (values.message.trim().length < (isCareers ? 20 : 10))
      next.message = isCareers
        ? 'Share a bit more detail (at least 20 characters).'
        : 'Share a bit more detail (at least 10 characters).'
    if (isCareers) {
      if (!values.roleArea) next.roleArea = 'Select the area you are interested in.'
    } else if (values.topicSlug && !values.service) {
      next.service = 'Select a service of interest.'
    }
    if (
      values.linkedinUrl.trim() &&
      !/^https?:\/\//i.test(values.linkedinUrl.trim())
    ) {
      next.linkedinUrl = 'Enter a full URL (starting with https://).'
    }
    if (!values.privacyAgreed)
      next.privacyAgreed = 'You must agree to the Privacy Policy.'
    return next
  }, [values, isCareers])

  const showError = (key: FieldKey): string | undefined =>
    submittedAttempt || blur[key] ? errors[key] : undefined

  function markBlur(key: FieldKey) {
    setBlur((b) => ({ ...b, [key]: true }))
  }

  function focusFirstInvalid() {
    const order: FieldKey[] = [
      'firstName',
      'lastName',
      'email',
      'company',
      'phone',
      'topicSlug',
      'service',
      'roleArea',
      'location',
      'linkedinUrl',
      'message',
      'privacyAgreed',
    ]
    for (const key of order) {
      if (!errors[key]) continue
      const el = document.getElementById(`${formId}-${key}`)
      if (el) {
        el.focus()
        break
      }
    }
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setSubmittedAttempt(true)
    setSubmitError(null)

    if (honeypot.trim()) {
      setSubmitted(true)
      return
    }

    if (Object.keys(errors).length > 0) {
      focusFirstInvalid()
      return
    }

    if (!topic) return

    const endpoint = import.meta.env.VITE_FORM_ENDPOINT as string | undefined
    if (!endpoint?.trim()) {
      setSubmitError(
        'We could not send your request right now. Please try again shortly.',
      )
      return
    }

    const serviceLabel = isCareers
      ? (roleOptions.find((o) => o.value === values.roleArea)?.label ?? '')
      : (serviceOptionsList.find((o) => o.value === values.service)?.label ?? '')

    const payload = {
      topic: topic.slug,
      topicTitle: topic.title,
      name: `${values.firstName.trim()} ${values.lastName.trim()}`.trim(),
      company: values.company.trim(),
      email: values.email.trim(),
      phone: values.phone.trim() || undefined,
      serviceOfInterest: serviceLabel,
      serviceSlug:
        !isCareers && values.service !== SERVICE_OTHER
          ? values.service
          : undefined,
      roleArea: isCareers ? values.roleArea : undefined,
      location: isCareers ? values.location.trim() || undefined : undefined,
      linkedinUrl: isCareers
        ? values.linkedinUrl.trim() || undefined
        : undefined,
      message: values.message.trim(),
      marketingOptIn: isCareers ? false : values.marketingOptIn,
      privacyAgreed: values.privacyAgreed,
      sourcePath: window.location.pathname,
    }

    setSubmitting(true)
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      })
      if (!res.ok) throw new Error('Request failed')
      setSubmitted(true)
    } catch {
      setSubmitError(
        isCareers
          ? 'Something went wrong while sending your application. Please try again.'
          : 'Something went wrong while sending your request. Please try again.',
      )
    } finally {
      setSubmitting(false)
    }
  }

  const sectionClass = hero
    ? 'contact-hub-form-section contact-hub-form-section--hero'
    : 'contact-hub-form-section'

  const shell = (
    <div id="contact-form" className="contact-hub-form__shell scroll-mt-nav">
          <form
            ref={formRef}
            className="relative"
            onSubmit={handleSubmit}
            noValidate
            aria-describedby={submitError ? statusId : undefined}
          >
            <Honeypot value={honeypot} onChange={setHoneypot} />

            <div className="contact-hub-form__grid contact-hub-form__grid--2">
              <LineField
                id={`${formId}-firstName`}
                label="First name"
                required
                filled={!!values.firstName}
                error={showError('firstName')}
              >
                <input
                  id={`${formId}-firstName`}
                  name="firstName"
                  type="text"
                  autoComplete="given-name"
                  required
                  placeholder=" "
                  value={values.firstName}
                  onChange={(e) =>
                    setValues((v) => ({ ...v, firstName: e.target.value }))
                  }
                  onBlur={() => markBlur('firstName')}
                  className="cu-line__control"
                  aria-invalid={!!showError('firstName')}
                />
              </LineField>

              <LineField
                id={`${formId}-lastName`}
                label="Last name"
                required
                filled={!!values.lastName}
                error={showError('lastName')}
              >
                <input
                  id={`${formId}-lastName`}
                  name="lastName"
                  type="text"
                  autoComplete="family-name"
                  required
                  placeholder=" "
                  value={values.lastName}
                  onChange={(e) =>
                    setValues((v) => ({ ...v, lastName: e.target.value }))
                  }
                  onBlur={() => markBlur('lastName')}
                  className="cu-line__control"
                  aria-invalid={!!showError('lastName')}
                />
              </LineField>

              <div className="contact-hub-form__span-2">
                <LineField
                  id={`${formId}-email`}
                  label="Work email"
                  required
                  filled={!!values.email}
                  error={showError('email')}
                >
                  <input
                    id={`${formId}-email`}
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    placeholder=" "
                    value={values.email}
                    onChange={(e) =>
                      setValues((v) => ({ ...v, email: e.target.value }))
                    }
                    onBlur={() => markBlur('email')}
                    className="cu-line__control"
                    aria-invalid={!!showError('email')}
                  />
                </LineField>
              </div>

              <LineField
                id={`${formId}-company`}
                label="Company"
                required={!isCareers}
                filled={!!values.company}
                error={showError('company')}
              >
                <input
                  id={`${formId}-company`}
                  name="company"
                  type="text"
                  autoComplete="organization"
                  required={!isCareers}
                  placeholder=" "
                  value={values.company}
                  onChange={(e) =>
                    setValues((v) => ({ ...v, company: e.target.value }))
                  }
                  onBlur={() => markBlur('company')}
                  className="cu-line__control"
                  aria-invalid={!!showError('company')}
                />
              </LineField>

              <LineField
                id={`${formId}-phone`}
                label="Phone (optional)"
                filled={!!values.phone}
              >
                <input
                  id={`${formId}-phone`}
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder=" "
                  value={values.phone}
                  onChange={(e) =>
                    setValues((v) => ({ ...v, phone: e.target.value }))
                  }
                  onBlur={() => markBlur('phone')}
                  className="cu-line__control"
                />
              </LineField>

              <div className="contact-hub-form__span-2">
                <LineField
                  id={`${formId}-topicSlug`}
                  label="I'm looking for"
                  required
                  select
                  filled={!!values.topicSlug}
                  error={showError('topicSlug')}
                >
                  <select
                    id={`${formId}-topicSlug`}
                    name="topicSlug"
                    required
                    value={values.topicSlug}
                    onChange={(e) =>
                      setValues((v) => ({ ...v, topicSlug: e.target.value }))
                    }
                    onBlur={() => markBlur('topicSlug')}
                    className="cu-line__control"
                    aria-invalid={!!showError('topicSlug')}
                  >
                    <option value="" disabled hidden />
                    {contactTopics.map((item) => (
                      <option key={item.slug} value={item.slug}>
                        {item.title}
                      </option>
                    ))}
                  </select>
                </LineField>
              </div>

              {isCareers ? (
                <>
                  <div className="contact-hub-form__span-2">
                    <LineField
                      id={`${formId}-roleArea`}
                      label="Area of interest"
                      required
                      select
                      filled={!!values.roleArea}
                      error={showError('roleArea')}
                    >
                      <select
                        id={`${formId}-roleArea`}
                        name="roleArea"
                        required
                        value={values.roleArea}
                        onChange={(e) =>
                          setValues((v) => ({ ...v, roleArea: e.target.value }))
                        }
                        onBlur={() => markBlur('roleArea')}
                        className="cu-line__control"
                        aria-invalid={!!showError('roleArea')}
                      >
                        <option value="" disabled hidden />
                        {roleOptions.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </LineField>
                  </div>
                  <LineField
                    id={`${formId}-location`}
                    label="Location (city or region)"
                    filled={!!values.location}
                  >
                    <input
                      id={`${formId}-location`}
                      name="location"
                      type="text"
                      autoComplete="address-level2"
                      placeholder=" "
                      value={values.location}
                      onChange={(e) =>
                        setValues((v) => ({ ...v, location: e.target.value }))
                      }
                      className="cu-line__control"
                    />
                  </LineField>
                  <LineField
                    id={`${formId}-linkedinUrl`}
                    label="LinkedIn, portfolio, or résumé link"
                    filled={!!values.linkedinUrl}
                    error={showError('linkedinUrl')}
                  >
                    <input
                      id={`${formId}-linkedinUrl`}
                      name="linkedinUrl"
                      type="url"
                      inputMode="url"
                      placeholder=" "
                      value={values.linkedinUrl}
                      onChange={(e) =>
                        setValues((v) => ({
                          ...v,
                          linkedinUrl: e.target.value,
                        }))
                      }
                      onBlur={() => markBlur('linkedinUrl')}
                      className="cu-line__control"
                      aria-invalid={!!showError('linkedinUrl')}
                    />
                  </LineField>
                </>
              ) : values.topicSlug ? (
                <div className="contact-hub-form__span-2">
                  <LineField
                    id={`${formId}-service`}
                    label="Service of interest"
                    required
                    select
                    filled={!!values.service}
                    error={showError('service')}
                  >
                    <select
                      id={`${formId}-service`}
                      name="service"
                      required
                      value={values.service}
                      onChange={(e) =>
                        setValues((v) => ({ ...v, service: e.target.value }))
                      }
                      onBlur={() => markBlur('service')}
                      className="cu-line__control"
                      aria-invalid={!!showError('service')}
                    >
                      <option value="" disabled hidden />
                      {serviceOptionsList.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </LineField>
                </div>
              ) : null}

              <div className="contact-hub-form__span-2">
                <LineField
                  id={`${formId}-message`}
                  label="Message"
                  required
                  filled={!!values.message}
                  error={showError('message')}
                >
                  <textarea
                    id={`${formId}-message`}
                    name="message"
                    rows={4}
                    required
                    placeholder=" "
                    value={values.message}
                    onChange={(e) =>
                      setValues((v) => ({ ...v, message: e.target.value }))
                    }
                    onBlur={() => markBlur('message')}
                    className="cu-line__control cu-line__control--area"
                    aria-invalid={!!showError('message')}
                  />
                </LineField>
              </div>
            </div>

            <div className="contact-hub-form__checks">
              {!isCareers ? (
                <CheckRow
                  id={`${formId}-marketing`}
                  checked={values.marketingOptIn}
                  onChange={(marketingOptIn) =>
                    setValues((v) => ({ ...v, marketingOptIn }))
                  }
                  label="Opt in for marketing communication"
                />
              ) : null}
              <CheckRow
                id={`${formId}-privacyAgreed`}
                checked={values.privacyAgreed}
                required
                onChange={(privacyAgreed) =>
                  setValues((v) => ({ ...v, privacyAgreed }))
                }
                label={
                  <>
                    I agree to the{' '}
                    <Link to="/privacy">Privacy Policy</Link>
                  </>
                }
              />
              {showError('privacyAgreed') ? (
                <p className="cu-line__error" role="alert">
                  {errors.privacyAgreed}
                </p>
              ) : null}
            </div>

            {submitError ? (
              <div id={statusId} role="alert" className="contact-hub-form__alert">
                {submitError}{' '}
                <button
                  type="submit"
                  className="font-semibold underline underline-offset-2"
                >
                  Try again
                </button>
              </div>
            ) : null}

            <button
              type="submit"
              disabled={submitting}
              className="contact-hub-form__submit"
            >
              {submitting ? (
                <>
                  <Loader2 size={18} className="animate-spin" aria-hidden />
                  Sending…
                </>
              ) : (
                <>
                  Send message
                  <ArrowRight size={18} aria-hidden />
                </>
              )}
            </button>
          </form>
    </div>
  )

  if (submitted && topic) {
    const success = (
      <div id="contact-form" className="contact-hub-form__shell scroll-mt-nav">
        <SuccessState topic={topic} careers={isCareers} />
      </div>
    )
    if (hero) {
      return <section className={sectionClass}>{success}</section>
    }
    return (
      <section className={sectionClass}>
        <Container className="relative z-10 pt-4 sm:pt-6">{success}</Container>
      </section>
    )
  }

  if (hero) {
    return <section className={sectionClass}>{shell}</section>
  }

  return (
    <section className={sectionClass}>
      <Container className="relative z-10 pt-4 sm:pt-6">{shell}</Container>
    </section>
  )
}

function LineField({
  id,
  label,
  required,
  filled,
  error,
  select,
  children,
}: {
  id: string
  label: string
  required?: boolean
  filled?: boolean
  error?: string
  select?: boolean
  children: ReactNode
}) {
  return (
    <div
      className={[
        'cu-line',
        select && 'cu-line--select',
        filled && 'is-filled',
        error && 'is-invalid',
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {children}
      <label htmlFor={id} className="cu-line__label">
        {label}
        {required ? (
          <>
            {' '}
            <span className="cu-line__req" aria-hidden>
              *
            </span>
            <span className="sr-only"> (required)</span>
          </>
        ) : null}
      </label>
      {error ? (
        <p className="cu-line__error" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  )
}

function CheckRow({
  id,
  checked,
  onChange,
  label,
  required,
}: {
  id: string
  checked: boolean
  onChange: (next: boolean) => void
  label: ReactNode
  required?: boolean
}) {
  return (
    <label className="cu-check" htmlFor={id}>
      <input
        id={id}
        type="checkbox"
        checked={checked}
        required={required}
        onChange={(e) => onChange(e.target.checked)}
      />
      <span className="cu-check__box" aria-hidden>
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
          <path
            d="M2.5 6.2 L5 8.6 L9.5 3.4"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className="cu-check__text">
        {label}
        {required ? (
          <>
            {' '}
            <span className="cu-line__req" aria-hidden>
              *
            </span>
          </>
        ) : null}
      </span>
    </label>
  )
}

function SuccessState({
  topic,
  careers,
}: {
  topic: ContactTopic
  careers: boolean
}) {
  return (
    <div role="status" aria-live="polite">
      <div className="contact-hub-success__icon" aria-hidden>
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <path
            d="M5 11.5 L9 15.5 L17 7.5"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <h2 className="mt-4 font-heading text-2xl font-medium text-[#0B1F5C]">
        {careers ? 'Thank you for your interest' : 'Thank you for reaching out'}
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-[#3d4d66] sm:text-base">
        {careers
          ? 'We received your careers enquiry. Our team will review your details and reach out if there is a suitable match.'
          : `We received your ${topic.title.toLowerCase()} request. A Zeldapro representative will follow up using the details you provided.`}
      </p>
      <Link
        to={contactHubPath()}
        className="mt-8 inline-flex text-sm font-semibold text-[#2F4FE0] underline underline-offset-4"
      >
        {careers ? 'Submit another application' : 'Submit another request'}
      </Link>
    </div>
  )
}

function Honeypot({
  value,
  onChange,
}: {
  value: string
  onChange: (v: string) => void
}) {
  return (
    <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden>
      <label htmlFor="contact-website-url">Company website</label>
      <input
        id="contact-website-url"
        name="website-url"
        tabIndex={-1}
        autoComplete="off"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  )
}