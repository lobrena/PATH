/**
 * DokuContext.jsx – gemeinsamer Speicher für die ganze Dokumentation
 * =====================================================================
 *
 * ZWECK
 *   Alle Schritte lesen und schreiben ihre Felder hier. Dadurch bleiben
 *   Eingaben erhalten, wenn man zwischen den Schritten wechselt.
 *
 * ZWISCHENSPEICHERN IM BROWSER
 *   Jede Änderung wird sofort im Browser gespeichert (localStorage).
 *   Nach dem Neuladen der Seite oder einem Neustart des Browsers ist
 *   alles wieder da. Die Daten verlassen den Computer dabei NICHT –
 *   sie liegen nur in diesem Browser auf diesem Gerät.
 *   Mit allesLoeschen() (siehe useAllesLoeschen) werden sie entfernt,
 *   mit datenErsetzen() (siehe useDatenErsetzen) durch eine geladene Datei ersetzt.
 *
 * DATENFORMAT
 *   Ein einfaches Objekt „Name → Wert“, z. B.
 *     { 'stammdaten.alter': '67', 'anamnese.bodyChart': { elemente: [...], texte: {...} } }
 *
 * VERWENDET IN
 *   - main.jsx (DokuProvider um die ganze App)
 *   - allen Schritten (useFeld), Seitenleiste und Export (useDaten)
 *   - Startseite (useAllesLoeschen) und components/FortsetzenDialog.jsx (useDatenErsetzen)
 */

import { createContext, useContext, useEffect, useState } from 'react'

/** Unter diesem Namen liegen die Daten im Browser-Speicher */
const SPEICHER_SCHLUESSEL = 'path.dokumentation'

const DokuContext = createContext(null)

/** Umschließt die App (in main.jsx) und hält alle Daten */
export function DokuProvider({ children }) {
  // Startwert: was beim letzten Mal gespeichert wurde (oder leer)
  const [daten, setDaten] = useState(laden)

  // bei jeder Änderung sofort speichern
  useEffect(() => {
    speichern(daten)
  }, [daten])

  /** Alle Eingaben löschen – im Speicher UND im Browser (z. B. für „Neue Dokumentation“) */
  function allesLoeschen() {
    setDaten({})
    try {
      localStorage.removeItem(SPEICHER_SCHLUESSEL)
    } catch {
      // Browser erlaubt keinen Zugriff – dann gibt es auch nichts zu löschen
    }
  }

  /** Alle Eingaben durch andere ersetzen (z. B. aus einer hochgeladenen XML/PDF) */
  function datenErsetzen(neu) {
    setDaten(neu)
  }

  return (
    <DokuContext.Provider value={{ daten, setDaten, allesLoeschen, datenErsetzen }}>{children}</DokuContext.Provider>
  )
}

/*
  Ein Feld aus dem gemeinsamen Speicher – funktioniert wie useState:
    const [vorname, setVorname] = useFeld('stammdaten.vorname')
  start = Startwert, solange noch nichts eingetragen ist ('' für Text, [] für Listen)
*/
export function useFeld(name, start = '') {
  const { daten, setDaten } = useContext(DokuContext)
  const wert = daten[name] ?? start
  const setWert = (neu) => setDaten((alt) => ({ ...alt, [name]: neu }))
  return [wert, setWert]
}

/*
  Alle Daten lesen (nur lesen!) – z. B. wenn ein Schritt die Werte eines
  anderen Schritts braucht (4.1 liest die Hypothesen aus 2.1) oder für den Export.
*/
export function useDaten() {
  return useContext(DokuContext).daten
}

/*
  Funktion zum Löschen aller Eingaben, z. B. für einen Knopf „Neue Dokumentation“:
    const allesLoeschen = useAllesLoeschen()
*/
export function useAllesLoeschen() {
  return useContext(DokuContext).allesLoeschen
}

/*
  Funktion zum Ersetzen aller Eingaben, z. B. nach dem Laden einer Datei:
    const datenErsetzen = useDatenErsetzen()
    datenErsetzen(ausXml(text))
*/
export function useDatenErsetzen() {
  return useContext(DokuContext).datenErsetzen
}

// ---------- Browser-Speicher ----------
// In try/catch, weil manche Browser (z. B. im privaten Modus) den Zugriff
// verbieten oder der Speicher voll sein kann. Die App funktioniert dann
// trotzdem – nur ohne Zwischenspeichern.

/** Gespeicherte Daten lesen; bei Problemen leer starten */
function laden() {
  try {
    const text = localStorage.getItem(SPEICHER_SCHLUESSEL)
    return text ? JSON.parse(text) : {}
  } catch {
    return {}
  }
}

/** Daten speichern */
function speichern(daten) {
  try {
    localStorage.setItem(SPEICHER_SCHLUESSEL, JSON.stringify(daten))
  } catch {
    // Speichern nicht möglich – Eingaben bleiben bis zum Schließen der Seite erhalten
  }
}
