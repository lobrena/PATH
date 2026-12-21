/**
 * Stammdaten.jsx – Schritt 1: Stammdaten
 * =====================================================================
 *
 * Angaben zur:zum Praktikant:in und zur:zum Patient:in.
 * In der PDF stehen sie auf dem Deckblatt (links Praktikant:in, rechts Patient:in).
 *
 * DATENSCHUTZ
 *   Keine Namen, Geburtsdaten oder Adressen der Patient:innen – nur Alter
 *   und Geschlecht (Hinweis im Info-Pinguin der Karte).
 *
 * GESPEICHERT (state/DokuContext.jsx, Namen wie in export/inhalt.js)
 *   'stammdaten.vorname' / 'nachname' / 'kennzahl'
 *   'stammdaten.befunddatum'   → 'JJJJ-MM-TT' (aus dem Datumsfeld)
 *   'stammdaten.setting' / 'alter' / 'geschlecht' / 'diagnose'
 *   'stammdaten.anordnung' / 'medikamente' / 'zusatzinfo'
 *   'stammdaten.diagnose' wird auch als Titel in der Seitenleiste angezeigt.
 */

import { useFeld } from '../state/DokuContext.jsx'
import Card from '../components/Card.jsx'
import TextInput from '../components/TextInput.jsx'
import TextArea from '../components/TextArea.jsx'
import ChoiceChips from '../components/ChoiceChips.jsx'

export default function Stammdaten() {
    // Praktikant:in
    const [vorname, setVorname] = useFeld('stammdaten.vorname')
    const [nachname, setNachname] = useFeld('stammdaten.nachname')
    const [kennzahl, setKennzahl] = useFeld('stammdaten.kennzahl')
    const [befunddatum, setBefunddatum] = useFeld('stammdaten.befunddatum')

    // Patient:in
    const [setting, setSetting] = useFeld('stammdaten.setting')
    const [alter, setAlter] = useFeld('stammdaten.alter')
    const [geschlecht, setGeschlecht] = useFeld('stammdaten.geschlecht')
    const [diagnose, setDiagnose] = useFeld('stammdaten.diagnose')
    const [anordnung, setAnordnung] = useFeld('stammdaten.anordnung')
    const [medikamente, setMedikamente] = useFeld('stammdaten.medikamente')
    const [zusatzinfo, setZusatzinfo] = useFeld('stammdaten.zusatzinfo')

    return (
        <div className="card-stack">
            <Card title="Praktikant:in">
                <div className="form-stack">
                    <div className="field-row">
                        <TextInput label="Vorname" value={vorname} onChange={setVorname} />
                        <TextInput label="Nachname" value={nachname} onChange={setNachname} />
                    </div>
                    <TextInput label="Studierendenkennzahl" value={kennzahl} onChange={setKennzahl} />
                    <TextInput label="Datum der Befundaufnahme" type="date" value={befunddatum} onChange={setBefunddatum} />
                </div>
            </Card>

            <Card
                title="Patient:in"
                info="Bitte keine Namen, Geburtsdaten oder Adressen eintragen – Alter und Geschlecht reichen."
                handbuch="stammdaten.patient"
            >
                <div className="form-stack">
                    <ChoiceChips
                        label="Therapie-Setting"
                        options={['stationär', 'ambulant', 'Hausbesuch']}
                        value={setting}
                        onChange={setSetting}
                    />
                    <TextInput label="Alter" type="number" value={alter} onChange={setAlter} />
                    <ChoiceChips
                        label="Geschlecht"
                        options={['weiblich', 'männlich', 'divers']}
                        value={geschlecht}
                        onChange={setGeschlecht}
                    />
                    <TextArea label="Zuweisungsdiagnose" value={diagnose} onChange={setDiagnose} rows={1} autoGrow />
                    <TextArea label="Therapieanordnung" value={anordnung} onChange={setAnordnung} rows={1} autoGrow />
                    <TextArea label="Medikamente" value={medikamente} onChange={setMedikamente} rows={1} autoGrow />
                    <TextArea
                        label="Zusatzerkrankungen / Zusatzinfo"
                        value={zusatzinfo}
                        onChange={setZusatzinfo}
                        rows={1}
                        autoGrow
                    />
                </div>
            </Card>
        </div>
    )
}
