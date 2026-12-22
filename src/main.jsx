import { createRoot } from 'react-dom/client'
import '@fontsource-variable/geist'
import '@fontsource-variable/geist-mono'
import '@fontsource/instrument-serif'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { initSound } from './components/fx/sound'
import { loadVisits } from './data/visits'

initSound()
loadVisits()

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
)
