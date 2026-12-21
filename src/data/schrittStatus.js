/**
 * schrittStatus.js – Status eines Schritts: offen / in Bearbeitung / abgeschlossen
 * =====================================================================
 *
 * ZWECK
 *   Bestimmt für die Seitenleiste, wie weit ein Schritt ist:
 *
 *   abgeschlossen  → die Studierenden haben am Ende des Schritts
 *                    „Schritt abgeschlossen“ angehakt (Selbsteinschätzung)
 *   bearbeitung    → mindestens ein Feld des Schritts ist ausgefüllt,
 *                    aber noch nicht als abgeschlossen angehakt
 *   offen          → noch nichts eingetragen
 *
 * WOHER DIE DATEN KOMMEN (gemeinsamer Speicher, siehe state/DokuContext.jsx)
 *   'abgeschlossen.<slug>'   → true/false, der Haken am Ende des Schritts
 *   '<speicher>.…'           → alle Felder des Schritts. <speicher> ist der
 *                              Anfang ihrer Namen, z. B. 'anamnese' für
 *                              'anamnese.geschichte'. Steht in data/steps.js
 *                              als „speicher“ (fehlt er, wird der slug verwendet).
 *
 * VERWENDET IN
 *   - components/Sidebar.jsx
 */

/** Name, unter dem der Haken „Schritt abgeschlossen“ gespeichert wird */
export const abschlussName = (step) => `abgeschlossen.${step.slug}`

/**
 * @param {{slug: string, speicher?: string}} step  ein Eintrag aus data/steps.js
 * @param {Object} daten  alle Daten aus dem gemeinsamen Speicher (useDaten())
 * @returns {'abgeschlossen' | 'bearbeitung' | 'offen'}
 */
export function schrittStatus(step, daten) {
  if (daten[abschlussName(step)] === true) return 'abgeschlossen'

  const anfang = `${step.speicher ?? step.slug}.`
  const bearbeitet = Object.entries(daten).some(([name, wert]) => name.startsWith(anfang) && hatInhalt(wert))
  return bearbeitet ? 'bearbeitung' : 'offen'
}

/**
 * Ist in einem Wert wirklich etwas eingetragen?
 * Leere Texte, leere Listen und Tabellenzeilen, die nur eine id haben,
 * zählen nicht – sonst wäre ein Schritt schon „in Bearbeitung“, nur weil
 * man in ein Feld geklickt und es wieder geleert hat.
 */
function hatInhalt(wert) {
  if (wert == null) return false
  if (typeof wert === 'string') return wert.trim() !== ''
  if (Array.isArray(wert)) return wert.some(hatInhalt)
  if (typeof wert === 'object') {
    return Object.entries(wert).some(([name, w]) => name !== 'id' && hatInhalt(w))
  }
  return true // Zahlen, true/false
}
