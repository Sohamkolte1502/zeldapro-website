import { ContactHeroCloud } from './InnerHeroClouds'

export function ContactMessageSceneSvg({ reduced }: { reduced?: boolean }) {
  return (
    <svg
      className="inner-hero__scene-wrap inner-hero__scene-wrap--contact"
      viewBox="0 0 680 280"
      preserveAspectRatio="xMidYMid meet"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <defs>
        <linearGradient id="ih-ct-bubble-r" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#2F4FE0" />
          <stop offset="100%" stopColor="#6C68F8" />
        </linearGradient>
      </defs>

      <ContactHeroCloud x={80} y={56} drift="a" />
      <ContactHeroCloud x={330} y={34} drift="b" />
      <ContactHeroCloud x={600} y={60} drift="c" />
      <ContactHeroCloud x={610} y={226} drift="a" />
      <ContactHeroCloud x={70} y={240} drift="b" />

      <path
        className="ih-contact-dash"
        d="M215 140 C 280 30, 370 30, 425 96"
        fill="none"
        stroke="#2F4FE0"
        strokeWidth="1.5"
        opacity="0.7"
      />

      <g className="ih-contact-float ih-contact-float--a" data-ih-idle>
        <ellipse cx={160} cy={210} rx={58} ry={8} fill="#0B1F5C" opacity={0.08} />
        <rect x={95} y={120} width={130} height={76} rx={18} fill="#fff" />
        <path d="M107 196 L95 210 L122 196 Z" fill="#fff" />
        <circle className="ih-contact-dot ih-contact-dot--1" cx={125} cy={158} r={5.5} fill="#0B1F5C" />
        <circle className="ih-contact-dot ih-contact-dot--2" cx={160} cy={158} r={5.5} fill="#2F4FE0" />
        <circle className="ih-contact-dot ih-contact-dot--3" cx={195} cy={158} r={5.5} fill="#E11D2E" />
      </g>

      <g className="ih-contact-float ih-contact-float--c" data-ih-idle>
        <ellipse cx={515} cy={178} rx={62} ry={8} fill="#0B1F5C" opacity={0.08} />
        <rect x={440} y={80} width={150} height={84} rx={20} fill="url(#ih-ct-bubble-r)" />
        <path d="M578 164 L600 178 L563 164 Z" fill="#6C68F8" />
        <rect x={465} y={108} width={70} height={7} rx={3.5} fill="#fff" opacity={0.95} />
        <rect x={465} y={124} width={100} height={7} rx={3.5} fill="#fff" opacity={0.6} />
        <rect x={465} y={140} width={56} height={7} rx={3.5} fill="#fff" opacity={0.6} />
        <g className="ih-contact-badge" data-ih-idle>
          <circle cx={572} cy={94} r={12} fill="#fff" />
          <path
            d="M566 94 L570 98 L578 89"
            fill="none"
            stroke="#2F4FE0"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      </g>

      {!reduced ? (
        <g className="ih-contact-plane-wrap" data-ih-idle>
          <g>
            <path
              d="M -11 0 L 14 -4 L 2 8 L 4 2 Z"
              fill="#fff"
              stroke="#0B1F5C"
              strokeWidth="1.3"
              strokeLinejoin="round"
            />
            <path d="M 0 2 L 8 -2 L 2 6 Z" fill="#C9D4F0" opacity="0.9" />
            <path d="M -6 -1 L -2 -4 L 0 1 Z" fill="#E11D2E" />
            <animateMotion
              dur="5s"
              repeatCount="indefinite"
              calcMode="spline"
              keyTimes="0;1"
              keySplines="0.42 0 0.58 1"
              path="M215 140 C 280 30, 370 30, 425 96"
              rotate="auto"
            />
          </g>
          <animate
            attributeName="opacity"
            values="0;1;1;0"
            keyTimes="0;0.08;0.92;1"
            dur="5s"
            repeatCount="indefinite"
          />
        </g>
      ) : (
        <g transform="translate(320 63)">
          <path
            d="M -11 0 L 14 -4 L 2 8 L 4 2 Z"
            fill="#fff"
            stroke="#0B1F5C"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
          <path d="M 0 2 L 8 -2 L 2 6 Z" fill="#C9D4F0" opacity="0.9" />
          <path d="M -6 -1 L -2 -4 L 0 1 Z" fill="#E11D2E" />
        </g>
      )}

      <g className="ih-contact-float ih-contact-float--d" data-ih-idle>
        <rect x={318} y={228} width={44} height={30} rx={4} fill="#fff" stroke="#C9D4F0" strokeWidth="1.2" />
        <path d="M318 232 L340 245 L362 232" fill="none" stroke="#C9D4F0" strokeWidth="1.2" />
        <circle cx={340} cy={246} r={7} fill="#E11D2E" />
      </g>

      <circle className="ih-contact-float ih-contact-float--b" data-ih-idle cx={248} cy={248} r={7} fill="#FFC23D" />
      <rect
        className="ih-contact-float ih-contact-float--a"
        data-ih-idle
        x={392}
        y={222}
        width={12}
        height={12}
        rx={2}
        fill="#FF7A8A"
        transform="rotate(8 398 228)"
      />
      <polygon
        className="ih-contact-float ih-contact-float--c"
        data-ih-idle
        points="520,248 528,236 536,248 528,260"
        fill="#7A6BFF"
      />
    </svg>
  )
}