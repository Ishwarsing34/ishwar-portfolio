import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Home from './pages/Home'
import Projects from './components/Projects'
import About from './components/About'
import Navbar from './components/Navbar'
import ScrollToTop from './components/ScrollToTop'
import GridBackground from './components/fx/Backgrounds'

function App() {
  const location = useLocation()

  return (
    <div className="relative min-h-screen bg-bg text-ink">
      <GridBackground variant="squares" />
      <Navbar />
      <ScrollToTop />

      <AnimatePresence mode="wait">
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0, y: 8, filter: 'blur(6px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          exit={{ opacity: 0, y: -6, filter: 'blur(6px)' }}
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
  )
}

export default App
