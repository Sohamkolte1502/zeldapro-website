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
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <p className="hn-eyebrow text-xs font-semibold uppercase tracking-[0.18em]">
              {homeNewCapabilities.eyebrow}
            </p>
            <h2 className="hn-display mt-3 text-balance text-[clamp(2rem,4vw,3.15rem)]">
              {homeNewCapabilities.heading}
            </h2>
            <p className="hn-text-body mx-auto mt-4 max-w-2xl text-base leading-relaxed sm:text-lg">
              {homeNewCapabilities.intro}
            </p>
          </div>
        </Reveal>

        <div className="mt-10 lg:mt-14">
          <OnePartnerOrbit />
        </div>

        <ul className="mt-12 grid gap-4 lg:grid-cols-2 xl:grid-cols-3">
          {homeNewCapabilities.areas.map((area, index) => (
            <li key={area.title}>
              <Reveal className="h-full" delay={index * 0.04}>
                <Link
                  to={area.href}
                  className="hn-capability-link group flex h-full flex-col rounded-[1.4rem] border border-[var(--hn-border)] bg-white p-6 transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgb(11_31_92/0.08)]"
                >
                  <span className="flex items-start justify-between gap-3">
                    <h3 className="hn-capability-heading font-heading text-lg font-medium tracking-tight">
                      {area.title}
                    </h3>
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--hn-tint)] text-[var(--hn-blue)]">
                      <ArrowUpRight data-hn-cap-icon size={16} className="transition" aria-hidden />
                    </span>
                  </span>
                  <p className="hn-text-body mt-3 text-sm leading-relaxed">{area.description}</p>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </SectionAtmosphere>
  )
}