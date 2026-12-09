import clsx from 'clsx'
import type { CSSProperties } from 'react'
import '../../styles/inner-hero.css'
import { INNER_HERO_SCENES, type InnerHeroScene, type InnerHeroTint } from './innerHeroConfig'
import { InnerHeroSceneSvg } from './InnerHeroSceneSvg'

type InnerHeroBackdropProps = {
  scene: InnerHeroScene
  tint?: Partial<InnerHeroTint>
  className?: string
  stageClassName?: string
}

export function InnerHeroBackdrop({
  scene,
  tint,
  className,
  stageClassName,
}: InnerHeroBackdropProps) {
  const cfg = INNER_HERO_SCENES[scene]
  const sky = { ...cfg.tint, ...tint }
  const style = {
    '--ih-sky-top': sky.top,
    '--ih-sky-mid': sky.mid,
    '--ih-sky-bottom': sky.bottom,
  } as CSSProperties

  return (
    <div
      className={clsx('inner-hero pointer-events-none absolute inset-0', className)}
      style={style}
      aria-hidden
    >
      <div className="inner-hero__grain" />
      <div className={clsx('inner-hero__stage mx-auto', stageClassName)}>
        <InnerHeroSceneSvg scene={scene} />
      </div>
    </div>
  )
}