/** Copy for /home-new. Sourced from the brief, company profile, and published site. */

export const homeNewMeta = {
  title: 'Home',
  description:
    'Zeldapro partners with enterprises on AI strategy, engineering, and intelligent products. One partner across strategy, data, software, and adoption.',
} as const

export const homeNewHero = {
  eyebrow: 'Enterprise AI · Technology Consulting · Software Engineering',
  lead: 'Engineering intelligence',
  rest: 'for a smarter enterprise.',
  subline:
    'We help enterprises harness AI, modern software engineering and connected technologies to transform operations, unlock new possibilities and build lasting advantage.',
  primary: { label: 'Talk to our experts', href: '/contact#contact-form' },
  secondary: { label: 'Explore our services', href: '/services' },
} as const

export const homeNewProblem = {
  eyebrow: 'The challenge',
  heading: 'AI ambition meets enterprise complexity.',
  intro:
    'A promising model is not a programme. Value depends on ownership, trusted data, integration, and teams who can actually use what gets built.',
  cards: [
    {
      title: 'Pilots without a path',
      body: 'Experiments stall when business, data, and technology owners have not agreed what “production” means.',
    },
    {
      title: 'Systems that do not share context',
      body: 'Knowledge, applications, and operations sit in tools that were never designed to work as one.',
    },
    {
      title: 'Controls added too late',
      body: 'Privacy, security, and human review are far harder to retrofit than to design into the first release.',
    },
    {
      title: 'Adoption left to chance',
      body: 'A working build still fails if people, processes, and handover were not part of the plan.',
    },
  ],
} as const

export const homeNewShift = {
  eyebrow: 'The turn',
  headingBefore: 'Move beyond experimentation.',
  headingAccent: 'Create meaningful outcomes.',
  body: 'Successful transformation takes more than a promising model. It takes trusted data, thoughtful architecture, responsible implementation, and teams who understand the business context.',
  points: [
    'Business-first discovery and technology strategy',
    'Secure, scalable, integration-ready engineering',
    'Responsible AI practices and human oversight',
    'Continuous optimisation, enablement, and support',
  ],
} as const

export const homeNewCapabilities = {
  eyebrow: 'What we do',
  heading: 'One partner. Multiple dimensions of transformation.',
  intro:
    'From the first strategic question to architecture, engineering, and adoption, Zeldapro brings the capabilities enterprises need to make technology work in the real world.',
  areas: [
    {
      title: 'AI Strategy & Advisory',
      description:
        'Define a practical AI roadmap, assess readiness, and align investment with business priorities.',
      href: '/services/ai-strategy-consulting',
    },
    {
      title: 'Generative & Agentic AI',
      description:
        'Design enterprise copilots, knowledge assistants, and agentic workflows grounded in your operating context.',
      href: '/services/generative-agentic-ai-engineering',
    },
    {
      title: 'Software Engineering',
      description:
        'Create modern applications, platforms, and integrations engineered for security, scale, and adaptability.',
      href: '/services/application-platform-development',
    },
    {
      title: 'Data & Intelligence',
      description:
        'Build the data foundations, analytics, and machine learning capabilities that power better decisions.',
      href: '/services/data-engineering-analytics',
    },
    {
      title: 'Cloud & Connected Systems',
      description:
        'Connect cloud, IoT, and enterprise systems into resilient digital ecosystems.',
      href: '/services/cloud-devops-platform-engineering',
    },
    {
      title: 'AI Products & Platforms',
      description:
        'Develop and evolve digital products that bring intelligent experiences to customers and teams.',
      href: '/ai-solutions',
    },
  ],
  agentsEyebrow: 'Agent roles we engineer',
  agentsIntro:
    'Generative and agentic work we actually deliver: grounded assistants and workflow agents with approval gates, logging, and access to approved sources.',
  agents: [
    {
      title: 'Knowledge assistant',
      detail: 'Questions answered from approved enterprise sources',
      href: '/ai-solutions/enterprise-generative-ai',
    },
    {
      title: 'Document analyst',
      detail: 'Summaries and retrieval over records you already hold',
      href: '/ai-solutions/enterprise-generative-ai',
    },
    {
      title: 'Workflow coordinator',
      detail: 'Multi-step tasks that stop when policy requires a person',
      href: '/ai-solutions/agentic-workflow-systems',
    },
    {
      title: 'Service triage',
      detail: 'Categorise and route requests with operational context',
      href: '/ai-solutions/agentic-workflow-systems',
    },
  ],
} as const

export const homeNewAdvantage = {
  eyebrow: 'Why Zeldapro',
  heading: 'A partner model built for enterprise work.',
  exploreCta: { label: 'Explore AI Solutions', href: '/ai-solutions' },
  tabs: [
    {
      id: 'business',
      title: 'Business-led thinking',
      body: 'We start with outcomes, users, and operating context. Technology choices follow the problem.',
    },
    {
      id: 'engineering',
      title: 'Engineering discipline',
      body: 'Architecture, integration, security, and quality are designed in from the start.',
    },
    {
      id: 'responsible',
      title: 'Responsible innovation',
      body: 'Transparency, privacy, human oversight, and lifecycle impact are planned so solutions can be adopted with confidence.',
    },
    {
      id: 'partnership',
      title: 'One delivery partner',
      body: 'Strategy, engineering, and product work stay connected, so programmes do not fragment across disconnected vendors.',
    },
  ],
} as const

/** Four-step journey. Integrate is folded into Engineer using the published integrate summary. */
export const homeNewJourney = {
  eyebrow: 'How we work',
  heading: 'From the first question to a system that can evolve.',
  intro:
    'Discover, design, engineer, and evolve. Integration and handover sit inside engineering, not after it.',
  steps: [
    {
      title: 'Discover',
      summary:
        'Clarify goals, constraints, and stakeholders. Assess readiness, data, and the integration landscape before committing to build.',
    },
    {
      title: 'Design',
      summary:
        'Shape target architecture, experiences, and governance. Define what success looks like and how it will be measured.',
    },
    {
      title: 'Engineer',
      summary:
        'Deliver in iterative releases with testing, security review, and documentation. Connect people, processes, and systems, with training, runbooks, and a sensible handover.',
    },
    {
      title: 'Evolve',
      summary:
        'Monitor performance, refine models and workflows, and extend capabilities as needs and data mature.',
    },
  ],
} as const

export const homeNewOutcomes = {
  eyebrow: 'Outcomes',
  heading: 'What changes when the work is done properly.',
  cards: [
    {
      title: 'Clearer decisions',
      body: 'Leadership sees where AI and engineering effort belongs, and what must be true before a build starts.',
    },
    {
      title: 'Systems that fit',
      body: 'Applications, data, and agents are built to integrate with the platforms you already run.',
    },
    {
      title: 'Adoption by design',
      body: 'People, controls, and handover are part of delivery, so a release can be used with confidence.',
    },
    {
      title: 'Room to improve',
      body: 'Monitoring, enablement, and support continue after launch as the programme matures.',
    },
  ],
} as const

export const homeNewClosing = {
  heading: 'Have an enterprise challenge in mind?',
  body: "Let's explore what intelligent technology can make possible.",
  primary: { label: 'Contact us', href: '/contact#contact-form' },
  secondary: { label: 'Careers', href: '/contact/careers' },
} as const
