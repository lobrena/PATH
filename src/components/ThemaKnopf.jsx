/**
 * ThemaKnopf.jsx – Knopf ☾ / ☀︎ zum Wechseln zwischen hellem und dunklem Modus
 * =====================================================================
 *
 * Zeigt im hellen Modus den Mond (→ dunkel), im dunklen die Sonne (→ hell).
 * Logik in data/thema.js, Farben in styles/dunkelmodus.css.
 *
 * VERWENDET IN
 *   - components/Topbar.jsx (Startseite und Schritte)
 *
 * Styles: .thema-knopf in Topbar.css
 */

import { useState } from 'react'
import { aktuellesThema, themaSetzen } from '../data/thema.js'

export default function ThemaKnopf() {
  const [thema, setThema] = useState(aktuellesThema)
  const dunkel = thema === 'dunkel'

  function wechseln() {
    const neu = dunkel ? 'hell' : 'dunkel'
    themaSetzen(neu)
    setThema(neu)
  }

  return (
    <button
      type="button"
      className="thema-knopf"
      onClick={wechseln}
      aria-label={dunkel ? 'Hellen Modus einschalten' : 'Dunklen Modus einschalten'}
      title={dunkel ? 'Heller Modus' : 'Dunkler Modus'}
    >
      {dunkel ? <Sonne /> : <Mond />}
    </button>
  )
}

function Mond() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  )
}

function Sonne() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="4.5" fill="none" stroke="currentColor" strokeWidth="2" />
      <path
        d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  )
}
