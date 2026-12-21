/**
 * Topbar.jsx – obere Leiste
 * =====================================================================
 *
 * variant="start"  Logo + Links „Über PATH“ / „Hilfe“ (öffnen ein Pop-up, Texte in data/infoTexte.jsx)
 * variant="app"    Logo + Speicherstatus + XML / PDF speichern (in den Schritten)
 * In beiden ganz rechts: ☾ / ☀︎ für den dunklen Modus (components/ThemaKnopf.jsx)
 *
 * SPEICHERN
 *   Eingaben werden laufend im Browser gespeichert (state/DokuContext.jsx) –
 *   daher der Status „Im Browser gespeichert“. Die Knöpfe laden dieselben
 *   Dateien herunter wie der Schritt „Abschluss & Export“.
 *
 * Styles: Topbar.css
 */

import { useState } from 'react'
import { Link } from 'react-router-dom'
import Logo from './Logo.jsx'
import Button from './Button.jsx'
import InfoDialog from './InfoDialog.jsx'
import ThemaKnopf from './ThemaKnopf.jsx'
import { useDaten } from '../state/DokuContext.jsx'
import { INFO } from '../data/infoTexte.jsx'
import { alsXml } from '../export/xmlExport.js'
import { herunterladen, dateiBasisname } from '../export/herunterladen.js'
import './Topbar.css'

/** @param {{ variant?: 'start' | 'app' }} props */
export default function Topbar({ variant = 'app' }) {
  const daten = useDaten()
  const [info, setInfo] = useState(null) // 'ueber' | 'hilfe' | null
  const [pdfLaeuft, setPdfLaeuft] = useState(false)

  const name = dateiBasisname(daten['stammdaten.kennzahl'])

  function xmlSpeichern() {
    herunterladen(alsXml(daten), `${name}.xml`, 'application/xml')
  }

  async function pdfSpeichern() {
    setPdfLaeuft(true)
    try {
      const { pdfErstellen } = await import('../export/pdfExport.js') // groß → erst bei Bedarf laden
      herunterladen(await pdfErstellen(daten), `${name}.pdf`, 'application/pdf')
    } catch (fehler) {
      console.error(fehler)
      window.alert('Die PDF konnte nicht erstellt werden. Bitte im Schritt „Abschluss & Export“ erneut versuchen.')
    } finally {
      setPdfLaeuft(false)
    }
  }

  return (
    <header className="topbar">
      <Link to="/" className="topbar__home" aria-label="Zur Startseite">
        <Logo />
      </Link>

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
          <Button variant="secondary" size="sm" onClick={xmlSpeichern}>
            XML speichern
          </Button>
          <Button variant="primary" size="sm" onClick={pdfSpeichern} disabled={pdfLaeuft}>
            {pdfLaeuft ? 'PDF wird erstellt …' : 'Als PDF speichern'}
          </Button>
          <ThemaKnopf />
        </div>
      )}

      <InfoDialog eintrag={info ? INFO[info] : null} onSchliessen={() => setInfo(null)} />
    </header>
  )
}
