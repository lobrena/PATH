/**
 * Untersuchung.jsx – Schritt 4: Überprüfung der Hypothesen durch die physische Untersuchung / Messung
 * =====================================================================
 *
 * 3.1 Inspektion & Palpation (mit Haltungs-Grafik), 3.2 Aktivität und
 * Partizipation, 3.3 Struktur und Funktion. Nach jedem Teil folgt eine
 * Hypothesenevaluierung (Felder mit ➜).
 *
 * GESPEICHERT (state/DokuContext.jsx, Namen wie in export/inhalt.js)
 *   3.1 'untersuchung.groesse' / 'gewicht'   → Zahl als Text
 *       'untersuchung.ernaehrung'            → 'untergewichtig' | 'normalgewichtig' | 'übergewichtig'
 *       'untersuchung.inspektion' / 'palpation' / 'hypothesenInspektion' → Text
 *       'untersuchung.haltung'               → gezeichnete Striche (siehe components/HaltungsGrafik.jsx)
 *   3.2 'untersuchung.bewegungsanalyse' / 'hypothesenBewegung'           → Text
 *   3.3 'untersuchung.strukturFunktion' / 'assessments' / 'hypothesenFunktion' → Text
 *
 * Alle Namen beginnen mit 'untersuchung.' – daran erkennt die Seitenleiste,
 * ob dieser Schritt schon bearbeitet wurde (data/schrittStatus.js).
 */

import { useFeld } from '../state/DokuContext.jsx'
import Card from '../components/Card.jsx'
import TextFeld from '../components/TextFeld.jsx'
import TextInput from '../components/TextInput.jsx'
import ChoiceChips from '../components/ChoiceChips.jsx'
import HaltungsGrafik from '../components/HaltungsGrafik.jsx'

/** Einschätzung des Ernährungszustandes – laut Handbuch statt Größe/Gewicht möglich */
const ERNAEHRUNG = ['untergewichtig', 'normalgewichtig', 'übergewichtig']

export default function Untersuchung() {
    // Felder, die keine Textfelder sind; alle Textfelder speichern sich über TextFeld selbst
    const [groesse, setGroesse] = useFeld('untersuchung.groesse')
    const [gewicht, setGewicht] = useFeld('untersuchung.gewicht')
    const [ernaehrung, setErnaehrung] = useFeld('untersuchung.ernaehrung')
    const [haltung, setHaltung] = useFeld('untersuchung.haltung', [])

    return (
        <div className="card-stack">
            {/* ---------- 3.1 ---------- */}
            <Card
                title="3.1 Inspektion & Palpation"
                info="Größe und Gewicht nur angeben, wenn sie für die Problematik relevant sind. Statt Messwerten reicht auch die Einschätzung des Ernährungszustandes."
                handbuch="untersuchung.inspektion"
            >
                <div className="form-stack">
                    <div className="field-row">
                        <TextInput label="Größe (cm)" type="number" value={groesse} onChange={setGroesse} />
                        <TextInput label="Gewicht (kg)" type="number" value={gewicht} onChange={setGewicht} />
                    </div>

                    <ChoiceChips
                        label="oder Ernährungszustand (Einschätzung)"
                        options={ERNAEHRUNG}
                        value={ernaehrung}
                        onChange={setErnaehrung}
                    />

                    <TextFeld
                        speicher="untersuchung.inspektion"
                        titel="Auffälligkeiten der lokalen Inspektion"
                        platzhalter="z. B. Schwellung re. Knie ventral, Narbe st. p. K-TEP reizlos"
                    />

                    <HaltungsGrafik value={haltung} onChange={setHaltung} />

                    <TextFeld
                        speicher="untersuchung.palpation"
                        titel="Palpation"
                        platzhalter="z. B. Druckdolenz re. Leiste, Temperatur re. Knie erhöht"
                    />

                    <TextFeld
                        pfeil
                        speicher="untersuchung.hypothesenInspektion"
                        titel="inkl. Hypothesenevaluierung nach der Inspektion / Palpation"
                        platzhalter="Welche Hypothesen werden bestätigt, welche verworfen?"
                    />
                </div>
            </Card>

            {/* ---------- 3.2 ---------- */}
            <Card title="3.2 Aktivität und Partizipation" handbuch="untersuchung.aktivitaet">
                <div className="form-stack">
                    <TextFeld
                        speicher="untersuchung.bewegungsanalyse"
                        titel="Untersuchung von Aktivität und Partizipation (Bewegungsanalyse)"
                        platzhalter="z. B. Gang: Hinken re., Standphase re. verkürzt"
                    />

                    <TextFeld
                        pfeil
                        speicher="untersuchung.hypothesenBewegung"
                        titel="inkl. Hypothesenevaluierung nach der Bewegungsanalyse"
                        platzhalter="Welche Hypothesen werden bestätigt, welche verworfen?"
                    />
                </div>
            </Card>

            {/* ---------- 3.3 ---------- */}
            <Card title="3.3 Struktur und Funktion" handbuch="untersuchung.funktion">
                <div className="form-stack">
                    <TextFeld
                        speicher="untersuchung.strukturFunktion"
                        titel="Untersuchung von Struktur und Funktion"
                        platzhalter="z. B. Hüfte re. Flex. aktiv 90°, passiv 100° mit Schmerz NRS 4/10*"
                    />

                    <TextFeld
                        speicher="untersuchung.assessments"
                        titel="Assessments und Zusatzuntersuchungen"
                        platzhalter="z. B. Timed Up and Go 14 s*"
                    />

                    <TextFeld
                        pfeil
                        speicher="untersuchung.hypothesenFunktion"
                        titel="inkl. Hypothesenevaluierung nach der Funktionsuntersuchung, Assessments und Zusatzuntersuchungen"
                        platzhalter="Welche Hypothesen werden bestätigt, welche verworfen?"
                    />
                </div>

            </Card>

            {/* Hinweis unter 3.3 (Styles: .hinweisbox in Card.css) */}
            <div className="hinweisbox">
                <strong className="hinweisbox__label">Hinweis:</strong>
                <div>
                    <p>
                        Bei umfangreichen Assessments wird im PT Prozessdokument die Gesamtpunktezahl vermerkt und das
                        Testprotokoll zusätzlich abgelegt!
                    </p>
                    <p>
                        Relevante Untersuchungsergebnisse von anderen Gesundheitsberufen, die den Clinical Reasoning Prozess
                        unterstützen und/oder wichtig für die Darstellung des Krankheitsverlaufs sind, werden auch in diesem
                        Bereich dokumentiert!
                    </p>
                    <p>
                        <strong>Hypothesen(re)evaluierung nach den einzelnen Untersuchungsschritten:</strong>
                    </p>
                    <ul>
                        <li>Welche auffälligen Befunde wurden gefunden?</li>
                        <li>Welche Hinweise und Überlegungen gibt es für einen dahinterliegenden Pathomechanismus?</li>
                        <li>Wie ist der Zusammenhang mit dem (Haupt)-problem zu erklären?</li>
                        <li>Welche Beobachtungen bestätigen bzw. verwerfen die primär erstellten Hypothesen?</li>
                        <li>
                            Kommen neue Hypothesen dazu? Diese werden nach erfolgter Bestätigung in der zweiten Aufstellung der
                            Hypothesen eingetragen.
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    )
}
