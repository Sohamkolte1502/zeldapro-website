import {
  ChallengeIllusAdoption,
  ChallengeIllusControls,
  ChallengeIllusPilots,
  ChallengeIllusSystems,
} from '../../components/home-new/ChallengeCardIllustrations'
import { Reveal } from '../../components/home-new/Reveal'
import { homeNewProblem } from '../../data/homeNew'

const challengeIllustrations = [
  ChallengeIllusPilots,
  ChallengeIllusSystems,
  ChallengeIllusControls,
  ChallengeIllusAdoption,
] as const

export function HomeNewProblem() {
  return (
    <section
      className="hn-problem-section relative py-[clamp(64px,6vw,120px)]"
      aria-labelledby="hn-problem-heading"
    >
      <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden>
        <defs>
          <linearGradient id="zi-s-blue" gradientUnits="userSpaceOnUse" x1="0" y1="228" x2="0" y2="0">
            <stop offset="0%" stopColor="#1d4ed8" />
            <stop offset="100%" stopColor="#2f6bff" />
          </linearGradient>
          <linearGradient id="zi-s-red" gradientUnits="userSpaceOnUse" x1="0" y1="228" x2="0" y2="0">
            <stop offset="0%" stopColor="#9f1230" />
            <stop offset="100%" stopColor="#c81e3a" />
          </linearGradient>
          <linearGradient
            id="zi-f"
            gradientUnits="userSpaceOnUse"
            x1="0"
            y1="0"
            x2="380"
            y2="228"
          >
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="1" stopColor="#f8fafc" />
          </linearGradient>
        </defs>
      </svg>

      <div className="mx-auto max-w-[1640px] px-[clamp(20px,6vw,130px)]">
        <Reveal>
          <div className="mx-auto text-center">
            <p className="hn-eyebrow text-xs font-semibold uppercase tracking-[0.18em]">
              {homeNewProblem.eyebrow}
            </p>
            <h2
              id="hn-problem-heading"
              className="hn-display mx-auto mt-3 max-w-[1000px] text-balance text-[clamp(32px,3.6vw,64px)] leading-[1.12]"
            >
              {homeNewProblem.heading}
            </h2>
            <p className="hn-text-body mx-auto mt-4 max-w-[760px] text-base leading-relaxed sm:text-lg">
              {homeNewProblem.intro}
            </p>
          </div>
        </Reveal>

        <ul className="hn-problem-grid mt-12 grid gap-[clamp(16px,2vw,40px)]">
          {homeNewProblem.cards.map((card, index) => {
            const Illus = challengeIllustrations[index]
            return (
              <li key={card.title} className="h-full">
                <Reveal className="h-full" delay={index * 0.06}>
                  <article className="hn-problem-card h-full overflow-hidden transition duration-300">
                    <div className="hn-problem-card__visual [aspect-ratio:380/228]">
                      <Illus strokeId={index % 2 === 0 ? 'zi-s-blue' : 'zi-s-red'} />
                    </div>
                    <div className="hn-problem-card__body">
                      <h3 className="hn-problem-card__title font-heading font-medium tracking-tight">
                        {card.title}
                      </h3>
                      <p className="hn-problem-card__desc hn-text-body mt-3">
                        {card.body}
                      </p>
                    </div>
                  </article>
                </Reveal>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}