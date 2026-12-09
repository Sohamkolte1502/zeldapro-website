import { HnGrainOverlay } from './HnGrainOverlay'
import { motion, useReducedMotion } from 'framer-motion'
import { useMatchMobile } from '../../hooks/useMatchMobile'

const visuals: Record<string, { label: string; accent: string }> = {
  business: { label: 'Outcomes-led scope', accent: 'var(--hn-amber)' },
  engineering: { label: 'Integration-ready layers', accent: 'var(--hn-blue)' },
  responsible: { label: 'Governed by design', accent: 'var(--hn-teal-light)' },
  partnership: { label: 'One connected programme', accent: 'var(--hn-teal)' },
}

export function AdvantageTabVisual({ tabId }: { tabId: string }) {
  const reduce = useReducedMotion()
  const mobile = useMatchMobile()
  const meta = visuals[tabId] ?? visuals.business
  const showShimmer = !reduce && !mobile

  return (
    <div className="hn-gradient-advantage-visual relative h-full min-h-[22rem] w-full overflow-hidden rounded-[1.8rem]">
      <HnGrainOverlay />
      <div
        className="absolute inset-0 opacity-90"
        style={{
          background:
            'radial-gradient(520px 280px at 70% 28%, rgb(255 194 61 / 0.22), transparent 58%), radial-gradient(400px 240px at 18% 82%, rgb(25 182 166 / 0.2), transparent 55%)',
        }}
        aria-hidden
      />
      <svg viewBox="0 0 400 320" className="absolute inset-0 h-full w-full" aria-hidden>
        {tabId === 'business' && (
          <g>
            <circle cx="200" cy="150" r="28" fill="var(--hn-navy)" stroke={meta.accent} strokeWidth="2" />
            {[
              [80, 90],
              [320, 90],
              [80, 210],
              [320, 210],
            ].map(([x, y], i) => (
              <g key={i}>
                <line x1="200" y1="150" x2={x} y2={y} stroke="var(--hn-blue)" strokeWidth="1.5" opacity="0.75" />
                <circle cx={x} cy={y} r="14" fill="var(--hn-deep-navy)" stroke="var(--hn-teal-light)" />
              </g>
            ))}
          </g>
        )}
        {tabId === 'engineering' && (
          <g>
            {[0, 1, 2, 3].map((layer) => (
              <rect
                key={layer}
                x={88 + layer * 10}
                y={78 + layer * 22}
                width={224 - layer * 12}
                height={48}
                rx="10"
                fill="var(--hn-deep-navy)"
                stroke={layer % 2 === 0 ? 'var(--hn-blue)' : 'var(--hn-teal-light)'}
                opacity={0.95 - layer * 0.12}
              />
            ))}
          </g>
        )}
        {tabId === 'responsible' && (
          <g>
            <path
              d="M200 70 L280 110 V190 C280 230 200 255 200 255 C200 255 120 230 120 190 V110 Z"
              fill="var(--hn-deep-navy)"
              stroke={meta.accent}
              strokeWidth="2"
            />
            <path d="M178 154 L192 170 L228 132" fill="none" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
            <circle cx="200" cy="150" r="90" fill="none" stroke="var(--hn-amber)" strokeDasharray="6 10" className="hn-dash" />
          </g>
        )}
        {tabId === 'partnership' && (
          <g>
            <circle cx="200" cy="160" r="36" fill="var(--hn-navy)" stroke="var(--hn-teal)" strokeWidth="2" />
            {[0, 120, 240].map((angle, i) => {
              const rad = (angle * Math.PI) / 180
              const x = 200 + Math.cos(rad) * 110
              const y = 160 + Math.sin(rad) * 80
              return (
                <g key={i}>
                  <line x1="200" y1="160" x2={x} y2={y} stroke="var(--hn-amber-soft)" strokeWidth="2" />
                  <rect x={x - 28} y={y - 20} width="56" height="40" rx="8" fill="var(--hn-deep-navy)" stroke="var(--hn-teal-light)" />
                </g>
              )
            })}
          </g>
        )}
      </svg>
      {showShimmer ? (
        <motion.div
          className="hn-advantage-shimmer absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent"
          animate={{ x: ['-30%', '30%'] }}
          transition={{ duration: 10, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
        />
      ) : null}
      <p className="absolute bottom-6 left-6 right-6 z-[1] font-heading text-xl font-medium text-white sm:text-2xl">
        {meta.label}
      </p>
    </div>
  )
}