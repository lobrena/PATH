/**
 * HandbuchContext.jsx – welcher Handbuch-Eintrag ist offen, als Fenster oder Panel?
 * =====================================================================
 *
 * ZWECK
 *   Jede Karte hat einen Knopf „Handbuch“ (components/HandbuchButton.jsx).
 *   Der Knopf ruft nur oeffnen('<schlüssel>') auf; angezeigt wird der Eintrag
 *   an EINER Stelle für die ganze Seite (components/HandbuchAnzeige.jsx).
 *
 * ZUSTAND
 *   id     Schlüssel des offenen Eintrags aus data/handbuchTexte.jsx, null = zu
 *   modus  'fenster' (Pop-up) oder 'panel' (rechts angedockt).
 *          Wird im Browser gemerkt, damit das Handbuch beim nächsten Mal
 *          wieder so aufgeht, wie es zuletzt benutzt wurde.
 *
 * VERWENDUNG
 *   const { oeffnen } = useHandbuch()
 *   <button onClick={() => oeffnen('anamnese.geschichte')}>Handbuch</button>
 *
 * VERWENDET IN
 *   - components/StepLayout.jsx (HandbuchProvider um jeden Schritt)
 *   - components/HandbuchButton.jsx, components/HandbuchAnzeige.jsx
 */

import { createContext, useContext, useState } from 'react'

const MODUS_SCHLUESSEL = 'path.handbuchModus'

const HandbuchContext = createContext(null)

export function HandbuchProvider({ children }) {
  const [id, setId] = useState(null)
  const [modus, setModusIntern] = useState(modusLaden)

  function setModus(neu) {
    setModusIntern(neu)
    try {
      localStorage.setItem(MODUS_SCHLUESSEL, neu)
    } catch {
      // ohne Browser-Speicher wird die Wahl nur nicht gemerkt
    }
  }

  const wert = { id, modus, oeffnen: setId, schliessen: () => setId(null), setModus }
  return <HandbuchContext.Provider value={wert}>{children}</HandbuchContext.Provider>
}

/** { id, modus, oeffnen(id), schliessen(), setModus('fenster' | 'panel') } */
export function useHandbuch() {
  return useContext(HandbuchContext)
}

function modusLaden() {
  try {
    return localStorage.getItem(MODUS_SCHLUESSEL) === 'panel' ? 'panel' : 'fenster'
  } catch {
    return 'fenster'
  }
}
