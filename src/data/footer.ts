import { contactFormPath, contactTopicPath } from '../utils/contactPaths'

export const footerIntro =
  'Engineering intelligence for a smarter enterprise. AI consulting, technology services and software products for a changing world.'

export const footerBottomTagline = 'AI · Engineering · Enterprise Transformation'

export const footerCarevie = {
  href: 'https://carevie.in/',
  label: 'Visit Carevie at carevie.in',
} as const

export const footerExploreLinks = [
  { to: '/about', label: 'About Zeldapro' },
  { to: '/services', label: 'AI & Technology Services' },
  { to: '/ai-solutions', label: 'AI Solutions' },
  { to: '/software', label: 'Software Engineering' },
] as const

export const footerDiscoverLinks = [
  { to: '/industries', label: 'Industries' },
  { to: '/innovation', label: 'Innovation & R&D' },
  { to: contactTopicPath('careers'), label: 'Careers' },
] as const

export const footerConnectLinks = [
  { to: contactFormPath(), label: 'Contact Zeldapro' },
  { to: '/management-team', label: 'Management Team' },
  { to: '/privacy', label: 'Privacy Policy' },
  { to: '/terms', label: 'Terms & Conditions' },
] as const