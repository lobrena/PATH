import { Link } from 'react-router-dom'
import Logo from './Logo.jsx'
import Button from './Button.jsx'
import './Topbar.css'

/*
  Obere Leiste.
  variant="start": nur Logo + Hilfe-Links (Startseite)
  variant="app":   Logo + Speicherstatus + Speichern-Buttons (in den Schritten)
*/
export default function Topbar({ variant = 'app' }) {
  return (
    <header className="topbar">
      <Link to="/" className="topbar__home" aria-label="Zur Startseite">
        <Logo />
      </Link>

      {variant === 'start' ? (
        <nav className="topbar__links" aria-label="Hilfe">
          <a href="#ueber">Über PATH</a>
          <a href="#hilfe">Hilfe</a>
        </nav>
      ) : (
        <div className="topbar__actions">
          <span className="topbar__status">
            <span className="topbar__dot" aria-hidden="true" />
            Entwurf · nicht gespeichert
          </span>
          {/* Speichern kommt in einem späteren Schritt – bis dahin deaktiviert */}
          <Button variant="secondary" size="sm" disabled title="Kommt bald">
            XML speichern
          </Button>
          <Button variant="primary" size="sm" disabled title="Kommt bald">
            Als PDF speichern
          </Button>
        </div>
      )}
    </header>
  )
}
