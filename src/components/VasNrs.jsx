/**
 * VasNrs.jsx – Schmerzskalen VAS/NRS (0–10)
 * =====================================================================
 *
 * ZWECK
 *   Zeigt eine Skala von 0 bis 10 pro Art (z. B. „max.“ und „aktuell“).
 *   Auf jeder Skala kann für jedes Symptom der Body Chart ein Wert gesetzt
 *   werden. Der Wert erscheint als Kreis mit der Symptom-Nummer in der
 *   Farbe des Symptoms – so wie im Handbuch: 0 |----②----①--| 10
 *
 * BEDIENUNG
 *   1. Oben ein Symptom wählen (①, ②, …)
 *   2. Auf die Skala klicken → Kreis wird gesetzt (nochmal klicken = verschieben)
 *   3. Kreis ziehen → Wert ändern
 *   4. Unter der Skala steht der Wert als Text, × löscht ihn
 *   Tastatur: Kreis anwählen (Tab), Pfeiltasten ±0,5, Entf löscht.
 *
 * VERWENDET IN
 *   - steps/Anamnese.jsx (Karte „VAS/NRS“ unter der Body Chart)
 *
 * DATENFORMAT (was gespeichert wird)
 *   Pro Art ein Objekt „Symptom-Nummer → Wert“:
 *     {
 *       max:     { 1: 9, 2: 3 },     ① max. 9/10, ② max. 3/10
 *       aktuell: { 1: 2 },           ① aktuell 2/10
 *     }
 *   Werte von 0 bis 10 in Schritten von 0,5 (siehe SCHRITT).
 *
 * AUFBAU DIESER DATEI
 *   1. Einstellungen (ARTEN, SCHRITT)
 *   2. VasNrs – die Komponente (export default)
 *   3. Hilfsfunktionen (Wert als Text, Kreise stapeln)
 *
 * TECHNISCHE HINWEISE
 *   - Die Skala ist normales HTML (kein SVG): die Kreise werden mit
 *     left: x % positioniert. So bleibt die Schrift am Handy gleich groß.
 *   - Ziehen funktioniert mit Pointer-Events (Maus, Finger und Stift).
 *   - Styles: VasNrs.css
 */

import { useRef, useState } from 'react'
import './VasNrs.css'

// ---------- 1. Einstellungen ----------

/**
 * Welche Skalen angezeigt werden, von oben nach unten.
 * Für eine zusätzliche Skala einfach eine Zeile ergänzen,
 * z. B. { id: 'min', titel: 'min.' }. Die id wird gespeichert – nicht nachträglich ändern.
 */
const ARTEN = [
  { id: 'max', titel: 'max.' },
  { id: 'aktuell', titel: 'aktuell' },
]

/** Feinste Einteilung der Skala. 1 = nur ganze Zahlen (reine NRS), 0.5 = halbe Schritte. */
const SCHRITT = 0.5

// ---------- 2. Komponente ----------

/**
 * Schmerzskalen VAS/NRS.
 *
 * @param {Object} props
 * @param {{ nummer: number, farbe: string|null }[]} props.symptome
 *        Symptome aus der Body Chart – kommt von symptomListe() in data/symptome.js
 * @param {Object} props.value      gespeicherte Werte (siehe DATENFORMAT oben). Leer = {}
 * @param {(werte: Object) => void} props.onChange  wird bei jeder Änderung mit den neuen Werten aufgerufen
 */
export default function VasNrs({ symptome, value, onChange }) {
  const werte = value ?? {}

  // Welches Symptom gerade gewählt ist. Ist das gewählte (noch) nicht vorhanden,
  // z. B. weil es in der Body Chart gelöscht wurde, wird automatisch das erste genommen.
  const [gewaehlt, setGewaehlt] = useState(null)
  const aktiv = symptome.some((s) => s.nummer === gewaehlt) ? gewaehlt : (symptome[0]?.nummer ?? null)

  // Welcher Kreis gerade gezogen wird: { art, nummer } oder null.
  // useRef statt useState, weil sich dadurch nichts an der Anzeige ändert.
  const ziehen = useRef(null)

  // ---------- Werte ändern ----------
  // Es wird immer ein NEUES Objekt erzeugt und mit onChange nach außen gegeben.

  function setWert(art, nummer, wert) {
    onChange({ ...werte, [art]: { ...werte[art], [nummer]: wert } })
  }

  function entfernen(art, nummer) {
    const rest = { ...werte[art] }
    delete rest[nummer]
    onChange({ ...werte, [art]: rest })
  }

  // ---------- Maus / Finger ----------

  /** Klickposition auf der Skala → Wert 0–10, gerundet auf SCHRITT. */
  function wertAusPosition(event, skala) {
    const r = skala.getBoundingClientRect()
    const anteil = Math.min(Math.max((event.clientX - r.left) / r.width, 0), 1)
    return Math.round((anteil * 10) / SCHRITT) * SCHRITT
  }

  /** Klick auf die Skala: Wert für das gewählte Symptom setzen und Ziehen starten. */
  function skalaDruecken(event, art) {
    if (aktiv == null) return
    const skala = event.currentTarget
    // setPointerCapture: die Skala bekommt alle weiteren Bewegungen,
    // auch wenn der Finger/Maus sie beim Ziehen verlässt
    skala.setPointerCapture(event.pointerId)
    ziehen.current = { art, nummer: aktiv }
    setWert(art, aktiv, wertAusPosition(event, skala))
  }

  /** Klick auf einen Kreis: dieses Symptom wählen und Ziehen starten (Wert bleibt). */
  function kreisDruecken(event, art, nummer) {
    event.stopPropagation() // sonst würde auch skalaDruecken ausgelöst
    setGewaehlt(nummer)
    event.currentTarget.parentElement.setPointerCapture(event.pointerId)
    ziehen.current = { art, nummer }
  }

  /** Bewegung beim Ziehen: Wert laufend aktualisieren. */
  function skalaBewegen(event, art) {
    const z = ziehen.current
    if (!z || z.art !== art) return
    setWert(z.art, z.nummer, wertAusPosition(event, event.currentTarget))
  }

  function ziehenBeenden() {
    ziehen.current = null
  }

  // ---------- Tastatur (für Barrierefreiheit) ----------

  function kreisTaste(event, art, nummer) {
    const wert = werte[art]?.[nummer] ?? 0
    if (event.key === 'ArrowRight' || event.key === 'ArrowUp') setWert(art, nummer, Math.min(10, wert + SCHRITT))
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') setWert(art, nummer, Math.max(0, wert - SCHRITT))
    else if (event.key === 'Delete' || event.key === 'Backspace') entfernen(art, nummer)
    else return
    event.preventDefault() // Seite soll bei Pfeiltasten nicht scrollen
  }

  // ---------- Darstellung ----------

  // Noch keine Symptome: Hinweis statt Skalen
  if (symptome.length === 0) {
    return (
      <p className="vas__leer">
        Zuerst Symptome in der Body Chart einzeichnen – ihre Nummern erscheinen dann hier.
      </p>
    )
  }

  return (
    <div className="vas">
      {/* Auswahl des Symptoms */}
      <div className="vas__auswahl" role="group" aria-label="Symptom wählen">
        <span className="vas__label">Symptom</span>
        {symptome.map((s) => (
          <button
            key={s.nummer}
            type="button"
            className="vas__symptom"
            style={{ '--farbe': s.farbe ?? 'var(--faint)' }}
            aria-pressed={aktiv === s.nummer}
            onClick={() => setGewaehlt(s.nummer)}
          >
            {s.nummer}
          </button>
        ))}
        <span className="vas__tipp">wählen, dann auf die Skala klicken</span>
      </div>

      {/* eine Skala pro Art */}
      {ARTEN.map((art) => {
        // nur Werte von Symptomen, die es noch gibt
        const eintraege = stapeln(
          symptome
            .filter((s) => werte[art.id]?.[s.nummer] != null)
            .map((s) => ({ ...s, wert: werte[art.id][s.nummer] })),
        )
        const hoechsteStufe = Math.max(0, ...eintraege.map((e) => e.stufe))

        return (
          <div key={art.id} className="vas__zeile">
            <span className="vas__art">{art.titel}</span>
            <span className="vas__ende">0</span>

            <div
              className="vas__skala"
              style={{ '--stapel': hoechsteStufe }} // macht die Skala höher, wenn Kreise gestapelt sind
              onPointerDown={(e) => skalaDruecken(e, art.id)}
              onPointerMove={(e) => skalaBewegen(e, art.id)}
              onPointerUp={ziehenBeenden}
              onPointerCancel={ziehenBeenden}
            >
              <span className="vas__linie" />
              {/* Striche bei 0, 1, 2 … 10 */}
              {Array.from({ length: 11 }, (_, i) => (
                <span key={i} className="vas__strich" style={{ left: `${i * 10}%` }} />
              ))}

              {/* Kreise mit Symptom-Nummer */}
              {eintraege.map((e) => (
                <button
                  key={e.nummer}
                  type="button"
                  role="slider"
                  className={`vas__kreis${aktiv === e.nummer ? ' is-aktiv' : ''}`}
                  style={{ left: `${e.wert * 10}%`, '--farbe': e.farbe ?? 'var(--faint)', '--stufe': e.stufe }}
                  aria-label={`Symptom ${e.nummer}, ${art.titel}`}
                  aria-valuemin={0}
                  aria-valuemax={10}
                  aria-valuenow={e.wert}
                  aria-valuetext={`${alsText(e.wert)} von 10`}
                  onPointerDown={(ev) => kreisDruecken(ev, art.id, e.nummer)}
                  onKeyDown={(ev) => kreisTaste(ev, art.id, e.nummer)}
                >
                  {e.nummer}
                </button>
              ))}
            </div>

            <span className="vas__ende">10</span>

            {/* Werte als Text, z. B. „① 9/10“, mit × zum Löschen */}
            <div className="vas__werte">
              {eintraege.length === 0 && <span className="vas__keine">noch kein Wert</span>}
              {[...eintraege]
                .sort((a, b) => a.nummer - b.nummer)
                .map((e) => (
                  <span key={e.nummer} className="vas__wert">
                    <span className="vas__wert-nr" style={{ '--farbe': e.farbe ?? 'var(--faint)' }}>
                      {e.nummer}
                    </span>
                    {art.titel} {alsText(e.wert)}/10
                    <button
                      type="button"
                      className="vas__wert-weg"
                      aria-label={`Wert von Symptom ${e.nummer} (${art.titel}) löschen`}
                      onClick={() => entfernen(art.id, e.nummer)}
                    >
                      ×
                    </button>
                  </span>
                ))}
            </div>
          </div>
        )
      })}
    </div>
  )
}

// ---------- 3. Hilfsfunktionen ----------

/** Zahl mit deutschem Komma: 3.5 → "3,5", 9 → "9" */
function alsText(wert) {
  return String(wert).replace('.', ',')
}

/**
 * Haben mehrere Symptome denselben Wert, würden ihre Kreise übereinander liegen.
 * Deshalb bekommt jeder Eintrag eine „stufe“: 0 = direkt auf der Linie,
 * 1 = eine Kreishöhe darüber usw. (siehe --stufe in VasNrs.css).
 */
function stapeln(eintraege) {
  const proWert = {}
  return eintraege.map((e) => {
    const stufe = proWert[e.wert] ?? 0
    proWert[e.wert] = stufe + 1
    return { ...e, stufe }
  })
}
