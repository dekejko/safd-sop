import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// Auto-recover once if a stale tab references an outdated chunk after a Vercel deploy
window.addEventListener('vite:preloadError', (event) => {
  event.preventDefault()
  try {
    const key = 'safd_preload_reload_ts'
    const last = Number(sessionStorage.getItem(key) || '0')
    if (Date.now() - last > 15000) {
      sessionStorage.setItem(key, String(Date.now()))
      window.location.reload()
    }
  } catch {
    window.location.reload()
  }
})

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
