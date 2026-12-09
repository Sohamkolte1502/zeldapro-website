import clsx from 'clsx'
import { motion, useReducedMotion } from 'framer-motion'

const stepKeys = ['discover', 'design', 'engineer', 'evolve'] as const

type StepKey = (typeof stepKeys)[number]

function keyForTitle(title: string): StepKey {
  const map: Record<string, StepKey> = {
    Discover: 'discover',
    Design: 'design',
    Engineer: 'engineer',
    Evolve: 'evolve',
  }
  return map[title] ?? 'discover'
}

export function JourneyStepVisual({ title }: { title: string }) {
  const reduce = useReducedMotion()
  const key = keyForTitle(title)

  return (
    <motion.div
      key={title}
      className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-[1.4rem] border border-[var(--hn-border)] bg-[linear-gradient(160deg,#ffffff_0%,var(--hn-tint)_100%)]"
      initial={reduce ? false : { opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.35 }}
    >
      <svg viewBox="0 0 280 210" className="h-full w-full p-6" aria-hidden>
        {key === 'discover' && (
          <g>
            <circle cx="140" cy="105" r="58" fill="none" stroke="var(--hn-teal-mid)" strokeWidth="1.5" className="hn-dash" />
            <circle cx="140" cy="105" r="10" fill="var(--hn-blue)" />
            <line x1="140" y1="105" x2="188" y2="72" stroke="var(--hn-blue)" strokeWidth="2" />
            <circle cx="188" cy="72" r="6" fill="var(--hn-teal)" className="hn-pulse" />
          </g>
        )}
        {key === 'design' && (
          <g>
            {[0, 1, 2, 3].map((row) =>
              [0, 1, 2, 3].map((col) => (
                <rect
                  key={`${row}-${col}`}
                  x={52 + col * 44}
                  y={42 + row * 36}
                  width="36"
                  height="26"
                  rx="4"
                  fill={row === col ? 'var(--hn-tint)' : 'var(--hn-canvas)'}
                  stroke="var(--hn-teal-light)"
                />
              )),
            )}
          </g>
        )}
        {key === 'engineer' && (
          <g>
            <rect x="48" y="48" width="184" height="114" rx="12" fill="var(--hn-navy)" />
            <rect x="64" y="68" width="72" height="8" rx="2" fill="var(--hn-teal-light)" />
            <rect x="64" y="88" width="120" height="8" rx="2" fill="var(--hn-blue)" opacity="0.85" />
            <rect x="64" y="108" width="96" height="8" rx="2" fill="var(--hn-teal)" opacity="0.85" />
            <circle cx="210" cy="148" r="22" fill="none" stroke="var(--hn-amber)" strokeWidth="2" className="hn-orbit" />
          </g>
        )}
        {key === 'evolve' && (
          <g>
            <polyline
              points="48,150 92,120 136,130 180,88 224,64"
              fill="none"
              stroke="var(--hn-blue)"
              strokeWidth="3"
              strokeLinecap="round"
            />
            {[48, 92, 136, 180, 224].map((x, i) => (
              <circle key={i} cx={x} cy={[150, 120, 130, 88, 64][i]} r="5" fill="var(--hn-teal)" />
            ))}
          </g>
        )}
      </svg>
      <span
        className={clsx(
          'absolute right-3 top-3 rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em]',
          'bg-[var(--hn-navy)] text-[var(--hn-teal-light)]',
        )}
      >
        {title}
      </span>
    </motion.div>
  )
}