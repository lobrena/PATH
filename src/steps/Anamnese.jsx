import { useFeld } from '../state/DokuContext.jsx'
import Card from '../components/Card.jsx'
import TextArea from '../components/TextArea.jsx'
import BodyChart from '../components/BodyChart.jsx'
import Tabelle from '../components/Tabelle.jsx'
import VasNrs from '../components/VasNrs.jsx'
import { symptomListe } from '../data/symptome.js'
import {useState} from "react";

// Beispiele aus dem Handbuch für den Info-Pinguin: [Zeichen, Text]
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

// Zeigt eine Beispiel-Liste in der Info-Blase an
function Beispiele({ liste }) {
    return (
        <>
            <strong>Beispiele:</strong>
            <span className="beispiele">
                {liste.map(([zeichen, text]) => (
                    <span key={text} style={{ display: 'contents' }}>
                        <span className={zeichen === '+' ? 'beispiele__plus' : 'beispiele__minus'}>{zeichen}:</span>
                        <span>{text}</span>
                    </span>
                ))}
            </span>
        </>
    )
}

// Spalten der Kontextfaktoren-Tabellen: + / − und der Faktor selbst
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

// Spalten der Aktivitäts-Tabelle
const AKTIVITAETEN = [
    { id: 'aktivitaet', titel: 'Aktivität / Partizipation', breite: '1fr', platzhalter: 'z. B. Einkaufen' },
    {
        id: 'kontext',
        titel: 'Kontext',
        hinweis: '(Wie viel Hilfe wobei? Wer? Wie?)',
        breite: '2fr',
        platzhalter: 'z. B. nur mit Rollator, Tochter trägt die Einkäufe',
    },
]

// Inhalt von Schritt 2: Anamnese
export default function Anamnese() {
    // Alle Felder im gemeinsamen Speicher: bleiben beim Schrittwechsel erhalten
    const [hauptproblem, setHauptproblem] = useFeld('anamnese.hauptproblem')
    const [ziel, setZiel] = useFeld('anamnese.ziel')
    const [geschichte, setGeschichte] = useFeld('anamnese.geschichte')
    const [bodyChart, setBodyChart] = useFeld('anamnese.bodyChart', [])
    const [vasNrs, setVasNrs] = useFeld('anamnese.vasNrs', {}) // { max: { 1: 9 }, aktuell: { 1: 2 } }
    const [sozialanamnese, setSozialanamnese] = useFeld('anamnese.sozialanamnese')
    const [kontextPerson, setKontextPerson] = useFeld('anamnese.kontextPerson', []) // Liste von Zeilen
    const [kontextUmwelt, setKontextUmwelt] = useFeld('anamnese.kontextUmwelt', [])
    const [aktivitaeten, setAktivitaeten] = useFeld('anamnese.aktivitaeten', [])
    const [inspektion, setInspektion] = useFeld('anamnese.inspektion', [])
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

            {/* Schmerzskalen – die Symptom-Nummern kommen aus der Body Chart */}
            <Card title="VAS/NRS" handbuch="anamnese.vasnrs">
                <VasNrs symptome={symptomListe(bodyChart)} value={vasNrs} onChange={setVasNrs} />
            </Card>

            <Card title="1.5 Sozialanamnese" handbuch="anamnese.sozialanamnese">
                <div className="form-stack">
                    <TextArea label="" value={sozialanamnese} onChange={setSozialanamnese} rows={2} autoGrow />

                    {/* zwei Tabellen nebeneinander, am Handy untereinander */}
                    <div className="field-row">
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
                <Tabelle
                    label="Aktivität / Partizipation"
                    spalten={AKTIVITAETEN}
                    value={aktivitaeten}
                    onChange={setAktivitaeten}
                    startZeilen={5}
                    untereinanderAmHandy
                />
            </Card>

            <Card
                title="1.7 Verdeckte Inspektion"
                info="Aus der verdeckten Inspektion lassen sich Hypothesen für die Gruppen „Fähigkeiten und
                Einschränkungen in Aktivität & Partizipation“, „Einschränkungen in Struktur und Funktion“,
                „Schmerz“, „beitragende Faktoren“ & „Vorsicht/ Kontraindikationen/ red flags“ sammeln."
                handbuch="anamnese.inspektion"
            >
                <TextArea label="" value={inspektion} onChange={setInspektion} rows={4} autoGrow />

            </Card>

            <Card
                title="1.8 Spezielle Fragen"
                info="Es lassen sich Hypothesen zur Gruppe „Vorsicht/Kontraindikationen/red flags“ ableiten."
                handbuch="anamnese.spezielleFragen"
            >
                <TextArea label="" value={spezielleFragen} onChange={setSpezielleFragen} rows={4} autoGrow />

            </Card>
        </div>
    )
}
