import { StrictMode, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import { AppProvider, useApp } from './context/AppContext'
import './index.css'

function AnalyticsLoader() {
  const { settings } = useApp()
  useEffect(() => {
    const url = settings.analyticsScriptUrl
    if (!url) return
    const existing = document.querySelector(`script[data-tcol-analytics]`)
    if (existing) return
    const script = document.createElement('script')
    script.src = url
    script.async = true
    script.dataset.tcolAnalytics = '1'
    document.body.appendChild(script)
  }, [settings.analyticsScriptUrl])
  return null
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter basename="/true-cost-of-living">
      <AppProvider>
        <AnalyticsLoader />
        <App />
      </AppProvider>
    </BrowserRouter>
  </StrictMode>,
)
