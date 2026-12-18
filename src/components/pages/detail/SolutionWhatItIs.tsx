import clsx from 'clsx'
import { CheckCircle2 } from 'lucide-react'
import type { Solution } from '../../../data'
import { Reveal } from '../../ui'
import {
  detailBulletAccentClass,
  detailEyebrowClass,
  detailIconAccentClass,
  type DetailAccent,
} from './detailAccent'

type SolutionWhatItIsProps = {
  solution: Solution
  accent?: DetailAccent
}

export function SolutionWhatItIs({
  solution,
  accent = 'brand',
}: SolutionWhatItIsProps) {
  const pressures = solution.problemsSolved.slice(0, 4)
  const outcomes = solution.benefits.slice(0, 4)

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
      <Reveal className="lg:col-span-7">
        <p className="text-lg leading-relaxed text-ink sm:text-xl sm:leading-relaxed">
          {solution.whatItIs}
        </p>
        {solution.useCases.length > 0 ? (
          <p className="mt-6 text-sm leading-relaxed text-ink-muted sm:text-base">
            In enterprise programmes, this pattern shows up when teams need
            repeatable ways to{' '}
            {solution.useCases[0]?.replace(/\.$/, '').toLowerCase() ??
              'apply intelligence to operational work'}
            —with governance, integration, and adoption planned from the start,
            not bolted on after a demo.
          </p>
        ) : null}
      </Reveal>

      <div className="grid gap-5 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
        {pressures.length > 0 ? (
          <Reveal delay={0.05}>
            <div className="rounded-2xl border border-line bg-surface-50 p-5 sm:p-6">
              <h3 className={detailEyebrowClass(accent)}>Pressures we address</h3>
              <ul className="mt-4 space-y-3">
                {pressures.map((item) => (
                  <li
                    key={item}
                    className="flex gap-2.5 text-sm leading-snug text-ink-muted"
                  >
                    <CheckCircle2
                      size={18}
                      className={clsx('mt-0.5 shrink-0', detailIconAccentClass(accent))}
                      aria-hidden
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ) : null}

        {outcomes.length > 0 ? (
          <Reveal delay={0.1}>
            <div
              className={clsx(
                accent === 'brand'
                  ? 'rounded-2xl border border-[color-mix(in_srgb,var(--zp-logo-crimson)_22%,transparent)] bg-gradient-to-br from-[rgb(194_61_88/0.07)] to-white p-5 sm:p-6'
                  : 'rounded-2xl border border-electric-500/20 bg-gradient-to-br from-electric-500/[0.06] to-white p-5 sm:p-6',
              )}
            >
              <h3 className={detailEyebrowClass(accent)}>What teams gain</h3>
              <ul className="mt-4 space-y-3">
                {outcomes.map((item) => (
                  <li
                    key={item}
                    className="flex gap-2.5 text-sm leading-snug text-ink"
                  >
                    <span
                      className={clsx(
                        'mt-2 h-1.5 w-1.5 shrink-0 rounded-full',
                        detailBulletAccentClass(accent),
                      )}
                      aria-hidden
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ) : null}
      </div>
    </div>
  )
}