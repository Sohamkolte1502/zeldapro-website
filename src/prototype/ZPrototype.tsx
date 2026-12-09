import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  lazy,
  Suspense,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type RefObject,
} from 'react'
import type { ProgressStore } from './ZScene'

gsap.registerPlugin(ScrollTrigger)

const ZScene = lazy(() =>
  import('./ZScene').then((m) => ({ default: m.ZScene })),
)

const styles: Record<string, CSSProperties> = {
  root: {
    margin: 0,
    fontFamily: 'system-ui, sans-serif',
    color: '#0f1920',
    background: '#F7F7F4',
  },
  canvasSlot: {
    position: 'fixed',
    inset: 0,
    zIndex: 0,
    pointerEvents: 'none',
  },
  scroll: {
    position: 'relative',
    zIndex: 1,
    height: '400vh',
    pointerEvents: 'none',
  },
  debug: {
    position: 'fixed',
    top: 12,
    left: 12,
    zIndex: 20,
    padding: '10px 12px',
    borderRadius: 8,
    background: 'rgba(255,255,255,0.92)',
    border: '1px solid #dde3e7',
    fontSize: 12,
    lineHeight: 1.45,
    maxWidth: 220,
    boxShadow: '0 4px 16px rgba(8,29,41,0.08)',
    pointerEvents: 'auto',
  },
  label: { display: 'flex', alignItems: 'center', gap: 8, marginTop: 6 },
  hint: { marginTop: 8, color: '#4f5c64', fontSize: 11 },
  fps: { marginTop: 6, fontVariantNumeric: 'tabular-nums' },
  loading: {
    position: 'fixed',
    inset: 0,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: '#F7F7F4',
    color: '#4f5c64',
    fontSize: 14,
    zIndex: 0,
  },
}

function useQualityMode() {
  const [reduced, setReduced] = useState(false)
  const [narrow, setNarrow] = useState(false)

  useEffect(() => {
    const mqMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const mqWidth = window.matchMedia('(max-width: 767px)')
    const sync = () => {
      setReduced(mqMotion.matches)
      setNarrow(mqWidth.matches)
    }
    sync()
    mqMotion.addEventListener('change', sync)
    mqWidth.addEventListener('change', sync)
    return () => {
      mqMotion.removeEventListener('change', sync)
      mqWidth.removeEventListener('change', sync)
    }
  }, [])

  const lite = reduced || narrow
  useEffect(() => {
    const mode = lite
      ? reduced
        ? 'prefers-reduced-motion'
        : 'viewport-under-768px'
      : 'full'
    console.info(`[z-prototype] quality mode: ${mode}`)
  }, [lite, reduced])

  return {
    reducedQuality: lite,
    maxDpr: lite ? 1.25 : 1.75,
    defaultIdle: !lite,
    defaultMouse: !lite,
  }
}

function FpsCounter() {
  const [fps, setFps] = useState(0)
  const frames = useRef(0)
  const last = useRef(performance.now())

  useEffect(() => {
    let raf = 0
    const tick = (now: number) => {
      frames.current += 1
      const dt = now - last.current
      if (dt >= 500) {
        setFps(Math.round((frames.current * 1000) / dt))
        frames.current = 0
        last.current = now
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  return <div style={styles.fps}>FPS: {fps}</div>
}

function ScrollProgressMirror({
  manual,
  progressRef,
  onP,
}: {
  manual: boolean
  progressRef: RefObject<ProgressStore>
  onP: (p: number) => void
}) {
  useEffect(() => {
    if (manual) return
    let raf = 0
    const loop = () => {
      onP(progressRef.current.p)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [manual, onP, progressRef])
  return null
}

export function ZPrototype() {
  const scrollRef = useRef<HTMLDivElement>(null)
  const progressRef = useRef<ProgressStore>({ p: 0 })
  const quality = useQualityMode()

  const [manual, setManual] = useState(false)
  const [displayP, setDisplayP] = useState(0)
  const [idleEnabled, setIdleEnabled] = useState(quality.defaultIdle)
  const [mouseEnabled, setMouseEnabled] = useState(quality.defaultMouse)

  useEffect(() => {
    if (!quality.defaultIdle) setIdleEnabled(false)
    if (!quality.defaultMouse) setMouseEnabled(false)
  }, [quality.defaultIdle, quality.defaultMouse])

  useEffect(() => {
    if (manual) return
    const el = scrollRef.current
    if (!el) return

    const tween = gsap.to(progressRef.current, {
      p: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: el,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.6,
      },
    })

    return () => {
      tween.scrollTrigger?.kill()
      tween.kill()
    }
  }, [manual])

  useEffect(() => {
    const onScrollRefresh = () => ScrollTrigger.refresh()
    window.addEventListener('resize', onScrollRefresh)
    return () => window.removeEventListener('resize', onScrollRefresh)
  }, [])

  return (
    <div style={styles.root}>
      <ScrollProgressMirror
        manual={manual}
        progressRef={progressRef}
        onP={setDisplayP}
      />

      <div style={styles.canvasSlot}>
        <Suspense fallback={<div style={styles.loading}>Loading</div>}>
          <ZScene
            progressRef={progressRef}
            idleEnabled={idleEnabled}
            mouseEnabled={mouseEnabled}
            reducedQuality={quality.reducedQuality}
            maxDpr={quality.maxDpr}
          />
        </Suspense>
      </div>

      <div ref={scrollRef} style={styles.scroll} aria-hidden />

      <aside style={styles.debug}>
        <strong>Z prototype</strong>
        <label style={styles.label}>
          <span>p</span>
          <input
            type="range"
            min={0}
            max={1}
            step={0.001}
            value={displayP}
            onChange={(e) => {
              const v = Number(e.target.value)
              setDisplayP(v)
              if (manual) progressRef.current.p = v
            }}
          />
          <span>{displayP.toFixed(2)}</span>
        </label>
        <label style={styles.label}>
          <input
            type="checkbox"
            checked={manual}
            onChange={(e) => {
              const on = e.target.checked
              if (on) {
                setDisplayP(progressRef.current.p)
              }
              setManual(on)
            }}
          />
          Manual (ignore scroll)
        </label>
        <label style={styles.label}>
          <input
            type="checkbox"
            checked={idleEnabled}
            onChange={(e) => setIdleEnabled(e.target.checked)}
          />
          Idle motion
        </label>
        <label style={styles.label}>
          <input
            type="checkbox"
            checked={mouseEnabled}
            onChange={(e) => setMouseEnabled(e.target.checked)}
          />
          Mouse response
        </label>
        <FpsCounter />
        <p style={styles.hint}>Scroll or use the slider</p>
      </aside>
    </div>
  )
}