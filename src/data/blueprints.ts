// Illustrative system blueprints for the homepage hero ("The Architect's Table").
// These are template scenarios, not client projects. Keep the copy honest.

export interface ServiceRef {
  short: string
  full: string
  href: string
}

export const SERVICES = {
  data: { short: 'DATA ENGINEERING', full: 'Data Engineering & Analytics', href: '/services' },
  cloud: { short: 'CLOUD & DEVOPS', full: 'Cloud & DevOps', href: '/services' },
  iot: { short: 'IOT / IIOT', full: 'IoT / IIoT', href: '/services' },
  apps: { short: 'PLATFORM DEVELOPMENT', full: 'Application & Platform Development', href: '/services' },
  security: { short: 'CYBERSECURITY & TRUST', full: 'Cybersecurity & Trust', href: '/services' },
  managed: { short: 'MANAGED SUPPORT', full: 'Managed Technology & Support', href: '/services' },
  genai: { short: 'ENTERPRISE GENAI', full: 'Enterprise GenAI', href: '/ai-solutions' },
  predict: { short: 'DECISION INTELLIGENCE', full: 'Predictive & Decision Intelligence', href: '/ai-solutions' },
  agentic: { short: 'AGENTIC WORKFLOWS', full: 'Agentic Workflow Systems', href: '/ai-solutions' },
  vision: { short: 'COMPUTER VISION', full: 'Computer Vision', href: '/ai-solutions' },
  industrial: { short: 'INDUSTRIAL / IOT AI', full: 'Industrial / IoT Intelligence', href: '/ai-solutions' },
  products: { short: 'AI-ENABLED PRODUCTS', full: 'AI-enabled Products', href: '/ai-solutions' },
  carevie: { short: 'CAREVIE', full: 'Carevie, our healthcare product', href: '/carevie' },
} satisfies Record<string, ServiceRef>

export type ServiceKey = keyof typeof SERVICES
export type NodeKind = 'source' | 'data' | 'ai' | 'app'

export interface BPNode {
  id: string
  /** 0 sources, 1 data, 2 intelligence, 3 agents, 4 experience */
  col: 0 | 1 | 2 | 3 | 4
  title: string
  kind: NodeKind
  service?: ServiceKey
  note?: string
}

export interface Blueprint {
  id: string
  chip: string
  sector: string
  goal: string
  summary: string
  nodes: BPNode[]
  edges: [string, string][]
  trust: [string, string, string]
}

export const BLUEPRINTS: Blueprint[] = [
  {
    id: 'healthcare',
    chip: 'Reduce hospital admin work',
    sector: 'Healthcare',
    goal: 'Reduce clinical admin work',
    summary:
      'Records, appointments and documents flow into one secure data layer. Models draft and score, agents do the routine work, and people approve.',
    nodes: [
      { id: 's1', col: 0, kind: 'source', title: 'Patient records (EHR)' },
      { id: 's2', col: 0, kind: 'source', title: 'Appointments & billing' },
      { id: 's3', col: 0, kind: 'source', title: 'Clinical documents' },
      { id: 'd1', col: 1, kind: 'data', title: 'Unified patient data layer', service: 'data', note: 'Cleans, links and secures records from every system.' },
      { id: 'd2', col: 1, kind: 'data', title: 'Secure cloud platform', service: 'cloud', note: 'Hosts the whole stack with monitoring and automated deployment.' },
      { id: 'i1', col: 2, kind: 'ai', title: 'Clinical language model', service: 'genai', note: 'Summarises notes and drafts documentation for clinician review.' },
      { id: 'i2', col: 2, kind: 'ai', title: 'Risk & triage scoring', service: 'predict', note: 'Flags the cases that need attention first, with the reasons shown.' },
      { id: 'a1', col: 3, kind: 'ai', title: 'Scheduling & coding agent', service: 'agentic', note: 'Books slots and prepares billing codes, escalating edge cases to staff.' },
      { id: 'a2', col: 3, kind: 'ai', title: 'Documentation agent', service: 'agentic', note: 'Turns consultations into structured records for approval.' },
      { id: 'e1', col: 4, kind: 'app', title: 'Clinician dashboard', service: 'apps', note: 'One view of tasks, drafts and alerts for care teams.' },
      { id: 'e2', col: 4, kind: 'app', title: 'Patient–doctor app', service: 'carevie', note: 'A patient-facing app for booking, follow-ups and contact with doctors.' },
    ],
    edges: [
      ['s1', 'd1'], ['s2', 'd1'], ['s3', 'd1'],
      ['d1', 'i1'], ['d1', 'i2'], ['d2', 'i2'],
      ['i1', 'a2'], ['i2', 'a1'],
      ['a1', 'e1'], ['a1', 'e2'], ['a2', 'e1'],
    ],
    trust: ['Access control', 'Audit trail', 'Privacy & compliance'],
  },
  {
    id: 'banking',
    chip: 'Detect fraud faster',
    sector: 'Banking & Financial Services',
    goal: 'Detect fraud faster',
    summary:
      'Every transaction is scored in real time. An agent assembles the evidence so analysts decide in minutes, not hours.',
    nodes: [
      { id: 's1', col: 0, kind: 'source', title: 'Transactions' },
      { id: 's2', col: 0, kind: 'source', title: 'Customer profiles' },
      { id: 's3', col: 0, kind: 'source', title: 'Device signals' },
      { id: 'd1', col: 1, kind: 'data', title: 'Real-time event stream', service: 'data', note: 'Moves every transaction into the platform within seconds.' },
      { id: 'd2', col: 1, kind: 'data', title: 'Feature store', service: 'data', note: 'Keeps reusable behaviour signals for the models.' },
      { id: 'i1', col: 2, kind: 'ai', title: 'Anomaly detection model', service: 'predict', note: 'Scores each transaction for unusual behaviour.' },
      { id: 'i2', col: 2, kind: 'ai', title: 'Case summary model', service: 'genai', note: 'Writes a plain-language summary of why a case was flagged.' },
      { id: 'a1', col: 3, kind: 'ai', title: 'Investigation agent', service: 'agentic', note: 'Gathers evidence, drafts the case file and routes it to an analyst.' },
      { id: 'e1', col: 4, kind: 'app', title: 'Analyst console', service: 'apps', note: 'Review queue with evidence, scores and one-click decisions.' },
      { id: 'e2', col: 4, kind: 'app', title: 'Customer alerts', service: 'products', note: 'Instant confirmations for suspicious activity.' },
    ],
    edges: [
      ['s1', 'd1'], ['s2', 'd2'], ['s3', 'd1'], ['s3', 'd2'],
      ['d1', 'i1'], ['d2', 'i1'], ['d1', 'i2'],
      ['i1', 'a1'], ['i2', 'a1'],
      ['a1', 'e1'], ['a1', 'e2'],
    ],
    trust: ['Encryption', 'Model governance', 'Audit & compliance'],
  },
  {
    id: 'manufacturing',
    chip: 'Predict machine failures',
    sector: 'Manufacturing & Industrial',
    goal: 'Predict machine failures',
    summary:
      'Sensors stream from the shop floor to an edge gateway. Models predict faults and inspect parts, and an agent plans the repair around production.',
    nodes: [
      { id: 's1', col: 0, kind: 'source', title: 'Machine sensors' },
      { id: 's2', col: 0, kind: 'source', title: 'Maintenance logs' },
      { id: 's3', col: 0, kind: 'source', title: 'Production schedule' },
      { id: 'd1', col: 1, kind: 'data', title: 'Edge gateway', service: 'iot', note: 'Collects sensor data on the shop floor and filters it locally.' },
      { id: 'd2', col: 1, kind: 'data', title: 'Time-series platform', service: 'data', note: 'Stores and prepares machine history for analysis.' },
      { id: 'i1', col: 2, kind: 'ai', title: 'Failure predictor', service: 'industrial', note: 'Predicts faults before they stop the line.' },
      { id: 'i2', col: 2, kind: 'ai', title: 'Visual inspection', service: 'vision', note: 'Spots defects on the line from camera feeds.' },
      { id: 'a1', col: 3, kind: 'ai', title: 'Maintenance planning agent', service: 'agentic', note: 'Schedules repairs around production and orders parts.' },
      { id: 'e1', col: 4, kind: 'app', title: 'Plant dashboard', service: 'apps', note: 'Live machine health and upcoming maintenance.' },
      { id: 'e2', col: 4, kind: 'app', title: 'Technician alerts', service: 'products', note: 'Mobile alerts with the likely fault and a suggested fix.' },
    ],
    edges: [
      ['s1', 'd1'], ['s2', 'd2'], ['s3', 'd2'],
      ['d1', 'i1'], ['d1', 'i2'], ['d2', 'i1'],
      ['i1', 'a1'], ['i2', 'a1'],
      ['a1', 'e1'], ['a1', 'e2'],
    ],
    trust: ['Device security', 'Network segmentation', 'Access control'],
  },
  {
    id: 'logistics',
    chip: 'Optimise routes & inventory',
    sector: 'Logistics & Supply Chain',
    goal: 'Optimise routes and inventory',
    summary:
      'Orders, vehicles and stock become one trusted view. Forecasts and route models feed an agent that dispatches and restocks.',
    nodes: [
      { id: 's1', col: 0, kind: 'source', title: 'Orders & shipments' },
      { id: 's2', col: 0, kind: 'source', title: 'Fleet GPS' },
      { id: 's3', col: 0, kind: 'source', title: 'Warehouse stock' },
      { id: 'd1', col: 1, kind: 'data', title: 'Supply-chain data layer', service: 'data', note: 'Joins orders, vehicles and stock into one trusted view.' },
      { id: 'd2', col: 1, kind: 'data', title: 'Cloud platform', service: 'cloud', note: 'Scales up for peak seasons and keeps everything monitored.' },
      { id: 'i1', col: 2, kind: 'ai', title: 'Demand forecast', service: 'predict', note: 'Predicts volumes by region and week.' },
      { id: 'i2', col: 2, kind: 'ai', title: 'Route optimiser', service: 'predict', note: 'Finds the cheapest routes that still meet delivery windows.' },
      { id: 'a1', col: 3, kind: 'ai', title: 'Dispatch & restock agent', service: 'agentic', note: 'Assigns loads and triggers restocking, flagging exceptions.' },
      { id: 'e1', col: 4, kind: 'app', title: 'Control tower view', service: 'apps', note: 'One screen for shipments, delays and decisions.' },
      { id: 'e2', col: 4, kind: 'app', title: 'Driver app', service: 'products', note: 'Route updates and proof of delivery.' },
    ],
    edges: [
      ['s1', 'd1'], ['s2', 'd1'], ['s3', 'd1'],
      ['d1', 'i1'], ['d1', 'i2'], ['d2', 'i2'],
      ['i1', 'a1'], ['i2', 'a1'],
      ['a1', 'e1'], ['a1', 'e2'],
    ],
    trust: ['Partner access control', 'Data integrity', 'Monitoring & support'],
  },
  {
    id: 'retail',
    chip: 'Forecast demand & personalise',
    sector: 'Retail',
    goal: 'Forecast demand and personalise',
    summary:
      'One profile per customer and one view of stock. Models recommend and forecast, and an agent adjusts offers within limits you set.',
    nodes: [
      { id: 's1', col: 0, kind: 'source', title: 'Sales & POS' },
      { id: 's2', col: 0, kind: 'source', title: 'Customer behaviour' },
      { id: 's3', col: 0, kind: 'source', title: 'Inventory' },
      { id: 'd1', col: 1, kind: 'data', title: 'Customer data platform', service: 'data', note: 'One profile per customer across store and online.' },
      { id: 'd2', col: 1, kind: 'data', title: 'Cloud platform', service: 'cloud', note: 'Runs the stack and scales for sales peaks.' },
      { id: 'i1', col: 2, kind: 'ai', title: 'Recommendation model', service: 'predict', note: 'Suggests the products each shopper is most likely to want.' },
      { id: 'i2', col: 2, kind: 'ai', title: 'Demand forecast', service: 'predict', note: 'Plans stock by store and season.' },
      { id: 'i3', col: 2, kind: 'ai', title: 'Shopper assistant', service: 'genai', note: 'Answers product questions in natural language.' },
      { id: 'a1', col: 3, kind: 'ai', title: 'Merchandising agent', service: 'agentic', note: 'Adjusts promotions and replenishment within set limits.' },
      { id: 'e1', col: 4, kind: 'app', title: 'Storefront personalisation', service: 'products', note: 'Tailors the site and app to each shopper.' },
      { id: 'e2', col: 4, kind: 'app', title: 'Store manager app', service: 'apps', note: 'Daily priorities for stock, staffing and offers.' },
    ],
    edges: [
      ['s1', 'd1'], ['s2', 'd1'], ['s3', 'd2'],
      ['d1', 'i1'], ['d1', 'i3'], ['d2', 'i2'],
      ['i1', 'a1'], ['i2', 'a1'], ['i3', 'a1'],
      ['a1', 'e1'], ['a1', 'e2'],
    ],
    trust: ['Consent & privacy', 'Access control', 'Monitoring'],
  },
]

const KEYWORDS: Record<string, string[]> = {
  healthcare: ['hospital', 'patient', 'clinic', 'health', 'doctor', 'medical', 'care', 'pharma'],
  banking: ['bank', 'fraud', 'financ', 'payment', 'loan', 'credit', 'insurance', 'transaction', 'risk'],
  manufacturing: ['machine', 'factory', 'plant', 'maintenance', 'manufactur', 'sensor', 'equipment', 'production', 'defect', 'quality', 'iot'],
  logistics: ['route', 'inventory', 'supply', 'logistic', 'warehouse', 'delivery', 'shipment', 'fleet', 'transport', 'freight'],
  retail: ['retail', 'shop', 'store', 'customer', 'recommend', 'commerce', 'demand', 'personalis', 'personaliz', 'sales'],
}

/** Maps free text to the closest example blueprint. exact=false means no keyword matched. */
export function matchBlueprint(query: string): { id: string; exact: boolean } {
  const q = query.toLowerCase()
  let bestId = BLUEPRINTS[0].id
  let best = 0
  for (const [id, words] of Object.entries(KEYWORDS)) {
    const score = words.reduce((n, w) => (q.includes(w) ? n + 1 : n), 0)
    if (score > best) {
      best = score
      bestId = id
    }
  }
  return { id: bestId, exact: best > 0 }
}
