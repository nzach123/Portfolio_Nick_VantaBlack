import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navigation from './components/Navigation'
import Footer from './components/Footer'
import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'
import WorkPage from './pages/WorkPage'
import CaseStudy from './pages/CaseStudy'
import ContactPage from './pages/ContactPage'

// Lazy load the WebGL background (~150KB chunk)
const VoidBackground = lazy(() => import('./components/VoidBackground'))

/**
 * App - Root component with React Router and lazy-loaded WebGL background
 * 
 * Routes:
 * - / → HomePage (Hero + WorkGrid)
 * - /about → AboutPage (Bio, skills)
 * - /work → WorkPage (Project gallery)
 * - /work/:id → CaseStudy (STAR method template)
 */
function App() {
  return (
    <BrowserRouter>
      {/* Skip to content link for keyboard users */}
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* WebGL Background - decorative, lazy loaded */}
      <Suspense fallback={<div className="loading-fallback" aria-hidden="true" />}>
        <VoidBackground />
      </Suspense>

      {/* Navigation */}
      <Navigation />

      {/* Main content with routes */}
      <main id="main-content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/work" element={<WorkPage />} />
          <Route path="/work/:id" element={<CaseStudy />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
      </main>

      {/* Footer */}
      <Footer />
    </BrowserRouter>
  )
}

export default App
