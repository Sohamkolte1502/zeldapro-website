import { interactionConfig } from './interactionConfig'
import { gsapEase, motionFeatures } from './motionConfig'
import { gsap } from './gsap'

export function bindMagneticElement(el: HTMLElement) {
  const { strength, returnDuration } = interactionConfig.magnetic

  const onMove = (event: MouseEvent) => {
    const rect = el.getBoundingClientRect()
    const dx = event.clientX - (rect.left + rect.width / 2)
    const dy = event.clientY - (rect.top + rect.height / 2)
    gsap.to(el, {
      x: dx * strength,
      y: dy * strength,
      duration: 0.35,
      ease: gsapEase.out,
      overwrite: 'auto',
    })
  }

  const onLeave = () => {
    gsap.to(el, {
      x: 0,
      y: 0,
      duration: returnDuration,
      ease: 'elastic.out(1, 0.55)',
      overwrite: 'auto',
    })
  }

  el.addEventListener('mousemove', onMove)
  el.addEventListener('mouseleave', onLeave)

  return () => {
    el.removeEventListener('mousemove', onMove)
    el.removeEventListener('mouseleave', onLeave)
    gsap.set(el, { clearProps: 'transform' })
  }
}

export function bindTiltElement(el: HTMLElement) {
  const { maxDeg, smooth } = interactionConfig.tilt
  el.style.transformStyle = 'preserve-3d'

  const onMove = (event: MouseEvent) => {
    const rect = el.getBoundingClientRect()
    const px = (event.clientX - rect.left) / rect.width - 0.5
    const py = (event.clientY - rect.top) / rect.height - 0.5
    gsap.to(el, {
      y: -3,
      rotateY: px * maxDeg * 2,
      rotateX: -py * maxDeg * 2,
      duration: smooth,
      ease: gsapEase.out,
      transformPerspective: 900,
      overwrite: 'auto',
    })
  }

  const onLeave = () => {
    gsap.to(el, {
      y: 0,
      rotateX: 0,
      rotateY: 0,
      duration: 0.65,
      ease: 'power2.out',
      overwrite: 'auto',
    })
  }

  el.addEventListener('mousemove', onMove)
  el.addEventListener('mouseleave', onLeave)

  return () => {
    el.removeEventListener('mousemove', onMove)
    el.removeEventListener('mouseleave', onLeave)
    gsap.set(el, { clearProps: 'transform' })
  }
}

export function refreshInteractionBindings(root: ParentNode = document) {
  const cleanups: Array<() => void> = []

  if (motionFeatures.magneticButtons) {
    root.querySelectorAll<HTMLElement>('.zp-magnetic').forEach((el) => {
      cleanups.push(bindMagneticElement(el))
    })
  }

  if (motionFeatures.cardTilt) {
    root.querySelectorAll<HTMLElement>('.zp-tilt').forEach((el) => {
      cleanups.push(bindTiltElement(el))
    })
  }

  return () => {
    cleanups.forEach((fn) => fn())
  }
}