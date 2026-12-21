/**
 * symptome.js – gemeinsame Angaben zu den Symptomen der Body Chart
 * =====================================================================
 *
 * ZWECK
 *   Die Symptome (1, 2, 3 …) werden in der Body Chart angelegt, aber auch
 *   an anderen Stellen gebraucht, z. B. in der VAS/NRS-Skala.
 *   Damit Nummern und Farben überall gleich sind, stehen sie hier an einer Stelle.
 *
 * VERWENDET IN
 *   - components/BodyChart.jsx, components/HaltungsGrafik.jsx → FARBEN, farbWert
 *   - export/pdfExport.js → farbWert (Zeichnungen in der PDF)
 *   - steps/Anamnese.jsx       → symptomListe (für die VAS/NRS-Skala)
 */

/**
 * Die 8 Farben, die man in Body Chart (1.4) und Haltungs-Grafik (3.1) wählen kann.
 * Aus dem Moodboard, Reihenfolge wie dort; Grün = Grün aus dem PATH-Logo.
 * Die erste Farbe ist beim Zeichnen vorausgewählt.
 * id   = wird gespeichert (nicht ändern, sonst passen gespeicherte Daten nicht mehr)
 * name = wird angezeigt (Tooltip)
 * wert = Farbe auf dem Bildschirm und in der PDF (darf geändert werden)
 *
 * Im dunklen Modus bekommen die Zeichnungen eine feine helle Kontur, damit
 * auch Aubergine, Navy und Waldgrün sichtbar bleiben (styles/dunkelmodus.css).
 */
export const FARBEN = [
  { id: 'altrosa', name: 'Altrosa', wert: '#D48D8D' },
  { id: 'himbeere', name: 'Himbeere', wert: '#AD3867' },
  { id: 'mauve', name: 'Mauve', wert: '#BE96AE' },
  { id: 'aubergine', name: 'Aubergine', wert: '#462345' },
  { id: 'hellblau', name: 'Hellblau', wert: '#B4C5D7' },
  { id: 'navy', name: 'Navy', wert: '#1D2C49' },
  { id: 'gruen', name: 'Grün', wert: '#A3CF3E' },
  { id: 'waldgruen', name: 'Waldgrün', wert: '#315235' },
]

/**
 * Frühere Farb-ids → heutige. Dokumentationen, die vor der Farbänderung
 * gespeichert wurden, bekommen so automatisch die ähnlichste neue Farbe.
 */
const ALTE_IDS = {
  gelb: 'altrosa',
  rot: 'himbeere',
  blau: 'hellblau',
  magenta: 'mauve',
  lila: 'mauve',
  tuerkis: 'gruen',
}

/** Farb-id → Farbwert. Unbekannte id → Grau. */
export const farbWert = (id) => FARBEN.find((f) => f.id === (ALTE_IDS[id] ?? id))?.wert ?? '#A69FAF'

/**
 * Liefert alle Symptome aus den Daten der Body Chart, sortiert nach Nummer.
 *
 * Ein Symptom gibt es, wenn
 *   - ein eingezeichnetes Element diese Nummer hat, oder
 *   - in der Symptom-Liste ein Text zu dieser Nummer steht.
 * Die Farbe kommt vom ersten eingezeichneten Element mit dieser Nummer
 * (null, wenn nichts eingezeichnet ist, z. B. bei Atemnot).
 *
 * @param {{ elemente?: Object[], texte?: Object }} bodyChart  gespeicherter Wert der Body Chart
 * @returns {{ nummer: number, farbe: string|null }[]}
 *
 * Beispiel: symptomListe(bodyChart) → [{ nummer: 1, farbe: '#F4B400' }, { nummer: 2, farbe: '#4A86E8' }]
 */
export function symptomListe(bodyChart) {
  // ältere gespeicherte Daten waren eine Liste ([]) – dann gibt es noch keine Symptome
  const { elemente = [], texte = {} } = bodyChart && !Array.isArray(bodyChart) ? bodyChart : {}

  const nummern = [
    ...new Set([
      ...elemente.filter((el) => el.nummer != null).map((el) => el.nummer),
      ...Object.keys(texte).map(Number),
    ]),
  ].sort((a, b) => a - b)

  return nummern.map((nummer) => {
    const element = elemente.find((el) => el.nummer === nummer)
    return { nummer, farbe: element ? farbWert(element.farbe) : null }
  })
}
