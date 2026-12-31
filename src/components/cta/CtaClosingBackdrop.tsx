import CtaMorph from '../CtaMorph'
import HeroBackground from '../HeroBackground'

/** Shared hero-style canvas + morph for closing CTAs site-wide. */
export function CtaClosingBackdrop() {
  return (
    <div className="hn-closing-band__backdrop" aria-hidden>
      <HeroBackground />
      <div className="hn-closing-band__morph">
        <CtaMorph />
      </div>
    </div>
  )
}