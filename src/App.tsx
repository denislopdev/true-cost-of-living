import { Navigate, Route, Routes } from 'react-router-dom'
import { Layout } from './components/layout/Layout'
import { ComparePage } from './pages/ComparePage'
import { DisclaimerPage } from './pages/DisclaimerPage'
import { LifestylePage } from './pages/LifestylePage'
import { MovingPage } from './pages/MovingPage'
import { PrivacyPage } from './pages/PrivacyPage'
import { SalaryPage } from './pages/SalaryPage'
import { ScenariosPage } from './pages/ScenariosPage'
import { SharePage } from './pages/SharePage'
import { SourcesPage } from './pages/SourcesPage'
import { TimePage } from './pages/TimePage'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<LifestylePage />} />
        <Route path="compare" element={<ComparePage />} />
        <Route path="moving" element={<MovingPage />} />
        <Route path="salary" element={<SalaryPage />} />
        <Route path="time" element={<TimePage />} />
        <Route path="share" element={<SharePage />} />
        <Route path="scenarios" element={<ScenariosPage />} />
        <Route path="sources" element={<SourcesPage />} />
        <Route path="privacy" element={<PrivacyPage />} />
        <Route path="disclaimer" element={<DisclaimerPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}
