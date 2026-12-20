import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'framer-motion'
import Home from './pages/Home'
import Projects from './components/Projects'
import About from './components/About'
import Navbar from './components/Navbar'
import ScrollToTop from './components/ScrollToTop'
import GridBackground from './components/fx/Backgrounds'
import SmoothScroll from './components/fx/SmoothScroll'

function App() {
  const location = useLocation()
  const reduce = useReducedMotion()

  return (
    <MotionConfig reducedMotion="user">
    <div className="relative isolate min-h-screen bg-bg text-ink">
      {/* Lenis fights CSS scroll-snap, so the snapping projects page uses native scroll */}
      {location.pathname !== '/projects' && <SmoothScroll />}
      <GridBackground key={location.pathname === '/projects' ? 'columns' : 'squares'} variant={location.pathname === '/projects' ? 'columns' : 'squares'} />
      <Navbar />
      <ScrollToTop />

      <AnimatePresence mode="wait">
        <motion.div
          key={location.pathname}
          initial={reduce ? false : { opacity: 0, y: 8, filter: 'blur(6px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          exit={reduce ? undefined : { opacity: 0, y: -6, filter: 'blur(6px)' }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </motion.div>
      </AnimatePresence>

      {/* bottom fade behind the dock */}
      <div aria-hidden className="pointer-events-none fixed inset-x-0 bottom-0 z-40 h-24 bg-gradient-to-t from-bg to-transparent" />
    </div>
    </MotionConfig>
  )
}

export default App
