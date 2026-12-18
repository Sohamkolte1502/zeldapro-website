import { useGSAP } from '@gsap/react'
import { useReducedMotion } from 'framer-motion'
import { useCallback, useEffect, useRef, useState } from 'react'
import logo from '../assets/logo/logo-new.png.png'
import { ensureGsapPlugins, gsap } from './gsap'
import { gsapEase, motionFeatures } from './motionConfig'
import { transitionConfig } from './transitionConfig'

const STORAGE_KEY = transitionConfig.preloader.sessionKey

export function SitePreloader() {
  const shellRef = useRef<HTMLDivElement>(null)
  const barRef = useRef<HTMLDivElement>(null)
  const reduceMotion = useReducedMotion()
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false
    if (!motionFeatures.preloader) return false
    return sessionStorage.getItem(STORAGE_KEY) !== '1'
  })

  const finish = useCallback(() => {
    document.documentElement.classList.remove('zp-preloader-lock')
    sessionStorage.setItem(STORAGE_KEY, '1')
    setVisible(false)
  }, [])

  useGSAP(
    () => {
      const shell = shellRef.current
      const bar = barRef.current
      if (!shell || !bar || !visible || reduceMotion) {
        if (visible && reduceMotion) finish()
        return
      }

      ensureGsapPlugins()
      document.documentElement.classList.add('zp-preloader-lock')

      const tl = gsap.timeline({
        onComplete: () => {
          document.documentElement.classList.remove('zp-preloader-lock')
          finish()
        },
      })

      tl.fromTo(
        shell.querySelector('.zp-preloader__logo'),
        { opacity: 0, scale: 0.92 },
        { opacity: 1, scale: 1, duration: 0.55, ease: gsapEase.out },
      )
        .fromTo(
          bar,
          { scaleX: 0 },
          { scaleX: 1, duration: 1.05, ease: 'power2.inOut' },
          0.15,
        )
        .to(
          shell,
          { yPercent: -100, duration: 0.7, ease: gsapEase.inOut },
          `+=${transitionConfig.preloader.minShowMs / 1000}`,
        )

      const maxTimer = window.setTimeout(() => {
        tl.progress(1, false)
      }, transitionConfig.preloader.maxAutoMs)

      return () => {
        window.clearTimeout(maxTimer)
        tl.kill()
        document.documentElement.classList.remove('zp-preloader-lock')
      }
    },
    { dependencies: [visible, reduceMotion, finish] },
  )

  useEffect(() => {
    if (!visible) return

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') finish()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [visible, finish])

  if (!visible || !motionFeatures.preloader) return null

  if (reduceMotion) return null

  return (
    <div
      ref={shellRef}
      className="zp-preloader"
      role="dialog"
      aria-modal="true"
      aria-label="Site loading"
    >
      <button
        type="button"
        className="zp-preloader__skip"
        onClick={finish}
      >
        Skip
      </button>
      <img
        className="zp-preloader__logo"
        src={logo}
        alt=""
        width={160}
        height={40}
        decoding="async"
      />
      <div className="zp-preloader__track" aria-hidden>
        <div ref={barRef} className="zp-preloader__bar" />
      </div>
    </div>
  )
}