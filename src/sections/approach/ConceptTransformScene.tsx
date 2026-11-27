export function ConceptTransformScene({
  reduceMotion,
}: {
  reduceMotion: boolean
}) {
  return (
    <div className="relative w-full overflow-hidden rounded-2xl border border-line bg-white shadow-[var(--shadow-md)]">
      <style>{`
        @keyframes zeldaFlowPulse {
          0%, 100% { opacity: 0.2; transform: scale(0.85); }
          50% { opacity: 1; transform: scale(1.15); }
        }
        .zelda-flow-dot {
          animation: zeldaFlowPulse 1.8s ease-in-out infinite;
          transform-box: fill-box;
          transform-origin: center;
        }
        .zelda-flow-dot--d2 { animation-delay: 0.5s; }
        .zelda-flow-dot--d3 { animation-delay: 1s; }
        @media (prefers-reduced-motion: reduce) {
          .zelda-flow-dot { animation: none; opacity: 0.85; }
        }
      `}</style>

      {/* Architectural frame header */}
      <div className="flex items-center justify-between border-b border-line bg-surface-50/70 px-5 py-2.5">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#8b1e3f]" />
          <span className="h-2 w-2 rounded-full bg-electric-600" />
          <span className="h-2 w-2 rounded-full bg-line" />
        </div>
        <span className="font-heading text-[10px] font-semibold uppercase tracking-[0.18em] text-ink-subtle">
          System Evolution Viewport
        </span>
      </div>

      <svg
        viewBox="0 0 600 410"
        className="h-auto w-full select-none"
        role="img"
        aria-label="Continuous visual transformation from Discover to Design, Engineer, Integrate, and Evolve"
      >
        <defs>
          <pattern
            id="approach-grid"
            width="24"
            height="24"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="1" cy="1" r="0.9" fill="#081d29" opacity="0.1" />
          </pattern>

          <filter id="obj-shadow" x="-15%" y="-15%" width="130%" height="140%">
            <feDropShadow
              dx="0"
              dy="8"
              stdDeviation="8"
              floodColor="#081d29"
              floodOpacity="0.09"
            />
          </filter>

          <linearGradient id="glass-surface" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#f1f5f9" />
          </linearGradient>

          <linearGradient id="lens-glare" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#0284c7" stopOpacity="0.04" />
          </linearGradient>
        </defs>

        {/* Architectural backdrop */}
        <rect width="600" height="410" fill="url(#approach-grid)" />

        {/* ============================================================ */}
        {/* STAGE 2: BLUEPRINT CONNECTORS (Design)                        */}
        {/* ============================================================ */}
        <g data-gsap="blueprint-layer">
          <path
            data-gsap="blueprint-line"
            d="M 215 135 H 275 V 255 M 385 135 H 325 V 255 M 215 135 H 385"
            pathLength={1}
            strokeDasharray={1}
            strokeDashoffset={1}
            fill="none"
            stroke="#0284c7"
            strokeWidth="1.75"
          />
          <rect
            x="65"
            y="45"
            width="470"
            height="320"
            rx="14"
            fill="none"
            stroke="#cbd5e1"
            strokeWidth="1"
            strokeDasharray="6 6"
          />
          <text
            x="82"
            y="68"
            className="fill-[#0284c7] text-[10px] font-semibold uppercase tracking-[0.16em]"
          >
            Blueprint // Architecture Spec
          </text>
        </g>

        {/* ============================================================ */}
        {/* STAGE 4: INTEGRATION HUB & CONNECTION CABLES                  */}
        {/* ============================================================ */}
        <g data-gsap="hub-layer">
          <path
            data-gsap="cable"
            d="M 225 148 L 282 188"
            pathLength={1}
            strokeDasharray={1}
            strokeDashoffset={1}
            fill="none"
            stroke="#0284c7"
            strokeWidth="2.25"
            strokeLinecap="round"
          />
          <path
            data-gsap="cable"
            d="M 380 148 L 318 188"
            pathLength={1}
            strokeDasharray={1}
            strokeDashoffset={1}
            fill="none"
            stroke="#0284c7"
            strokeWidth="2.25"
            strokeLinecap="round"
          />
          <path
            data-gsap="cable"
            d="M 300 265 L 300 220"
            pathLength={1}
            strokeDasharray={1}
            strokeDashoffset={1}
            fill="none"
            stroke="#8b1e3f"
            strokeWidth="2.25"
            strokeLinecap="round"
          />

          <g data-gsap="data-flow">
            <circle
              cx="254"
              cy="168"
              r="4"
              fill="#0ea5e9"
              className={reduceMotion ? undefined : 'zelda-flow-dot'}
            />
            <circle
              cx="349"
              cy="168"
              r="4"
              fill="#0ea5e9"
              className={
                reduceMotion ? undefined : 'zelda-flow-dot zelda-flow-dot--d2'
              }
            />
            <circle
              cx="300"
              cy="242"
              r="4"
              fill="#8b1e3f"
              className={
                reduceMotion ? undefined : 'zelda-flow-dot zelda-flow-dot--d3'
              }
            />
          </g>

          <g data-gsap="hub-core" filter="url(#obj-shadow)">
            <circle
              cx="0"
              cy="0"
              r="28"
              fill="#081d29"
              stroke="#0284c7"
              strokeWidth="2.5"
            />
            <circle cx="0" cy="0" r="10" fill="#38bdf8" fillOpacity="0.25" />
            <circle cx="0" cy="0" r="4.5" fill="#ffffff" />
          </g>
        </g>

        {/* ============================================================ */}
        {/* STAGE 5: EVOLVE TELEMETRY & FEEDBACK LOOP                     */}
        {/* ============================================================ */}
        <g data-gsap="evolve-layer">
          <g data-gsap="evolve-ring">
            <circle
              cx="0"
              cy="0"
              r="142"
              fill="none"
              stroke="#0284c7"
              strokeOpacity="0.28"
              strokeWidth="1.5"
              strokeDasharray="10 8"
            />
            <polygon points="142,-5 147,5 137,5" fill="#8b1e3f" />
            <polygon points="-142,5 -147,-5 -137,-5" fill="#0284c7" />
          </g>

          {/* Compact Telemetry Panel */}
          <g transform="translate(442, 42)" filter="url(#obj-shadow)">
            <rect
              width="126"
              height="74"
              rx="10"
              fill="#ffffff"
              stroke="#dde3e7"
              strokeWidth="1.25"
            />
            <text
              x="12"
              y="20"
              className="fill-[#2c6e6b] text-[9px] font-semibold uppercase tracking-wider"
            >
              Live Telemetry
            </text>
            <path
              data-gsap="evolve-trend"
              d="M 12 56 L 34 48 L 56 52 L 82 34 L 112 26"
              pathLength={1}
              strokeDasharray={1}
              strokeDashoffset={1}
              fill="none"
              stroke="#0284c7"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <circle cx="112" cy="26" r="3" fill="#8b1e3f" />
          </g>

          {/* Performance Bars Panel */}
          <g transform="translate(32, 294)" filter="url(#obj-shadow)">
            <rect
              width="118"
              height="76"
              rx="10"
              fill="#ffffff"
              stroke="#dde3e7"
              strokeWidth="1.25"
            />
            <text
              x="12"
              y="20"
              className="fill-[#081d29] text-[9px] font-semibold uppercase tracking-wider"
            >
              Optimization
            </text>
            <rect
              data-gsap="evolve-bar"
              x="16"
              y="40"
              width="14"
              height="24"
              rx="3"
              fill="#cbd5e1"
            />
            <rect
              data-gsap="evolve-bar"
              x="40"
              y="30"
              width="14"
              height="34"
              rx="3"
              fill="#0ea5e9"
            />
            <rect
              data-gsap="evolve-bar"
              x="64"
              y="22"
              width="14"
              height="42"
              rx="3"
              fill="#8b1e3f"
            />
            <text
              x="88"
              y="58"
              className="fill-[#2c6e6b] text-[11px] font-bold"
            >
              +38%
            </text>
          </g>
        </g>

        {/* ============================================================ */}
        {/* CORE OBJECT A (Signal -> Blueprint -> App Module)             */}
        {/* ============================================================ */}
        <g data-gsap="mod-a">
          <g data-gsap="raw-node" filter="url(#obj-shadow)">
            <circle
              cx="48"
              cy="36"
              r="26"
              fill="#ffffff"
              stroke="#0284c7"
              strokeWidth="2"
            />
            <circle cx="48" cy="36" r="8" fill="#eaf1fe" />
            <circle cx="48" cy="36" r="3.5" fill="#0284c7" />
            <text
              x="48"
              y="78"
              textAnchor="middle"
              className="fill-[#081d29] text-[10px] font-semibold uppercase tracking-wider"
            >
              Business Goals
            </text>
          </g>

          <g data-gsap="blueprint-layer">
            <rect
              x="0"
              y="0"
              width="116"
              height="68"
              rx="8"
              fill="#f8fafc"
              stroke="#0284c7"
              strokeWidth="1.5"
              strokeDasharray="4 3"
            />
            <line
              x1="12"
              y1="22"
              x2="72"
              y2="22"
              stroke="#94a3b8"
              strokeWidth="2"
            />
            <line
              x1="12"
              y1="34"
              x2="96"
              y2="34"
              stroke="#cbd5e1"
              strokeWidth="1.5"
            />
            <text
              x="12"
              y="54"
              className="fill-[#0284c7] text-[9px] font-semibold uppercase"
            >
              App Layer
            </text>
          </g>

          <g data-gsap="modules-layer" filter="url(#obj-shadow)">
            <rect x="4" y="6" width="116" height="68" rx="10" fill="#cbd5e1" />
            <rect
              x="0"
              y="0"
              width="116"
              height="68"
              rx="10"
              fill="url(#glass-surface)"
              stroke="#081d29"
              strokeWidth="1.5"
            />
            <text
              x="14"
              y="23"
              className="fill-[#0284c7] text-[9px] font-semibold uppercase tracking-wider"
            >
              &lt;/&gt; Application
            </text>
            <text
              x="14"
              y="42"
              className="fill-[#081d29] text-[11.5px] font-semibold"
            >
              AI & App Module
            </text>
            <g data-gsap="qa-check" transform="translate(96, 16)">
              <circle cx="0" cy="0" r="8" fill="#2c6e6b" />
              <path
                d="M -3 0 L -1 2.5 L 3.5 -2.5"
                fill="none"
                stroke="#ffffff"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
          </g>
        </g>

        {/* ============================================================ */}
        {/* CORE OBJECT B (Data -> Blueprint -> Database Module)          */}
        {/* ============================================================ */}
        <g data-gsap="mod-b">
          <g data-gsap="raw-node" filter="url(#obj-shadow)">
            <circle
              cx="52"
              cy="34"
              r="24"
              fill="#ffffff"
              stroke="#8b1e3f"
              strokeWidth="2"
            />
            <circle cx="52" cy="34" r="7" fill="#8b1e3f" fillOpacity="0.15" />
            <circle cx="52" cy="34" r="3.5" fill="#8b1e3f" />
            <text
              x="52"
              y="74"
              textAnchor="middle"
              className="fill-[#081d29] text-[10px] font-semibold uppercase tracking-wider"
            >
              Data Signals
            </text>
          </g>

          <g data-gsap="blueprint-layer">
            <rect
              x="0"
              y="0"
              width="116"
              height="68"
              rx="8"
              fill="#f8fafc"
              stroke="#0284c7"
              strokeWidth="1.5"
              strokeDasharray="4 3"
            />
            <line
              x1="12"
              y1="22"
              x2="78"
              y2="22"
              stroke="#94a3b8"
              strokeWidth="2"
            />
            <line
              x1="12"
              y1="34"
              x2="96"
              y2="34"
              stroke="#cbd5e1"
              strokeWidth="1.5"
            />
            <text
              x="12"
              y="54"
              className="fill-[#0284c7] text-[9px] font-semibold uppercase"
            >
              Data Schema
            </text>
          </g>

          <g data-gsap="modules-layer" filter="url(#obj-shadow)">
            <rect x="4" y="6" width="116" height="68" rx="10" fill="#cbd5e1" />
            <rect
              x="0"
              y="0"
              width="116"
              height="68"
              rx="10"
              fill="url(#glass-surface)"
              stroke="#0284c7"
              strokeWidth="1.5"
            />
            <text
              x="14"
              y="23"
              className="fill-[#8b1e3f] text-[9px] font-semibold uppercase tracking-wider"
            >
              Data Store
            </text>
            <text
              x="14"
              y="42"
              className="fill-[#081d29] text-[11.5px] font-semibold"
            >
              Database & ML
            </text>
            <g data-gsap="qa-check" transform="translate(96, 16)">
              <circle cx="0" cy="0" r="8" fill="#2c6e6b" />
              <path
                d="M -3 0 L -1 2.5 L 3.5 -2.5"
                fill="none"
                stroke="#ffffff"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
          </g>
        </g>

        {/* ============================================================ */}
        {/* CORE OBJECT C (Process -> Blueprint -> Infra Module)          */}
        {/* ============================================================ */}
        <g data-gsap="mod-c">
          <g data-gsap="raw-node" filter="url(#obj-shadow)">
            <circle
              cx="58"
              cy="34"
              r="24"
              fill="#ffffff"
              stroke="#081d29"
              strokeWidth="1.75"
            />
            <circle cx="58" cy="34" r="4" fill="#081d29" />
            <text
              x="58"
              y="74"
              textAnchor="middle"
              className="fill-[#081d29] text-[10px] font-semibold uppercase tracking-wider"
            >
              Requirements
            </text>
          </g>

          <g data-gsap="blueprint-layer">
            <rect
              x="0"
              y="0"
              width="116"
              height="68"
              rx="8"
              fill="#f8fafc"
              stroke="#8b1e3f"
              strokeOpacity="0.7"
              strokeWidth="1.5"
              strokeDasharray="4 3"
            />
            <line
              x1="12"
              y1="22"
              x2="72"
              y2="22"
              stroke="#94a3b8"
              strokeWidth="2"
            />
            <line
              x1="12"
              y1="34"
              x2="96"
              y2="34"
              stroke="#cbd5e1"
              strokeWidth="1.5"
            />
            <text
              x="12"
              y="54"
              className="fill-[#8b1e3f] text-[9px] font-semibold uppercase"
            >
              Infra & Edge
            </text>
          </g>

          <g data-gsap="modules-layer" filter="url(#obj-shadow)">
            <rect x="4" y="6" width="116" height="68" rx="10" fill="#cbd5e1" />
            <rect
              x="0"
              y="0"
              width="116"
              height="68"
              rx="10"
              fill="url(#glass-surface)"
              stroke="#081d29"
              strokeWidth="1.5"
            />
            <text
              x="14"
              y="23"
              className="fill-[#4f5c64] text-[9px] font-semibold uppercase tracking-wider"
            >
              Infrastructure
            </text>
            <text
              x="14"
              y="42"
              className="fill-[#081d29] text-[11.5px] font-semibold"
            >
              Cloud & IoT
            </text>
            <g data-gsap="qa-check" transform="translate(96, 16)">
              <circle cx="0" cy="0" r="8" fill="#2c6e6b" />
              <path
                d="M -3 0 L -1 2.5 L 3.5 -2.5"
                fill="none"
                stroke="#ffffff"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
          </g>
        </g>

        {/* ============================================================ */}
        {/* MAGNIFYING GLASS (Foreground in Discover)                     */}
        {/* ============================================================ */}
        <g data-gsap="lens" filter="url(#obj-shadow)">
          <line
            x1="28"
            y1="28"
            x2="58"
            y2="58"
            stroke="#081d29"
            strokeWidth="8"
            strokeLinecap="round"
          />
          <line
            x1="28"
            y1="28"
            x2="58"
            y2="58"
            stroke="#8b1e3f"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle
            cx="0"
            cy="0"
            r="38"
            fill="url(#lens-glare)"
            stroke="#081d29"
            strokeWidth="4.5"
          />
          <path
            d="M -22 -14 A 26 26 0 0 1 12 -22"
            fill="none"
            stroke="#ffffff"
            strokeWidth="3"
            strokeLinecap="round"
            opacity="0.85"
          />
        </g>
      </svg>
    </div>
  )
}
