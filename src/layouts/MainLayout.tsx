import clsx from 'clsx'
import { Outlet, useLocation } from 'react-router-dom'
import { RouteScrollSync, SiteInteractions, SitePreloader, SmoothScroll } from '../animations'
import { Footer } from '../components/layout/Footer'
import { Navbar } from '../components/layout/Navbar'
import { PageTransition } from '../components/layout/PageTransition'
import { SkipToContent } from '../components/layout/SkipToContent'

function useHomeStickyHero() {
  const { pathname } = useLocation()
  return pathname === '/' || pathname === '/home-new'
}

export function MainLayout() {
  const homeStickyHero = useHomeStickyHero()

  return (
    <SmoothScroll>
    <div className="app-chrome flex min-h-svh flex-col">
      <SkipToContent />
      <SitePreloader />
      <RouteScrollSync />
      <SiteInteractions />
      <Navbar />
      <main
        id="main-content"
        className={clsx('flex-1', !homeStickyHero && 'overflow-x-clip')}
        tabIndex={-1}
      >
        <PageTransition>
          <Outlet />
        </PageTransition>
      </main>
      <Footer />
    </div>
    </SmoothScroll>
  )
}