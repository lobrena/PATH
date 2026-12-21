/**
 * dateiLaden.js – eine exportierte Datei wieder in PATH laden
 * =====================================================================
 *
 * ZWECK
 *   „Dokumentation fortsetzen“ aus einer Datei: liest die XML direkt oder
 *   holt sie aus dem Anhang einer PATH-PDF und liefert die Daten für den
 *   gemeinsamen Speicher. Die Datei wird nur im Browser gelesen, nichts
 *   wird an einen Server geschickt.
 *
 * FEHLER
 *   Passt die Datei nicht, wird ein Error mit einer Meldung für die
 *   Nutzer:innen geworfen (wird im Dialog angezeigt). Die gespeicherten
 *   Daten bleiben dann unverändert.
 *
 * VERWENDET IN
 *   - components/FortsetzenDialog.jsx
 */

import { ausXml } from './xmlExport.js'

/** Größer ist keine PATH-Datei (Schutz vor versehentlich gewählten Riesendateien) */
const MAX_GROESSE = 30 * 1024 * 1024

/**
 * @param {File} datei  vom Datei-Auswahlfeld
 * @returns {Promise<Object>} Daten für den gemeinsamen Speicher
 */
export async function datenAusDatei(datei) {
  if (datei.size > MAX_GROESSE) throw new Error('Die Datei ist zu groß für eine PATH-Dokumentation.')

  const name = datei.name.toLowerCase()

  if (name.endsWith('.xml')) {
    return ausXml(await datei.text())
  }

  if (name.endsWith('.pdf')) {
    // PDF-Code erst bei Bedarf laden (groß, siehe pdfLesen.js)
    const { xmlAusPdf } = await import('./pdfLesen.js')
    const xml = await xmlAusPdf(await datei.arrayBuffer())
    if (!xml) {
      throw new Error(
        'Diese PDF enthält keine PATH-Daten – vermutlich wurde sie nachträglich bearbeitet oder neu gespeichert. ' +
          'Bitte die XML-Datei oder die ursprüngliche PDF verwenden.',
      )
    }
    return ausXml(xml)
  }

  throw new Error('Bitte eine .xml- oder .pdf-Datei aus PATH wählen.')
}
