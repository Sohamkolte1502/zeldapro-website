import { brandWordmarkParts, company } from './company'

export const managementTeamMeta = {
  title: 'Management Team',
  heroEyebrow: 'Management Team',
  heroTitleLines: ['Leaders who', 'build with', 'purpose.'] as const,
  heroAccentLineIndex: 2,
  statementYears: 25,
  statementYearsLabel: 'years learning how to build businesses',
  founderQuote:
    'I spent 25 years learning how to build businesses. With Zeldapro, that experience goes into helping enterprises adopt AI, modern software, and responsible technology—so innovation creates lasting impact, not noise.',
  founderQuoteAttr: 'Neelam, Founder',
  neelam: {
    name: 'Neelam',
    role: 'Founder',
    monogram: 'N',
    visionHeading: 'The vision of the founder',
    visionBody:
      'At Zeldapro, we are building a scalable technology company with a clear enterprise mission. We demonstrate that women can lead innovation in AI, software engineering, and complex technology sectors.',
    highlightPhrase: 'women can lead innovation',
  },
  anandi: {
    name: 'Anandi',
    role: 'Co-founder',
    monogram: 'A',
    pullQuote:
      '“Zeldapro is not just another technology consultancy for me. It is an opportunity to combine enterprise AI and engineering with empathy, innovation with responsibility, and business with purpose.”',
  },
  taglineIntro: 'What we stand for as a company:',
  taglineBrandParts: brandWordmarkParts,
  taglineScript: company.tagline,
  cta: {
    eyebrow: 'The next move starts here',
    heading: 'Have an enterprise challenge in mind?',
    body: "Let's explore what intelligent technology can make possible.",
    button: 'Start a conversation',
  },
} as const