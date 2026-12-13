import { useEffect } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import StartPage from './pages/StartPage.jsx'
import StepPage from './pages/StepPage.jsx'

// Beim Wechsel zu einem anderen Schritt wieder nach oben scrollen
function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

// Alle Seiten der App. Neue Seiten kommen hier dazu.
export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<StartPage />} />
        <Route path="/schritt/:slug" element={<StepPage />} />
        {/* Unbekannte Adresse → zurück zur Startseite */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  )
}
