import { CareersContactForm } from '../../components/contact/CareersContactForm'
import HeroBackground from '../../components/HeroBackground'
import RibbonLoop from '../../components/RibbonLoop'
import panel from '../../components/TeamInterlock.module.css'
import { CareersBuildWithUsSection } from './CareersBuildWithUsSection'
import { CareersCyeraHero } from '../../components/contact/CareersCyeraHero'
import { Container, Reveal } from '../../components/ui'
import type { ContactTopic } from '../../data/contactTopics'
import { careersPageCopy } from '../../data/careersPage'
import { HomeNewClosing } from '../home-new/HomeNewClosing'
import '../../styles/inner-theme.css'

type CareersTopicLayoutProps = {
  topic: ContactTopic
}

function scrollToApply() {
  document
    .getElementById(careersPageCopy.applyAnchorId)
    ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export function CareersTopicLayout({ topic }: CareersTopicLayoutProps) {
  return (
    <div className="zp-inner-page bg-surface-0 text-ink">
      <CareersCyeraHero onStartApplication={scrollToApply} />

      <CareersBuildWithUsSection onGetInTouch={scrollToApply} />

      <section
        id={careersPageCopy.applyAnchorId}
        className="scroll-mt-nav zp-inner-section-tint py-14 sm:py-20"
      >
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <Reveal className="lg:col-span-5">
              <div className="lg:sticky lg:top-[calc(var(--nav-h)+2rem)]">
                <p className="zp-inner-eyebrow text-xs font-semibold uppercase tracking-[0.18em]">
                  Apply
                </p>
                <h2 className="mt-3 font-heading text-2xl text-brand-950 sm:text-3xl">
                  What&apos;s your story
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                  {topic.intro}
                </p>
                <div className="mt-8">
                  <div
                    className={panel.card}
                    role="img"
                    aria-label="Ribbon symbolizing your story joining the Zeldapro team"
                  >
                    <HeroBackground />
                    <div className={panel.stage}>
                      <div className="h-full w-full max-h-full max-w-full">
                        <RibbonLoop />
                      </div>
                    </div>
                    <span className={`${panel.label} ${panel.left}`}>YOUR STORY</span>
                    <span className={`${panel.label} ${panel.right}`}>THE ZELDAPRO TEAM</span>
                    <span className={`${panel.label} ${panel.mid}`}>ONE STORY. ONE TEAM.</span>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.06} className="lg:col-span-7">
              <CareersContactForm topic={topic} variant="elevated" />
            </Reveal>
          </div>
        </Container>
      </section>
      <HomeNewClosing />
    </div>
  )
}
