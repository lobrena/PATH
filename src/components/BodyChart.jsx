/**
 * BodyChart.jsx – Body Chart (1.4): Symptome in vier Körperansichten einzeichnen
 * =====================================================================
 *
 * ZWECK
 *   Die Studierenden markieren Symptome mit Kreis / Oval, zeichnen Narben
 *   mit dem Stift, haken befragte symptomfreie Zonen ab (✓) und beschreiben
 *   jedes Symptom darunter in der Symptom-Liste.
 *
 * VERWENDET IN
 *   - steps/Anamnese.jsx  (gespeichert unter 'anamnese.bodyChart')
 *   Die gleichen Daten nutzen auch data/symptome.js (Symptom-Nummern für
 *   VAS/NRS) und export/pdfExport.js (Zeichnung in der PDF).
 *
 * DATENFORMAT (value)
 *   {
 *     elemente: [
 *       { id, typ: 'form',  ansicht, cx, cy, rx, ry, winkel, farbe, nummer },  Kreis / Oval
 *       { id, typ: 'linie', ansicht, punkte: [[x, y], …], farbe, nummer },     Stift
 *       { id, typ: 'check', ansicht, x, y, farbe: null, nummer: null },        ✓ nicht betroffen
 *     ],
 *     texte: { 1: 're. Hüfte ventral, ziehend …', 2: '…' }   Symptom-Liste, nach Nummer
 *   }
 *   ansicht = 'vorne' | 'links' | 'hinten' | 'rechts'; Koordinaten im Bild 200 × 430
 *   farbe   = id aus data/symptome.js (FARBEN); nummer = null → ohne Nummer
 *
 * AUFBAU
 *   1. Werkzeugleiste (Kreis, Oval, Zeichnen, Nicht betroffen, Bearbeiten,
 *      Rückgängig, Zeichnung löschen)
 *   2. Farbe + Nummer – für die nächste Form oder das gewählte Element
 *   3. vier Ansichten (Umrisse aus data/koerper.js)
 *   4. Symptom-Liste mit Info-Pinguin und „+ Zusammenhang …“
 *
 * TECHNISCHE HINWEISE
 *   - Pointer-Events → funktioniert mit Maus, Finger und Stift (Tablet).
 *   - Texte der Symptom-Liste bleiben erhalten, auch wenn die Zeichnung
 *     gelöscht wird; „Rückgängig“ betrifft nur die Zeichnung.
 *   - Der Verlauf für „Rückgängig“ liegt nur im Arbeitsspeicher (geht beim
 *     Schrittwechsel verloren); danach entfernt „Rückgängig“ das letzte Element.
 *
 * Styles: BodyChart.css
 */

import { useLayoutEffect, useRef, useState } from 'react'
import { KOERPER } from '../data/koerper.js'
import { FARBEN, farbWert } from '../data/symptome.js'
import InfoTip from './InfoTip.jsx'
import './BodyChart.css'

// Werkzeuge in der Leiste
const WERKZEUGE = [
  { id: 'kreis', label: 'Kreis' },
  { id: 'oval', label: 'Oval' },
  { id: 'stift', label: 'Zeichnen' },
  { id: 'check', label: 'Nicht betroffen' },
  { id: 'bearbeiten', label: 'Bearbeiten' },
]

// Die vier Ansichten. seiten = wo rechts/links der Patient:in im Bild ist (nur vorne/hinten beschriftet).
const ANSICHTEN = [
  { id: 'vorne', titel: 'vorne', seiten: ['R', 'L'] },
  { id: 'links', titel: 'links' },
  { id: 'hinten', titel: 'hinten', seiten: ['L', 'R'] },
  { id: 'rechts', titel: 'rechts' },
]

// Kurzer Hinweis unter der Body Chart, je nach Werkzeug
const HINWEISE = {
  kreis: 'Über die betroffene Stelle ziehen – oder kurz klicken für einen kleinen Kreis',
  oval: 'In Längsrichtung über die Stelle ziehen (z. B. entlang des Oberschenkels) – oder kurz klicken',
  stift: 'Mit gedrückter Maustaste zeichnen, z. B. Narben – alle Striche behalten dieselbe Nummer, bis du sie mit − / + änderst',
  check: 'Klick auf eine Zone setzt ein grünes ✓ = befragt und symptomfrei',
  bearbeiten: 'Element anklicken, um Nummer oder Farbe zu ändern oder es zu löschen',
}

/**
 * @param {Object}   props
 * @param {string}   [props.label='Body Chart']  für Screenreader (aria-label)
 * @param {Object}   props.value     siehe DATENFORMAT oben
 * @param {Function} props.onChange  bekommt den neuen value
 */
export default function BodyChart({ label = 'Body Chart', value, onChange }) {
  // leere Body Chart, solange nichts (oder noch das alte Format []) gespeichert ist
  const daten = value && !Array.isArray(value) ? value : { elemente: [], texte: {} }
  const { elemente, texte } = daten

  const [werkzeug, setWerkzeug] = useState('kreis')
  const [farbe, setFarbe] = useState(FARBEN[0].id) // erste Farbe aus data/symptome.js
  const [nummerManuell, setNummerManuell] = useState(null) // null = automatisch, 0 = ohne Nummer
  const [auswahl, setAuswahl] = useState(null) // id des gewählten Elements
  const [entwurf, setEntwurf] = useState(null) // Form, die gerade gezogen wird
  const [verlauf, setVerlauf] = useState([]) // frühere Stände der Zeichnung, für „Rückgängig“

  // Alle vergebenen Nummern (aus Zeichnung und Symptom-Liste), sortiert.
  // Auch Nummern nur mit Text zählen (z. B. „Schwäche“ ohne Einzeichnung, siehe Handbuch).
  const nummern = [
    ...new Set([
      ...elemente.filter((el) => el.nummer != null).map((el) => el.nummer),
      ...Object.keys(texte).map(Number),
    ]),
  ].sort((a, b) => a - b)
  const naechsteNummer = nummern.length ? Math.max(...nummern) + 1 : 1
  // Nummer für die nächste Form: automatisch die nächste freie, außer man hat mit − / + gewählt
  const aktuelleNummer = nummerManuell ?? naechsteNummer

  const gewaehlt = elemente.find((el) => el.id === auswahl)

  // ---------- Speichern ----------
  // Jede Änderung der Zeichnung merkt sich vorher den alten Stand (max. 50 Schritte).
  // Die Texte der Symptom-Liste werden dabei nie angefasst.
  function setElemente(neu) {
    setVerlauf((alt) => [...alt.slice(-49), elemente])
    onChange({ ...daten, elemente: neu })
  }

  // Rückgängig: letzten Stand wiederherstellen – auch nach „Zeichnung löschen“
  function rueckgaengig() {
    if (verlauf.length === 0) {
      onChange({ ...daten, elemente: elemente.slice(0, -1) }) // z. B. nach Schrittwechsel: letztes Element weg
      return
    }
    onChange({ ...daten, elemente: verlauf[verlauf.length - 1] })
    setVerlauf((alt) => alt.slice(0, -1))
    setAuswahl(null)
  }

  function setText(nummer, text) {
    onChange({ ...daten, texte: { ...texte, [nummer]: text } })
  }
  function aendern(id, patch) {
    setElemente(elemente.map((el) => (el.id === id ? { ...el, ...patch } : el)))
  }
  function hinzufuegen(element) {
    const nummer = element.typ === 'check' || aktuelleNummer === 0 ? null : aktuelleNummer
    const farbeNeu = element.typ === 'check' ? null : farbe
    setElemente([...elemente, { id: crypto.randomUUID(), ...element, farbe: farbeNeu, nummer }])
    // Zeichnen: weitere Striche (z. B. Querstriche einer Narbe) behalten dieselbe Nummer.
    // Kreis / Oval: danach wieder automatisch weiterzählen.
    if (element.typ === 'linie') setNummerManuell(aktuelleNummer)
    else if (element.typ === 'form') setNummerManuell(null)
  }
  function loeschen(id) {
    setElemente(elemente.filter((el) => el.id !== id))
    setAuswahl(null)
  }

  // ---------- Maus / Finger / Stift ----------
  // Bildschirm-Position → Position im Bild (200 × 430), unabhängig von der Anzeigegröße
  function punktImBild(event, svg) {
    const p = svg.createSVGPoint()
    p.x = event.clientX
    p.y = event.clientY
    const q = p.matrixTransform(svg.getScreenCTM().inverse())
    return { x: Math.round(q.x * 10) / 10, y: Math.round(q.y * 10) / 10 }
  }

  function starten(event, ansicht) {
    if (werkzeug === 'bearbeiten') {
      setAuswahl(null)
      return
    }
    const svg = event.currentTarget.ownerSVGElement
    const p = punktImBild(event, svg)
    if (werkzeug === 'check') {
      hinzufuegen({ typ: 'check', ansicht, x: p.x, y: p.y })
      return
    }
    svg.setPointerCapture(event.pointerId) // Ziehen geht weiter, auch wenn man kurz aus dem Bild rutscht
    setEntwurf({ ansicht, start: p, ende: p, punkte: [p] })
  }

  function bewegen(event, ansicht) {
    if (!entwurf || entwurf.ansicht !== ansicht) return
    const p = punktImBild(event, event.currentTarget)
    const letzter = entwurf.punkte[entwurf.punkte.length - 1]
    // nur Punkte mit etwas Abstand speichern → weniger Daten, glattere Linie
    const punkte = Math.hypot(p.x - letzter.x, p.y - letzter.y) > 1.5 ? [...entwurf.punkte, p] : entwurf.punkte
    setEntwurf({ ...entwurf, ende: p, punkte })
  }

  function beenden() {
    if (!entwurf) return
    const neu = elementAusEntwurf(werkzeug, entwurf)
    if (neu) hinzufuegen(neu)
    setEntwurf(null)
  }

  const entwurfElement = entwurf && elementAusEntwurf(werkzeug, entwurf)

  return (
    <div className="bodychart">
      {/* ---------- Werkzeuge ---------- */}
      <div className="bodychart__toolbar" role="group" aria-label={`${label}: Werkzeug wählen`}>
        {WERKZEUGE.map((w) => (
          <button
            key={w.id}
            type="button"
            className="bodychart__tool"
            aria-pressed={werkzeug === w.id}
            onClick={() => {
              setWerkzeug(w.id)
              setAuswahl(null)
              setNummerManuell(null)
            }}
          >
            <WerkzeugIcon id={w.id} farbe={farbWert(farbe)} />
            {w.label}
          </button>
        ))}
        <span className="bodychart__spacer" /> {/* schiebt Rückgängig / Löschen nach rechts */}
        <button type="button" className="bodychart__action" onClick={rueckgaengig} disabled={verlauf.length === 0 && elemente.length === 0}>
          Rückgängig
        </button>
        <button
          type="button"
          className="bodychart__action"
          onClick={() => {
            setElemente([])
            setAuswahl(null)
          }}
          disabled={elemente.length === 0}
        >
          Zeichnung löschen
        </button>
      </div>

      {/* ---------- Farbe + Nummer: für die nächste Form oder für das gewählte Element (nicht bei ✓) ---------- */}
      {(gewaehlt ? gewaehlt.typ !== 'check' : ['kreis', 'oval', 'stift'].includes(werkzeug)) && (
        <div className="bodychart__optionen">
          {gewaehlt && <span className="bodychart__optionen-titel">Auswahl:</span>}
          <div className="bodychart__gruppe" role="group" aria-label="Farbe">
            <span className="bodychart__gruppe-label">Farbe</span>
            {FARBEN.map((f) => {
              const aktiv = gewaehlt ? gewaehlt.farbe === f.id : farbe === f.id
              return (
                <button
                  key={f.id}
                  type="button"
                  className="bodychart__farbe"
                  style={{ '--farbe': f.wert }}
                  aria-pressed={aktiv}
                  aria-label={f.name}
                  title={f.name}
                  onClick={() => (gewaehlt ? aendern(gewaehlt.id, { farbe: f.id }) : setFarbe(f.id))}
                />
              )
            })}
          </div>

          <div className="bodychart__gruppe" role="group" aria-label="Nummer">
            <span className="bodychart__gruppe-label">Nummer</span>
            {gewaehlt ? (
              <Zaehler
                wert={gewaehlt.nummer ?? 0}
                max={naechsteNummer}
                onChange={(n) => aendern(gewaehlt.id, { nummer: n === 0 ? null : n })}
              />
            ) : (
              <>
                <Zaehler wert={aktuelleNummer} max={naechsteNummer} onChange={setNummerManuell} />
                {nummerManuell == null && <span className="bodychart__auto">automatisch</span>}
              </>
            )}
          </div>

          {gewaehlt && (
            <button type="button" className="bodychart__action bodychart__action--gefahr" onClick={() => loeschen(gewaehlt.id)}>
              Löschen
            </button>
          )}
        </div>
      )}
      {gewaehlt?.typ === 'check' && (
        <div className="bodychart__optionen">
          <span className="bodychart__optionen-titel">Auswahl: ✓ nicht betroffen</span>
          <button type="button" className="bodychart__action bodychart__action--gefahr" onClick={() => loeschen(gewaehlt.id)}>
            Löschen
          </button>
        </div>
      )}

      {/* ---------- vier Ansichten ---------- */}
      <div className={`bodychart__ansichten bodychart--${werkzeug}`}>
        {ANSICHTEN.map((a) => (
          <figure key={a.id} className="bodychart__ansicht">
            <svg
              viewBox="0 0 200 430"
              role="img"
              aria-label={`${label} ${a.titel}`}
              onPointerMove={(e) => bewegen(e, a.id)}
              onPointerUp={beenden}
              onPointerCancel={() => setEntwurf(null)}
            >
              {/* Körper: Fläche zum Klicken + Linien der Zeichnung */}
              <g className="bodychart__koerper" onPointerDown={(e) => starten(e, a.id)}>
                <path d={KOERPER[a.id].umriss} className="bodychart__flaeche" />
                <path d={KOERPER[a.id].linien} className="bodychart__strich" />
              </g>

              {a.seiten && (
                <>
                  <text x="14" y="16" className="bodychart__seite">{a.seiten[0]}</text>
                  <text x="186" y="16" className="bodychart__seite">{a.seiten[1]}</text>
                </>
              )}

              {/* gespeicherte Elemente dieser Ansicht */}
              {elemente
                .filter((el) => el.ansicht === a.id)
                .map((el) => (
                  <g
                    key={el.id}
                    className={`bodychart__element${el.id === auswahl ? ' is-gewaehlt' : ''}`}
                    onClick={() => werkzeug === 'bearbeiten' && setAuswahl(el.id)}
                  >
                    <Element element={el} />
                  </g>
                ))}

              {/* Nummern obenauf, damit sie nie verdeckt werden */}
              {elemente
                .filter((el) => el.ansicht === a.id && el.nummer != null)
                // bei Strichen nur einmal pro Nummer beschriften
                .filter((el, i, liste) => el.typ !== 'linie' || liste.findIndex((x) => x.typ === 'linie' && x.nummer === el.nummer) === i)
                .map((el) => {
                  const p = nummerPosition(el)
                  return (
                    <text key={el.id} x={p.x} y={p.y} className="bodychart__nummer">
                      {el.nummer}
                    </text>
                  )
                })}

              {/* Form, die gerade gezogen wird */}
              {entwurfElement && entwurf.ansicht === a.id && (
                <g className="bodychart__entwurf">
                  <Element element={{ ...entwurfElement, farbe }} />
                </g>
              )}
            </svg>
            <figcaption>{a.titel}</figcaption>
          </figure>
        ))}
      </div>

      <p className="bodychart__hinweis">{HINWEISE[werkzeug]}</p>

      {/* ---------- Symptom-Liste: eine Zeile pro Nummer ---------- */}
      <div className="bodychart__symptome">
        <div className="bodychart__symptome-kopf">
          <h3 className="bodychart__symptome-titel">Symptome</h3>
          <InfoTip label="Info zu Symptome">
            Bei mehr als einem Symptom, überlegen Sie ob ein funktioneller oder neurophysiologischer Zusammenhang
            bestehen kann (z.B.: 1≠2; 2=3)
          </InfoTip>
        </div>

        {nummern.length === 0 && <p className="bodychart__leer">Noch keine Symptome eingezeichnet.</p>}
        {nummern.map((n) => {
          const erstes = elemente.find((el) => el.nummer === n)
          return (
            <SymptomZeile
              key={n}
              nummer={n}
              farbe={erstes ? farbWert(erstes.farbe) : null}
              text={texte[n] ?? ''}
              onChange={(t) => setText(n, t)}
              // entfernen nur bei Zeilen ohne Einzeichnung – sonst über „Bearbeiten“ in der Grafik
              onEntfernen={
                erstes
                  ? null
                  : () => {
                      const rest = { ...texte }
                      delete rest[n]
                      onChange({ ...daten, texte: rest })
                    }
              }
            />
          )
        })}
        {/* neue Zeile ohne Einzeichnung, z. B. für Zusammenhänge oder „Schwäche“ */}
        <button type="button" className="bodychart__action bodychart__neu" onClick={() => setText(naechsteNummer, '')}>
          + Zusammenhang der Zeichen und Symptome
        </button>
      </div>
    </div>
  )
}

// ---------- Hilfsfunktionen ----------

// Aus einer Zieh-Bewegung wird eine Form oder Linie; kurzer Klick (< 4) = kleine Standardform
function elementAusEntwurf(werkzeug, { ansicht, start: a, ende: b, punkte }) {
  const lang = Math.hypot(b.x - a.x, b.y - a.y)
  const mitte = { cx: r1((a.x + b.x) / 2), cy: r1((a.y + b.y) / 2) }

  if (werkzeug === 'kreis') {
    if (lang < 4) return { typ: 'form', ansicht, cx: a.x, cy: a.y, rx: 9, ry: 9, winkel: 0 }
    return { typ: 'form', ansicht, ...mitte, rx: r1(lang / 2), ry: r1(lang / 2), winkel: 0 }
  }
  if (werkzeug === 'oval') {
    if (lang < 4) return { typ: 'form', ansicht, cx: a.x, cy: a.y, rx: 6, ry: 14, winkel: 0 }
    const winkel = r1((Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI)
    return { typ: 'form', ansicht, ...mitte, rx: r1(lang / 2), ry: r1(Math.max(lang * 0.18, 4)), winkel }
  }
  if (werkzeug === 'stift') {
    if (punkte.length < 2) return null
    return { typ: 'linie', ansicht, punkte: punkte.map((p) => [p.x, p.y]) }
  }
  return null
}

/** auf eine Nachkommastelle runden (kleinere gespeicherte Daten) */
const r1 = (z) => Math.round(z * 10) / 10

// Wo die Nummer steht: in der Mitte der Form bzw. am Ende der Linie
function nummerPosition(el) {
  if (el.typ === 'form') return { x: el.cx, y: el.cy }
  if (el.typ === 'linie') {
    const [x, y] = el.punkte[el.punkte.length - 1]
    return { x: x + 8, y: y - 2 }
  }
  return { x: el.x, y: el.y }
}

// Zeichnet ein einzelnes Element
function Element({ element: el }) {
  const farbe = farbWert(el.farbe)
  if (el.typ === 'form') {
    return (
      <ellipse
        cx={el.cx}
        cy={el.cy}
        rx={el.rx}
        ry={el.ry}
        transform={el.winkel ? `rotate(${el.winkel} ${el.cx} ${el.cy})` : undefined}
        className="bodychart__form"
        style={{ '--farbe': farbe }}
      />
    )
  }
  if (el.typ === 'linie') {
    const d = 'M' + el.punkte.map((p) => p.join(' ')).join(' L')
    return (
      <>
        <path d={d} className="bodychart__linie-treffer" />
        <path d={d} className="bodychart__linie" style={{ '--farbe': farbe }} />
      </>
    )
  }
  // Häkchen
  return (
    <>
      <circle cx={el.x} cy={el.y} r="9" className="bodychart__trefferflaeche" />
      <path d={`M${el.x - 6} ${el.y} L${el.x - 2} ${el.y + 4.5} L${el.x + 7} ${el.y - 5.5}`} className="bodychart__check" />
    </>
  )
}

// Nummer mit − und + ändern. 0 = ohne Nummer
function Zaehler({ wert, max, onChange }) {
  return (
    <span className="bodychart__zaehler">
      <button type="button" aria-label="Nummer verringern" disabled={wert <= 0} onClick={() => onChange(wert - 1)}>
        −
      </button>
      <span className="bodychart__zaehler-wert" aria-live="polite">
        {wert === 0 ? 'ohne' : wert}
      </span>
      <button type="button" aria-label="Nummer erhöhen" disabled={wert >= max} onClick={() => onChange(wert + 1)}>
        +
      </button>
    </span>
  )
}

// Kleine Symbole in den Werkzeug-Knöpfen
function WerkzeugIcon({ id, farbe }) {
  return (
    <svg viewBox="-10 -10 20 20" width="18" height="18" aria-hidden="true" style={{ '--farbe': farbe }}>
      {id === 'kreis' && <circle r="7" className="bodychart__form" />}
      {id === 'oval' && <ellipse rx="4.5" ry="8" transform="rotate(-25)" className="bodychart__form" />}
      {id === 'stift' && <path d="M-7 5 C-3 -6 2 8 7 -5" className="bodychart__linie" />}
      {id === 'check' && <path d="M-6 0 L-2 4.5 L7 -5.5" className="bodychart__check" />}
      {id === 'bearbeiten' && <path d="M-5 -8 L-5 6 L-1.5 2.5 L1.5 8.5 L3.5 7.5 L0.5 1.5 L5.5 1.5 Z" className="bodychart__zeiger" />}
    </svg>
  )
}

// Pfeil-Symbol für die Knöpfe: beide gleich gezeichnet, der untere nur gedreht
function Pfeil({ unten = false }) {
  return (
    <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true" style={unten ? { transform: 'rotate(180deg)' } : undefined}>
      <path d="M10 3 L17 11 H12.5 V17 H7.5 V11 H3 Z" fill="currentColor" />
    </svg>
  )
}

// Eine Zeile der Symptom-Liste: Nummer + Textfeld (wächst mit) + Pfeil-Knöpfe
function SymptomZeile({ nummer, farbe, text, onChange, onEntfernen }) {
  const feld = useRef(null)
  const cursor = useRef(null) // wohin der Cursor nach dem Einfügen springt

  // Höhe an den Text anpassen und ggf. Cursor hinter den eingefügten Pfeil setzen.
  // useLayoutEffect statt useEffect → kein kurzes Springen der Höhe.
  useLayoutEffect(() => {
    const el = feld.current
    el.style.height = 'auto'
    el.style.height = el.scrollHeight + 2 + 'px'
    if (cursor.current != null) {
      el.focus()
      el.setSelectionRange(cursor.current, cursor.current)
      cursor.current = null
    }
  }, [text])

  // Pfeil an der Cursor-Position einfügen
  function einfuegen(zeichen) {
    const el = feld.current
    const anfang = el.selectionStart ?? text.length
    const ende = el.selectionEnd ?? text.length
    cursor.current = anfang + zeichen.length
    onChange(text.slice(0, anfang) + zeichen + text.slice(ende))
  }

  // Knopf klicken, ohne dass das Textfeld den Cursor verliert (sonst wüsste einfuegen() nicht, wohin)
  const fokusBehalten = (e) => e.preventDefault()

  return (
    <div className="bodychart__symptom">
      <span className="bodychart__badge" style={{ '--farbe': farbe ?? 'var(--faint)' }}>
        {nummer}
      </span>
      <textarea
        ref={feld}
        className="field__input field__input--grow"
        rows={1}
        value={text}
        onChange={(e) => onChange(e.target.value)}
        aria-label={`Symptom ${nummer}`}
        placeholder="Lokalisation, Qualität, 24h-Verhalten, Quantität – z. B. re. Hüfte ventral, ziehend · ⬆︎ bei Stiegensteigen NRS 3/10 · ⬇︎ in Ruhe NRS 0/10"
      />
      <div className="bodychart__pfeile">
        <button type="button" className="bodychart__pfeil" title="⬆︎ verstärkend einfügen" aria-label="Pfeil nach oben einfügen" onMouseDown={fokusBehalten} onClick={() => einfuegen('⬆︎ ')}>
          <Pfeil />
        </button>
        <button type="button" className="bodychart__pfeil" title="⬇︎ lindernd einfügen" aria-label="Pfeil nach unten einfügen" onMouseDown={fokusBehalten} onClick={() => einfuegen('⬇︎ ')}>
          <Pfeil unten />
        </button>
        {onEntfernen && (
          <button type="button" className="bodychart__pfeil" title="Symptom entfernen" aria-label={`Symptom ${nummer} entfernen`} onClick={onEntfernen}>
            ×
          </button>
        )}
      </div>
    </div>
  )
}
