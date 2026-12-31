import { HnGrainOverlay } from '../../components/home-new/HnGrainOverlay'
import { HnHillsEdge } from '../../components/home-new/HnHillsEdge'
import { Reveal } from '../../components/home-new/Reveal'
import { Container } from '../../components/ui'
import { homeNewShift } from '../../data/homeNew'

export function HomeNewShift() {
  return (
    <section className="pb-[clamp(4.5rem,9vw,7.5rem)]">
      <Container size="wide">
        <Reveal>
          <div className="hn-gradient-shift relative overflow-hidden rounded-[2rem] px-6 py-14 sm:px-10 sm:py-16 lg:px-16 lg:py-20">
            <HnGrainOverlay />
            <HnHillsEdge className="hn-hills-edge--subtle" />
            <svg
              className="hn-shift-orbit hn-orbit pointer-events-none absolute -right-24 -top-24 h-[28rem] w-[28rem] opacity-90"
              viewBox="0 0 400 400"
              aria-hidden
            >
              <circle cx="200" cy="200" r="160" fill="none" stroke="rgb(255 255 255 / 0.3)" />
              <circle cx="200" cy="200" r="110" fill="none" stroke="rgb(255 255 255 / 0.3)" />
              <circle
                cx="200"
                cy="200"
                r="60"
                fill="none"
                stroke="rgb(255 255 255 / 0.3)"
                className="hn-dash"
              />
            </svg>
            <p className="relative text-xs font-semibold uppercase tracking-[0.18em] text-[#a8b8e8]">
              {homeNewShift.eyebrow}
            </p>
            <h2 className="hn-display relative mt-4 max-w-[16ch] text-[clamp(2.1rem,4.4vw,3.4rem)]">
              {homeNewShift.headingBefore}{' '}
              <span className="hn-shift-accent">{homeNewShift.headingAccent}</span>
            </h2>
            <p className="hn-shift-body relative mt-5 max-w-2xl text-base leading-relaxed sm:text-lg">
              {homeNewShift.body}
            </p>
            <ul className="relative mt-10 grid gap-3 sm:grid-cols-2">
              {homeNewShift.points.map((point) => (
                <li
                  key={point}
                  className="hn-shift-point rounded-2xl px-4 py-4 text-sm leading-relaxed"
                >
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}