/**
 * FortsetzenDialog.jsx – „Dokumentation fortsetzen“ auf der Startseite
 * =====================================================================
 *
 * Zwei Wege:
 *   Im Browser gespeichert → nur sichtbar, wenn es gespeicherte Eingaben gibt
 *   Aus Datei laden        → XML oder PDF aus dem PATH-Export (export/dateiLaden.js);
 *                            ersetzt die Eingaben im Browser (nach Rückfrage)
 * Danach geht es zum ersten Schritt, der noch nicht abgeschlossen ist.
 *
 * VERWENDUNG
 *   <FortsetzenDialog offen={offen} onSchliessen={() => setOffen(false)} />
 *
 * TECHNISCHE HINWEISE
 *   - Natives <dialog> mit showModal(): Esc schließt, Fokus bleibt im Dialog.
 *   - Das Datei-Feld ist versteckt und wird über den Knopf geöffnet.
 *
 * Styles: FortsetzenDialog.css
 */

import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from './Button.jsx'
import { useDaten, useDatenErsetzen } from '../state/DokuContext.jsx'
import { STEPS } from '../data/steps.js'
import { schrittStatus } from '../data/schrittStatus.js'
import { datenAusDatei } from '../export/dateiLaden.js'
import './FortsetzenDialog.css'

/** Erster Schritt, der noch nicht abgeschlossen ist; sonst Abschluss */
function naechsterSchritt(daten) {
  return STEPS.find((s) => !s.ohneHaken && schrittStatus(s, daten) !== 'abgeschlossen') ?? STEPS[STEPS.length - 1]
}

/**
 * @param {Object}   props
 * @param {boolean}  props.offen         Dialog anzeigen?
 * @param {Function} props.onSchliessen  wird beim Schließen aufgerufen (Abbrechen, Esc, Klick daneben)
 */
export default function FortsetzenDialog({ offen, onSchliessen }) {
  const navigate = useNavigate()
  const daten = useDaten()
  const datenErsetzen = useDatenErsetzen()
  const dialogRef = useRef(null)
  const dateiRef = useRef(null)
  const [laedt, setLaedt] = useState(false)
  const [fehler, setFehler] = useState('')

  const hatDaten = Object.keys(daten).length > 0

  // offen-Prop mit dem nativen Dialog abgleichen
  useEffect(() => {
    const dialog = dialogRef.current
    if (offen && !dialog.open) {
      setFehler('')
      dialog.showModal()
    }
    if (!offen && dialog.open) dialog.close()
  }, [offen])

  function ausBrowser() {
    navigate(`/schritt/${naechsterSchritt(daten).slug}`)
  }

  async function dateiGewaehlt(e) {
    const datei = e.target.files?.[0]
    e.target.value = '' // damit dieselbe Datei nochmal gewählt werden kann
    if (!datei) return

    setFehler('')
    setLaedt(true)
    try {
      const neu = await datenAusDatei(datei)
      if (hatDaten && !window.confirm('Die im Browser gespeicherten Eingaben werden durch die Datei ersetzt. Fortfahren?')) {
        return
      }
      datenErsetzen(neu)
      navigate(`/schritt/${naechsterSchritt(neu).slug}`)
    } catch (err) {
      console.error(err)
      // eigene Meldungen aus dateiLaden/xmlExport anzeigen, sonst eine allgemeine
      setFehler(err instanceof Error && err.message ? err.message : 'Die Datei konnte nicht geladen werden.')
    } finally {
      setLaedt(false)
    }
  }

  return (
    <dialog
      ref={dialogRef}
      className="fortsetzen"
      aria-labelledby="fortsetzen-titel"
      onClose={onSchliessen}
      // Klick auf den abgedunkelten Hintergrund schließt
      onClick={(e) => e.target === dialogRef.current && onSchliessen()}
    >
      <h2 id="fortsetzen-titel" className="fortsetzen__titel">
        Dokumentation fortsetzen
      </h2>

      <div className="fortsetzen__optionen">
        {hatDaten && (
          <button type="button" className="fortsetzen__option" onClick={ausBrowser}>
            <strong>Browser Storage</strong>
            <span>weiter bei: {naechsterSchritt(daten).title}</span>
          </button>
        )}

        <button type="button" className="fortsetzen__option" onClick={() => dateiRef.current.click()} disabled={laedt}>
          <strong>{laedt ? 'Datei wird gelesen …' : 'Datei hochladen'}</strong>
          <span>XML- oder PDF-Datei aus dem PATH-Export</span>
        </button>

        <input
          ref={dateiRef}
          type="file"
          accept=".xml,.pdf,application/xml,text/xml,application/pdf"
          hidden
          onChange={dateiGewaehlt}
        />
      </div>

      {fehler && (
        <p role="alert" className="fortsetzen__fehler">
          {fehler}
        </p>
      )}

      <div className="fortsetzen__fuss">
        <Button variant="secondary" onClick={onSchliessen}>
          Abbrechen
        </Button>
      </div>
    </dialog>
  )
}
