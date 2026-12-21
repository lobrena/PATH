/**
 * HaltungsGrafik.jsx – Grafik zur Inspektion (Haltung), zum Hineinzeichnen
 * =====================================================================
 *
 * ZWECK
 *   Zeigt die Strichfigur aus dem Handbuch (seitlich und frontal).
 *   Man kann mit der Maus / dem Finger hineinzeichnen, z. B. Abweichungen
 *   der Haltung, Beckenschiefstand oder Schwellungen.
 *
 * BEDIENUNG
 *   Zeichnen   → mit gedrückter Maustaste zeichnen (überall in der Ansicht)
 *   Radierer   → Klick auf einen Strich löscht ihn
 *   Farbe      → für die nächsten Striche
 *   Rückgängig → letzte Änderung zurück (auch nach „Alles löschen“)
 *
 * VERWENDET IN
 *   - steps/Untersuchung.jsx (3.1 Inspektion)
 *
 * DATENFORMAT (was gespeichert wird)
 *   Liste der gezeichneten Striche:
 *     [
 *       { id: 'a1b2…', ansicht: 'frontal', farbe: 'rot', punkte: [[52.3, 240.1], [55.0, 241.8], …] },
 *     ]
 *   ansicht = 'seitlich' | 'frontal'
 *   farbe   = id aus FARBEN (data/symptome.js)
 *   punkte  = Koordinaten in der Ansicht (160 × 510, siehe data/haltung.js)
 *
 * TECHNISCHE HINWEISE
 *   - Aufbau wie die Body Chart (components/BodyChart.jsx), aber nur mit Stift.
 *   - Pointer-Events: funktioniert mit Maus, Finger und Stift (iPad).
 *   - Styles: HaltungsGrafik.css
 */

import { useState } from 'react'
import { HALTUNG } from '../data/haltung.js'
import { FARBEN, farbWert } from '../data/symptome.js'
import './HaltungsGrafik.css'

/** Die beiden Ansichten, von links nach rechts */
const ANSICHTEN = [
  { id: 'seitlich', titel: 'seitlich' },
  { id: 'frontal', titel: 'frontal' },
]

/**
 * @param {Object}   props
 * @param {Object[]} props.value     gezeichnete Striche (siehe DATENFORMAT). Leer = []
 * @param {(striche: Object[]) => void} props.onChange  wird bei jeder Änderung aufgerufen
 * @param {string}   [props.label='Haltungs-Grafik']    Name für Screenreader
 */
export default function HaltungsGrafik({ value, onChange, label = 'Haltungs-Grafik' }) {
  const striche = Array.isArray(value) ? value : []

  const [werkzeug, setWerkzeug] = useState('stift') // 'stift' | 'radierer'
  const [farbe, setFarbe] = useState(FARBEN[0].id) // erste Farbe aus data/symptome.js
  const [entwurf, setEntwurf] = useState(null) // Strich, der gerade gezeichnet wird
  const [verlauf, setVerlauf] = useState([]) // frühere Stände, für „Rückgängig“ (max. 50)

  // ---------- Speichern ----------

  /** Neuen Stand speichern und den alten für „Rückgängig“ merken. */
  function setStriche(neu) {
    setVerlauf((alt) => [...alt.slice(-49), striche])
    onChange(neu)
  }

  function rueckgaengig() {
    if (verlauf.length === 0) {
      onChange(striche.slice(0, -1)) // z. B. nach Schrittwechsel: letzten Strich entfernen
      return
    }
    onChange(verlauf[verlauf.length - 1])
    setVerlauf((alt) => alt.slice(0, -1))
  }

  // ---------- Zeichnen ----------

  /** Bildschirm-Position → Position in der Ansicht (160 × 510) */
  function punktImBild(event, svg) {
    const p = svg.createSVGPoint()
    p.x = event.clientX
    p.y = event.clientY
    const q = p.matrixTransform(svg.getScreenCTM().inverse())
    return [Math.round(q.x * 10) / 10, Math.round(q.y * 10) / 10]
  }

  function starten(event, ansicht) {
    if (werkzeug !== 'stift') return
    const svg = event.currentTarget
    svg.setPointerCapture(event.pointerId) // Bewegungen auch außerhalb der Fläche weiter empfangen
    setEntwurf({ ansicht, punkte: [punktImBild(event, svg)] })
  }

  function bewegen(event, ansicht) {
    if (!entwurf || entwurf.ansicht !== ansicht) return
    const p = punktImBild(event, event.currentTarget)
    const [lx, ly] = entwurf.punkte[entwurf.punkte.length - 1]
    // nur Punkte speichern, die sich merklich vom letzten unterscheiden (hält die Daten klein)
    if (Math.hypot(p[0] - lx, p[1] - ly) > 1.5) setEntwurf({ ...entwurf, punkte: [...entwurf.punkte, p] })
  }

  function beenden() {
    if (!entwurf) return
    // ein einzelner Klick ohne Bewegung ergibt einen kleinen Punkt
    const punkte = entwurf.punkte.length === 1 ? [entwurf.punkte[0], entwurf.punkte[0]] : entwurf.punkte
    setStriche([...striche, { id: crypto.randomUUID(), ansicht: entwurf.ansicht, farbe, punkte }])
    setEntwurf(null)
  }

  /** Klick auf einen Strich mit dem Radierer: Strich löschen */
  function strichKlick(id) {
    if (werkzeug === 'radierer') setStriche(striche.filter((s) => s.id !== id))
  }

  // ---------- Darstellung ----------

  return (
    <div className="haltung">
      {/* Werkzeuge */}
      <div className="haltung__leiste">
        <div className="haltung__gruppe" role="group" aria-label={`${label}: Werkzeug`}>
          <button type="button" className="haltung__knopf" aria-pressed={werkzeug === 'stift'} onClick={() => setWerkzeug('stift')}>
            ✎ Zeichnen
          </button>
          <button type="button" className="haltung__knopf" aria-pressed={werkzeug === 'radierer'} onClick={() => setWerkzeug('radierer')}>
            ⌫ Radierer
          </button>
        </div>

        <div className="haltung__gruppe" role="group" aria-label="Farbe">
          {FARBEN.map((f) => (
            <button
              key={f.id}
              type="button"
              className="haltung__farbe"
              style={{ '--farbe': f.wert }}
              aria-pressed={farbe === f.id}
              aria-label={f.name}
              title={f.name}
              onClick={() => {
                setFarbe(f.id)
                setWerkzeug('stift') // Farbe wählen heißt: weiterzeichnen
              }}
            />
          ))}
        </div>

        <span className="haltung__abstand" />
        <button type="button" className="haltung__knopf" onClick={rueckgaengig} disabled={verlauf.length === 0 && striche.length === 0}>
          Rückgängig
        </button>
        <button type="button" className="haltung__knopf" onClick={() => setStriche([])} disabled={striche.length === 0}>
          Alles löschen
        </button>
      </div>

      {/* zwei Ansichten nebeneinander */}
      <div className={`haltung__ansichten haltung--${werkzeug}`}>
        {ANSICHTEN.map((a) => (
          <figure key={a.id} className="haltung__ansicht">
            <svg
              viewBox="0 0 160 510"
              role="img"
              aria-label={`${label} ${a.titel}`}
              onPointerDown={(e) => starten(e, a.id)}
              onPointerMove={(e) => bewegen(e, a.id)}
              onPointerUp={beenden}
              onPointerCancel={() => setEntwurf(null)}
            >
              {/* Strichfigur aus dem Handbuch */}
              <path d={HALTUNG[a.id]} className="haltung__figur" />

              {/* gespeicherte Striche dieser Ansicht */}
              {striche
                .filter((s) => s.ansicht === a.id)
                .map((s) => (
                  <g key={s.id} className="haltung__strich" onClick={() => strichKlick(s.id)}>
                    {/* breite unsichtbare Linie, damit man den Strich mit dem Radierer leicht trifft */}
                    <path d={pfad(s.punkte)} className="haltung__treffer" />
                    <path d={pfad(s.punkte)} className="haltung__linie" style={{ '--farbe': farbWert(s.farbe) }} />
                  </g>
                ))}

              {/* Strich, der gerade gezeichnet wird */}
              {entwurf?.ansicht === a.id && (
                <path d={pfad(entwurf.punkte)} className="haltung__linie" style={{ '--farbe': farbWert(farbe) }} />
              )}
            </svg>
            <figcaption>{a.titel}</figcaption>
          </figure>
        ))}
      </div>

    </div>
  )
}

/** Liste von Punkten → SVG-Pfad, z. B. [[1,2],[3,4]] → "M1 2 L3 4" */
function pfad(punkte) {
  return 'M' + punkte.map((p) => p.join(' ')).join(' L')
}
