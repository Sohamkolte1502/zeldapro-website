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
            <HnHillsEdge />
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
            <p className="relative text-xs font-semibold uppercase tracking-[0.18em] text-[var(--hn-teal-light)]">
              {homeNewShift.eyebrow}
            </p>
            <h2 className="hn-display relative mt-4 max-w-[16ch] text-[clamp(2.1rem,4.4vw,3.4rem)]">
              {homeNewShift.headingBefore}{' '}
              <span className="hn-shift-accent">{homeNewShift.headingAccent}</span>
            </h2>
            <p className="relative mt-5 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
              {homeNewShift.body}
            </p>
            <ul className="relative mt-10 grid gap-3 sm:grid-cols-2">
              {homeNewShift.points.map((point) => (
                <li
                  key={point}
                  className="rounded-2xl border border-white/15 bg-white/[0.06] px-4 py-4 text-sm leading-relaxed text-white/88"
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