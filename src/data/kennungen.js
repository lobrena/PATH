/**
 * kennungen.js – laufende Kennungen wie A1, A2, P1 für Tabellenzeilen
 * =====================================================================
 *
 * ZWECK
 *   In 1.6 wählen die Studierenden pro Zeile „A“ (Aktivität) oder
 *   „P“ (Partizipation). Daraus wird automatisch durchnummeriert:
 *   erste A-Zeile = A1, zweite A-Zeile = A2, erste P-Zeile = P1 …
 *   Die Kennung wird NICHT gespeichert, sondern immer neu berechnet –
 *   so stimmt sie auch nach dem Löschen oder Umsortieren von Zeilen.
 *
 * VERWENDET IN
 *   - components/Tabelle.jsx  (Kennung im gewählten Knopf anzeigen)
 *   - steps/Anamnese.jsx      (Kreise der NRS Aktivität)
 *   - export/pdfExport.js     (Kennung in Tabelle und Skala der PDF)
 */

/**
 * @param {Object[]} zeilen    Tabellenzeilen ({ id, <spalte>: 'A' | 'P' | '' , … })
 * @param {string}   spalteId  Spalte mit der Auswahl, z. B. 'art'
 * @returns {Object} Zeilen-id → Kennung, z. B. { 'a1b2…': 'A1', 'c3d4…': 'P1' }
 *
 * Beispiel: kennungen([{id:'x', art:'A'}, {id:'y', art:'A'}], 'art') → { x: 'A1', y: 'A2' }
 */
export function kennungen(zeilen, spalteId) {
  const zaehler = {}
  const ergebnis = {}
  for (const z of Array.isArray(zeilen) ? zeilen : []) {
    const wert = z[spalteId]
    if (!wert) continue
    zaehler[wert] = (zaehler[wert] ?? 0) + 1
    ergebnis[z.id] = `${wert}${zaehler[wert]}`
  }
  return ergebnis
}

/**
 * Einträge für eine NRS-Skala (components/VasNrs.jsx) aus den Tabellenzeilen.
 * Gespeichert wird der Wert unter der Zeilen-id (schluessel), angezeigt wird die Kennung.
 * So bleibt ein Wert bei „seiner“ Zeile, auch wenn sich die Nummer ändert.
 *
 * @returns {{ schluessel: string, nummer: string, farbe: null }[]}  nur Zeilen mit A oder P
 */
export function nrsListe(zeilen, spalteId) {
  const k = kennungen(zeilen, spalteId)
  return (Array.isArray(zeilen) ? zeilen : [])
    .filter((z) => k[z.id])
    .map((z) => ({ schluessel: z.id, nummer: k[z.id], farbe: null }))
}
