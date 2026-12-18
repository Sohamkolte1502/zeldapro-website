import clsx from 'clsx'
import { Menu, X } from 'lucide-react'
import { useEffect, useId, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { NAV_THEME } from '../../data/navTheme'
import { contactFormPath, contactTopicPath } from '../../utils/contactPaths'
import { Container } from '../ui'
import { HomeLogoLink } from './HomeLogoLink'
import { Logo } from './Logo'
import { MobileNavDrawer } from './MegaMenuPanel'

const isLightNav = NAV_THEME === 'light'

const lightLinkBase =
  'transition-[color,border-color] duration-200 ease-out'

type NavChrome = 'default' | 'cinematic'

function navLinkClass(chrome: NavChrome) {
  return ({ isActive }: { isActive: boolean }) => {
    const lightChrome = chrome === 'cinematic' || isLightNav
    const cinematicChrome = chrome === 'cinematic'
    return clsx(
      'inline-flex whitespace-nowrap border-b-2 border-transparent px-2 py-2 text-[15px] font-medium lg:text-base',
      lightChrome
        ? clsx(
            lightLinkBase,
            cinematicChrome
              ? 'text-[#172B3A] hover:border-[#E84855] hover:text-[#D94552]'
              : 'text-[#172B3A] hover:border-[#078BCB] hover:text-[#078BCB]',
          )
        : 'text-white transition-colors duration-200 hover:border-[#078BCB] hover:text-white',
      isActive &&
        (lightChrome
          ? cinematicChrome
            ? 'border-[#E84855] text-[#D94552]'
            : 'border-[#078BCB] text-[#078BCB]'
          : 'border-[#078BCB] text-white'),
    )
  }
}

const primaryNavItems = [
  { to: '/about', label: 'About Us' },
  { to: '/services', label: 'Services' },
  { to: '/ai-solutions', label: 'AI Solutions' },
  { to: '/industries', label: 'Industries' },
  { to: '/software', label: 'Software' },
  { to: '/innovation', label: 'Innovation' },
  { to: contactTopicPath('careers'), label: 'Careers' },
] as const

export function Navbar() {
  const location = useLocation()
  const [mobileOpen, setMobileOpen] = useState(false)
  const mobileMenuId = useId()
  const menuPanelRef = useRef<HTMLDivElement>(null)
  const cinematic = location.pathname === '/'
  const chrome: NavChrome = cinematic ? 'cinematic' : 'default'
  const drawerLight = isLightNav || cinematic

  useEffect(() => {
    setMobileOpen(false)
  }, [location.pathname])

  useEffect(() => {
    if (!mobileOpen) return
    const panel = menuPanelRef.current
    const focusable = panel?.querySelector<HTMLElement>(
      'button, a[href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
    )
    focusable?.focus()
  }, [mobileOpen])

  return (
    <header
      className={clsx(
        'site-header-safe fixed inset-x-0 top-0 z-50 w-full border-b transition-colors duration-200 print:hidden',
        cinematic
          ? 'border-[#E5ECEF] bg-white text-[#172B3A] shadow-[0_4px_20px_rgba(8,29,41,0.08)]'
          : isLightNav
            ? 'border-[#DCE5EA] bg-[#F0F4F6] shadow-[0_4px_18px_rgba(7,19,31,0.08)]'
            : 'border-white/[0.08] bg-[#000000] text-[#FFFFFF]',
      )}
    >
      <Container className="bg-transparent">
        <nav
          aria-label="Primary"
          className="flex h-[var(--nav-h)] w-full items-center justify-between gap-3"
        >
          <HomeLogoLink
            className={clsx(
              'min-w-0 shrink rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 lg:shrink-0',
              cinematic || isLightNav
                ? 'focus-visible:outline-[#078BCB]'
                : 'focus-visible:outline-electric-400',
            )}
            onNavigate={() => setMobileOpen(false)}
          >
            <Logo />
          </HomeLogoLink>

          <ul className="hidden min-w-0 flex-1 items-center justify-center gap-0 lg:flex">
            {primaryNavItems.map((item) => (
              <li key={item.to}>
                <NavLink to={item.to} className={navLinkClass(chrome)}>
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="flex shrink-0 items-center gap-2">
            <Link
              to={contactFormPath()}
              className={clsx(
                'inline-flex items-center justify-center rounded-full px-4 py-2 text-[15px] font-semibold tracking-tight transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 lg:text-base',
                'hidden bg-[#081d29] text-white shadow-[inset_0_0_0_1px_rgb(232_72_85/0.35)] hover:bg-[#0f3346] hover:shadow-[inset_0_0_0_1px_rgb(232_72_85/0.55)] focus-visible:outline-[#081d29] lg:inline-flex',
              )}
            >
              Contact Us
            </Link>

            <button
              type="button"
              className={clsx(
                'inline-flex min-h-11 min-w-11 items-center justify-center rounded-md p-2 lg:hidden',
                cinematic
                  ? 'text-[#172B3A] hover:bg-[#EEF3F5]'
                  : isLightNav
                    ? 'text-[#172B3A] transition-colors duration-200 hover:bg-[#DCE5EA]/60'
                    : 'text-white hover:bg-white/10',
              )}
              aria-expanded={mobileOpen}
              aria-controls={mobileMenuId}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              onClick={() => setMobileOpen((v) => !v)}
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </nav>
      </Container>

      <MobileNavDrawer
        id={mobileMenuId}
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        light={drawerLight}
        panelRef={menuPanelRef}
      >
        <div className="mb-6 flex items-center justify-between">
          <HomeLogoLink onNavigate={() => setMobileOpen(false)}>
            <Logo />
          </HomeLogoLink>
          <button
            type="button"
            className={clsx(
              'inline-flex min-h-11 min-w-11 items-center justify-center rounded-md p-2 transition-colors duration-200',
              drawerLight
                ? 'text-[#172B3A] hover:bg-[#DCE5EA]/60'
                : 'text-on-dark hover:bg-white/10',
            )}
            aria-label="Close menu"
            onClick={() => setMobileOpen(false)}
          >
            <X size={24} />
          </button>
        </div>
        <nav aria-label="Mobile primary" className="flex min-h-0 flex-1 flex-col">
          <ul
            className={clsx(
              'space-y-1 border-b pb-4',
              drawerLight ? 'border-[#DCE5EA]' : 'border-line-dark',
            )}
          >
            {primaryNavItems.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  className={({ isActive }) =>
                    clsx(
                      'flex min-h-12 items-center rounded-md border-l-2 py-2 pl-3 text-base font-medium transition-colors duration-200',
                      drawerLight
                        ? isActive
                          ? 'border-[#078BCB] text-[#078BCB]'
                          : 'border-transparent text-[#172B3A] hover:text-[#078BCB]'
                        : isActive
                          ? 'border-electric-400 text-on-dark'
                          : 'border-transparent text-on-dark-muted hover:text-on-dark',
                    )
                  }
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <Link
            to={contactFormPath()}
            className={clsx(
              'mt-auto flex min-h-12 w-full items-center justify-center rounded-md px-5 py-3 text-base font-semibold transition-colors duration-200',
              'bg-[#081d29] text-white hover:bg-[#0f3346]',
            )}
            onClick={() => setMobileOpen(false)}
          >
            Contact Us
          </Link>
        </nav>
      </MobileNavDrawer>
    </header>
  )
}