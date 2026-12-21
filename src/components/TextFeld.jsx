/**
 * TextFeld.jsx – Textfeld, das sich selbst im gemeinsamen Speicher sichert
 * =====================================================================
 *
 * Kurzform für „useFeld + TextArea“. Statt in jedem Schritt
 *
 *   const [palpation, setPalpation] = useFeld('untersuchung.palpation')
 *   <TextArea label="Palpation" value={palpation} onChange={setPalpation} rows={2} autoGrow />
 *
 * reicht eine Zeile:
 *
 *   <TextFeld speicher="untersuchung.palpation" titel="Palpation" />
 *
 * Außerdem funktioniert TextFeld in Schleifen (HYPOTHESEN.map(...)).
 * useFeld direkt in einer Schleife aufzurufen ist in React nicht erlaubt
 * (Regel für Hooks) – innerhalb einer eigenen Komponente schon.
 *
 * INFO-PINGUIN
 *   Mit `info` steht rechts neben dem Titel ein Info-Pinguin (wie in den
 *   Karten). Der Titel wird dann hier gezeichnet statt in TextArea.
 *
 * WICHTIG
 *   Der Name in `speicher` muss mit export/inhalt.js übereinstimmen,
 *   sonst fehlt das Feld in der PDF.
 *
 * VERWENDET IN
 *   steps/Planung.jsx, Untersuchung.jsx, Diagnose.jsx, Evaluierung.jsx
 */

import { useFeld } from '../state/DokuContext.jsx'
import TextArea from './TextArea.jsx'
import InfoTip from './InfoTip.jsx'
import './TextFeld.css'

/**
 * @param {Object}  props
 * @param {string}  props.speicher       Name im gemeinsamen Speicher, z. B. 'diagnose.prognose'
 * @param {string}  [props.titel]        Überschrift; leer = keine Überschrift
 * @param {string}  [props.hinweis]      Zusatz in normaler Schrift hinter dem Titel, z. B. „(… – SMART)“
 * @param {string}  [props.platzhalter]  grauer Beispieltext im leeren Feld
 * @param {number}  [props.zeilen=2]     Starthöhe in Zeilen (das Feld wächst mit dem Text)
 * @param {boolean} [props.fett=false]   Titel fett (wie im Formular bei manchen Feldern)
 * @param {boolean} [props.pfeil=false]  „➜ “ vor dem Titel, für die Hypothesenevaluierung
 * @param {import('react').ReactNode} [props.info]  Text für den Info-Pinguin rechts neben dem Titel
 */
export default function TextFeld({
  speicher,
  titel = '',
  hinweis,
  platzhalter,
  zeilen = 2,
  fett = false,
  pfeil = false,
  info,
}) {
  const [text, setText] = useFeld(speicher)

  // einfacher Titel als Text; bei fett / Pfeil / Hinweis als kleines Stück JSX
  const label =
    titel && (fett || pfeil || hinweis) ? (
      <>
        <strong>
          {pfeil && '➜ '}
          {titel}
        </strong>
        {hinweis && <span style={{ fontWeight: 400 }}> {hinweis}</span>}
      </>
    ) : (
      titel
    )

  if (!info) {
    return <TextArea label={label} placeholder={platzhalter} value={text} onChange={setText} rows={zeilen} autoGrow />
  }

  // mit Pinguin: eigene Titelzeile (Titel links, Pinguin rechts), TextArea ohne eigenen Titel
  return (
    <div className="textfeld">
      <div className="textfeld__kopf">
        {/* gleiche Klasse wie der Titel in TextArea.jsx → alle Titel sehen gleich aus */}
        <span className="field__label">{label}</span>
        <InfoTip label={`Info zu ${titel}`}>{info}</InfoTip>
      </div>
      <TextArea label="" placeholder={platzhalter} value={text} onChange={setText} rows={zeilen} autoGrow />
    </div>
  )
}
