/**
 * Anamnese.jsx – Schritt 2: Anamnese
 * =====================================================================
 *
 * 1.1–1.8 des Formulars: subjektives Problem und Ziel, Geschichte,
 * Body Chart mit VAS/NRS, Sozialanamnese mit Kontextfaktoren,
 * Aktivität/Partizipation, verdeckte Inspektion, spezielle Fragen.
 *
 * GESPEICHERT (state/DokuContext.jsx, Namen wie in export/inhalt.js)
 *   'anamnese.hauptproblem' / 'ziel' / 'geschichte'     → Text (1.1–1.3)
 *   'anamnese.bodyChart'      → { elemente, texte }      (siehe components/BodyChart.jsx)
 *   'anamnese.vasNrs'         → { max: {1: 9}, aktuell: {1: 2} } (siehe components/VasNrs.jsx)
 *   'anamnese.sozialanamnese'                            → Text (1.5)
 *   'anamnese.kontextPerson' / 'kontextUmwelt'           → Zeilen { wertung: '+'|'−', faktor }
 *   'anamnese.aktivitaeten'   → Zeilen { art: 'A'|'P', aktivitaet, kontext } (1.6)
 *   'anamnese.nrsAktivitaet'  → { max: {<zeilen-id>: 6}, aktuell: {…} } – NRS zu 1.6,
 *                               Kreise heißen A1, P1 … (data/kennungen.js)
 *   'anamnese.inspektion' / 'spezielleFragen'            → Text (1.7, 1.8)
 *
 * NEUES FELD HINZUFÜGEN
 *   useFeld('anamnese.<name>') + Feld anzeigen, dann in export/inhalt.js
 *   eintragen, damit es auch in der PDF erscheint.
 */

import { useFeld } from '../state/DokuContext.jsx'
import Card from '../components/Card.jsx'
import TextArea from '../components/TextArea.jsx'
import BodyChart from '../components/BodyChart.jsx'
import Tabelle from '../components/Tabelle.jsx'
import VasNrs from '../components/VasNrs.jsx'
import { symptomListe } from '../data/symptome.js'
import { nrsListe } from '../data/kennungen.js'

// Beispiele aus dem Handbuch für den Info-Pinguin der Kontextfaktoren: [Zeichen, Text]
const BEISPIELE_PERSON = [
    ['+', 'Freude am Leben, an Familie und Beruf, positive Einstellung zum Leben'],
    ['+', 'positives Gesundheitsverhalten (Nichtraucher, körperlich aktiv)'],
    ['+', 'positive Lebenserfahrungen des Patienten/der Patientin'],
    ['−', 'Adipositas'],
    ['−', 'mangelnde Krankheitseinsicht'],
    ['−', 'zusätzliche neuropsychologische Defizite wie z. B.: Neglect, Aphasie, Dyspraxie'],
    ['−', 'schlechte Erfahrungen mit PT'],
]

const BEISPIELE_UMWELT = [
    ['+', 'Unterstützung durch Arbeitskolleg:innen, Familie, Freunde, Health-Professionals …'],
    ['+', 'gute Versorgung mit Hilfsmitteln'],
    ['+', 'adaptierte Wohnverhältnisse'],
    ['−', 'entlegene Wohnverhältnisse'],
    ['−', 'keine öffentliche Verkehrsanbindung'],
    ['−', 'kein Lift (Wohnung im 3. Stockwerk), Treppe (3 Stufen im Eingangsbereich) ohne Handlauf, Handlauf im Haus nur auf einer Seite (hinauf-links)'],
    ['−', 'Verlust des Arbeitsplatzes, Probleme am Arbeitsplatz'],
]

// Beispiel-Liste in der Info-Blase (Styles: .beispiele in components/Tabelle.css)
function Beispiele({ liste }) {
    return (
        <>
            <strong>Beispiele:</strong>
            <span className="beispiele">
                {liste.map(([zeichen, text]) => (
                    // display: contents → die beiden Spans liegen direkt im Raster von .beispiele
                    <span key={text} style={{ display: 'contents' }}>
                        <span className={zeichen === '+' ? 'beispiele__plus' : 'beispiele__minus'}>{zeichen}:</span>
                        <span>{text}</span>
                    </span>
                ))}
            </span>
        </>
    )
}

// Spalten der Kontextfaktoren-Tabellen (1.5): + / − und der Faktor selbst
// Aufbau einer Spalte: siehe components/Tabelle.jsx
const KONTEXT_PERSON = [
    { id: 'wertung', titel: '+ / −', typ: 'wertung', breite: '84px' },
    {
        id: 'faktor',
        titel: 'Personenbezogene Kontextfaktoren',
        hinweis: 'Förderfaktoren (+) / Barrieren (−)',
        platzhalter: 'z. B. motiviert, Angst vor Stürzen …',
        info: <Beispiele liste={BEISPIELE_PERSON} />,
    },
]

const KONTEXT_UMWELT = [
    { id: 'wertung', titel: '+ / −', typ: 'wertung', breite: '84px' },
    {
        id: 'faktor',
        titel: 'Umweltbezogene Kontextfaktoren',
        hinweis: 'Förderfaktoren (+) / Barrieren (−)',
        platzhalter: 'z. B. Lift im Haus, 3. Stock ohne Lift …',
        info: <Beispiele liste={BEISPIELE_UMWELT} />,
    },
]

// Spalten der Aktivitäts-Tabelle (1.6)
const AKTIVITAETEN = [
    {
        id: 'art',
        titel: 'A / P',
        typ: 'auswahl',
        // A1, A2 … P1 laut Handbuch; die Nummer wird berechnet (data/kennungen.js)
        optionen: [
            { wert: 'A', titel: 'Aktivität' },
            { wert: 'P', titel: 'Partizipation' },
        ],
        nummerieren: true,
        breite: '104px',
    },
    { id: 'aktivitaet', titel: 'Aktivität / Partizipation', breite: '1fr', platzhalter: 'z. B. Einkaufen' },
    {
        id: 'kontext',
        titel: 'Kontext',
        hinweis: '(Wie viel Hilfe wobei? Wer? Wie?)',
        breite: '2fr',
        platzhalter: 'z. B. nur mit Rollator, Tochter trägt die Einkäufe',
    },
]

export default function Anamnese() {
    const [hauptproblem, setHauptproblem] = useFeld('anamnese.hauptproblem')
    const [ziel, setZiel] = useFeld('anamnese.ziel')
    const [geschichte, setGeschichte] = useFeld('anamnese.geschichte')
    const [bodyChart, setBodyChart] = useFeld('anamnese.bodyChart', [])
    const [vasNrs, setVasNrs] = useFeld('anamnese.vasNrs', {})
    const [sozialanamnese, setSozialanamnese] = useFeld('anamnese.sozialanamnese')
    const [kontextPerson, setKontextPerson] = useFeld('anamnese.kontextPerson', [])
    const [kontextUmwelt, setKontextUmwelt] = useFeld('anamnese.kontextUmwelt', [])
    const [aktivitaeten, setAktivitaeten] = useFeld('anamnese.aktivitaeten', [])
    const [nrsAktivitaet, setNrsAktivitaet] = useFeld('anamnese.nrsAktivitaet', {})
    const [inspektion, setInspektion] = useFeld('anamnese.inspektion')
    const [spezielleFragen, setSpezielleFragen] = useFeld('anamnese.spezielleFragen')

    return (
        <div className="card-stack">
            <Card
                title="1.1 - 1.2 Subjektives Hauptproblem & Subjektives Ziel"
                handbuch="anamnese.hauptproblemziel"
            >
                <div className="field-row">
                    <TextArea
                        label="1.1 Subjektives Hauptproblem"
                        placeholder="In den Worten der Patientin, z. B. „Ich kann nicht länger als 10 Minuten gehen.“"
                        value={hauptproblem}
                        onChange={setHauptproblem}
                        rows={3}
                        autoGrow
                    />
                    <TextArea
                        label="1.2 Subjektives Ziel"
                        placeholder="In den Worten der Patientin, z. B. „Ich möchte wieder mit dem Hund spazieren gehen.“"
                        value={ziel}
                        onChange={setZiel}
                        rows={3}
                        autoGrow
                    />
                </div>
            </Card>

            <Card
                title="1.3 Geschichte der Zeichen und Symptome"
                info="Es lassen sich Hypothesen zu „Pathologie“, „Quelle der Symptome“, „Einschränkungen in Struktur und Funktion“, „psychosozialer Status“ und evtl. auch schon zu „Management“ ableiten."
                handbuch="anamnese.geschichte"
            >
                <TextArea label="" value={geschichte} onChange={setGeschichte} rows={4} autoGrow />
            </Card>

            <Card
                title="1.4 Zeichen und Symptome auf ICF-Ebene Struktur – Body Chart"
                info="Es lassen sich daraus Hypothesen in den Gruppen „Quelle der Symptome“, „Schmerz“, „beitragende Faktoren“ und „Einschränkungen in Struktur und Funktion“ ableiten."
                handbuch="anamnese.bodychart"
            >
                <BodyChart value={bodyChart} onChange={setBodyChart} />
            </Card>

            {/* Symptom-Nummern und Farben kommen aus der Body Chart */}
            <Card title="VAS/NRS" handbuch="anamnese.vasnrs">
                <VasNrs symptome={symptomListe(bodyChart)} value={vasNrs} onChange={setVasNrs} />
            </Card>

            <Card title="1.5 Sozialanamnese" handbuch="anamnese.sozialanamnese">
                <div className="form-stack">
                    <TextArea label="" value={sozialanamnese} onChange={setSozialanamnese} rows={2} autoGrow />

                    {/* zwei Tabellen nebeneinander, wenn genug Platz ist – sonst untereinander */}
                    <div className="tabellen-paar">
                        <Tabelle
                            label="Personenbezogene Kontextfaktoren"
                            spalten={KONTEXT_PERSON}
                            value={kontextPerson}
                            onChange={setKontextPerson}
                            startZeilen={3}
                            neuLabel="+ Faktor hinzufügen"
                        />
                        <Tabelle
                            label="Umweltbezogene Kontextfaktoren"
                            spalten={KONTEXT_UMWELT}
                            value={kontextUmwelt}
                            onChange={setKontextUmwelt}
                            startZeilen={3}
                            neuLabel="+ Faktor hinzufügen"
                        />
                    </div>
                </div>
            </Card>

            <Card
                title="1.6 Zeichen und Symptome auf ICF-Ebene Aktivität/Partizipation"
                handbuch="anamnese.aktivitaet"
            >
                <div className="form-stack">
                    <Tabelle
                        label="Aktivität / Partizipation"
                        spalten={AKTIVITAETEN}
                        value={aktivitaeten}
                        onChange={setAktivitaeten}
                        startZeilen={5}
                        untereinanderAmHandy
                    />
                </div>
            </Card>
            {/* Kreise A1, P1 … kommen aus der Spalte A / P der Tabelle in 1.6 */}
            <Card
                title="NRS Aktivität / Partizipation"
                handbuch="anamnese.nrsAktivitaet"
            >
                <VasNrs
                    symptome={nrsListe(aktivitaeten, 'art')}
                    value={nrsAktivitaet}
                    onChange={setNrsAktivitaet}
                    bezeichnung="Aktivität"
                    leerHinweis="Zuerst in der Tabelle A oder P wählen – die Kennungen (A1, P1 …) erscheinen dann hier."
                />
            </Card>

            <Card
                title="1.7 Verdeckte Inspektion"
                info="Aus der verdeckten Inspektion lassen sich Hypothesen für die Gruppen „Fähigkeiten und Einschränkungen in Aktivität & Partizipation“, „Einschränkungen in Struktur und Funktion“, „Schmerz“, „beitragende Faktoren“ & „Vorsicht/ Kontraindikationen/ red flags“ sammeln."
                handbuch="anamnese.inspektion"
            >
                <TextArea label="" value={inspektion} onChange={setInspektion} rows={4} autoGrow />
            </Card>

            <Card
                title="1.8 Spezielle Fragen"
                info="Nimm diesen Punkt ernst! Gibt es Hinweise zu Vorsicht/Kontraindikationen/Red Flags?"
                handbuch="anamnese.spezielleFragen"
            >
                <TextArea label="" value={spezielleFragen} onChange={setSpezielleFragen} rows={4} autoGrow />
            </Card>

            {/* Hinweis unter 1.8 (Styles: .hinweisbox in Card.css) */}
            <p className="hinweisbox">
                <strong className="hinweisbox__label">Hinweis:</strong>
                Auch zu einem späteren Zeitpunkt im Rahmen der Behandlung können weitere anamnestische Informationen
                erhoben werden. Diese werden dann tagesaktuell in der Dokumentation dokumentiert.
            </p>
        </div>
    )
}
