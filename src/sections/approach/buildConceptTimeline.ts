import gsap from 'gsap'

/**
 * Builds the continuous 5-stage GSAP timeline (total duration: 5s, 1s per stage):
 *   0 -> 1 : Discover  (Magnifying glass scans data nodes -> highlights)
 *   1 -> 2 : Design    (Nodes align to blueprint -> architecture lines draw in)
 *   2 -> 3 : Engineer  (Blueprint morphs to software modules -> QA checks activate)
 *   3 -> 4 : Integrate (Modules converge -> hub & cables attach -> data flows)
 *   4 -> 5 : Evolve    (Telemetry, trendlines, feedback ring & bars activate)
 */
export function buildConceptTimeline(
  root: HTMLElement,
  options?: { paused?: boolean },
): gsap.core.Timeline {
  const q = gsap.utils.selector(root)

  // Initial deterministic positions & states (Stage 01: Discover)
  gsap.set(q('[data-gsap="lens"]'), {
    x: 85,
    y: 140,
    rotation: -14,
    scale: 0.95,
    opacity: 0.95,
    transformOrigin: '0px 0px',
  })
  gsap.set(q('[data-gsap="mod-a"]'), { x: 125, y: 130 })
  gsap.set(q('[data-gsap="mod-b"]'), { x: 340, y: 105 })
  gsap.set(q('[data-gsap="mod-c"]'), { x: 225, y: 265 })
  gsap.set(q('[data-gsap="raw-node"]'), {
    opacity: 1,
    scale: 0.88,
    transformOrigin: 'center center',
  })

  gsap.set(q('[data-gsap="blueprint-layer"]'), { opacity: 0 })
  gsap.set(q('[data-gsap="blueprint-line"]'), { strokeDashoffset: 1 })

  gsap.set(q('[data-gsap="modules-layer"]'), {
    opacity: 0,
    scale: 0.92,
    transformOrigin: 'center center',
  })
  gsap.set(q('[data-gsap="qa-check"]'), {
    opacity: 0,
    scale: 0.5,
    transformOrigin: '0px 0px',
  })

  gsap.set(q('[data-gsap="hub-layer"]'), { opacity: 0 })
  gsap.set(q('[data-gsap="hub-core"]'), {
    x: 300,
    y: 198,
    scale: 0.5,
    transformOrigin: '0px 0px',
  })
  gsap.set(q('[data-gsap="cable"]'), { strokeDashoffset: 1 })
  gsap.set(q('[data-gsap="data-flow"]'), { opacity: 0 })

  gsap.set(q('[data-gsap="evolve-layer"]'), { opacity: 0 })
  gsap.set(q('[data-gsap="evolve-ring"]'), {
    x: 300,
    y: 198,
    rotation: 0,
    transformOrigin: '0px 0px',
  })
  gsap.set(q('[data-gsap="evolve-trend"]'), { strokeDashoffset: 1 })
  gsap.set(q('[data-gsap="evolve-bar"]'), {
    scaleY: 0.22,
    transformOrigin: 'center bottom',
  })

  const progressBars = q('[data-gsap="progress-bar"]')
  if (progressBars.length > 0) {
    gsap.set(progressBars, { scaleX: 0.05, transformOrigin: 'left center' })
  }

  const tl = gsap.timeline({
    paused: options?.paused ?? false,
    defaults: { ease: 'none' },
  })

  /* ---------------------------------------------------------------- */
  /* STAGE 1: DISCOVER (0.0 -> 1.0)                                   */
  /* ---------------------------------------------------------------- */
  tl.addLabel('discover', 0)
    .to(
      q('[data-gsap="lens"]'),
      { x: 215, y: 95, rotation: 6, scale: 1.04, opacity: 1, duration: 0.5 },
      0,
    )
    .to(
      q('[data-gsap="lens"]'),
      { x: 320, y: 195, rotation: -4, scale: 1, duration: 0.5 },
      0.5,
    )
    .to(
      q('[data-gsap="raw-node"]'),
      { scale: 1.08, stagger: 0.15, duration: 0.45 },
      0.1,
    )

  if (progressBars.length > 0) {
    tl.to(progressBars, { scaleX: 0.2, duration: 1 }, 0)
  }

  /* ---------------------------------------------------------------- */
  /* STAGE 2: DESIGN (1.0 -> 2.0)                                     */
  /* ---------------------------------------------------------------- */
  tl.addLabel('design', 1)
    .to(
      q('[data-gsap="lens"]'),
      { x: 365, y: 160, scale: 0.72, opacity: 0, duration: 0.35 },
      1.0,
    )
    .to(
      q('[data-gsap="raw-node"]'),
      { opacity: 0, scale: 0.9, duration: 0.4 },
      1.0,
    )
    .to(q('[data-gsap="mod-a"]'), { x: 95, y: 95, duration: 0.7 }, 1.05)
    .to(q('[data-gsap="mod-b"]'), { x: 385, y: 95, duration: 0.7 }, 1.05)
    .to(q('[data-gsap="mod-c"]'), { x: 240, y: 255, duration: 0.7 }, 1.05)
    .to(
      q('[data-gsap="blueprint-layer"]'),
      { opacity: 1, duration: 0.4 },
      1.08,
    )
    .to(
      q('[data-gsap="blueprint-line"]'),
      { strokeDashoffset: 0, duration: 0.7 },
      1.25,
    )

  if (progressBars.length > 0) {
    tl.to(progressBars, { scaleX: 0.4, duration: 1 }, 1)
  }

  /* ---------------------------------------------------------------- */
  /* STAGE 3: ENGINEER (2.0 -> 3.0)                                   */
  /* ---------------------------------------------------------------- */
  tl.addLabel('engineer', 2)
    .to(
      q('[data-gsap="blueprint-layer"]'),
      { opacity: 0, duration: 0.4 },
      2.0,
    )
    .to(
      q('[data-gsap="modules-layer"]'),
      { opacity: 1, scale: 1, duration: 0.55 },
      2.05,
    )
    .to(
      q('[data-gsap="qa-check"]'),
      { opacity: 1, scale: 1, stagger: 0.12, duration: 0.35 },
      2.45,
    )

  if (progressBars.length > 0) {
    tl.to(progressBars, { scaleX: 0.6, duration: 1 }, 2)
  }

  /* ---------------------------------------------------------------- */
  /* STAGE 4: INTEGRATE (3.0 -> 4.0)                                  */
  /* ---------------------------------------------------------------- */
  tl.addLabel('integrate', 3)
    .to(q('[data-gsap="qa-check"]'), { opacity: 0.35, duration: 0.35 }, 3.0)
    .to(q('[data-gsap="mod-a"]'), { x: 155, y: 115, duration: 0.65 }, 3.0)
    .to(q('[data-gsap="mod-b"]'), { x: 355, y: 115, duration: 0.65 }, 3.0)
    .to(q('[data-gsap="mod-c"]'), { x: 255, y: 265, duration: 0.65 }, 3.0)
    .to(q('[data-gsap="hub-layer"]'), { opacity: 1, duration: 0.35 }, 3.05)
    .to(q('[data-gsap="hub-core"]'), { scale: 1, duration: 0.5 }, 3.05)
    .to(
      q('[data-gsap="cable"]'),
      { strokeDashoffset: 0, stagger: 0.08, duration: 0.55 },
      3.25,
    )
    .to(q('[data-gsap="data-flow"]'), { opacity: 1, duration: 0.35 }, 3.65)

  if (progressBars.length > 0) {
    tl.to(progressBars, { scaleX: 0.8, duration: 1 }, 3)
  }

  /* ---------------------------------------------------------------- */
  /* STAGE 5: EVOLVE (4.0 -> 5.0)                                     */
  /* ---------------------------------------------------------------- */
  tl.addLabel('evolve', 4)
    .to(q('[data-gsap="mod-a"]'), { y: 108, duration: 0.4 }, 4.0)
    .to(q('[data-gsap="mod-b"]'), { y: 108, duration: 0.4 }, 4.0)
    .to(q('[data-gsap="evolve-layer"]'), { opacity: 1, duration: 0.45 }, 4.0)
    .to(q('[data-gsap="evolve-ring"]'), { rotation: 52, duration: 1.0 }, 4.0)
    .to(
      q('[data-gsap="evolve-trend"]'),
      { strokeDashoffset: 0, duration: 0.7 },
      4.15,
    )
    .to(
      q('[data-gsap="evolve-bar"]'),
      { scaleY: 1, stagger: 0.12, duration: 0.6 },
      4.15,
    )

  if (progressBars.length > 0) {
    tl.to(progressBars, { scaleX: 1, duration: 1 }, 4)
  }

  tl.addLabel('end', 5)

  return tl
}
