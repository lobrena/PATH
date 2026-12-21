/**
 * InfoDialog.jsx – Pop-up für „Über PATH“ und „Hilfe“
 * =====================================================================
 *
 * Sieht aus wie das Handbuch-Pop-up (Klassen aus HandbuchAnzeige.css),
 * kann aber nicht angedockt werden. Esc, ✕ oder Klick daneben schließt.
 *
 * VERWENDUNG
 *   <InfoDialog eintrag={INFO.hilfe} onSchliessen={() => setInfo(null)} />
 *   eintrag = { title, content } aus data/infoTexte.jsx; null = geschlossen
 *
 * VERWENDET IN
 *   - components/Topbar.jsx
 */

import { useEffect, useRef } from 'react'
import './HandbuchAnzeige.css'

/**
 * @param {Object}   props
 * @param {{ title: string, content: import('react').ReactNode } | null} props.eintrag
 * @param {Function} props.onSchliessen
 */
export default function InfoDialog({ eintrag, onSchliessen }) {
  if (!eintrag) return null
  return <Fenster eintrag={eintrag} onSchliessen={onSchliessen} />
}

function Fenster({ eintrag, onSchliessen }) {
  const ref = useRef(null)

  useEffect(() => {
    ref.current.showModal()
  }, [])

  return (
    <dialog
      ref={ref}
      className="handbuch handbuch--fenster"
      aria-label={eintrag.title}
      onClose={onSchliessen}
      onClick={(e) => e.target === ref.current && onSchliessen()} // Klick auf den Hintergrund
    >
      <div className="handbuch__kopf">
        <h2 className="handbuch__titel">{eintrag.title}</h2>
        <div className="handbuch__knoepfe">
          <button type="button" className="handbuch__knopf" onClick={onSchliessen} aria-label="Schließen" title="Schließen">
            ✕
          </button>
        </div>
      </div>
      <div className="handbuch__inhalt">{eintrag.content}</div>
    </dialog>
  )
}
