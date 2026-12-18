import { useEffect } from 'react'

/** Parity with zeldapro-website management-team.js */
export function useManagementTeamPageEffects() {
  useEffect(() => {
    document.body.dataset.mtPage = 'true'

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const revealEls = document.querySelectorAll(
      '.mt-reveal, .mt-reveal-stagger, .mt-highlight, .mt-tagline__svg',
    )

    let revealObs: IntersectionObserver | undefined

    if (!reducedMotion && 'IntersectionObserver' in window) {
      revealObs = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              entry.target.classList.add('mt-is-visible')
              revealObs?.unobserve(entry.target)
            }
          }
        },
        { threshold: 0.15, rootMargin: '0px 0px -40px 0px' },
      )
      revealEls.forEach((el) => revealObs?.observe(el))
    } else {
      revealEls.forEach((el) => el.classList.add('mt-is-visible'))
    }

    const frameObs: IntersectionObserver[] = []
    document.querySelectorAll('.mt-frame').forEach((frame) => {
      const obs = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) entry.target.classList.add('mt-is-visible')
          }
        },
        { threshold: 0.35 },
      )
      obs.observe(frame)
      frameObs.push(obs)
    })

    const counterEl = document.querySelector<HTMLElement>('[data-mt-counter]')
    let counterObs: IntersectionObserver | undefined

    if (counterEl && !reducedMotion) {
      const target = parseInt(counterEl.getAttribute('data-mt-counter') ?? '25', 10) || 25
      let counted = false
      counterObs = new IntersectionObserver(
        (entries) => {
          if (!entries[0]?.isIntersecting || counted) return
          counted = true
          const start = performance.now()
          const duration = 1400
          const tick = (now: number) => {
            const p = Math.min((now - start) / duration, 1)
            const eased = 1 - (1 - p) ** 3
            counterEl.textContent = String(Math.round(eased * target))
            if (p < 1) requestAnimationFrame(tick)
            else counterEl.textContent = String(target)
          }
          requestAnimationFrame(tick)
          counterObs?.disconnect()
        },
        { threshold: 0.4 },
      )
      counterObs.observe(counterEl.closest('.mt-statement') ?? counterEl)
    } else if (counterEl) {
      counterEl.textContent = counterEl.getAttribute('data-mt-counter') ?? '25'
    }

    const onImgError = (event: Event) => {
      const img = event.currentTarget
      if (!(img instanceof HTMLImageElement)) return
      img.classList.add('mt-img--failed')
      const mono = img.parentElement?.querySelector('.mt-frame__monogram')
      mono?.removeAttribute('hidden')
    }

    const portraits = document.querySelectorAll<HTMLImageElement>('.mt-portrait')
    portraits.forEach((img) => img.addEventListener('error', onImgError))

    return () => {
      delete document.body.dataset.mtPage
      revealObs?.disconnect()
      frameObs.forEach((obs) => obs.disconnect())
      counterObs?.disconnect()
      portraits.forEach((img) => img.removeEventListener('error', onImgError))
    }
  }, [])
}