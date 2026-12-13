import { useState } from 'react'
import Modal from './Modal.jsx'
import { HANDBUCH } from '../data/handbuch.jsx'
import buchIcon from '../assets/handbuch.svg'
import './IconButtons.css'

/*
  Buch-Button, der den passenden Handbuch-Text als Pop-up öffnet.
  id = Schlüssel des Eintrags in src/data/handbuch.jsx, z. B. "stammdaten.patient"
*/
export default function HandbuchButton({ id }) {
  const [open, setOpen] = useState(false)
  const eintrag = HANDBUCH[id]
  if (!eintrag) return null // kein Text hinterlegt → kein Button

  return (
    <>
        <button
            type="button"
            className="handbuch-btn"
            onClick={() => setOpen(true)}
            aria-label={`Handbuch: ${eintrag.title}`}
            title="Im Handbuch nachlesen"
        >
            <img src={buchIcon} alt="" />
        </button>
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title={eintrag.title}
        icon={<img src={buchIcon} alt="" className="modal__icon" />}
      >
        {eintrag.content}
      </Modal>
    </>
  )
}
