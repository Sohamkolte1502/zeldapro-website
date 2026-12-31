import { useMemo, useRef, useState } from 'react'
import clsx from 'clsx'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  EmotionWheel,
  type EmotionSegment,
} from '../ui/EmotionWheel'
import './OnePartnerOrbit.css'

const ITEMS = [
  {
    id: 'ai-strategy',
    shortLabel: 'AI Strategy',
    title: 'AI Strategy & Advisory',
    description:
      'Define a practical AI roadmap, assess readiness, and align investment with business priorities.',
    href: '/services/ai-strategy-consulting',
    fillRatio: 0.92,
    value: 11,
  },
  {
    id: 'generative-ai',
    shortLabel: 'Generative AI',
    title: 'Generative & Agentic AI',
    description:
      'Design enterprise copilots, knowledge assistants, and agentic workflows grounded in your operating context.',
    href: '/services/generative-agentic-ai-engineering',
    fillRatio: 1.0,
    value: 12,
  },
  {
    id: 'software',
    shortLabel: 'Software',
    title: 'Software Engineering',
    description:
      'Create modern applications, platforms, and integrations engineered for security, scale, and adaptability.',
    href: '/services/application-platform-development',
    fillRatio: 0.8656,
    value: 10,
  },
  {
    id: 'data',
    shortLabel: 'Data',
    title: 'Data & Intelligence',
    description:
      'Build the data foundations, analytics, and machine learning capabilities that power better decisions.',
    href: '/services/data-engineering-analytics',
    fillRatio: 0.95,
    value: 12,
  },
  {
    id: 'cloud',
    shortLabel: 'Cloud',
    title: 'Cloud & Connected Systems',
    description:
      'Connect cloud, IoT, and enterprise systems into resilient digital ecosystems.',
    href: '/services/cloud-devops-platform-engineering',
    fillRatio: 0.7352,
    value: 9,
  },
  {
    id: 'products',
    shortLabel: 'Products',
    title: 'AI Products & Platforms',
    description:
      'Develop and evolve digital products that bring intelligent experiences to customers and teams.',
    href: '/ai-solutions',
    fillRatio: 0.82,
    value: 10,
  },
] as const

const WHEEL_SEGMENTS: EmotionSegment[] = ITEMS.map((item) => ({
  id: item.id,
  label: item.shortLabel,
  value: item.value,
  fillRatio: item.fillRatio,
}))

const BLOOM_IN_VIEW = {
  once: true,
  amount: 0.38,
  margin: '0px 0px -6% 0px',
} as const

export function OnePartnerOrbit() {
  const [pinnedId, setPinnedId] = useState<string | null>(null)
  const [hoveredId, setHoveredId] = useState<string | null>(null)
  const reduceMotion = useReducedMotion()
  const stageRef = useRef<HTMLDivElement>(null)
  const bloomActive = useInView(stageRef, BLOOM_IN_VIEW) || Boolean(reduceMotion)

  const activeItem = useMemo(
    () => ITEMS.find((item) => item.id === pinnedId) ?? null,
    [pinnedId]
  )

  const showHub = !hoveredId && !pinnedId

  return (
    <div className="opo-root opo-root--wheel">
      <motion.div
        ref={stageRef}
        className={clsx(
          'opo-stage opo-stage--wheel opo-stage--bloom',
          bloomActive && 'opo-stage--bloom-play'
        )}
        initial={false}
        animate={
          reduceMotion
            ? { opacity: 1, scale: 1, rotate: 0 }
            : bloomActive
              ? { opacity: 1, scale: 1, rotate: 0 }
              : { opacity: 0, scale: 0.84, rotate: -8 }
        }
        transition={{
          duration: reduceMotion ? 0 : 1.55,
          ease: [0.22, 1, 0.36, 1],
        }}
        style={{ transformOrigin: '50% 50%' }}
      >
        <EmotionWheel
          segments={WHEEL_SEGMENTS}
          className="opo-wheel w-full max-w-[min(100%,26.5rem)] sm:max-w-[min(100%,27.75rem)]"
          activeId={pinnedId}
          entranceBloom
          entranceActive={bloomActive}
          showCenterReadout={!showHub}
          onSegmentHover={(segment) => setHoveredId(segment?.id ?? null)}
          onSegmentSelect={(segment) => setPinnedId(segment?.id ?? null)}
        />

        {showHub ? (
          <div className="opo-hub-wrap opo-hub-wrap--wheel" aria-hidden>
            <motion.div
              className="opo-hub-motion"
              initial={false}
              animate={
                reduceMotion || bloomActive
                  ? { scale: 1, opacity: 1 }
                  : { scale: 0, opacity: 0 }
              }
              transition={{
                type: 'spring',
                stiffness: 200,
                damping: 28,
                mass: 0.95,
                delay: reduceMotion ? 0 : bloomActive ? 1.85 : 0,
              }}
            >
              <span className="opo-hub-ripple" />
              <div className="opo-hub opo-hub--wheel">
                <span className="opo-hub__text">
                  <span className="opo-hub__line">ONE</span>
                  <span className="opo-hub__line">PARTNER</span>
                </span>
              </div>
            </motion.div>
          </div>
        ) : null}

        <span className="opo-bloom-ring" aria-hidden />
      </motion.div>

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