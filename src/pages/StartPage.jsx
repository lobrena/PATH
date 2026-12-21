/**
 * StartPage.jsx – Startseite (Route „/“)
 * =====================================================================
 *
 * AUFBAU
 *   links  senkrechter Pfad – ein Punkt pro Schritt aus data/steps.js
 *   rechts Logo + „PATH“ (gleiche Proportion wie das Logo in der Topbar), Untertitel, Knöpfe
 *   unten  durchsichtige Fußzeile mit „Über PATH“ / „Hilfe“
 *   hinten großes, durchsichtiges Logo-Zeichen rechts unten
 *
 * KNÖPFE
 *   Neu starten   → löscht alle gespeicherten Eingaben (nach Rückfrage) und öffnet Schritt 1
 *   Fortsetzen    → Dialog: weiter im Browser oder aus XML/PDF laden (components/FortsetzenDialog.jsx)
 *   Über PATH / Hilfe → Pop-up mit Texten aus data/infoTexte.jsx (components/InfoDialog.jsx)
 *
 * Styles: StartPage.css
 */

import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Topbar from '../components/Topbar.jsx'
import Button from '../components/Button.jsx'
import LogoZeichen from '../components/LogoZeichen.jsx'
import FortsetzenDialog from '../components/FortsetzenDialog.jsx'
import InfoDialog from '../components/InfoDialog.jsx'
import { useDaten, useAllesLoeschen } from '../state/DokuContext.jsx'
import { STEPS } from '../data/steps.js'
import { INFO } from '../data/infoTexte.jsx'
import './StartPage.css'

export default function StartPage() {
  const navigate = useNavigate()
  const daten = useDaten()
  const allesLoeschen = useAllesLoeschen()
  const [fortsetzenOffen, setFortsetzenOffen] = useState(false)
  const [info, setInfo] = useState(null) // 'ueber' | 'hilfe' | null

  const hatDaten = Object.keys(daten).length > 0

  function neuStarten() {
    if (hatDaten && !window.confirm('Alle bisherigen Eingaben werden gelöscht. Wirklich neu beginnen?')) return
    allesLoeschen()
    navigate(`/schritt/${STEPS[0].slug}`)
  }

  return (
    <div className="start">
      <Topbar variant="start" />

      <main className="start__main">
        {/* Pfad: erster Punkt gefüllt, letzter in Orange (= Export) */}
        <ol className="start__pfad" aria-hidden="true">
          {STEPS.map((s, i) => (
            <li
              key={s.slug}
              className={`start__punkt${i === 0 ? ' start__punkt--start' : ''}${i === STEPS.length - 1 ? ' start__punkt--ziel' : ''}`}
              title={s.title}
            />
          ))}
        </ol>

        <div className="start__inhalt">
          <h1 className="start__titel">
            <LogoZeichen className="start__logo" />
            PATH
          </h1>
          <p className="start__untertitel">
            Vom ersten Gespräch bis zum Endbefund – dein Weg durch die PT-Prozessdokumentation.
          </p>

          <div className="start__aktionen">
            <Button onClick={neuStarten}>Neu starten →</Button>
            <Button variant="secondary" onClick={() => setFortsetzenOffen(true)}>
              Dokumentation fortsetzen
            </Button>
          </div>

        </div>
      </main>

      <footer className="start__footer">
        <button type="button" className="start__link" onClick={() => setInfo('ueber')}>
          <InfoSymbol zeichen="i" />
          Über PATH
        </button>
        <button type="button" className="start__link start__link--hilfe" onClick={() => setInfo('hilfe')}>
          <InfoSymbol zeichen="?" />
          Hilfe
        </button>
      </footer>

      {/* großes Logo im Hintergrund – rein dekorativ */}
      <LogoZeichen className="start__hintergrund" />

      <FortsetzenDialog offen={fortsetzenOffen} onSchliessen={() => setFortsetzenOffen(false)} />
      <InfoDialog eintrag={info ? INFO[info] : null} onSchliessen={() => setInfo(null)} />
    </div>
  )
}

/** Kleines Kreis-Symbol mit „i“ oder „?“ vor den Links */
function InfoSymbol({ zeichen }) {
  return (
    <svg className="start__link-symbol" viewBox="0 0 20 20" aria-hidden="true">
      <circle cx="10" cy="10" r="8.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <text x="10" y="14.2" textAnchor="middle" fontSize="11" fontWeight="700" fill="currentColor">
        {zeichen}
      </text>
    </svg>
  )
}
