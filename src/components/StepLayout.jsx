/**
 * StepLayout.jsx – Rahmen für jeden Schritt der Dokumentation
 * =====================================================================
 *
 * ZWECK
 *   Gleicher Aufbau für alle Schritte:
 *     Topbar (oben)
 *     Seitenleiste (links, ein-/ausklappbar; am Handy Menü über ☰ – siehe Sidebar.jsx)
 *     Titel des Schritts, Inhalt,
 *     Haken „Schritt abgeschlossen“ (Selbsteinschätzung), Knöpfe Zurück / Weiter
 *     Handbuch (Pop-up oder Panel rechts – siehe HandbuchAnzeige.jsx)
 *   Der eigentliche Inhalt eines Schritts (z. B. steps/Anamnese.jsx)
 *   kommt über „children“ hinein.
 *
 * DATENFORMAT (im gemeinsamen Speicher, siehe state/DokuContext.jsx)
 *   'abgeschlossen.<slug>' → true, wenn „Schritt abgeschlossen“ angehakt ist.
 *   Die Seitenleiste zeigt den Schritt dann als abgeschlossen
 *   (siehe data/schrittStatus.js).
 *
 * HANDY-MENÜ
 *   Ob das Menü gerade offen ist, steht hier (menueOffen): der Knopf ☰
 *   sitzt in der Topbar, das Menü selbst ist die Seitenleiste.
 *
 * HANDBUCH
 *   HandbuchProvider umschließt die ganze Seite, damit jeder Handbuch-Knopf
 *   in den Karten den Eintrag öffnen kann. Bleibt beim Schrittwechsel
 *   erhalten → ein angedocktes Panel bleibt offen.
 *
 * VERWENDET IN
 *   - pages/StepPage.jsx
 *
 * Styles: StepLayout.css
 */

import { useCallback, useState } from 'react'
import Topbar from './Topbar.jsx'
import Sidebar from './Sidebar.jsx'
import Button from './Button.jsx'
import HandbuchAnzeige from './HandbuchAnzeige.jsx'
import { HandbuchProvider } from '../state/HandbuchContext.jsx'
import { STEPS } from '../data/steps.js'
import { abschlussName } from '../data/schrittStatus.js'
import { useFeld } from '../state/DokuContext.jsx'
import './StepLayout.css'

/**
 * @param {Object} props
 * @param {number} props.index     Nummer des aktuellen Schritts in STEPS (0 = erster)
 * @param {import('react').ReactNode} props.children  Inhalt des Schritts
 */
export default function StepLayout({ index, children }) {
  const step = STEPS[index]
  const prev = STEPS[index - 1] // vorheriger Schritt (fehlt beim ersten)
  const next = STEPS[index + 1] // nächster Schritt (fehlt beim letzten)

  // Haken „Schritt abgeschlossen“ – eigener Wert für jeden Schritt
  const [abgeschlossen, setAbgeschlossen] = useFeld(abschlussName(step), false)

  // Handy-Menü (☰) offen? – useCallback, damit Sidebar.jsx nicht bei jedem Tippen neu reagiert
  const [menueOffen, setMenueOffen] = useState(false)
  const menueOeffnen = useCallback(() => setMenueOffen(true), [])
  const menueSchliessen = useCallback(() => setMenueOffen(false), [])

  return (
    <HandbuchProvider>
    <div className="app">
      <Topbar onMenue={menueOeffnen} menueOffen={menueOffen} />
      <div className="app__body">
        <Sidebar currentIndex={index} offen={menueOffen} onSchliessen={menueSchliessen} />

        <main className="step">
          {/* Nur auf dem Handy sichtbar: kompakte Fortschrittsanzeige über dem Titel */}
          <div className="step__mobile-progress">
            <span>
              Schritt {index + 1} von {STEPS.length}
            </span>
            <div className="step__mobile-bar">
              <span style={{ width: `${((index + 1) / STEPS.length) * 100}%` }} />
            </div>
          </div>

          {/* Titel des Schritts (aus data/steps.js) */}
          <header className="step__header">
            <p className="step__eyebrow">
              Schritt {index + 1} von {STEPS.length}
            </p>
            <h1>{step.title}</h1>
            {step.subtitle && <p className="step__subtitle">{step.subtitle}</p>}
          </header>

          {/* Inhalt des Schritts */}
          <div className="step__content">{children}</div>

          {/* Selbsteinschätzung: erst mit diesem Haken gilt der Schritt als abgeschlossen.
              Nicht bei Schritten mit ohneHaken (siehe data/steps.js). */}
          {!step.ohneHaken && (
              <label className={`step__abschluss${abgeschlossen ? ' is-abgeschlossen' : ''}`}>
                <input type="checkbox" checked={abgeschlossen} onChange={(e) => setAbgeschlossen(e.target.checked)} />
                <span>
                <strong>Schritt abgeschlossen</strong>
                <span className="step__abschluss-text">
                  Selbsteinschätzung: Ich habe diesen Schritt vollständig bearbeitet.
                </span>
              </span>
              </label>
          )}

          {/* Zurück / Weiter – beim ersten Schritt zurück zur Startseite */}
          <nav className="step__nav" aria-label="Schritt-Navigation">
            {prev ? (
              <Button variant="secondary" to={`/schritt/${prev.slug}`}>
                ← {prev.title}
              </Button>
            ) : (
              <Button variant="secondary" to="/">
                ← Start
              </Button>
            )}
            {next ? (
              <Button variant="primary" to={`/schritt/${next.slug}`}>
                Weiter: {next.title} →
              </Button>
            ) : (
              <Button variant="primary" to="/">
                Zur Startseite
              </Button>
            )}
          </nav>
        </main>

        <HandbuchAnzeige />
      </div>
    </div>
    </HandbuchProvider>
  )
}
