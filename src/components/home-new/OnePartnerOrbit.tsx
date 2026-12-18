import { useState, type CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import './OnePartnerOrbit.css'

/** Edit labels, copy, and links here. */
const ITEMS = [
  {
    shortLabel: 'AI Strategy',
    title: 'AI Strategy & Advisory',
    description:
      'Define a practical AI roadmap, assess readiness, and align investment with business priorities.',
    href: '/services/ai-strategy-consulting',
  },
  {
    shortLabel: 'Generative AI',
    title: 'Generative & Agentic AI',
    description:
      'Design enterprise copilots, knowledge assistants, and agentic workflows grounded in your operating context.',
    href: '/services/generative-agentic-ai-engineering',
  },
  {
    shortLabel: 'Software',
    title: 'Software Engineering',
    description:
      'Create modern applications, platforms, and integrations engineered for security, scale, and adaptability.',
    href: '/services/application-platform-development',
  },
  {
    shortLabel: 'Data',
    title: 'Data & Intelligence',
    description:
      'Build the data foundations, analytics, and machine learning capabilities that power better decisions.',
    href: '/services/data-engineering-analytics',
  },
  {
    shortLabel: 'Cloud',
    title: 'Cloud & Connected Systems',
    description:
      'Connect cloud, IoT, and enterprise systems into resilient digital ecosystems.',
    href: '/services/cloud-devops-platform-engineering',
  },
  {
    shortLabel: 'Products',
    title: 'AI Products & Platforms',
    description:
      'Develop and evolve digital products that bring intelligent experiences to customers and teams.',
    href: '/ai-solutions',
  },
] as const

const ARM_ANGLES = ITEMS.map((_, index) => index * 60 - 90)

export function OnePartnerOrbit() {
  const [pinnedIndex, setPinnedIndex] = useState<number | null>(null)

  const isPaused = pinnedIndex !== null
  const activeItem = pinnedIndex !== null ? ITEMS[pinnedIndex] : null

  const togglePin = (index: number) => {
    setPinnedIndex((prev) => (prev === index ? null : index))
  }

  return (
    <div className={`opo-root${isPaused ? ' opo-root--paused' : ''}`}>
      <div className="opo-stage">
        <div className="opo-ring opo-ring--dotted" aria-hidden />
        <div className="opo-ring opo-ring--orbit" aria-hidden />
        <div className="opo-ring opo-ring--dashed" aria-hidden />

        <div className="opo-hub-wrap" aria-hidden>
          <span className="opo-hub-ripple" />
          <div className="opo-hub">
            <span className="opo-hub__text">
              ONE
              <br />
              PARTNER
            </span>
          </div>
        </div>

        <div className="opo-spin">
          {ITEMS.map((item, index) => {
            const hot = pinnedIndex === index
            const armAngle = ARM_ANGLES[index]
            const armStyle = {
              '--opo-arm-angle': `${armAngle}deg`,
              '--opo-pulse-delay': `${index * 0.55}s`,
            } as CSSProperties

            return (
              <div
                key={item.shortLabel}
                className={hot ? 'opo-arm opo-arm--hot' : 'opo-arm'}
                style={armStyle}
              >
                <div className="opo-spoke-wrap">
                  <span className="opo-spoke" />
                  <span className="opo-pulse" aria-hidden />
                </div>
                <div className="opo-counter" style={armStyle}>
                  <div className="opo-counter-spin">
                    <button
                      type="button"
                      className={hot ? 'opo-node opo-node--hot' : 'opo-node'}
                      aria-pressed={hot}
                      onClick={() => togglePin(index)}
                    >
                      <span className="opo-node-dot" aria-hidden />
                      <span className="opo-node-label">{item.shortLabel}</span>
                    </button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {activeItem ? (
        <div className="opo-detail" aria-live="polite">
          <h3 className="opo-detail__title">{activeItem.title}</h3>
          <p className="opo-detail__body">{activeItem.description}</p>
          <Link className="opo-detail__link" to={activeItem.href}>
            Explore {activeItem.shortLabel} →
          </Link>
        </div>
      ) : null}
    </div>
  )
}