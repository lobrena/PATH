import { useId, useLayoutEffect, useRef } from 'react'
import './TextArea.css'

// Mehrzeiliges Textfeld mit Beschriftung.
// value + onChange kommen von außen: das Feld zeigt nur an, was ihm gegeben wird.
// autoGrow: Feld startet klein (rows) und wächst mit, sobald mehr Text drinsteht.
export default function TextArea({ label, value, onChange, placeholder, rows = 3, autoGrow = false }) {
  const id = useId() // eindeutige ID, damit Label und Feld zusammengehören
  const ref = useRef(null) // direkter Zugriff auf das <textarea> im Browser

  // Nach jeder Änderung des Textes: Höhe an den Inhalt anpassen
  useLayoutEffect(() => {
    if (!autoGrow || !ref.current) return
    const el = ref.current
    el.style.height = 'auto' // erst zurücksetzen, damit es auch wieder schrumpfen kann
    el.style.height = `${el.scrollHeight + 2}px` // + 2px für den Rahmen
  }, [value, autoGrow])

  return (
    <div className="field">
      <label htmlFor={id} className="field__label">
        {label}
      </label>
      <textarea
        ref={ref}
        id={id}
        className={`field__input ${autoGrow ? 'field__input--grow' : ''}`}
        rows={rows}
        value={value}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
      />
    </div>
  )
}
