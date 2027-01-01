import { termsContact } from './termsPolicy'

/** Company details shown in the contact page sidebar card. */
export const contactCompanyBox = {
  title: 'Company contact',
  email: termsContact.email,
  emailHref: `mailto:${termsContact.email}`,
  phoneDisplay: termsContact.phone,
  phoneHref: `tel:${termsContact.phoneE164}`,
  address:
    '1st Floor, 1B-102 or 1B, Parinee Crescenzo, G Block, BKC, Bandra Kurla Complex, Bandra East, Mumbai, Maharashtra, India',
} as const