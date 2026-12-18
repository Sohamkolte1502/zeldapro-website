import {
  Reveal as MotionReveal,
  type RevealProps as MotionRevealProps,
} from '../../animations/Reveal'

/** Home-new sections use the stronger travel preset by default. */
export function Reveal(props: Omit<MotionRevealProps, 'preset'>) {
  return <MotionReveal preset="home" {...props} />
}