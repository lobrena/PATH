import { Link } from 'react-router-dom'
import Topbar from './Topbar.jsx'
import Sidebar from './Sidebar.jsx'
import Button from './Button.jsx'
import { STEPS } from '../data/steps.js'
import './StepLayout.css'

/*
  Rahmen für jeden Schritt: Topbar, Seitenleiste, Titel, Inhalt, Zurück/Weiter.
  Der eigentliche Inhalt eines Schritts kommt über "children" hinein.
*/
export default function StepLayout({ index, children }) {
  const step = STEPS[index]
  const prev = STEPS[index - 1]
  const next = STEPS[index + 1]

  return (
    <div className="app">
      <Topbar />
      <div className="app__body">
        <Sidebar currentIndex={index} />

        <main className="step">
          {/* Nur auf dem Handy sichtbar: kompakte Fortschrittsanzeige */}
          <div className="step__mobile-progress">
            <span>
              Schritt {index + 1} von {STEPS.length}
            </span>
            <div className="step__mobile-bar">
              <span style={{ width: `${((index + 1) / STEPS.length) * 100}%` }} />
            </div>
          </div>

          <header className="step__header">
            <p className="step__eyebrow">
              Schritt {index + 1} von {STEPS.length}
            </p>
            <h1>{step.title}</h1>
            <p className="step__subtitle">{step.subtitle}</p>
          </header>

          <div className="step__content">{children}</div>

          <nav className="step__nav" aria-label="Schritt-Navigation">
            {prev ? (
              <Button variant="secondary" to={`/schritt/${prev.slug}`}>
                ← {prev.title}
              </Button>
            ) : (
              <Button variant="secondary" to="/">
                ← Start
              </Button>
            )}
            {next ? (
              <Button variant="primary" to={`/schritt/${next.slug}`}>
                Weiter: {next.title} →
              </Button>
            ) : (
              <Button variant="primary" to="/">
                Zur Startseite
              </Button>
            )}
          </nav>
          <p className="step__footnote">
            <Link to="/">PATH</Link> · Prototyp – Eingaben werden noch nicht gespeichert
          </p>
        </main>
      </div>
    </div>
  )
}
