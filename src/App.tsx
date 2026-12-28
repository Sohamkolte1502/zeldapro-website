import { lazy, Suspense } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { MainLayout } from './layouts/MainLayout'
import AboutPage from './pages/AboutPage'
import CareviePage from './pages/CareviePage'
import ContactPage from './pages/ContactPage'
import ContactTopicPage from './pages/ContactTopicPage'
import InnovationPage from './pages/InnovationPage'
import ManagementTeamPage from './pages/ManagementTeamPage'
import SoftwarePage from './pages/SoftwarePage'
import DesignPage from './pages/DesignPage'
import IndustriesIndexPage from './pages/IndustriesIndexPage'
import IndustryDetailPage from './pages/IndustryDetailPage'
import NotFoundPage from './pages/NotFoundPage'
import PrivacyPage from './pages/PrivacyPage'
import ServiceDetailPage from './pages/ServiceDetailPage'
import ServicesIndexPage from './pages/ServicesIndexPage'
import SolutionDetailPage from './pages/SolutionDetailPage'
import SolutionsIndexPage from './pages/SolutionsIndexPage'
import TermsPage from './pages/TermsPage'

const HomeNewPage = lazy(() => import('./pages/HomeNewPage'))

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/design" element={<DesignPage />} />
        <Route element={<MainLayout />}>
          <Route
            path="/"
            element={
              <Suspense fallback={null}>
                <HomeNewPage />
              </Suspense>
            }
          />
          <Route
            path="/home-new"
            element={
              <Suspense fallback={null}>
                <HomeNewPage />
              </Suspense>
            }
          />
          <Route path="/home-old" element={<Navigate to="/" replace />} />
          <Route path="/home-hero-turbine" element={<Navigate to="/" replace />} />
          <Route path="/home_new" element={<Navigate to="/" replace />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesIndexPage />} />
          <Route path="/services/:slug" element={<ServiceDetailPage />} />
          <Route path="/ai-solutions" element={<SolutionsIndexPage />} />
          <Route path="/ai-solutions/:slug" element={<SolutionDetailPage />} />
          <Route path="/carevie" element={<CareviePage />} />
          <Route path="/industries" element={<IndustriesIndexPage />} />
          <Route path="/industries/:slug" element={<IndustryDetailPage />} />
          <Route path="/software" element={<SoftwarePage />} />
          <Route path="/innovation" element={<InnovationPage />} />
          <Route path="/management-team" element={<ManagementTeamPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/contact/:topic" element={<ContactTopicPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route
            path="/privacy-policy"
            element={<Navigate to="/privacy" replace />}
          />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App