import { useEffect, useRef, useState } from 'react'
import pinguin from '../assets/PinguInfoPoint.png'
import './IconButtons.css'

/*
  Info-Punkt mit dem Pinguin. Klick öffnet eine kleine Sprechblase mit dem Text.
  Schließt sich bei Klick daneben oder mit Esc.
  Verwendung: <InfoTip>Dein Hinweis-Text</InfoTip>
*/
export default function InfoTip({ children, label = 'Info anzeigen' }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  // Solange die Blase offen ist: auf Klicks daneben und auf Esc achten
  useEffect(() => {
    if (!open) return
    const onClick = (event) => {
      if (ref.current && !ref.current.contains(event.target)) setOpen(false)
    }
    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', onClick)
    document.addEventListener('keydown', onKey)
    // Aufräumen, wenn die Blase wieder zugeht
    return () => {
      document.removeEventListener('mousedown', onClick)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <span className="infotip" ref={ref}>
      <button
        type="button"
        className="infotip__btn"
        aria-label={label}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        <img src={pinguin} alt="" />
      </button>
      {open && (
        <span className="infotip__bubble" role="status">
          {children}
        </span>
      )}
    </span>
  )
}
