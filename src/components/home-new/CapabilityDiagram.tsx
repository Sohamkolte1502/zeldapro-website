import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useRef } from 'react'
import { useMatchMobile } from '../../hooks/useMatchMobile'
import { homeNewCapabilities } from '../../data/homeNew'

gsap.registerPlugin(ScrollTrigger)

const nodes = [
  { x: 400, y: 72, label: 'AI Strategy' },
  { x: 620, y: 165, label: 'Generative AI' },
  { x: 620, y: 335, label: 'Software' },
  { x: 400, y: 428, label: 'Data' },
  { x: 180, y: 335, label: 'Cloud' },
  { x: 180, y: 165, label: 'Products' },
]

export function CapabilityDiagram() {
  const root = useRef<HTMLDivElement>(null)
  const mobile = useMatchMobile()

  useGSAP(
    () => {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduce || mobile) return
      const tl = gsap.timeline({
        scrollTrigger: { trigger: root.current, start: 'top 82%' },
      })
      tl.from('[data-hn-platform-base]', {
        y: 24,
        opacity: 0,
        duration: 0.55,
        ease: 'power2.out',
      })
        .from(
          '[data-hn-spoke]',
          { strokeDashoffset: 280, duration: 0.9, stagger: 0.07, ease: 'power2.out' },
          '-=0.2',
        )
        .from(
          '[data-hn-node]',
          { scale: 0.5, opacity: 0, transformOrigin: 'center', duration: 0.5, stagger: 0.07 },
          '-=0.5',
        )
        .from('[data-hn-core]', { scale: 0.7, opacity: 0, duration: 0.45 }, '-=0.35')
    },
    { scope: root, dependencies: [mobile] },
  )

  return (
    <div
      ref={root}
      className="relative mx-auto w-full max-w-[52rem] rounded-[2rem] border border-[var(--hn-line)] bg-white p-4 shadow-[0_24px_60px_rgb(8_29_41/0.08)] sm:p-6"
    >
      <div
        data-hn-platform-base
        className="absolute inset-x-6 bottom-6 h-24 rounded-2xl bg-[linear-gradient(180deg,var(--hn-tint)_0%,var(--hn-teal-light)/35_100%)] opacity-85"
        aria-hidden
      />
      <svg viewBox="0 0 800 520" className="relative z-[1] h-auto w-full" aria-hidden>
        <defs>
          <linearGradient id="hn-core-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="var(--hn-amber)" />
            <stop offset="100%" stopColor="var(--hn-amber-soft)" />
          </linearGradient>
        </defs>
        <circle
          className="hn-orbit"
          cx="400"
          cy="250"
          r="178"
          fill="none"
          stroke="rgb(47 79 224 / 0.32)"
          strokeWidth="1.5"
        />
        <circle
          cx="400"
          cy="250"
          r="128"
          fill="none"
          stroke="rgb(25 182 166 / 0.45)"
          strokeWidth="1"
          className="hn-dash"
        />
        {nodes.map((node) => (
          <line
            key={`line-${node.label}`}
            data-hn-spoke
            x1="400"
            y1="250"
            x2={node.x}
            y2={node.y}
            stroke="var(--hn-blue)"
            strokeWidth="2"
            strokeDasharray="280"
            strokeLinecap="round"
          />
        ))}
        <g data-hn-core>
          <circle cx="400" cy="250" r="56" fill="url(#hn-core-grad)" />
          <circle cx="400" cy="250" r="62" fill="none" stroke="var(--hn-teal-deep)" strokeWidth="2" opacity="0.55" />
          <text x="400" y="244" textAnchor="middle" fill="var(--hn-deep-navy)" fontSize="11" fontWeight="600">
            ONE
          </text>
          <text x="400" y="258" textAnchor="middle" fill="var(--hn-navy)" fontSize="11" fontWeight="600">
            PARTNER
          </text>
        </g>
        {nodes.map((node, index) => (
          <g key={homeNewCapabilities.areas[index].title} data-hn-node>
            <rect x={node.x - 52} y={node.y - 28} width="104" height="56" rx="14" fill="#ffffff" stroke="var(--hn-border)" />
            <circle cx={node.x} cy={node.y - 12} r="5" fill="var(--hn-blue)" />
            <text x={node.x} y={node.y + 10} textAnchor="middle" fill="var(--hn-navy)" fontSize="11" fontFamily="Inter, sans-serif">
              {node.label}
            </text>
          </g>
        ))}
      </svg>
    </div>
  )
}