import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { OnePartnerOrbit } from '../../components/home-new/OnePartnerOrbit'
import { Reveal } from '../../components/home-new/Reveal'
import { SectionAtmosphere } from '../../components/home-new/SectionAtmosphere'
import { Container } from '../../components/ui'
import { homeNewCapabilities } from '../../data/homeNew'

export function HomeNewCapabilities() {
  return (
    <SectionAtmosphere
      id="capabilities"
      tone="capabilities"
      className="scroll-mt-nav py-[clamp(4.5rem,9vw,7.5rem)]"
    >
      <Container size="wide">
        <div className="hn-capabilities-intro grid min-w-0 items-center gap-6 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:gap-x-5 xl:gap-x-6">
          <Reveal className="order-2 min-w-0 w-full lg:order-1" delay={0.06}>
            <div className="hn-capabilities-orbit mx-auto flex w-full max-w-[min(100%,26.5rem)] justify-center lg:mx-0 lg:max-w-[27.75rem] lg:justify-start">
              <OnePartnerOrbit />
            </div>
          </Reveal>

          <Reveal className="order-1 min-w-0 lg:order-2">
            <div className="hn-capabilities-copy text-left">
              <p className="hn-eyebrow text-xs font-semibold uppercase tracking-[0.18em]">
                {homeNewCapabilities.eyebrow}
              </p>
              <h2 className="hn-display mt-3 max-w-[22ch] text-balance text-[clamp(2rem,3.5vw,3rem)] leading-[1.14]">
                {homeNewCapabilities.heading}
              </h2>
              <p className="hn-text-body mt-5 max-w-[42ch] text-base leading-relaxed sm:text-lg">
                {homeNewCapabilities.intro}
              </p>
            </div>
          </Reveal>
        </div>

        <ul className="hn-capability-grid mt-12 grid gap-4 lg:mt-14 lg:grid-cols-2 lg:gap-5 xl:grid-cols-3">
          {homeNewCapabilities.areas.map((area, index) => (
            <li key={area.title}>
              <Reveal className="h-full" delay={index * 0.04}>
                <Link
                  to={area.href}
                  className="hn-capability-link group flex h-full flex-col rounded-[1.25rem] border p-6 sm:p-7"
                >
                  <span className="flex items-start justify-between gap-4">
                    <h3 className="hn-capability-heading font-heading text-lg font-medium tracking-tight">
                      {area.title}
                    </h3>
                    <span className="hn-capability-link__arrow inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg">
                      <ArrowUpRight data-hn-cap-icon size={16} className="transition" aria-hidden />
                    </span>
                  </span>
                  <p className="hn-capability-desc mt-3.5 leading-relaxed">{area.description}</p>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </SectionAtmosphere>
  )
}