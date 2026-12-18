import type { ReactNode } from 'react'
import { Container } from '../../ui'
import { detailSectionTitleClass, type DetailAccent } from './detailAccent'

type DetailSectionProps = {
  id: string
  title: string
  description?: string
  tone?: 'light' | 'muted'
  accent?: DetailAccent
  children: ReactNode
}

export function DetailSection({
  id,
  title,
  description,
  tone = 'light',
  accent = 'blue',
  children,
}: DetailSectionProps) {
  return (
    <section
      id={id}
      className="scroll-mt-nav border-t border-[#E1E8F2] py-14 sm:py-16"
      style={{ backgroundColor: tone === 'muted' ? '#F5F7FA' : '#ffffff' }}
    >
      <Container>
        <h2 className={detailSectionTitleClass(accent)}>{title}</h2>
        {description ? (
          <p className="mt-3 max-w-3xl text-sm text-ink-muted sm:text-base">
            {description}
          </p>
        ) : null}
        <div className="mt-8">{children}</div>
      </Container>
    </section>
  )
}