/**
 * Verlauf.jsx – Schritt 6: Behandlung & Therapieverlauf
 * =====================================================================
 *
 * 5. Dokumentation des Therapieverlaufs – eine Tabellenzeile pro Therapieeinheit.
 *
 * GESPEICHERT (state/DokuContext.jsx, Namen wie in export/inhalt.js)
 *   'verlauf.einheiten' → Zeilen { datum, einheit, behandlung } (siehe components/Tabelle.jsx)
 *   Spalten ändern: Liste EINHEITEN unten und die Spalten in export/inhalt.js
 */

import { useFeld } from '../state/DokuContext.jsx'
import Card from '../components/Card.jsx'
import Tabelle from '../components/Tabelle.jsx'

/** Spalten der Verlaufs-Tabelle, wie im Formular */
const EINHEITEN = [
    { id: 'datum', titel: 'Datum', breite: '110px', platzhalter: 'z. B. 12.01.' },
    {
        id: 'einheit',
        titel: 'Hypothese(n) / Therapieeinheit',
        breite: '1.4fr',
        platzhalter: 'z. B. 1. TE – Quelle: Hüftgelenk re.',
    },
    {
        id: 'behandlung',
        titel: 'Behandlung und Therapieverlauf inkl. Retest-Ergebnis',
        breite: '1fr',
        platzhalter: 'z. B. Mobilisation Hüfte; Retest: NRS Stiege 3/10 → 2/10*',
    },
]

export default function Verlauf() {
    const [einheiten, setEinheiten] = useFeld('verlauf.einheiten', [])

    return (
        <div className="card-stack">
            <Card
                title="5. Behandlung und Therapieverlauf"
                subtitle="Dokumentation des Therapieverlaufs"
                handbuch="verlauf.einheiten"
            >
                <Tabelle
                    label="Dokumentation des Therapieverlaufs"
                    spalten={EINHEITEN}
                    value={einheiten}
                    onChange={setEinheiten}
                    startZeilen={7}
                    neuLabel="+ Therapieeinheit hinzufügen"
                    untereinanderAmHandy
                />
            </Card>
        </div>
    )
}
