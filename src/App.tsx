import { useEffect } from 'react'
import {
  Navigate,
  Route,
  Routes,
  useLocation,
} from 'react-router-dom'
import Nav from './components/Nav'
import Footer from './components/Footer'
import Home from './pages/Home'
import Projects from './pages/Projects'
import Experience from './pages/Experience'
import PortfolioDashboard from './pages/projects/PortfolioDashboard'
import ShojiUI from './pages/projects/ShojiUI'
import LivingPokedex from './pages/projects/LivingPokedex'
import PortfolioCaseStudy from './pages/projects/PortfolioCaseStudy'
import ShojiUICaseStudy from './pages/projects/ShojiUICaseStudy'
import LivingPokedexCaseStudy from './pages/projects/LivingPokedexCaseStudy'

function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) return
    window.scrollTo(0, 0)
  }, [pathname, hash])

  return null
}

export default function App() {
  return (
    <div className="min-h-screen bg-[var(--color-bg)] text-[var(--color-text)]">
      <ScrollToTop />
      <Nav />

      <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
        <Routes>
          <Route path="/" element={<Home />} />

          <Route
            path="/experience"
            element={<Experience />}
          />

          <Route path="/projects" element={<Projects />} />

          <Route
            path="/projects/portfolio-dashboard"
            element={<PortfolioDashboard />}
          />

          <Route
            path="/projects/portfolio-dashboard/case-study"
            element={<PortfolioCaseStudy />}
          />

          <Route
            path="/projects/shoji-ui"
            element={<ShojiUI />}
          />

          <Route
            path="/projects/shoji-ui/case-study"
            element={<ShojiUICaseStudy />}
          />

          <Route
            path="/projects/living-pokedex"
            element={<LivingPokedex />}
          />

          <Route
            path="/projects/living-pokedex/case-study"
            element={<LivingPokedexCaseStudy />}
          />

          <Route
            path="/projects/design-system"
            element={<Navigate to="/projects/shoji-ui" replace />}
          />

          <Route
            path="/projects/secure-flow"
            element={<Navigate to="/projects/living-pokedex" replace />}
          />

          <Route
            path="/contact"
            element={<Navigate to="/" replace />}
          />
        </Routes>
      </main>

      <Footer />
    </div>
  )
}