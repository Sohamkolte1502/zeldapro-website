import type { ReactNode } from 'react'
import { Link, useLocation } from 'react-router-dom'

type HomeLogoLinkProps = {
  children: ReactNode
  className?: string
  onNavigate?: () => void
}

export function HomeLogoLink({ children, className, onNavigate }: HomeLogoLinkProps) {
  const { pathname } = useLocation()
  const onHome = pathname === '/'

  return (
    <Link
      to="/"
      className={className}
      onClick={(event) => {
        onNavigate?.()
        if (onHome) {
          event.preventDefault()
          window.scrollTo({ top: 0, behavior: 'smooth' })
        }
      }}
    >
      {children}
    </Link>
  )
}