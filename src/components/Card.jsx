/**
 * Card.jsx – Karte (weißer Kasten) für einen Abschnitt des Formulars
 * =====================================================================
 *
 * Kopfzeile: Titel links; rechts zusätzliche Knöpfe (aktionen),
 * Info-Pinguin (info) und Handbuch-Knopf (handbuch).
 *
 * BEISPIEL
 *   <Card title="1.3 Geschichte" info="Kurzer Tipp …" handbuch="anamnese.geschichte">
 *     …Felder…
 *   </Card>
 *
 *   info      kurzer Hinweis (1–3 Sätze) in der Sprechblase des Pinguins
 *   handbuch  Schlüssel des Eintrags in data/handbuchTexte.jsx (längerer Text)
 *
 * Styles: Card.css
 */

import InfoTip from './InfoTip.jsx'
import HandbuchButton from './HandbuchButton.jsx'
import './Card.css'

/**
 * @param {Object} props
 * @param {string} [props.title]
 * @param {string} [props.subtitle]   graue Zeile unter dem Titel
 * @param {string} [props.info]       Text für den Info-Pinguin
 * @param {string} [props.handbuch]   Schlüssel in data/handbuchTexte.jsx
 * @param {import('react').ReactNode} [props.aktionen]  weitere Knöpfe rechts im Kopf (z. B. ⟳ in 4.1)
 * @param {string} [props.className]
 */
export default function Card({ title, subtitle, info, handbuch, aktionen, className = '', children }) {
  const hatWerkzeuge = aktionen || info || handbuch

  return (
    <section className={`card ${className}`.trim()}>
      {(title || hatWerkzeuge) && (
        <div className="card__header">
          {title && <h2 className="card__title">{title}</h2>}
          {hatWerkzeuge && (
            <span className="card__tools">
              {aktionen}
              {info && <InfoTip label={`Info zu ${title}`}>{info}</InfoTip>}
              {handbuch && <HandbuchButton id={handbuch} />}
            </span>
          )}
        </div>
      )}
      {subtitle && <p className="card__subtitle">{subtitle}</p>}
      {children && <div className="card__body">{children}</div>}
    </section>
  )
}
