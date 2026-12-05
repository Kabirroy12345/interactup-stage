import { lazy, Suspense } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { AppShell } from './components/layout/AppShell'
import { AppProvider } from './context/AppContext'
import HomePage from './pages/HomePage'

const SpeakBoothPage = lazy(() => import('./pages/SpeakBoothPage'))
const CirclesPage = lazy(() => import('./pages/CirclesPage'))
const StreakPage = lazy(() => import('./pages/StreakPage'))
const CommitteePage = lazy(() => import('./pages/CommitteePage'))
const CommitteeBenefitsPage = lazy(() => import('./pages/CommitteeBenefitsPage'))
const ImpactPage = lazy(() => import('./pages/ImpactPage'))
const JoinHubPage = lazy(() => import('./pages/JoinHubPage'))
const InitiativesPage = lazy(() => import('./pages/InitiativesPage'))
const GalleryPage = lazy(() => import('./pages/GalleryPage'))
const AnnouncementsPage = lazy(() => import('./pages/AnnouncementsPage'))
const ImmersionPage = lazy(() => import('./pages/ImmersionPage'))
const LaunchpadPage = lazy(() => import('./pages/LaunchpadPage'))
const PortalPreviewPage = lazy(() => import('./pages/PortalPreviewPage'))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'))

function RouteLoader() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="flex items-center gap-3 font-mono-tech text-xs uppercase tracking-[0.16em] text-[var(--text-muted)]">
        <span className="w-2.5 h-2.5 rounded-full bg-[var(--accent-stage)] animate-pulse-live" />
        Lighting the stage…
      </div>
    </div>
  )
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <AppShell>
          <Suspense fallback={<RouteLoader />}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/speak" element={<SpeakBoothPage />} />
              <Route path="/booth" element={<SpeakBoothPage />} />
              <Route path="/circles" element={<CirclesPage />} />
              <Route path="/matchmaker" element={<CirclesPage />} />
              <Route path="/streak" element={<StreakPage />} />
              <Route path="/committee" element={<CommitteePage />} />
              <Route path="/committee/benefits" element={<CommitteeBenefitsPage />} />
              <Route path="/committee-benefits" element={<CommitteeBenefitsPage />} />
              <Route path="/impact" element={<ImpactPage />} />
              <Route path="/join" element={<JoinHubPage />} />
              <Route path="/initiatives" element={<InitiativesPage />} />
              <Route path="/gallery" element={<GalleryPage />} />
              <Route path="/announcements" element={<AnnouncementsPage />} />
              <Route path="/immersion" element={<ImmersionPage />} />
              <Route path="/immersion.html" element={<ImmersionPage />} />
              <Route path="/launchpad" element={<LaunchpadPage />} />
              <Route path="/startup" element={<LaunchpadPage />} />
              <Route path="/nutrients" element={<LaunchpadPage />} />
              <Route path="/portal-preview" element={<PortalPreviewPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </AppShell>
      </BrowserRouter>
    </AppProvider>
  )
}
