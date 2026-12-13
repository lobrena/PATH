import { useState } from 'react'
import Card from '../components/Card.jsx'
import TextInput from '../components/TextInput.jsx'
import TextArea from '../components/TextArea.jsx'
import ChoiceChips from '../components/ChoiceChips.jsx'

// Inhalt von Schritt 1: Stammdaten
export default function Stammdaten() {
    // ---------- Teil 1: React merkt sich die Werte ----------
    // Praktikant:in
    const [vorname, setVorname] = useState('')
    const [nachname, setNachname] = useState('')
    const [kennzahl, setKennzahl] = useState('')
    const [befunddatum, setBefunddatum] = useState('')

    // Patient:in
    const [setting, setSetting] = useState('')
    const [alter, setAlter] = useState('')
    const [geschlecht, setGeschlecht] = useState('')
    const [diagnose, setDiagnose] = useState('')
    const [anordnung, setAnordnung] = useState('')
    const [medikamente, setMedikamente] = useState('')
    const [zusatzinfo, setZusatzinfo] = useState('')

    // ---------- Teil 2: Felder anzeigen ----------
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