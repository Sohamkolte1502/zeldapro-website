/** Low-poly “soil” hills — brand crimson/clay, replaces green terrain on contact hero. */
export function ContactSoilLandscape() {
  return (
    <svg
      className="contact-soil-landscape"
      viewBox="0 0 1200 280"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="contact-soil-sky-fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#6b2a38" stopOpacity="0" />
          <stop offset="55%" stopColor="#4a1f28" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#2a1218" stopOpacity="0.85" />
        </linearGradient>
      </defs>
      <rect width="1200" height="280" fill="url(#contact-soil-sky-fade)" />
      <polygon
        points="0,248 0,280 420,280 280,218 120,232"
        fill="#3d1822"
      />
      <polygon
        points="200,235 380,198 520,248 340,280 0,280 0,260"
        fill="#4a1f28"
      />
      <polygon
        points="340,280 520,248 680,205 860,242 720,280"
        fill="#5c2430"
      />
      <polygon
        points="620,280 860,242 1020,188 1200,228 1200,280"
        fill="#6b2a38"
      />
      <polygon
        points="0,268 180,228 320,252 140,280"
        fill="#7a3344"
        opacity="0.9"
      />
      <polygon
        points="480,268 640,220 780,255 620,280"
        fill="#8c3545"
        opacity="0.88"
      />
      <polygon
        points="840,272 980,215 1120,248 1040,280 720,280"
        fill="#962839"
        opacity="0.92"
      />
      <polygon
        points="260,248 400,218 480,238 360,268"
        fill="#b83652"
        opacity="0.55"
      />
      <polygon
        points="900,258 1000,232 1080,248 980,272"
        fill="#c23d58"
        opacity="0.45"
      />
    </svg>
  )
}