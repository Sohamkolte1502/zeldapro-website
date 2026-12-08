import gsap from 'gsap'
import type { InnerHeroScene } from './innerHeroConfig'

function pathLen(el: SVGGeometryElement | null) {
  if (!el || !('getTotalLength' in el)) return 120
  return el.getTotalLength()
}

export function buildInnerHeroTimeline(
  root: HTMLElement,
  scene: InnerHeroScene,
): gsap.core.Timeline {
  const tl = gsap.timeline({ defaults: { ease: 'power2.out' } })
  const q = <T extends Element>(sel: string) =>
  Array.from(root.querySelectorAll<T>(sel))

  tl.fromTo(
    root.querySelector('[data-ih-scene]'),
    { opacity: 0, scale: 0.96 },
    { opacity: 1, scale: 1, duration: 0.35 },
    0,
  )

  switch (scene) {
    case 'industries': {
      tl.from('[data-ih-ih-core]', { scale: 0, opacity: 0, duration: 0.45 }, 0.1)
      tl.from(
        '[data-ih-ih-tile]',
        { scale: 0, opacity: 0, duration: 0.35, stagger: 0.12 },
        0.35,
      )
      tl.from('[data-ih-ih-flow]', { opacity: 0, duration: 0.3 }, 0.5)
      break
    }
    case 'solutions': {
      tl.from('[data-ih-sv-core]', { opacity: 0, duration: 0.5 }, 0.15)
      q<SVGGeometryElement>('[data-ih-sv-net]').forEach((el, i) => {
        const len = pathLen(el)
        gsap.set(el, { strokeDasharray: len, strokeDashoffset: len })
        tl.to(el, { strokeDashoffset: 0, duration: 0.35 }, 0.35 + i * 0.06)
      })
      tl.fromTo(
        '[data-ih-sv-ring]',
        { scale: 0.6, opacity: 0, transformOrigin: '50% 50%' },
        { scale: 1, opacity: 0.45, duration: 0.55, stagger: 0.1 },
        0.55,
      )
      break
    }
    case 'services': {
      tl.from('[data-ih-sv-layer]', {
        y: 40,
        opacity: 0,
        duration: 0.4,
        stagger: 0.1,
        ease: 'back.out(1.4)',
      })
      tl.from('[data-ih-sv-beacon]', { scale: 0, opacity: 0, duration: 0.35 }, 0.65)
      break
    }
    case 'about': {
      const path = root.querySelector<SVGGeometryElement>('[data-ih-ab-path]')
      const len = pathLen(path)
      if (path) {
        gsap.set(path, { strokeDasharray: len, strokeDashoffset: len })
        tl.to(path, { strokeDashoffset: 0, duration: 0.9 }, 0.2)
      }
      tl.from('[data-ih-ab-hill]', { y: 12, opacity: 0, duration: 0.5, stagger: 0.08 }, 0)
      tl.from('[data-ih-ab-sun]', { y: 20, opacity: 0, duration: 0.6 }, 0.55)
      tl.from('[data-ih-ab-flag]', { scale: 0, opacity: 0, duration: 0.3 }, 0.85)
      break
    }
    case 'careers': {
      tl.from('[data-ih-cr-terrain]', {
        y: 32,
        opacity: 0,
        duration: 0.55,
        stagger: 0.06,
        ease: 'power2.out',
      }, 0.02)
      tl.from(
        '[data-ih-cr-step]',
        {
          y: 48,
          opacity: 0,
          scale: 0.9,
          duration: 0.48,
          stagger: 0.12,
          ease: 'back.out(1.35)',
          transformOrigin: '50% 100%',
        },
        0.12,
      )
      tl.from('[data-ih-cr-plane]', { opacity: 0, x: -48, duration: 0.6 }, 0.45)
      break
    }
    case 'insights': {
      tl.from('[data-ih-in-card]', { y: 16, opacity: 0, duration: 0.4, stagger: 0.1 })
      tl.from('[data-ih-in-lens]', { scale: 0.5, opacity: 0, duration: 0.35 }, 0.35)
      tl.from('[data-ih-in-dot]', { scale: 0, duration: 0.25, stagger: 0.08 }, 0.5)
      break
    }
    case 'contact': {
      tl.from('.inner-hero__scene-wrap--contact', {
        opacity: 0,
        duration: 1,
        ease: 'power1.out',
      })
      break
    }
  }

  return tl
}

export function attachInnerHeroIdle(
  _root: HTMLElement,
  scene: InnerHeroScene,
): gsap.core.Tween[] {
  const tweens: gsap.core.Tween[] = []
  const float = (sel: string, y = 7, duration = 9) => {
    const t = gsap.to(sel, {
      y,
      duration,
      yoyo: true,
      repeat: -1,
      ease: 'sine.inOut',
      transformOrigin: '50% 50%',
    })
    tweens.push(t)
  }

  float('[data-ih-ih-core]', 6, 10)
  float('[data-ih-sv-core]', 5, 11)
  float('[data-ih-sv-beacon]', 4, 8)

  if (scene === 'solutions') {
    tweens.push(
      gsap.to('[data-ih-sv-orbit-a]', {
        rotation: 360,
        duration: 48,
        repeat: -1,
        ease: 'none',
        transformOrigin: '0px 0px',
      }),
      gsap.to('[data-ih-sv-orbit-b]', {
        rotation: -360,
        duration: 38,
        repeat: -1,
        ease: 'none',
        transformOrigin: '0px 0px',
      }),
    )
  }

  if (scene === 'careers') {
    tweens.push(
      gsap.to('[data-ih-cr-plane]', {
        motionPath: {
          path: '[data-ih-cr-plane-path]',
          align: '[data-ih-cr-plane-path]',
          alignOrigin: [0.5, 0.5],
        },
        duration: 7,
        repeat: -1,
        ease: 'sine.inOut',
      }),
      gsap.to('[data-ih-cr-step="cap"]', {
        y: -6,
        duration: 3.8,
        yoyo: true,
        repeat: -1,
        ease: 'sine.inOut',
        transformOrigin: '50% 100%',
      }),
      gsap.to('[data-ih-cr-staircase]', {
        y: -3,
        duration: 5.5,
        yoyo: true,
        repeat: -1,
        ease: 'sine.inOut',
        delay: 0.4,
      }),
    )
  }

  return tweens
}