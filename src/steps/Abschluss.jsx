/**
 * Abschluss.jsx – Schritt 8: Abschluss & Export
 * =====================================================================
 *
 * ZWECK
 *   - Übersicht: welche Schritte sind abgeschlossen, welche noch offen?
 *   - Export: PDF und/oder XML auswählen und mit einem Knopf speichern.
 *
 * DIE BEIDEN DATEIEN
 *   PDF  → zum Abgeben und Drucken. Enthält zusätzlich die XML als Anhang
 *          (siehe export/pdfExport.js) und kann darüber wieder geladen werden.
 *   XML  → alle Eingaben, zum Weiterarbeiten in PATH (Startseite →
 *          „Dokumentation fortsetzen“). Sicherste Kopie: Programme, die
 *          eine PDF neu speichern, können den Anhang entfernen.
 *   Beide entstehen nur im Browser – nichts wird an einen Server geschickt.
 *
 * VERWENDET IN
 *   - pages/StepPage.jsx (STEP_CONTENT → abschluss)
 *
 * TECHNISCHER HINWEIS
 *   Der PDF-Code (pdf-lib, Schriften, Body-Chart-Zeichnung) ist groß.
 *   Er wird deshalb erst beim Klick auf „Exportieren“ geladen
 *   (import(...) in exportieren()), damit die Website schnell startet.
 *
 * Styles: Abschluss.css
 */

import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useDaten } from '../state/DokuContext.jsx'
import Card from '../components/Card.jsx'
import { STEPS } from '../data/steps.js'
import { schrittStatus } from '../data/schrittStatus.js'
import { alsXml } from '../export/xmlExport.js'
import { herunterladen, dateiBasisname } from '../export/herunterladen.js'
import './Abschluss.css'

/** Text zu jedem Status (siehe data/schrittStatus.js) */
const STATUS_TEXT = { abgeschlossen: 'abgeschlossen', bearbeitung: 'in Bearbeitung', offen: 'offen' }

export default function Abschluss() {
  const daten = useDaten()
  const [mitPdf, setMitPdf] = useState(true)
  const [mitXml, setMitXml] = useState(true)
  const [laeuft, setLaeuft] = useState(false) // Export gerade in Arbeit
  const [meldung, setMeldung] = useState(null) // { art: 'ok' | 'fehler', text }

  // alle Schritte außer diesem (Abschluss & Export) mit ihrem Status
  const schritte = STEPS.filter((s) => s.slug !== 'abschluss').map((s) => ({ ...s, status: schrittStatus(s, daten) }))
  const nichtFertig = schritte.filter((s) => s.status !== 'abgeschlossen').length

  /** Gewählte Dateien erstellen und herunterladen */
  async function exportieren() {
    setLaeuft(true)
    setMeldung(null)
    const name = dateiBasisname(daten['stammdaten.kennzahl'])
    try {
      if (mitPdf) {
        const { pdfErstellen } = await import('../export/pdfExport.js') // erst jetzt laden
        herunterladen(await pdfErstellen(daten), `${name}.pdf`, 'application/pdf')
      }
      if (mitXml) {
        // kurze Pause, sonst bricht der Browser den ersten Download ab, wenn sofort der zweite startet
        if (mitPdf) await new Promise((fertig) => setTimeout(fertig, 1000))
        herunterladen(alsXml(daten), `${name}.xml`, 'application/xml')
      }
      const dateien = [mitPdf && 'PDF', mitXml && 'XML'].filter(Boolean).join(' und ')
      setMeldung({ art: 'ok', text: `${dateien} gespeichert – du findest sie in deinem Download-Ordner.` })
    } catch (fehler) {
      console.error(fehler)
      setMeldung({ art: 'fehler', text: 'Der Export hat nicht funktioniert. Bitte versuche es noch einmal.' })
    } finally {
      setLaeuft(false)
    }
  }

  return (
    <div className="card-stack">
      {/* ---------- Übersicht ---------- */}
      <Card title="Übersicht" subtitle="Stand deiner Dokumentation">
        <ul className="abschluss__liste">
          {schritte.map((s) => (
            <li key={s.slug} className="abschluss__schritt">
              <Link to={`/schritt/${s.slug}`}>{s.title}</Link>
              <span className={`abschluss__status abschluss__status--${s.status}`}>{STATUS_TEXT[s.status]}</span>
            </li>
          ))}
        </ul>
        {nichtFertig > 0 && (
          <p className="abschluss__hinweis">
            {nichtFertig === 1 ? '1 Schritt ist' : `${nichtFertig} Schritte sind`} noch nicht als abgeschlossen
            markiert. Du kannst trotzdem exportieren.
          </p>
        )}
      </Card>

      {/* ---------- Export ---------- */}
      <Card title="Export" subtitle="Wähle aus, was gespeichert werden soll">
        <div className="abschluss__optionen">
          <label className={`abschluss__option${mitPdf ? ' is-gewaehlt' : ''}`}>
            <input type="checkbox" checked={mitPdf} onChange={(e) => setMitPdf(e.target.checked)} />
            <span>
              <strong>PDF</strong>
              <span className="abschluss__beschreibung">
                Zum Abgeben und Drucken. Enthält alle Eingaben als Anhang und kann wieder geladen werden, solange
                sie nicht nachträglich bearbeitet wurde.
              </span>
            </span>
          </label>

          <label className={`abschluss__option${mitXml ? ' is-gewaehlt' : ''}`}>
            <input type="checkbox" checked={mitXml} onChange={(e) => setMitXml(e.target.checked)} />
            <span>
              <strong>XML</strong>
              <span className="abschluss__beschreibung">
                Zum Weiterarbeiten in PATH („Dokumentation fortsetzen“ auf der Startseite). Sicherste Kopie, bitte
                aufbewahren.
              </span>
            </span>
          </label>
        </div>

        <div className="abschluss__aktion">
          <button
            type="button"
            className="abschluss__knopf"
            onClick={exportieren}
            disabled={laeuft || (!mitPdf && !mitXml)}
          >
            {laeuft ? 'Wird erstellt …' : 'Exportieren'}
          </button>
          {!mitPdf && !mitXml && <span className="abschluss__klein">Bitte mindestens eine Datei auswählen.</span>}
        </div>

        {/* Rückmeldung nach dem Export (role="status" → wird von Screenreadern vorgelesen) */}
        <p role="status" className={`abschluss__meldung${meldung ? ` abschluss__meldung--${meldung.art}` : ''}`}>
          {meldung?.text}
        </p>
      </Card>
    </div>
  )
}
