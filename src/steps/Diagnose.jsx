/**
 * Diagnose.jsx – Schritt 5: Diagnose & Behandlung
 * =====================================================================
 *
 * 4.1 Hypothesenevaluierung: Hypothesen aus 2.1 laden und bewerten
 *     (bestätigt / verworfen / nicht überprüft / neu) – Änderungen hier
 *     verändern 2.1 nicht.
 * 4.2 Physiotherapeutische Diagnose
 * 4.3 Zielvereinbarung und Behandlungsplanung (Tabelle)
 *
 * GESPEICHERT (state/DokuContext.jsx, Namen wie in export/inhalt.js)
 *   'diagnose.hypothesen'          → Liste (siehe components/HypothesenListe.jsx)
 *   'diagnose.diagnose'            → Text (4.2)
 *   'diagnose.ziele' / 'teilziele' / 'ressourcen' / 'prognose' → Text (4.3)
 *   'diagnose.behandlungsplanung'  → Zeilen { teilziel, massnahmen, retest }
 *   Liest außerdem (nur lesen): 'planung.hypothese.<id>' aus 2.1
 *
 * LADEN AUS 2.1
 *   Regeln in data/hypothesenLaden.js. Der ⟳-Knopf sitzt im Kopf der Karte
 *   (Card-Prop „aktionen“) und wird grün, sobald alles geladen ist.
 */

import { useDaten, useFeld } from '../state/DokuContext.jsx'
import Card from '../components/Card.jsx'
import TextFeld from '../components/TextFeld.jsx'
import Tabelle from '../components/Tabelle.jsx'
import HypothesenListe from '../components/HypothesenListe.jsx'
import { HYPOTHESEN } from '../data/hypothesen.js'
import { hypothesenLaden, istAktuell } from '../data/hypothesenLaden.js'

/** Spalten der Tabelle „Behandlungsplanung“ (4.3) */
const BEHANDLUNGSPLANUNG = [
    { id: 'teilziel', titel: 'Teilziel', breite: '1fr', platzhalter: 'z. B. 1 Stockwerk Stiegensteigen ohne Pause in 4 Wochen' },
    { id: 'massnahmen', titel: 'geplante Maßnahmen', breite: '1fr', platzhalter: 'z. B. Kräftigung Hüftextensoren, Stiegentraining' },
    { id: 'retest', titel: 'Retest-Parameter', breite: '1fr', platzhalter: 'z. B. NRS beim Stiegensteigen*' },
]

export default function Diagnose() {
    const daten = useDaten()
    const [evaluierung, setEvaluierung] = useFeld('diagnose.hypothesen', [])
    const [behandlungsplanung, setBehandlungsplanung] = useFeld('diagnose.behandlungsplanung', [])

    // Texte aus 2.1 je Kategorie, z. B. { quelle: 'Hüftgelenk re.\nLWS', schmerz: '…' }
    const ausPlanung = Object.fromEntries(
        HYPOTHESEN.map((h) => [h.id, daten[`planung.hypothese.${h.id}`] ?? '']),
    )

    // ⟳ lädt alle Kategorien aus 2.1; grün = alles geladen, lila = 2.1 wurde (wieder) geändert
    const aktuell = istAktuell(evaluierung, HYPOTHESEN, ausPlanung)
    const ladenKnopf = (
        <button
            type="button"
            className={`hyp__laden-alle${aktuell ? ' is-aktuell' : ''}`}
            title={aktuell ? 'Alle Hypothesen aus 2.1 sind geladen' : 'Hypothesen aus 2.1 laden'}
            aria-label={aktuell ? 'Alle Hypothesen aus 2.1 sind geladen' : 'Hypothesen aus 2.1 laden'}
            onClick={() => setEvaluierung(hypothesenLaden(evaluierung, HYPOTHESEN, ausPlanung))}
        >
            {/* currentColor → Pfeil hat die Farbe des Knopfs */}
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M20 12a8 8 0 1 1-2.34-5.66" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" />
                <path d="M20.5 3.5v5h-5" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
        </button>
    )

    return (
        <div className="card-stack">
            {/* ---------- 4.1 ---------- */}
            <Card
                title="4.1 Hypothesenevaluierung"
                subtitle="Hypothesen aus 2.1 nach der Untersuchung bewerten und ergänzen"
                info="Mit ⟳ werden die Hypothesen aus 2.1 geladen (grün = alles geladen). Änderungen hier verändern 2.1 nicht. Wurde 2.1 geändert: bei der Kategorie „neu laden“."
                handbuch="diagnose.hypothesen"
                aktionen={ladenKnopf}
            >
                <HypothesenListe
                    kategorien={HYPOTHESEN}
                    quelle={ausPlanung}
                    value={evaluierung}
                    onChange={setEvaluierung}
                />
            </Card>

            {/* ---------- 4.2 ---------- */}
            <Card
                title="4.2 Physiotherapeutische Diagnose"
                info='Sie wird in ganzen Sätzen formuliert!'
                  handbuch="diagnose.diagnose">
                <TextFeld speicher="diagnose.diagnose" zeilen={3} />
            </Card>

            {/* Hinweis unter 4.2 (Styles: .hinweisbox in Card.css) */}
            <p className="hinweisbox">
                <strong className="hinweisbox__label">Hinweis:</strong>
                Die PT-Diagnose soll nicht alle auffälligen Untersuchungsergebnisse oder geplanten Maßnahmen enthalten!
                Ebenso wenig soll die Beschreibung des Aktivitätsniveaus eine Wiederholung der Bewegungsanalyse darstellen.
                Sollten Sie aber wesentliche, eventuell auf Kontraindikationen hinweisende, Befundungsparameter im Text der
                PT-Diagnose dokumentieren wollen (z.B.: NRS 9/10), so ist das möglich.
            </p>

            {/* ---------- 4.3 ---------- */}
            <Card title="4.3 Zielvereinbarung" handbuch="diagnose.ziele">
                <div className="form-stack">
                    <TextFeld speicher="diagnose.ziele" titel="…auf Aktivitäts- und/oder Partizipationsebene" fett />
                    <TextFeld
                        speicher="diagnose.teilziele"
                        titel="Teilziele"
                        fett
                        hinweis="(auf Aktivitäts-, Struktur- und Funktionsebene) – SMART"
                    />
                    <TextFeld
                        speicher="diagnose.ressourcen"
                        titel="Ressourcen"
                        fett
                        hinweis="(Welche Ressourcen hat der:die Patient:in, um die Ziele zu erreichen?)"
                    />
                    <TextFeld
                        speicher="diagnose.prognose"
                        titel="Prognose"
                        fett
                        hinweis="(kritisches Einschätzen der Zielerreichbarkeit)"
                    />

                    {/* eine Zeile pro Teilziel */}
                    <h3 className="tabelle-titel">Behandlungsplanung</h3>
                    <Tabelle
                        label="Behandlungsplanung"
                        spalten={BEHANDLUNGSPLANUNG}
                        value={behandlungsplanung}
                        onChange={setBehandlungsplanung}
                        startZeilen={5}
                        untereinanderAmHandy
                    />
                </div>
            </Card>
        </div>
    )
}
