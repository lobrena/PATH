/**
 * hypothesen.js – die Hypothesen-Kategorien
 * =====================================================================
 *
 * ZWECK
 *   Die Kategorien aus dem Formular, an einer Stelle für alle Schritte:
 *   in 2.1 werden die Hypothesen geschrieben, in 4.1 evaluiert.
 *
 * VERWENDET IN
 *   - steps/Planung.jsx  → 2.1 Hypothesen (ein Textfeld pro Kategorie)
 *   - steps/Diagnose.jsx → 4.1 Hypothesenevaluierung
 *
 * FELDER
 *   id    = Teil des Speicher-Namens, z. B. 'planung.hypothese.quelle'
 *           (nur a–z, keine Umlaute, nicht nachträglich ändern)
 *   titel = wird angezeigt
 *   info  = (optional) Text für den Info-Pinguin neben der Kategorie in 2.1;
 *           ohne info kein Pinguin
 *
 * BEISPIEL
 *   { id: 'quelle', titel: 'Quelle der Symptome', info: 'Welche Struktur verursacht …?' },
 */

export const HYPOTHESEN = [
  { id: 'aktivitaet', titel: 'Fähigkeiten & Einschränkungen in Aktivität und Partizipation', info:'Welche Einschränkungen und Restriktionen auf Ebene der Aktivitäten und Partizipation liegen vor? Bedenke in der Neurologie: Es gibt 3 Funktionsbereiche!' },
  { id: 'quelle', titel: 'Quelle der Symptome', info:'Welche Strukturen können am Problem beteiligt sein?' },
  { id: 'pathologie', titel: 'Pathologie', info:'Welche Pathologie liegt den Einschränkungen in Struktur und Funktion zugrunde? Welche Art von Gewebemechanismus ist am Wirken (z. B.: Wundheilung)? ' },
  { id: 'schmerz', titel: 'Schmerz'},
  { id: 'strukturfunktion', titel: 'Einschränkungen in Struktur und Funktion', info:'Welche Symptome imponieren? (z.B.: Motorische Kontrolle, Parese, Sensibilitäts-, Koordinationsstörung, Spastik, Ventilationsstörung, Durchblutungsstörung, Bewegungseinschränkung,…) Welche Dysfunktion liegt vor? '  },
  { id: 'beitragend', titel: 'Beitragende Faktoren', info:'Welche physischen und psychosozialen Faktoren begünstigen das Hauptproblem oder tragen zur längeren Aufrechterhaltung desselben bei?' },
  { id: 'psychosozial', titel: 'Psycho-sozialer Status', info:'Bedenke welche psychosozialen Förderfaktoren oder Barrieren gibt es.' },
  { id: 'vorsicht', titel: 'Vorsicht / Kontraindikationen / Red Flags', info:'Vergiss auf keinen Fall Faktoren, die die Untersuchung oder Behandlung limitieren, zu berücksichtigen! (z.B. etwaige Zusatzerkrankungen, ärztliche Vorgaben, allgemeinen Gesundheitszustand, Medikamente)' },
  { id: 'prognose', titel: 'Prognose', info:'Welche Förderfaktoren bzw. Barrieren lassen sich erheben,  auf die Therapie und Rehabilitation Einfluss nehmen können (es soll bzw. kann hier keine Prognose der Erkrankung per se gestellt werden)!' },
  { id: 'management', titel: 'Management', info:'In diesem Punkt sollt du neben den klassischen Punkten wie Hilfsmittel und Therapieinterventionen auch größer denken: z.B.: interdisziplinärer Ansatz, Priorisierung, Therapiesetting, usw.' },
]
