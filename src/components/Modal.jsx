import { useEffect, useRef } from 'react'
import './Modal.css'

/*
  Pop-up-Fenster. Nutzt das HTML-Element <dialog>:
  Esc schließt es automatisch, und die Seite dahinter ist gesperrt.
  open: ob es offen ist · onClose: was beim Schließen passieren soll
*/
export default function Modal({ open, onClose, title, icon, children }) {
  const ref = useRef(null)

  // Wenn sich "open" ändert, das Fenster im Browser öffnen bzw. schließen
  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  return (
    <dialog
      ref={ref}
      className="modal"
      onClose={onClose}
      // Klick auf den abgedunkelten Hintergrund schließt das Fenster
      onClick={(event) => {
        if (event.target === ref.current) onClose()
      }}
    >
      <div className="modal__box">
        <header className="modal__header">
          {icon}
          <h2 className="modal__title">{title}</h2>
          <button type="button" className="modal__close" onClick={onClose} aria-label="Schließen">
            ×
          </button>
        </header>
        <div className="modal__content">{children}</div>
      </div>
    </dialog>
  )
}
