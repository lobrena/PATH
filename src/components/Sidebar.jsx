/**
 * Sidebar.jsx – Seitenleiste mit allen Schritten der Dokumentation
 * =====================================================================
 *
 * ZWECK
 *   Zeigt links neben dem Inhalt:
 *   - den Namen der Dokumentation (Zuweisungsdiagnose aus den Stammdaten)
 *   - einen Fortschrittsbalken
 *   - alle Schritte als Liste zum Anklicken (erledigt / in Bearbeitung / offen)
 *
 * EIN- UND AUSKLAPPEN
 *   Der Knopf « / » oben klappt die Leiste ein bzw. aus.
 *   Eingeklappt sind nur die Kreise mit den Schrittnummern zu sehen;
 *   der Name des Schritts erscheint beim Darüberfahren als Tooltip.
 *   Die Wahl wird im Browser gemerkt (localStorage) und gilt auch nach
 *   dem Neuladen der Seite. Der Inhalt rechts wird automatisch breiter,
 *   weil er in StepLayout.css den restlichen Platz einnimmt (flex: 1).
 *
 * HANDY
 *   Unter 900 px Breite ist die Leiste ganz ausgeblendet; dort zeigt
 *   StepLayout.jsx stattdessen eine kleine Fortschrittsanzeige oben.
 *
 * VERWENDET IN
 *   - components/StepLayout.jsx
 *
 * STATUS DER SCHRITTE (siehe data/schrittStatus.js)
 *   abgeschlossen   → am Ende des Schritts „Schritt abgeschlossen“ angehakt
 *                     (lila Kreis mit Häkchen)
 *   in Bearbeitung  → Felder ausgefüllt, aber noch nicht abgeschlossen
 *                     (oranger Kreis)
 *   offen           → noch nichts eingetragen (heller Kreis)
 *   Der Schritt, der gerade geöffnet ist, ist zusätzlich hinterlegt.
 *
 * Styles: Sidebar.css
 */

import { useState } from 'react'
import { Link } from 'react-router-dom'
import { STEPS } from '../data/steps.js'
import { useDaten, useFeld } from '../state/DokuContext.jsx'
import { schrittStatus } from '../data/schrittStatus.js'
import './Sidebar.css'

/** Unter diesem Namen merkt sich der Browser, ob die Leiste eingeklappt ist */
const SPEICHER_SCHLUESSEL = 'path.sidebarEingeklappt'

/** Häkchen-Symbol für erledigte Schritte */
const Check = () => (
  <svg viewBox="0 0 20 20" width="14" height="14" aria-hidden="true">
    <path d="M5 10.5 L8.5 14 L15 6.5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

/** Pfeil für den Ein-/Ausklapp-Knopf. Zeigt nach links (einklappen) oder rechts (ausklappen). */
const Pfeil = ({ nachRechts }) => (
  <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true" style={nachRechts ? { transform: 'scaleX(-1)' } : undefined}>
    <path d="M12.5 4.5 L7 10 L12.5 15.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

/**
 * @param {Object} props
 * @param {number} props.currentIndex  welcher Schritt gerade offen ist (0 = erster Schritt)
 */
export default function Sidebar({ currentIndex }) {
  // Name der Dokumentation: Zuweisungsdiagnose aus den Stammdaten (keine Patientennamen!)
  const [diagnose] = useFeld('stammdaten.diagnose')
  const titel = diagnose.trim() || 'Neue Dokumentation'

  // eingeklappt ja/nein – Startwert aus dem Browser-Speicher
  const [eingeklappt, setEingeklappt] = useState(() => leseGemerkt())

  function umschalten() {
    const neu = !eingeklappt
    setEingeklappt(neu)
    merke(neu)
  }

  // Status jedes Schritts: 'abgeschlossen' | 'bearbeitung' | 'offen'
  const daten = useDaten()
  const status = STEPS.map((step) => schrittStatus(step, daten))

    // Fortschritt = angehakte Schritte; Schritte ohne Haken (ohneHaken) zählen nicht mit
    const zaehlbar = STEPS.map((step, i) => ({ step, state: status[i] })).filter((x) => !x.step.ohneHaken)
    const doneCount = zaehlbar.filter((x) => x.state === 'abgeschlossen').length
    const progress = Math.round((doneCount / zaehlbar.length) * 100)

  return (
    <aside className={`sidebar${eingeklappt ? ' sidebar--eingeklappt' : ''}`}>
      {/* Kopf: Name der Dokumentation + Knopf zum Ein-/Ausklappen */}
      <div className="sidebar__kopf">
        <div className="sidebar__titel">
          <p className="sidebar__eyebrow">Dokumentation</p>
          <p className="sidebar__case" title={titel}>
            {titel}
          </p>
        </div>
        <button
          type="button"
          className="sidebar__umschalten"
          onClick={umschalten}
          aria-expanded={!eingeklappt}
          aria-label={eingeklappt ? 'Seitenleiste ausklappen' : 'Seitenleiste einklappen'}
          title={eingeklappt ? 'Seitenleiste ausklappen' : 'Seitenleiste einklappen'}
        >
          <Pfeil nachRechts={eingeklappt} />
        </button>
      </div>

      {/* Fortschritt */}
      <div className="sidebar__progress" role="progressbar" aria-valuenow={progress} aria-valuemin="0" aria-valuemax="100">
        <span style={{ width: `${Math.max(progress, 3)}%` }} />
      </div>
      <p className="sidebar__progress-text">
        {doneCount} von {zaehlbar.length} Schritten abgeschlossen
      </p>

      {/* Liste aller Schritte */}
      <nav aria-label="Schritte der Dokumentation">
        <ol className="steps">
          {STEPS.map((step, i) => {
            const state = status[i]
            const label = { abgeschlossen: 'abgeschlossen', bearbeitung: 'in Bearbeitung', offen: 'offen' }[state]
            const aktuell = i === currentIndex // gerade geöffneter Schritt
            return (
              <li key={step.slug} className={`steps__item steps__item--${state}${aktuell ? ' is-aktuell' : ''}`}>
                <Link
                  to={`/schritt/${step.slug}`}
                  aria-current={aktuell ? 'step' : undefined}
                  // eingeklappt: Name des Schritts als Tooltip, weil der Text ausgeblendet ist
                  title={eingeklappt ? `${i + 1}. ${step.title} – ${label}` : undefined}
                >
                  <span className="steps__circle">{state === 'abgeschlossen' ? <Check /> : i + 1}</span>
                  {/* eingeklappt nur unsichtbar, nicht entfernt – Screenreader lesen den Text weiter vor */}
                  <span className="steps__text">
                    <span className="steps__title">{step.title}</span>
                    <span className="steps__state">{label}</span>
                  </span>
                </Link>
              </li>
            )
          })}
        </ol>
      </nav>
    </aside>
  )
}

// ---------- Browser-Speicher (localStorage) ----------
// In try/catch, weil manche Browser (z. B. im privaten Modus) den Zugriff verbieten.
// Dann ist die Leiste einfach ausgeklappt und es passiert kein Fehler.

/** Liest, ob die Leiste beim letzten Mal eingeklappt war. */
function leseGemerkt() {
  try {
    return localStorage.getItem(SPEICHER_SCHLUESSEL) === 'ja'
  } catch {
    return false
  }
}

/** Merkt sich die aktuelle Einstellung. */
function merke(eingeklappt) {
  try {
    localStorage.setItem(SPEICHER_SCHLUESSEL, eingeklappt ? 'ja' : 'nein')
  } catch {
    // Speichern nicht möglich – unwichtig, die Leiste funktioniert trotzdem
  }
}
