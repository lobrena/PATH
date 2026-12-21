/**
 * HandbuchAnzeige.jsx – zeigt den offenen Handbuch-Eintrag als Pop-up oder Panel
 * =====================================================================
 *
 * ABLAUF
 *   Klick auf „Handbuch“ in einer Karte → Pop-up (natives <dialog>).
 *   → im Pop-up dockt es als Panel rechts an; man kann daneben weiterschreiben.
 *     Ist das Panel offen, wechselt ein weiterer Klick auf „Handbuch“ nur
 *     den Inhalt. ← im Panel macht wieder ein Pop-up daraus.
 *   Ist das Fenster schmaler als PANEL_AB, gibt es nur das Pop-up
 *   (zu wenig Platz neben dem Formular).
 *
 * DATEN
 *   Texte: data/handbuchTexte.jsx ({ title, content }); Zustand (welcher Eintrag,
 *   welche Form): state/HandbuchContext.jsx
 *
 * VERWENDET IN
 *   - components/StepLayout.jsx (einmal pro Seite, rechts neben dem Inhalt)
 *
 * Styles: HandbuchAnzeige.css
 */

import { useEffect, useRef, useSyncExternalStore } from 'react'
import { useHandbuch } from '../state/HandbuchContext.jsx'
import { HANDBUCH } from '../data/handbuchTexte.jsx'
import buchIcon from '../assets/handbuch.svg'
import './HandbuchAnzeige.css'

/** Ab dieser Fensterbreite ist Platz für das Panel (bei wenig Platz: Seitenleiste einklappen) */
const PANEL_AB = '(min-width: 1000px)'

export default function HandbuchAnzeige() {
  const { id, modus, schliessen, setModus } = useHandbuch()
  const panelMoeglich = useMedienabfrage(PANEL_AB)

  const eintrag = id ? HANDBUCH[id] : null
  if (!eintrag) return null

  const titel = eintrag.title
  const inhalt = eintrag.content

  if (modus === 'panel' && panelMoeglich) {
    return (
      <aside className="handbuch handbuch--panel" aria-label={`Handbuch: ${titel}`}>
        <Kopf titel={titel} onSchliessen={schliessen}>
          <button
            type="button"
            className="handbuch__knopf"
            onClick={() => setModus('fenster')}
            aria-label="Als Fenster anzeigen"
            title="Als Fenster anzeigen"
          >
            ←
          </button>
        </Kopf>
        <div className="handbuch__inhalt">{inhalt}</div>
      </aside>
    )
  }

  return (
    <Fenster titel={titel} onSchliessen={schliessen}>
      {panelMoeglich && (
        <button
          type="button"
          className="handbuch__knopf"
          onClick={() => setModus('panel')}
          aria-label="Rechts andocken"
          title="Rechts andocken – daneben weiterschreiben"
        >
          →
        </button>
      )}
      {inhalt}
    </Fenster>
  )
}

/** Pop-up: natives <dialog> → Esc schließt, Fokus bleibt im Fenster */
function Fenster({ titel, onSchliessen, children }) {
  const ref = useRef(null)
  const [knoepfe, inhalt] = children

  useEffect(() => {
    ref.current.showModal()
    // kein close() beim Entfernen: ein entferntes <dialog> verschwindet von selbst,
    // close() würde onClose auslösen und den Eintrag schließen (z. B. beim Andocken)
  }, [])

  return (
    <dialog
      ref={ref}
      className="handbuch handbuch--fenster"
      aria-label={`Handbuch: ${titel}`}
      onClose={onSchliessen}
      onClick={(e) => e.target === ref.current && onSchliessen()} // Klick auf den Hintergrund
    >
      <Kopf titel={titel} onSchliessen={onSchliessen}>
        {knoepfe}
      </Kopf>
      <div className="handbuch__inhalt">{inhalt}</div>
    </dialog>
  )
}

/** Titelzeile mit Knöpfen (children) und ✕ */
function Kopf({ titel, onSchliessen, children }) {
  return (
    <div className="handbuch__kopf">
      <img src={buchIcon} alt="" className="handbuch__icon" />
      <h2 className="handbuch__titel">{titel}</h2>
      <div className="handbuch__knoepfe">
        {children}
        <button type="button" className="handbuch__knopf" onClick={onSchliessen} aria-label="Schließen" title="Schließen">
          ✕
        </button>
      </div>
    </div>
  )
}

/** true/false für eine CSS-Medienabfrage, aktualisiert sich bei Größenänderung */
function useMedienabfrage(abfrage) {
  return useSyncExternalStore(
    (melden) => {
      const liste = window.matchMedia(abfrage)
      liste.addEventListener('change', melden)
      return () => liste.removeEventListener('change', melden)
    },
    () => window.matchMedia(abfrage).matches,
  )
}
