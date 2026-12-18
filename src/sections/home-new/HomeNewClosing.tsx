import { Link } from 'react-router-dom'
import {
  ScrollRevealGroup,
  ScrollRevealHeading,
  ScrollRevealItem,
} from '../../animations/ScrollReveal'
import { ArrowButton } from '../../components/home-new/ArrowButton'
import { HnHillsEdge } from '../../components/home-new/HnHillsEdge'
import { Container } from '../../components/ui'
import { homeNewClosing } from '../../data/homeNew'

export function HomeNewClosing() {
  return (
    <section className="hn-closing-band hn-gradient-closing relative overflow-hidden py-[clamp(5rem,12vw,8.5rem)] text-white">
      <HnHillsEdge />
      <Container size="wide" className="relative z-[1]">
        <ScrollRevealHeading
          as="h2"
          className="hn-display max-w-[14ch] text-[clamp(2.6rem,6vw,4.6rem)] font-medium"
        >
          {homeNewClosing.heading}
        </ScrollRevealHeading>
        <ScrollRevealGroup>
          <ScrollRevealItem as="p" className="mt-5 max-w-xl text-lg text-white/82">
            {homeNewClosing.body}
          </ScrollRevealItem>
          <ScrollRevealItem
            as="div"
            className="mt-8 flex flex-col items-start gap-5 sm:flex-row sm:items-center"
          >
            <ArrowButton href={homeNewClosing.primary.href} tone="light">
              {homeNewClosing.primary.label}
            </ArrowButton>
            <Link
              to={homeNewClosing.secondary.href}
              className="link-underline text-sm font-semibold text-white/92"
            >
              {homeNewClosing.secondary.label}
            </Link>
          </ScrollRevealItem>
        </ScrollRevealGroup>
      </Container>
    </section>
  )
}