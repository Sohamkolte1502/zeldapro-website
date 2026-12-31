import { Pause, Play } from 'lucide-react'
import { useCallback, useEffect, useId, useState, type CSSProperties } from 'react'

type GemKind =
  | 'g-crystal-coral'
  | 'g-crystal-blue'
  | 'g-cube'
  | 'g-dodeca'
  | 'g-pyramid'
  | 'g-pill'

const GEM_SIZE_SHARE: Record<GemKind, number> = {
  'g-crystal-coral': 0.11,
  'g-crystal-blue': 0.11,
  'g-cube': 0.065,
  'g-dodeca': 0.07,
  'g-pyramid': 0.06,
  'g-pill': 0.03,
}

const GEM_VIEW_BOX: Record<GemKind, string> = {
  'g-crystal-coral': '-14 -48 28 96',
  'g-crystal-blue': '-14 -48 28 96',
  'g-cube': '-24 -28 48 56',
  'g-dodeca': '-26 -28 52 56',
  'g-pyramid': '-22 -26 44 46',
  'g-pill': '-16 -9 32 18',
}

type GemConfig = {
  kind: GemKind
  left: number
  top: number
  dx1: number
  dy1: number
  dx2: number
  dy2: number
  dur: number
  delay: number
  spin: number
  spinDur: number
  flipDur: number
  flipDelay: number
  tilt?: number
  hideOnMobile?: boolean
}

const GEMS: GemConfig[] = [
  {
    kind: 'g-crystal-coral',
    left: -2,
    top: 18,
    dx1: 120,
    dy1: -55,
    dx2: 40,
    dy2: 70,
    dur: 9,
    delay: -2.4,
    spin: 360,
    spinDur: 18,
    flipDur: 6.5,
    flipDelay: -1,
    tilt: -22,
  },
  {
    kind: 'g-crystal-coral',
    left: 48,
    top: -4,
    dx1: -90,
    dy1: 95,
    dx2: 70,
    dy2: -40,
    dur: 8,
    delay: -4.2,
    spin: -360,
    spinDur: 14,
    flipDur: 6,
    flipDelay: -0.5,
    tilt: 18,
  },
  {
    kind: 'g-crystal-blue',
    left: 102,
    top: 22,
    dx1: -110,
    dy1: 50,
    dx2: -40,
    dy2: -70,
    dur: 10,
    delay: -1.8,
    spin: 360,
    spinDur: 16,
    flipDur: 5.8,
    flipDelay: -2,
    tilt: -12,
    hideOnMobile: true,
  },
  {
    kind: 'g-crystal-coral',
    left: 22,
    top: 42,
    dx1: -80,
    dy1: 70,
    dx2: 95,
    dy2: -45,
    dur: 11,
    delay: -5.1,
    spin: -360,
    spinDur: 22,
    flipDur: 7.2,
    flipDelay: -3,
    tilt: 14,
    hideOnMobile: true,
  },
  {
    kind: 'g-cube',
    left: -4,
    top: 58,
    dx1: 130,
    dy1: -60,
    dx2: 45,
    dy2: 50,
    dur: 10,
    delay: -3.2,
    spin: 360,
    spinDur: 20,
    flipDur: 7,
    flipDelay: -1.5,
  },
  {
    kind: 'g-cube',
    left: 62,
    top: 28,
    dx1: -100,
    dy1: 55,
    dx2: 85,
    dy2: -85,
    dur: 9,
    delay: -0.8,
    spin: -360,
    spinDur: 17,
    flipDur: 5.5,
    flipDelay: -2.5,
    hideOnMobile: true,
  },
  {
    kind: 'g-dodeca',
    left: 36,
    top: 12,
    dx1: 70,
    dy1: 100,
    dx2: -95,
    dy2: -50,
    dur: 11,
    delay: -2,
    spin: -360,
    spinDur: 19,
    flipDur: 6.8,
    flipDelay: -1.2,
  },
  {
    kind: 'g-dodeca',
    left: 108,
    top: 48,
    dx1: -120,
    dy1: 55,
    dx2: -50,
    dy2: -65,
    dur: 13,
    delay: -7,
    spin: 360,
    spinDur: 21,
    flipDur: 8,
    flipDelay: -3.8,
    hideOnMobile: true,
  },
  {
    kind: 'g-pyramid',
    left: 52,
    top: 36,
    dx1: -85,
    dy1: 110,
    dx2: 100,
    dy2: -70,
    dur: 10.5,
    delay: -4.8,
    spin: 360,
    spinDur: 18,
    flipDur: 7.5,
    flipDelay: -2.8,
  },
  {
    kind: 'g-pill',
    left: 28,
    top: 24,
    dx1: 140,
    dy1: 55,
    dx2: -90,
    dy2: -60,
    dur: 9.5,
    delay: -3.6,
    spin: 180,
    spinDur: 20,
    flipDur: 6.2,
    flipDelay: -1.8,
    hideOnMobile: true,
  },
  {
    kind: 'g-pill',
    left: 78,
    top: -2,
    dx1: -95,
    dy1: 90,
    dx2: 110,
    dy2: -40,
    dur: 11.5,
    delay: -2.7,
    spin: -180,
    spinDur: 16,
    flipDur: 5.8,
    flipDelay: -0.9,
  },
]

const LANDSCAPE_SVG = (
  <svg viewBox="0 280 800 220" preserveAspectRatio="none" aria-hidden="true">
    <rect y="280" width="800" height="220" fill="#C9485C" />
    <rect y="280" width="800" height="12" fill="#D2566A" />
    <rect y="291" width="800" height="14" fill="#C24157" />
    <rect y="304" width="800" height="19" fill="#CE4F63" />
    <rect y="322" width="800" height="19" fill="#BA3B52" />
    <rect y="340" width="800" height="23" fill="#C9485C" />
    <rect y="362" width="800" height="27" fill="#D2566A" />
    <rect y="388" width="800" height="30" fill="#C24157" />
    <rect y="417" width="800" height="37" fill="#CE4F63" />
    <rect y="453" width="800" height="44" fill="#BA3B52" />
    <rect y="496" width="800" height="5" fill="#C9485C" />
    <path
      d="M0 290 H800 M0 299 H800 M0 311 H800 M0 326 H800 M0 346 H800 M0 372 H800 M0 404 H800 M0 440 H800 M0 476 H800"
      stroke="#5A1426"
      strokeWidth="1"
      opacity=".30"
    />
    <path
      d="M40 320 q60 -4 160 0 M380 324 q90 5 220 0 M560 380 q60 -6 180 0 M120 440 q90 5 200 0 M450 430 q60 -4 150 0"
      fill="none"
      stroke="#5A1426"
      strokeWidth="1"
      opacity=".35"
    />
    <polygon
      points="85,300 101,294 134,295 155,299 139,302 98,302"
      fill="#A33048"
      stroke="#5A1426"
      strokeWidth="1.2"
      strokeLinejoin="round"
    />
    <polygon points="101,294 134,295 127,300 103,299" fill="#D86078" opacity=".85" />
    <polygon
      points="304,296 314,291 340,292 356,296 344,298 317,297"
      fill="#A33048"
      stroke="#5A1426"
      strokeWidth="1.2"
      strokeLinejoin="round"
    />
    <polygon points="314,291 340,292 335,296 318,295" fill="#D86078" opacity=".85" />
    <polygon
      points="520,302 536,294 578,296 600,301 585,304 539,304"
      fill="#A33048"
      stroke="#5A1426"
      strokeWidth="1.2"
      strokeLinejoin="round"
    />
    <polygon points="536,294 578,296 568,302 541,301" fill="#D86078" opacity=".85" />
    <polygon
      points="670,298 680,293 714,294 730,298 717,300 682,299"
      fill="#A33048"
      stroke="#5A1426"
      strokeWidth="1.2"
      strokeLinejoin="round"
    />
    <polygon points="680,293 714,294 706,298 686,297" fill="#D86078" opacity=".85" />
    <polygon
      points="-5,336 18,324 92,325 125,335 96,341 24,340"
      fill="#A33048"
      stroke="#5A1426"
      strokeWidth="1.2"
      strokeLinejoin="round"
    />
    <polygon points="18,324 92,325 73,335 29,335" fill="#D86078" opacity=".85" />
    <polygon
      points="185,338 216,326 294,326 335,337 301,342 213,342"
      fill="#A33048"
      stroke="#5A1426"
      strokeWidth="1.2"
      strokeLinejoin="round"
    />
    <polygon points="216,326 294,326 275,337 224,336" fill="#D86078" opacity=".85" />
    <polygon
      points="435,344 474,331 554,333 605,343 567,349 473,348"
      fill="#A33048"
      stroke="#5A1426"
      strokeWidth="1.2"
      strokeLinejoin="round"
    />
    <polygon points="474,331 554,333 537,343 479,342" fill="#D86078" opacity=".85" />
    <polygon
      points="660,340 686,329 762,331 800,339 769,344 686,344"
      fill="#A33048"
      stroke="#5A1426"
      strokeWidth="1.2"
      strokeLinejoin="round"
    />
    <polygon points="686,329 762,331 744,339 696,339" fill="#D86078" opacity=".85" />
    <polygon
      points="15,392 64,368 177,374 245,390 201,399 58,398"
      fill="#A33048"
      stroke="#5A1426"
      strokeWidth="1.2"
      strokeLinejoin="round"
    />
    <polygon points="64,368 177,374 153,391 75,389" fill="#D86078" opacity=".85" />
    <polygon
      points="300,402 357,374 485,381 560,400 500,411 362,410"
      fill="#8C2A40"
      stroke="#5A1426"
      strokeWidth="1.2"
      strokeLinejoin="round"
    />
    <polygon points="357,374 485,381 456,401 368,399" fill="#B8405A" opacity=".85" />
    <polygon
      points="580,398 630,374 759,378 820,396 778,406 638,406"
      fill="#A33048"
      stroke="#5A1426"
      strokeWidth="1.2"
      strokeLinejoin="round"
    />
    <polygon points="630,374 759,378 724,397 642,395" fill="#D86078" opacity=".85" />
    <polygon
      points="-40,456 -5,432 101,433 160,453 116,466 -1,464"
      fill="#8C2A40"
      stroke="#5A1426"
      strokeWidth="1.2"
      strokeLinejoin="round"
    />
    <polygon points="-5,432 101,433 80,455 12,453" fill="#B8405A" opacity=".85" />
    <polygon
      points="200,462 253,435 381,434 460,459 412,472 252,471"
      fill="#8C2A40"
      stroke="#5A1426"
      strokeWidth="1.2"
      strokeLinejoin="round"
    />
    <polygon points="253,435 381,434 356,460 268,458" fill="#B8405A" opacity=".85" />
    <polygon
      points="470,466 530,438 675,443 750,463 695,477 529,475"
      fill="#8C2A40"
      stroke="#5A1426"
      strokeWidth="1.2"
      strokeLinejoin="round"
    />
    <polygon points="530,438 675,443 638,464 543,462" fill="#B8405A" opacity=".85" />
    <polygon
      points="690,448 721,426 815,429 870,446 828,456 731,455"
      fill="#8C2A40"
      stroke="#5A1426"
      strokeWidth="1.2"
      strokeLinejoin="round"
    />
    <polygon points="721,426 815,429 798,447 737,445" fill="#B8405A" opacity=".85" />
    <path d="M0 280 H800" stroke="#5A1426" strokeWidth="1.5" />
  </svg>
)

function GemDefs({ prefix }: { prefix: string }) {
  const crystalCoral = `${prefix}-crystal-coral`
  const crystalBlue = `${prefix}-crystal-blue`
  const cube = `${prefix}-cube`
  const dodeca = `${prefix}-dodeca`
  const pyramid = `${prefix}-pyramid`
  const pill = `${prefix}-pill`

  return (
    <svg width="0" height="0" className="about-gems-band__defs" aria-hidden="true">
      <defs>
        <g id={crystalCoral}>
          <polygon
            points="0,-44 12,-28 12,28 0,44 -12,28 -12,-28"
            fill="#FF7A85"
            stroke="#4A0F1C"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
          <polygon
            points="0,-44 -12,-28 -12,28 0,44 -3,28 -3,-28"
            fill="#FFC2C8"
            stroke="#4A0F1C"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
          <polygon
            points="3,-28 0,-44 12,-28 12,28 0,44 3,28"
            fill="#E04A5E"
            stroke="#4A0F1C"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
          <path d="M-12 -28 H12 M-12 28 H12" stroke="#4A0F1C" strokeWidth="1.1" />
        </g>
        <g id={crystalBlue}>
          <polygon
            points="0,-44 12,-28 12,28 0,44 -12,28 -12,-28"
            fill="#5B7CFF"
            stroke="#4A0F1C"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
          <polygon
            points="0,-44 -12,-28 -12,28 0,44 -3,28 -3,-28"
            fill="#B9C8FF"
            stroke="#4A0F1C"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
          <polygon
            points="3,-28 0,-44 12,-28 12,28 0,44 3,28"
            fill="#2446D6"
            stroke="#4A0F1C"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
          <path d="M-12 -28 H12 M-12 28 H12" stroke="#4A0F1C" strokeWidth="1.1" />
        </g>
        <g id={cube}>
          <polygon
            points="0,-24 21,-12 21,12 0,24 -21,12 -21,-12"
            fill="#2446D6"
            stroke="#4A0F1C"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
          <polygon
            points="0,-24 21,-12 0,0 -21,-12"
            fill="#7F9AFF"
            stroke="#4A0F1C"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
          <polygon
            points="-21,-12 0,0 0,24 -21,12"
            fill="#1B2F9A"
            stroke="#4A0F1C"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
          <path d="M0 0 L21 -12" stroke="#4A0F1C" strokeWidth="1.1" />
        </g>
        <g id={dodeca}>
          <polygon
            points="0,-24 23,-8 15,20 -15,20 -23,-8"
            fill="#E6ECFF"
            stroke="#4A0F1C"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
          <polygon
            points="0,-10 10,-3 6,9 -6,9 -10,-3"
            fill="#8FB0FF"
            stroke="#4A0F1C"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
          <path
            d="M0 -24 V-10 M23 -8 L10 -3 M15 20 L6 9 M-15 20 L-6 9 M-23 -8 L-10 -3"
            stroke="#4A0F1C"
            strokeWidth="1.1"
          />
        </g>
        <g id={pyramid}>
          <polygon
            points="0,-22 20,16 -20,16"
            fill="#FFB3BA"
            stroke="#4A0F1C"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
          <polygon
            points="0,-22 20,16 4,16"
            fill="#FF7A85"
            stroke="#4A0F1C"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
          <path d="M0 -22 L-4 16" stroke="#4A0F1C" strokeWidth="1" />
        </g>
        <g id={pill}>
          <ellipse
            rx="13"
            ry="6.5"
            fill="#fff"
            stroke="#4A0F1C"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
        </g>
      </defs>
    </svg>
  )
}

function gemHref(prefix: string, kind: GemKind): string {
  const map: Record<GemKind, string> = {
    'g-crystal-coral': `${prefix}-crystal-coral`,
    'g-crystal-blue': `${prefix}-crystal-blue`,
    'g-cube': `${prefix}-cube`,
    'g-dodeca': `${prefix}-dodeca`,
    'g-pyramid': `${prefix}-pyramid`,
    'g-pill': `${prefix}-pill`,
  }
  return `#${map[kind]}`
}

function PanelArt() {
  return (
    <>
      <div className="about-gems-band__landscape">{LANDSCAPE_SVG}</div>
      <div className="about-gems-band__panel-grain" aria-hidden="true" />
    </>
  )
}

type AboutFloatingGemsBandProps = {
  /** Panel + gems split into two fold layers (gems above panel, below hero copy). */
  foldLayout?: boolean
}

function FloatingGems({ defsPrefix }: { defsPrefix: string }) {
  return (
    <div className="about-gems-band__gems" aria-hidden="true">
      {GEMS.map((gem, index) => {
        const sizeShare = GEM_SIZE_SHARE[gem.kind]
        return (
          <div
            key={`${gem.kind}-${index}`}
            className={`about-gems-band__gem${gem.hideOnMobile ? ' about-gems-band__gem--hide-mobile' : ''}`}
            style={
              {
                left: `${gem.left}%`,
                top: `${gem.top}%`,
                '--gem-size': `calc(var(--about-gem-panel-w) * ${sizeShare})`,
                '--dx1': `${gem.dx1}px`,
                '--dy1': `${gem.dy1}px`,
                '--dx2': `${gem.dx2}px`,
                '--dy2': `${gem.dy2}px`,
                '--dur': `${gem.dur}s`,
                '--delay': `${gem.delay}s`,
                '--spin': `${gem.spin}deg`,
                '--spin-dur': `${gem.spinDur}s`,
                '--flip-dur': `${gem.flipDur}s`,
                '--flip-delay': `${gem.flipDelay}s`,
                '--float-speed': `${Math.max(0.72, 1.15 - sizeShare * 4)}`,
              } as CSSProperties
            }
          >
            <div className="about-gems-band__gem-tumble">
              <div className="about-gems-band__gem-flip">
                <svg
                  viewBox={GEM_VIEW_BOX[gem.kind]}
                  className="about-gems-band__gem-svg"
                  style={
                    gem.tilt !== undefined
                      ? { transform: `rotate(${gem.tilt}deg)` }
                      : undefined
                  }
                >
                  <use href={gemHref(defsPrefix, gem.kind)} />
                </svg>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

export function AboutFloatingGemsBand({ foldLayout = false }: AboutFloatingGemsBandProps) {
  const defsPrefix = useId().replace(/:/g, '')
  const [reduceMotion, setReduceMotion] = useState(false)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const apply = () => {
      const reduced = mq.matches
      setReduceMotion(reduced)
      setPaused(reduced)
    }
    apply()
    mq.addEventListener('change', apply)
    return () => mq.removeEventListener('change', apply)
  }, [])

  const togglePause = useCallback(() => {
    if (reduceMotion) return
    setPaused((value) => !value)
  }, [reduceMotion])

  const pausedClass = paused || reduceMotion ? 'about-gems-band--paused' : ''

  const pauseButton = (
    <button
      type="button"
      className="about-gems-band__pause"
      onClick={togglePause}
      aria-label={paused ? 'Play animation' : 'Pause animation'}
    >
      {paused ? (
        <Play size={28} fill="currentColor" strokeWidth={0} aria-hidden />
      ) : (
        <Pause size={28} aria-hidden />
      )}
    </button>
  )

  const panel = (
    <div className="about-gems-band__panel about-gems-band__panel--center" tabIndex={0}>
      <PanelArt />
      {pauseButton}
    </div>
  )

  if (foldLayout) {
    return (
      <>
        <section
          className={`about-gems-band about-gems-band--fold-bg ${pausedClass}`}
          aria-label="Decorative animated landscape"
        >
          <GemDefs prefix={defsPrefix} />
          <div className="about-gems-band__shell">
            <div className="about-gems-band__viewport">{panel}</div>
          </div>
        </section>
        <div
          className={`about-gems-band__gems-overlay ${pausedClass}`}
          aria-hidden="true"
        >
          <div className="about-gems-band__shell">
            <div className="about-gems-band__viewport">
              <FloatingGems defsPrefix={defsPrefix} />
            </div>
          </div>
        </div>
      </>
    )
  }

  return (
    <section
      className={`about-gems-band ${pausedClass}`}
      aria-label="Decorative animated landscape"
    >
      <GemDefs prefix={defsPrefix} />

      <div className="about-gems-band__shell">
        <div className="about-gems-band__viewport">
          {panel}
          <FloatingGems defsPrefix={defsPrefix} />
        </div>
      </div>
    </section>
  )
}