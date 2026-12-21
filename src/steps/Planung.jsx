/**
 * Planung.jsx – Schritt 3: Planung der Untersuchung
 * =====================================================================
 *
 * 2.1 Hypothesen je Kategorie, 2.2 Belastbarkeit,
 * 2.3 geplante Untersuchungen zur Überprüfung der Hypothesen.
 *
 * GESPEICHERT (state/DokuContext.jsx, Namen wie in export/inhalt.js)
 *   'planung.hypothese.<id>'     → Text je Kategorie aus data/hypothesen.js (2.1)
 *   'planung.belastbarkeit'      → Text (2.2)
 *   'planung.untersuchung.<id>'  → Text je Kategorie aus UNTERSUCHUNGEN unten (2.3)
 *
 * HINWEIS
 *   2.1: eine Hypothese pro Zeile schreiben – in 4.1 (steps/Diagnose.jsx)
 *   wird jede Zeile einzeln geladen und bewertet.
 *
 * KATEGORIEN ÄNDERN
 *   2.1 → data/hypothesen.js (gilt auch für 4.1 und die PDF)
 *   2.3 → Liste UNTERSUCHUNGEN unten und dieselbe Liste in export/inhalt.js
 */

import { useFeld } from '../state/DokuContext.jsx'
import Card from '../components/Card.jsx'
import TextArea from '../components/TextArea.jsx'
import TextFeld from '../components/TextFeld.jsx'
import { HYPOTHESEN } from '../data/hypothesen.js'

/**
 * Kategorien von 2.3 wie im Formular.
 * id: Teil des Speicher-Namens – nur a–z, keine Umlaute, nachträglich nicht ändern.
 * Gleiche ids wie in HYPOTHESEN (z. B. 'aktivitaet') sind kein Problem,
 * weil der Speicher-Name mit 'planung.untersuchung.' beginnt.
 */
const UNTERSUCHUNGEN = [
    { id: 'inspektion', titel: 'Inspektion' },
    { id: 'palpation', titel: 'Palpation' },
    { id: 'strukturfunktion', titel: 'Untersuchung von Strukturen, Funktionen' },
    { id: 'aktivitaet', titel: 'Untersuchung von Aktivität und Partizipation (Bewegungsanalysen)' },
]

export default function Planung() {
    const [belastbarkeit, setBelastbarkeit] = useFeld('planung.belastbarkeit')

    return (
        <div className="card-stack">
            <Card
                title="2.1 Hypothesen"
                info='Sei ehrlich: Hast du diesen Punkt wirklich verstanden oder solltest du an dieser Stelle nochmals das Skript zur Hand nehmen?'
                handbuch="planung.hypothesen">
                <div className="form-stack">
                    {HYPOTHESEN.map((h) => (
                        <TextFeld
                            key={h.id}
                            speicher={`planung.hypothese.${h.id}`}
                            titel={h.titel}
                            info={h.info} // Pinguin nur, wenn in data/hypothesen.js ein info steht
                            zeilen={1}
                        />
                    ))}
                </div>
            </Card>

            <Card
                title="2.2 Belastbarkeit"
                subtitle="in Bezug auf die durchzuführenden Untersuchungen"
                handbuch="planung.belastbarkeit"
            >
                <TextArea label="" value={belastbarkeit} onChange={setBelastbarkeit} rows={2} autoGrow />
            </Card>

            <Card
                title="2.3 Planung der physischen Untersuchung"
                subtitle="Untersuchungen / Messungen / Assessments zur Verifizierung der Hypothesen"
                handbuch="planung.messungen"
            >
                <div className="form-stack">
                    {UNTERSUCHUNGEN.map((u) => (
                        <TextFeld key={u.id} speicher={`planung.untersuchung.${u.id}`} titel={u.titel} zeilen={1} />
                    ))}
                </div>
            </Card>
        </div>
    )
}
