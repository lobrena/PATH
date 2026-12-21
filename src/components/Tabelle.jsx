/**
 * Tabelle.jsx – Tabelle zum Ausfüllen
 * =====================================================================
 *
 * ZWECK
 *   Allgemeine Tabelle für Formulare: jede Zelle ist ein Eingabefeld,
 *   Zeilen können hinzugefügt und gelöscht werden.
 *   Die Tabelle selbst kennt keine Inhalte – welche Spalten es gibt,
 *   wird von außen über `spalten` festgelegt. So kann dieselbe Komponente
 *   für ganz unterschiedliche Tabellen verwendet werden.
 *
 * VERWENDET IN
 *   - steps/Anamnese.jsx → 1.5 Kontextfaktoren (personen- und umweltbezogen)
 *                        → 1.6 Aktivität / Partizipation
 *
 * DATENFORMAT (was gespeichert wird)
 *   Eine Liste von Zeilen. Jede Zeile ist ein Objekt mit einer eindeutigen
 *   `id` und einem Eintrag pro Spalte (Schlüssel = `id` der Spalte):
 *
 *     [
 *       { id: 'a1b2…', aktivitaet: 'Einkaufen', kontext: 'nur mit Rollator' },
 *       { id: 'c3d4…', aktivitaet: 'Stiegensteigen', kontext: '' },
 *     ]
 *
 *   Spalten vom Typ 'wertung' speichern '+', '−' oder '' (nichts gewählt).
 *   Achtung: '−' ist das typografische Minus (U+2212), nicht der Bindestrich '-'.
 *   Spalten vom Typ 'auswahl' speichern den Wert der gewählten Option (z. B. 'A') oder ''.
 *   Mit nummerieren: true zeigt der gewählte Knopf die laufende Kennung (A1, A2, P1 …,
 *   siehe data/kennungen.js) – gespeichert wird trotzdem nur 'A' bzw. 'P'.
 *
 * BEISPIEL
 *   const SPALTEN = [
 *     { id: 'aktivitaet', titel: 'Aktivität / Partizipation', breite: '1fr' },
 *     { id: 'kontext', titel: 'Kontext', hinweis: '(Wer? Wie?)', breite: '2fr' },
 *   ]
 *   const [zeilen, setZeilen] = useFeld('anamnese.aktivitaeten', [])
 *   <Tabelle label="Aktivitäten" spalten={SPALTEN} value={zeilen} onChange={setZeilen} />
 *
 * AUFBAU DIESER DATEI
 *   1. Tabelle    – die Komponente, die von außen verwendet wird (export default)
 *   2. ZellenText – Textfeld in einer Zelle, wächst mit dem Inhalt
 *   3. Wertung    – die beiden Knöpfe + / − für Spalten vom Typ 'wertung'
 *   4. Auswahl    – Knöpfe für Spalten vom Typ 'auswahl' (z. B. A / P)
 *
 * TECHNISCHE HINWEISE
 *   - Die Tabelle ist mit CSS-Grid gebaut (nicht mit <table>), damit sie sich
 *     am Handy in Blöcke umbauen lässt. Für Screenreader sind die ARIA-Rollen
 *     table / row / columnheader / cell gesetzt.
 *   - Die Komponente ist „controlled“: sie speichert selbst nichts, sondern
 *     meldet jede Änderung über `onChange` nach außen.
 *   - Styles: Tabelle.css (Klassennamen nach dem Muster block__element--variante)
 */

import { useLayoutEffect, useRef } from 'react'
import InfoTip from './InfoTip.jsx'
import { kennungen } from '../data/kennungen.js'
import './Tabelle.css'

/**
 * Beschreibung einer Spalte.
 *
 * @typedef {Object} Spalte
 * @property {string} id            Schlüssel, unter dem der Wert in jeder Zeile gespeichert wird.
 *                                  Nur a–z, 0–9, keine Umlaute (wird später auch für den Export verwendet).
 * @property {string} titel         Überschrift in der Kopfzeile.
 * @property {string} [hinweis]     Zusatztext in der Überschrift, in normaler Schrift (z. B. "(Wer? Wie?)").
 * @property {string} [breite='1fr'] Breite der Spalte im CSS-Grid, z. B. '1fr', '2fr', '84px'.
 *                                  '2fr' ist doppelt so breit wie '1fr'.
 * @property {'text'|'wertung'|'auswahl'} [typ='text'] 'text' = Textfeld, 'wertung' = Knöpfe + / −,
 *                                  'auswahl' = eigene Knöpfe aus `optionen`.
 * @property {{ wert: string, titel: string }[]} [optionen] nur bei 'auswahl': Knöpfe, z. B.
 *                                  [{ wert: 'A', titel: 'Aktivität' }, { wert: 'P', titel: 'Partizipation' }]
 * @property {boolean} [nummerieren] nur bei 'auswahl': gewählter Knopf zeigt A1, A2 … statt A
 * @property {string} [platzhalter='…'] Grauer Beispieltext im leeren Feld (nur in der ersten Zeile).
 * @property {import('react').ReactNode} [info] Inhalt für den Info-Pinguin rechts in der Überschrift.
 *                                  Ohne `info` wird kein Pinguin angezeigt.
 */

/**
 * Tabelle zum Ausfüllen.
 *
 * @param {Object}   props
 * @param {string}   props.label        Name der Tabelle für Screenreader (wird nicht angezeigt).
 * @param {Spalte[]} props.spalten      Die Spalten, von links nach rechts.
 * @param {Object[]} props.value        Die Zeilen (siehe DATENFORMAT oben). Leer = [].
 * @param {(zeilen: Object[]) => void} props.onChange Wird bei jeder Änderung mit der neuen Liste aufgerufen.
 * @param {number}   [props.startZeilen=3] So viele leere Zeilen werden gezeigt, solange `value` leer ist.
 * @param {string}   [props.neuLabel='+ Zeile hinzufügen'] Text des Knopfs unter der Tabelle.
 * @param {boolean}  [props.untereinanderAmHandy=false] Bei schmaler Tabelle (< 560 px, z. B. Handy oder
 *                                      Handbuch-Panel offen) jede Zeile als Block mit den Spalten
 *                                      untereinander. Sinnvoll bei mehreren Textspalten.
 */
export default function Tabelle({
  label,
  spalten,
  value,
  onChange,
  startZeilen = 3,
  neuLabel = '+ Zeile hinzufügen',
  untereinanderAmHandy = false,
}) {
  // Welche Zeilen angezeigt werden:
  // - Gibt es gespeicherte Zeilen, werden diese angezeigt.
  // - Sonst leere Platzhalter-Zeilen, damit die Tabelle nicht leer aussieht.
  //   Sie haben feste ids ('leer-0', 'leer-1' …). Würden wir hier bei jedem
  //   Rendern neue zufällige ids erzeugen, würde React die Felder ständig neu
  //   aufbauen und der Cursor würde aus dem Feld springen.
  //   Sobald etwas eingetippt wird, werden diese Zeilen über onChange gespeichert.
  const zeilen = value?.length ? value : Array.from({ length: startZeilen }, (_, i) => ({ id: `leer-${i}` }))

  // Spaltenbreiten für das CSS-Grid, z. B. "1fr 2fr 36px".
  // Die letzte, schmale Spalte (36px) ist für den Löschen-Knopf.
  // Wird als style an Kopfzeile UND jede Zeile übergeben, damit alle gleich breit sind.
  const raster = { gridTemplateColumns: [...spalten.map((s) => s.breite ?? '1fr'), '36px'].join(' ') }

  // laufende Kennungen (A1, A2, P1 …) je nummerierter Auswahl-Spalte: { spalteId: { zeilenId: 'A1' } }
  const nummern = Object.fromEntries(
    spalten.filter((s) => s.typ === 'auswahl' && s.nummerieren).map((s) => [s.id, kennungen(zeilen, s.id)]),
  )

  // ---------- Änderungen ----------
  // Alle drei Funktionen erzeugen eine NEUE Liste (statt die alte zu verändern)
  // und geben sie mit onChange nach außen. React erkennt Änderungen nur so.

  /** Einen Wert in einer Zelle ändern. */
  function zelleAendern(zeilenId, spalteId, wert) {
    onChange(zeilen.map((z) => (z.id === zeilenId ? { ...z, [spalteId]: wert } : z)))
  }

  /** Leere Zeile am Ende anhängen. crypto.randomUUID() erzeugt eine eindeutige id. */
  function zeileHinzufuegen() {
    onChange([...zeilen, { id: crypto.randomUUID() }])
  }

  /** Zeile entfernen. (Die letzte Zeile kann nicht gelöscht werden, siehe disabled unten.) */
  function zeileLoeschen(zeilenId) {
    onChange(zeilen.filter((z) => z.id !== zeilenId))
  }

  // ---------- Darstellung ----------
  return (
    <div className={`tabelle-wrap${untereinanderAmHandy ? ' tabelle--untereinander' : ''}`}>
      <div className="tabelle" role="table" aria-label={label}>
        {/* Kopfzeile: Titel jeder Spalte, rechts davon ggf. der Info-Pinguin */}
        <div className="tabelle__kopf" role="row" style={raster}>
          {spalten.map((s) => (
            <div key={s.id} className="tabelle__kopfzelle" role="columnheader">
              <span>
                {s.titel}
                {s.hinweis && <span className="tabelle__hinweis"> {s.hinweis}</span>}
              </span>
              {s.info && <InfoTip label={`Beispiele: ${s.titel}`}>{s.info}</InfoTip>}
            </div>
          ))}
          {/* leere Kopfzelle über der Löschen-Spalte */}
          <div className="tabelle__kopfzelle tabelle__kopfzelle--aktion" role="columnheader" aria-label="Zeile löschen" />
        </div>

        {/* Datenzeilen: pro Zeile eine Zelle je Spalte + Löschen-Knopf */}
        {zeilen.map((z, i) => (
          <div key={z.id} className="tabelle__zeile" role="row" style={raster}>
            {spalten.map((s) => (
              // data-titel wird am Handy per CSS als Überschrift über dem Feld angezeigt
              <div key={s.id} className="tabelle__zelle" role="cell" data-titel={s.titel}>
                {s.typ === 'wertung' ? (
                  <Wertung wert={z[s.id] ?? ''} onChange={(w) => zelleAendern(z.id, s.id, w)} zeile={i + 1} />
                ) : s.typ === 'auswahl' ? (
                  <Auswahl
                    optionen={s.optionen}
                    wert={z[s.id] ?? ''}
                    kennung={nummern[s.id]?.[z.id]}
                    onChange={(w) => zelleAendern(z.id, s.id, w)}
                    zeile={i + 1}
                  />
                ) : (
                  <ZellenText
                    value={z[s.id] ?? ''}
                    onChange={(t) => zelleAendern(z.id, s.id, t)}
                    // Beispieltext nur in der ersten Zeile, sonst wirkt die Tabelle unruhig
                    placeholder={i === 0 ? (s.platzhalter ?? '…') : ''}
                    aria-label={`${s.titel}, Zeile ${i + 1}`}
                  />
                )}
              </div>
            ))}

            {/* Löschen-Knopf: per CSS nur sichtbar, wenn die Maus über der Zeile ist */}
            <div className="tabelle__zelle tabelle__zelle--aktion" role="cell">
              <button
                type="button"
                className="tabelle__loeschen"
                title="Zeile löschen"
                aria-label={`Zeile ${i + 1} löschen`}
                onClick={() => zeileLoeschen(z.id)}
                disabled={zeilen.length === 1} // mindestens eine Zeile bleibt immer stehen
              >
                ×
              </button>
            </div>
          </div>
        ))}
      </div>

      <button type="button" className="tabelle__neu" onClick={zeileHinzufuegen}>
        {neuLabel}
      </button>
    </div>
  )
}

/**
 * Textfeld in einer Zelle.
 * Startet einzeilig und wird automatisch höher, wenn der Text umbricht
 * (ein normales <textarea> würde stattdessen eine Scrollleiste bekommen).
 *
 * @param {Object} props
 * @param {string} props.value
 * @param {(text: string) => void} props.onChange
 * Alle weiteren props (placeholder, aria-label …) werden direkt an das <textarea> weitergegeben.
 */
function ZellenText({ value, onChange, ...rest }) {
  // ref = direkter Zugriff auf das <textarea> im Browser, um die Höhe zu setzen
  const ref = useRef(null)

  // Nach jeder Textänderung die Höhe anpassen:
  // erst auf 'auto' zurücksetzen (damit das Feld auch wieder kleiner werden kann),
  // dann auf die tatsächlich benötigte Höhe (scrollHeight) setzen.
  // useLayoutEffect statt useEffect: läuft vor dem Zeichnen, daher kein Flackern.
  useLayoutEffect(() => {
    const el = ref.current
    el.style.height = 'auto'
    el.style.height = `${el.scrollHeight}px`
  }, [value])

  return (
    <textarea
      ref={ref}
      className="tabelle__eingabe"
      rows={1}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      {...rest}
    />
  )
}

/**
 * Zwei Knöpfe für die Bewertung eines Faktors:
 *   +  = Förderfaktor
 *   −  = Barriere
 * Ein zweiter Klick auf den gewählten Knopf hebt die Auswahl wieder auf ('').
 *
 * @param {Object} props
 * @param {'+'|'−'|''} props.wert  aktuell gewählter Wert
 * @param {(wert: '+'|'−'|'') => void} props.onChange
 * @param {number} props.zeile     Zeilennummer, nur für den Screenreader-Text
 */
function Wertung({ wert, onChange, zeile }) {
  return (
    <div className="tabelle__wertung" role="group" aria-label={`Wertung Zeile ${zeile}`}>
      {/* aria-pressed zeigt Screenreadern UND dem CSS, welcher Knopf gewählt ist */}
      <button
        type="button"
        className="tabelle__plus"
        aria-pressed={wert === '+'}
        title="Förderfaktor (+)"
        onClick={() => onChange(wert === '+' ? '' : '+')}
      >
        +
      </button>
      <button
        type="button"
        className="tabelle__minus"
        aria-pressed={wert === '−'}
        title="Barriere (−)"
        onClick={() => onChange(wert === '−' ? '' : '−')}
      >
        −
      </button>
    </div>
  )
}

/**
 * Knöpfe für eine Auswahl-Spalte, z. B. A (Aktivität) / P (Partizipation).
 * Ein zweiter Klick auf den gewählten Knopf hebt die Auswahl wieder auf ('').
 *
 * @param {Object} props
 * @param {{ wert: string, titel: string }[]} props.optionen
 * @param {string} props.wert       aktuell gewählter Wert oder ''
 * @param {string} [props.kennung]  z. B. 'A2' – wird statt des Werts im gewählten Knopf angezeigt
 * @param {(wert: string) => void} props.onChange
 * @param {number} props.zeile      Zeilennummer, nur für den Screenreader-Text
 */
function Auswahl({ optionen, wert, kennung, onChange, zeile }) {
  return (
    <div className="tabelle__wertung" role="group" aria-label={`Auswahl Zeile ${zeile}`}>
      {optionen.map((o) => (
        <button
          key={o.wert}
          type="button"
          className="tabelle__option"
          aria-pressed={wert === o.wert}
          title={o.titel}
          onClick={() => onChange(wert === o.wert ? '' : o.wert)}
        >
          {wert === o.wert && kennung ? kennung : o.wert}
        </button>
      ))}
    </div>
  )
}
