/**
 * Evaluierung.jsx – Schritt 7: Evaluierung & Endbefund
 * =====================================================================
 *
 * 6. Überprüfung der Hypothesen und Zielerreichung, Therapieausblick.
 *
 * GESPEICHERT (state/DokuContext.jsx, Namen wie in export/inhalt.js)
 *   'evaluierung.ueberpruefung' → Text
 *   'evaluierung.ausblick'      → Text
 */

import Card from '../components/Card.jsx'
import TextFeld from '../components/TextFeld.jsx'

export default function Evaluierung() {
    return (
        <div className="card-stack">
            <Card title="6. Evaluierung und Endbefund" handbuch="evaluierung.endbefund">
                <div className="form-stack">
                    <TextFeld
                        speicher="evaluierung.ueberpruefung"
                        titel="Überprüfung der Hypothesen und Zielerreichung"
                        fett
                        zeilen={4}
                    />
                    <TextFeld speicher="evaluierung.ausblick" titel="Therapieausblick" fett zeilen={3} />
                </div>
            </Card>
        </div>
    )
}
