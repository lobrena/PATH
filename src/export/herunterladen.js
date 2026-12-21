/**
 * herunterladen.js – eine Datei im Browser herunterladen
 * =====================================================================
 *
 * Erzeugt aus Daten eine Datei und startet den Download, ohne Server:
 * Die Datei entsteht nur im Browser (Blob) und wird direkt gespeichert.
 *
 * VERWENDET IN
 *   - steps/Abschluss.jsx
 */

/**
 * @param {BlobPart} inhalt   Text oder Bytes (z. B. Uint8Array aus pdf-lib)
 * @param {string}   dateiname  z. B. 'PATH_Dokumentation_2026-12-20.pdf'
 * @param {string}   typ        MIME-Typ, z. B. 'application/pdf'
 */
export function herunterladen(inhalt, dateiname, typ) {
  const blob = new Blob([inhalt], { type: typ })
  const url = URL.createObjectURL(blob)

  // unsichtbaren Link erzeugen, anklicken, wieder entfernen
  const link = document.createElement('a')
  link.href = url
  link.download = dateiname
  document.body.appendChild(link)
  link.click()
  link.remove()

  // Speicher wieder freigeben (kurz warten, damit der Download sicher startet)
  setTimeout(() => URL.revokeObjectURL(url), 60000)
}

/**
 * Dateiname ohne Sonderzeichen, z. B. 'PATH_01642677_2026-12-20'
 * @param {string} kennzahl  Studierendenkennzahl (darf leer sein)
 */
export function dateiBasisname(kennzahl) {
  const datum = new Date().toISOString().slice(0, 10)
  const teil = (kennzahl || 'Dokumentation').replace(/[^A-Za-z0-9_-]/g, '')
  return `PATH_${teil || 'Dokumentation'}_${datum}`
}
