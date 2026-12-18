import { Outlet } from 'react-router-dom'
import { RouteScrollSync, SiteInteractions, SitePreloader, SmoothScroll } from '../animations'
import { Footer } from '../components/layout/Footer'
import { Navbar } from '../components/layout/Navbar'
import { PageTransition } from '../components/layout/PageTransition'
import { SkipToContent } from '../components/layout/SkipToContent'
export function MainLayout() {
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
        className="flex-1 overflow-x-clip"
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