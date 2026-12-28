/** Services flow diagram (services index + home hero hub). */

export type ServicesFlowNode = {
  id: string
  label: string
  slug: string
}

export const servicesFlowLeft: ServicesFlowNode[] = [
  { id: 'ai-strategy', label: 'AI strategy & consulting', slug: 'ai-strategy-consulting' },
  { id: 'data-engineering', label: 'Data engineering & analytics', slug: 'data-engineering-analytics' },
  { id: 'iot', label: 'IoT & digital systems', slug: 'iot-iiot-digital-systems' },
  { id: 'cloud', label: 'Cloud & DevOps', slug: 'cloud-devops-platform-engineering' },
]

export const servicesFlowRight: ServicesFlowNode[] = [
  { id: 'application', label: 'Application development', slug: 'application-platform-development' },
  { id: 'digital-transform', label: 'Digital transformation', slug: 'digital-transformation' },
  { id: 'cybersecurity', label: 'Cybersecurity', slug: 'cybersecurity-trust-engineering' },
  { id: 'managed', label: 'Managed support', slug: 'managed-technology-support' },
]

export const servicesFlowCore = {
  label: 'Generative & agentic AI',
  slug: 'generative-agentic-ai-engineering',
} as const

export const servicesFlowPulseSec = 3