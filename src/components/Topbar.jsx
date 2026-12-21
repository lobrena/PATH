/**
 * Topbar.jsx – obere Leiste
 * =====================================================================
 *
 * variant="start"  Logo + Links „Über PATH“ / „Hilfe“ (öffnen ein Pop-up, Texte in data/infoTexte.jsx)
 * variant="app"    Logo + Speicherstatus + XML / PDF speichern (in den Schritten)
 * In beiden ganz rechts: ☾ / ☀︎ für den dunklen Modus (components/ThemaKnopf.jsx)
 *
 * HANDY (≤ 700px, siehe Topbar.css)
 *   app:   links Knopf ☰ – öffnet die Schritte als Menü (Sidebar.jsx).
 *          XML / PDF stehen dann unten im Menü statt hier.
 *   start: „Über PATH“ / „Hilfe“ ausgeblendet – sie stehen in der Fußzeile
 *          der Startseite.
 *
 * SPEICHERN
 *   Eingaben werden laufend im Browser gespeichert (state/DokuContext.jsx) –
 *   daher der Status „Im Browser gespeichert“. Die Knöpfe kommen aus
 *   components/ExportButtons.jsx.
 *
 * Styles: Topbar.css
 */

import { useState } from 'react'
import { Link } from 'react-router-dom'
import Logo from './Logo.jsx'
import InfoDialog from './InfoDialog.jsx'
import ThemaKnopf from './ThemaKnopf.jsx'
import ExportButtons from './ExportButtons.jsx'
import { INFO } from '../data/infoTexte.jsx'
import './Topbar.css'

/**
 * @param {Object} props
 * @param {'start' | 'app'} [props.variant]
 * @param {() => void} [props.onMenue]   Knopf ☰ gedrückt (nur variant="app", nur am Handy sichtbar)
 * @param {boolean} [props.menueOffen]   ob das Menü gerade offen ist (für Screenreader)
 */
export default function Topbar({ variant = 'app', onMenue, menueOffen = false }) {
  const [info, setInfo] = useState(null) // 'ueber' | 'hilfe' | null

  return (
    <header className="topbar">
      <div className="topbar__marke">
        {variant === 'app' && onMenue && (
          <button
            type="button"
            className="topbar__menue"
            onClick={onMenue}
            aria-label="Schritte anzeigen"
            aria-expanded={menueOffen}
          >
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <path d="M3.5 5.5h13M3.5 10h13M3.5 14.5h13" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        )}
        <Link to="/" className="topbar__home" aria-label="Zur Startseite">
          <Logo />
        </Link>
      </div>

      {variant === 'start' ? (
        <nav className="topbar__links" aria-label="Informationen">
          <button type="button" className="topbar__link" onClick={() => setInfo('ueber')}>
            Über PATH
          </button>
          <button type="button" className="topbar__link" onClick={() => setInfo('hilfe')}>
            Hilfe
          </button>
          <ThemaKnopf />
        </nav>
      ) : (
        <div className="topbar__actions">
          <span className="topbar__status">
            <span className="topbar__dot" aria-hidden="true" />
            Im Browser gespeichert
          </span>
          <span className="topbar__speichern">
            <ExportButtons size="sm" />
          </span>
          <ThemaKnopf />
        </div>
      )}

      <InfoDialog eintrag={info ? INFO[info] : null} onSchliessen={() => setInfo(null)} />
    </header>
  )
}
