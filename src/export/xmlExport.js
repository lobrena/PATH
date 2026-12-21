/**
 * xmlExport.js – alle Daten als XML-Datei (und wieder zurück)
 * =====================================================================
 *
 * ZWECK
 *   Die XML enthält ALLE Eingaben aus dem gemeinsamen Speicher
 *   (state/DokuContext.jsx), damit die Dokumentation später wieder in
 *   PATH geladen und weiterbearbeitet werden kann. Sie wird als eigene
 *   Datei gespeichert UND in die PDF eingebettet (siehe pdfExport.js).
 *
 * AUFBAU DER XML
 *   <?xml version="1.0" encoding="UTF-8"?>
 *   <path-dokumentation version="1" erstellt="2026-12-20T15:30:00.000Z">
 *     <feld name="anamnese.geschichte" typ="text">Seit 3 Wochen …</feld>
 *     <feld name="diagnose.hypothesen" typ="json">[{"id":"…","text":"…"}]</feld>
 *   </path-dokumentation>
 *
 *   typ="text" → normaler Text
 *   typ="json" → Listen und Objekte (Tabellen, Body Chart …) als JSON
 *
 * EINLESEN (ausXml)
 *   Eine hochgeladene Datei kann beschädigt oder verändert sein. Deshalb:
 *   - falsche Wurzel / falsche Version / kaputtes JSON → Fehler, nichts wird geladen
 *   - unbekannte Feldnamen (nicht 'stammdaten.…', 'anamnese.…' usw.) → ignoriert
 *   Die Werte werden nur angezeigt, nie als Code ausgeführt.
 *
 * VERWENDET IN
 *   - steps/Abschluss.jsx (Export)
 *   - export/dateiLaden.js (Dokumentation fortsetzen aus Datei)
 */

import { STEPS } from '../data/steps.js'

/** Version des Formats – erhöhen, wenn sich der Aufbau ändert */
export const XML_VERSION = '1'

/**
 * Alle Daten → XML-Text.
 * @param {Object} daten  alle Daten aus dem gemeinsamen Speicher (useDaten())
 * @returns {string}
 */
export function alsXml(daten) {
  const zeilen = Object.keys(daten)
    .sort() // feste Reihenfolge, damit gleiche Daten gleiche Dateien ergeben
    .filter((name) => daten[name] != null)
    .map((name) => {
      const wert = daten[name]
      const istText = typeof wert === 'string'
      const inhalt = istText ? wert : JSON.stringify(wert)
      return `  <feld name="${maskieren(name)}" typ="${istText ? 'text' : 'json'}">${maskieren(inhalt)}</feld>`
    })

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    `<path-dokumentation version="${XML_VERSION}" erstellt="${new Date().toISOString()}">`,
    ...zeilen,
    '</path-dokumentation>',
    '',
  ].join('\n')
}

/**
 * XML-Text → Daten (Gegenstück zu alsXml).
 * @param {string} text  Inhalt einer XML-Datei aus alsXml()
 * @returns {Object} Daten für den gemeinsamen Speicher
 * @throws {Error} mit verständlicher Meldung, wenn die Datei nicht passt
 */
export function ausXml(text) {
  const doc = new DOMParser().parseFromString(text, 'application/xml')
  const wurzel = doc.documentElement
  if (doc.querySelector('parsererror') || wurzel?.nodeName !== 'path-dokumentation') {
    throw new Error('Diese Datei ist keine PATH-Dokumentation.')
  }
  if (wurzel.getAttribute('version') !== XML_VERSION) {
    throw new Error('Diese Datei stammt aus einer anderen PATH-Version und kann nicht geladen werden.')
  }

  const daten = {}
  for (const feld of wurzel.querySelectorAll('feld')) {
    const name = feld.getAttribute('name') ?? ''
    if (!erlaubterName(name)) continue

    const inhalt = feld.textContent
    if (feld.getAttribute('typ') === 'json') {
      try {
        daten[name] = JSON.parse(inhalt)
      } catch {
        throw new Error('Die Datei ist beschädigt und kann nicht geladen werden.')
      }
    } else {
      daten[name] = inhalt
    }
  }

  if (Object.keys(daten).length === 0) {
    throw new Error('Die Datei enthält keine Eingaben.')
  }
  return daten
}

/** Feldnamen beginnen immer mit einem Schritt ('anamnese.…') oder 'abgeschlossen.…' */
const ERLAUBTE_ANFAENGE = [...STEPS.map((s) => `${s.speicher ?? s.slug}.`), 'abgeschlossen.']

function erlaubterName(name) {
  return ERLAUBTE_ANFAENGE.some((anfang) => name.startsWith(anfang) && name.length > anfang.length)
}

/** Zeichen, die in XML eine Sonderbedeutung haben, ersetzen */
function maskieren(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}
