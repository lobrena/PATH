/**
 * ExportButtons.jsx – Knöpfe „XML speichern“ und „Als PDF speichern“
 * =====================================================================
 *
 * ZWECK
 *   Lädt die Dokumentation als XML bzw. PDF herunter – dieselben Dateien
 *   wie im Schritt „Abschluss & Export“.
 *
 * VERWENDET IN
 *   - components/Topbar.jsx   (Laptop / Tablet: oben rechts)
 *   - components/Sidebar.jsx  (Handy: unten im Menü ☰)
 *
 * Keine eigenen Styles – die Anordnung bestimmt die Stelle, an der die
 * Knöpfe eingesetzt werden (Topbar.css bzw. Sidebar.css).
 */

import { useState } from 'react'
import Button from './Button.jsx'
import { useDaten } from '../state/DokuContext.jsx'
import { alsXml } from '../export/xmlExport.js'
import { herunterladen, dateiBasisname } from '../export/herunterladen.js'

/** @param {{ size?: 'sm' }} props  Größe der Knöpfe (wie bei Button.jsx) */
export default function ExportButtons({ size }) {
  const daten = useDaten()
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
    <>
      <Button variant="secondary" size={size} onClick={xmlSpeichern}>
        XML speichern
      </Button>
      <Button variant="primary" size={size} onClick={pdfSpeichern} disabled={pdfLaeuft}>
        {pdfLaeuft ? 'PDF wird erstellt …' : 'Als PDF speichern'}
      </Button>
    </>
  )
}
