/**
 * HandbuchButton.jsx – Buch-Knopf im Kopf einer Karte
 * =====================================================================
 *
 * Öffnet den passenden Eintrag aus data/handbuchTexte.jsx. Angezeigt wird er
 * nicht hier, sondern zentral in components/HandbuchAnzeige.jsx (Pop-up oder
 * Panel rechts) – deshalb kann ein angedocktes Panel beim Klick auf eine
 * andere Karte einfach den Inhalt wechseln.
 *
 * VERWENDUNG (über Card.jsx)
 *   <Card … handbuch="stammdaten.patient">
 *   Gibt es zum Schlüssel keinen Eintrag, wird kein Knopf angezeigt.
 *
 * Styles: IconButtons.css (.handbuch-btn)
 */

import { useHandbuch } from '../state/HandbuchContext.jsx'
import { HANDBUCH } from '../data/handbuchTexte.jsx'
import buchIcon from '../assets/handbuch.svg'
import './IconButtons.css'

/** @param {{ id: string }} props  Schlüssel in data/handbuchTexte.jsx */
export default function HandbuchButton({ id }) {
  const { oeffnen } = useHandbuch()
  const eintrag = HANDBUCH[id]
  if (!eintrag) return null

  return (
    <button
      type="button"
      className="handbuch-btn"
      onClick={() => oeffnen(id)}
      aria-label={`Handbuch: ${eintrag.title}`}
      title="Im Handbuch nachlesen"
    >
      <img src={buchIcon} alt="" />
    </button>
  )
}
