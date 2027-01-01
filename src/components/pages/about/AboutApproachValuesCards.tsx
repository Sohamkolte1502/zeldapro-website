import type { ReactNode } from 'react'
import {
  ScrollRevealGroup,
  ScrollRevealItem,
} from '../../../animations/ScrollReveal'
import { Container } from '../../ui'
import { aboutApproachCardLead, aboutValuesCardLead } from '../../../data/aboutPage'
import { ApproachRisingStepsIcon, CoreValuesIconsRow } from './AboutApproachValuesIcons'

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
        <ScrollRevealGroup className="about-dual-cards__grid">
          <ScrollRevealItem className="about-dual-cards__cell">
            <DualCard
              title="Our Approach"
              lead={aboutApproachCardLead}
              diagram={<ApproachRisingStepsIcon />}
            />
          </ScrollRevealItem>
          <ScrollRevealItem className="about-dual-cards__cell">
            <DualCard
              title="Core Values"
              lead={aboutValuesCardLead}
              diagram={<CoreValuesIconsRow />}
            />
          </ScrollRevealItem>
        </ScrollRevealGroup>
      </Container>
    </section>
  )
}