/**
 * pdfLesen.js – die eingebettete XML aus einer PATH-PDF holen
 * =====================================================================
 *
 * ZWECK
 *   pdfExport.js hängt beim Export die XML als Datei „PATH-Daten.xml“ an
 *   die PDF an (doc.attach). Hier wird dieser Anhang wieder gesucht und
 *   als Text zurückgegeben.
 *
 * TECHNISCHE HINWEISE
 *   - Anhänge liegen in der PDF unter Catalog → Names → EmbeddedFiles,
 *     einem „Name Tree“ (Liste [Name, Datei, Name, Datei …], evtl. in Kids
 *     verschachtelt). pdf-lib hat zum Lesen keine fertige Funktion, daher
 *     der direkte Zugriff auf diese Objekte.
 *   - Programme wie Vorschau (macOS) entfernen Anhänge beim Neuspeichern
 *     manchmal. Dann gibt die Funktion null zurück.
 *   - Wird nur bei Bedarf geladen (import() in dateiLaden.js).
 */

import { PDFDocument, PDFName, PDFDict, PDFArray, PDFRawStream, decodePDFRawStream } from 'pdf-lib'

/** Name des Anhangs, siehe pdfExport.js */
const ANHANG_NAME = 'PATH-Daten.xml'

/**
 * @param {ArrayBuffer} bytes  Inhalt der PDF-Datei
 * @returns {Promise<string|null>} XML-Text oder null, wenn kein Anhang da ist
 * @throws {Error} wenn die Datei gar keine lesbare PDF ist
 */
export async function xmlAusPdf(bytes) {
  let doc
  try {
    doc = await PDFDocument.load(bytes, { ignoreEncryption: true, updateMetadata: false })
  } catch {
    throw new Error('Die PDF kann nicht gelesen werden.')
  }

  const names = doc.catalog.lookupMaybe(PDFName.of('Names'), PDFDict)
  const eingebettet = names?.lookupMaybe(PDFName.of('EmbeddedFiles'), PDFDict)
  if (!eingebettet) return null

  const anhaenge = []
  anhaengeSammeln(eingebettet, anhaenge)

  // bevorzugt unser Anhang, sonst irgendeine XML
  const treffer = anhaenge.find((a) => a.name === ANHANG_NAME) ?? anhaenge.find((a) => a.name.endsWith('.xml'))
  if (!treffer) return null

  const stream = treffer.dateiSpec.lookupMaybe(PDFName.of('EF'), PDFDict)?.lookupMaybe(PDFName.of('F'), PDFRawStream)
  if (!stream) return null

  return new TextDecoder('utf-8').decode(decodePDFRawStream(stream).decode())
}

/** Name Tree durchlaufen und alle Anhänge als { name, dateiSpec } sammeln */
function anhaengeSammeln(knoten, liste) {
  const paare = knoten.lookupMaybe(PDFName.of('Names'), PDFArray)
  if (paare) {
    for (let i = 0; i + 1 < paare.size(); i += 2) {
      const dateiSpec = paare.lookupMaybe(i + 1, PDFDict)
      if (dateiSpec) liste.push({ name: dateiName(dateiSpec, paare.lookup(i)), dateiSpec })
    }
  }
  const kinder = knoten.lookupMaybe(PDFName.of('Kids'), PDFArray)
  for (let i = 0; i < (kinder?.size() ?? 0); i++) {
    const kind = kinder.lookupMaybe(i, PDFDict)
    if (kind) anhaengeSammeln(kind, liste)
  }
}

/** Dateiname aus UF (Unicode) oder F, sonst der Schlüssel im Name Tree */
function dateiName(dateiSpec, schluessel) {
  const eintrag = dateiSpec.lookup(PDFName.of('UF')) ?? dateiSpec.lookup(PDFName.of('F')) ?? schluessel
  return typeof eintrag?.decodeText === 'function' ? eintrag.decodeText() : String(eintrag ?? '')
}
