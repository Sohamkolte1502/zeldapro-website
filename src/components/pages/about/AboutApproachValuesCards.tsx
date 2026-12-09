import type { ReactNode } from 'react'
import { Container } from '../../ui'
import { company } from '../../../data'
import { aboutApproachCardLead, aboutValuesCardLead } from '../../../data/aboutPage'

const STROKE = '#2a3540'
const STROKE_MUTED = '#9aa8b3'
const FILL_DOT = '#0b1530'

function ApproachLifecycleDiagram() {
  const nodes = company.approachSteps
  const xs = [24, 78, 132, 186, 240]
  const ys = [120, 88, 104, 88, 120]
  return (
    <svg
      className="about-dual-card__svg"
      viewBox="0 0 264 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <path
        d="M24 120 C 52 72, 104 72, 132 96 S 212 72, 240 120"
        stroke={STROKE_MUTED}
        strokeWidth="1.25"
        strokeDasharray="5 6"
      />
      <path
        d="M24 120 C 52 148, 104 148, 132 124 S 212 148, 240 120"
        stroke={STROKE}
        strokeWidth="1.5"
      />
      {nodes.map((step, i) => (
        <g key={step.slug}>
          <circle cx={xs[i]} cy={ys[i]} r="5.5" fill={FILL_DOT} />
          <circle cx={xs[i]} cy={ys[i]} r="11" stroke={STROKE_MUTED} strokeWidth="1" opacity="0.45" />
          <text
            x={xs[i]}
            y={ys[i] + 28}
            textAnchor="middle"
            fill={STROKE_MUTED}
            fontSize="9"
            fontFamily="var(--font-body), system-ui, sans-serif"
            letterSpacing="0.06em"
          >
            {step.title.toUpperCase().slice(0, 3)}
          </text>
        </g>
      ))}
      <line x1="132" y1="32" x2="132" y2="168" stroke={STROKE_MUTED} strokeWidth="1" strokeDasharray="4 5" opacity="0.5" />
    </svg>
  )
}

function ValuesPillarsDiagram() {
  const pillars = company.values
  const xs = [52, 132, 212]
  return (
    <svg
      className="about-dual-card__svg"
      viewBox="0 0 264 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <path d="M40 56 H224" stroke={STROKE} strokeWidth="1.5" strokeLinecap="round" />
      <path d="M52 56 V148" stroke={STROKE} strokeWidth="1.5" />
      <path d="M132 56 V148" stroke={STROKE} strokeWidth="1.5" />
      <path d="M212 56 V148" stroke={STROKE} strokeWidth="1.5" />
      <ellipse cx="52" cy="156" rx="28" ry="6" stroke={STROKE_MUTED} strokeWidth="1" />
      <ellipse cx="132" cy="156" rx="28" ry="6" stroke={STROKE_MUTED} strokeWidth="1" />
      <ellipse cx="212" cy="156" rx="28" ry="6" stroke={STROKE_MUTED} strokeWidth="1" />
      <path
        d="M52 96 Q92 72 132 96 T212 96"
        stroke={STROKE_MUTED}
        strokeWidth="1.25"
        strokeDasharray="5 6"
      />
      <path d="M24 168 H240" stroke={STROKE_MUTED} strokeWidth="1" strokeDasharray="3 5" opacity="0.6" />
      {pillars.map((value, i) => (
        <g key={value.title}>
          <circle cx={xs[i]} cy="44" r="4" fill={FILL_DOT} />
          <text
            x={xs[i]}
            y="36"
            textAnchor="middle"
            fill={STROKE_MUTED}
            fontSize="8"
            fontFamily="var(--font-body), system-ui, sans-serif"
            letterSpacing="0.04em"
          >
            {value.title.split(' ')[0].toUpperCase()}
          </text>
        </g>
      ))}
      <polygon
        points="132,24 148,44 116,44"
        stroke={STROKE}
        strokeWidth="1.25"
        fill="none"
        opacity="0.35"
      />
    </svg>
  )
}

type DualCardProps = {
  title: string
  lead: string
  diagram: ReactNode
}

function DualCard({ title, lead, diagram }: DualCardProps) {
  return (
    <article className="about-dual-card">
      <h2 className="about-dual-card__title">{title}</h2>
      <p className="about-dual-card__body">{lead}</p>
      <div className="about-dual-card__diagram">{diagram}</div>
    </article>
  )
}

export function AboutApproachValuesCards() {
  return (
    <section className="about-dual-cards" aria-labelledby="about-dual-cards-heading">
      <Container>
        <h2 id="about-dual-cards-heading" className="sr-only">
          Our approach and core values
        </h2>
        <div className="about-dual-cards__grid">
          <DualCard
            title="Our Approach"
            lead={aboutApproachCardLead}
            diagram={<ApproachLifecycleDiagram />}
          />
          <DualCard title="Core Values" lead={aboutValuesCardLead} diagram={<ValuesPillarsDiagram />} />
        </div>
      </Container>
    </section>
  )
}