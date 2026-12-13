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
 *   - components/BodyChart.jsx → FARBEN, farbWert
 *   - steps/Anamnese.jsx       → symptomListe (für die VAS/NRS-Skala)
 */

/**
 * Die 5 Farben, die man in der Body Chart für Symptome wählen kann.
 * id   = wird gespeichert (nicht ändern, sonst passen gespeicherte Daten nicht mehr)
 * name = wird angezeigt
 * wert = Farbe auf dem Bildschirm (darf geändert werden)
 */
export const FARBEN = [
  { id: 'gelb', name: 'Gelb', wert: '#F4B400' },
  { id: 'blau', name: 'Blau', wert: '#4A86E8' },
  { id: 'rot', name: 'Rot', wert: '#D93B3B' },
  { id: 'lila', name: 'Lila', wert: '#8E44AD' },
  { id: 'tuerkis', name: 'Türkis', wert: '#12A4A0' },
]

/** Farb-id → Farbwert. Unbekannte id → Grau. */
export const farbWert = (id) => FARBEN.find((f) => f.id === id)?.wert ?? '#A69FAF'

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
