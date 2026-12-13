import { Link } from 'react-router-dom'
import { STEPS } from '../data/steps.js'
import './Sidebar.css'

// Häkchen-Symbol für erledigte Schritte
const Check = () => (
  <svg viewBox="0 0 20 20" width="14" height="14" aria-hidden="true">
    <path d="M5 10.5 L8.5 14 L15 6.5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

/*
  Seitenleiste mit allen 7 Schritten.
  currentIndex: welcher Schritt gerade offen ist (0–6).
  Solange es noch kein Speichern gibt, gelten alle Schritte davor als erledigt.
*/
export default function Sidebar({ currentIndex }) {
  const doneCount = currentIndex
  const progress = Math.round((doneCount / STEPS.length) * 100)

  return (
    <aside className="sidebar">
      <p className="sidebar__eyebrow">Dokumentation</p>
      <p className="sidebar__case">P-01 · Knie-TEP re.</p>

      <div className="sidebar__progress" role="progressbar" aria-valuenow={progress} aria-valuemin="0" aria-valuemax="100">
        <span style={{ width: `${Math.max(progress, 3)}%` }} />
      </div>
      <p className="sidebar__progress-text">
        {doneCount} von {STEPS.length} Schritten abgeschlossen
      </p>

      <nav aria-label="Schritte der Dokumentation">
        <ol className="steps">
          {STEPS.map((step, i) => {
            const state = i === currentIndex ? 'current' : i < currentIndex ? 'done' : 'open'
            const label = { current: 'in Bearbeitung', done: 'abgeschlossen', open: 'offen' }[state]
            return (
              <li key={step.slug} className={`steps__item steps__item--${state}`}>
                <Link to={`/schritt/${step.slug}`} aria-current={state === 'current' ? 'step' : undefined}>
                  <span className="steps__circle">{state === 'done' ? <Check /> : i + 1}</span>
                  <span className="steps__text">
                    <span className="steps__title">{step.title}</span>
                    <span className="steps__state">{label}</span>
                  </span>
                </Link>
              </li>
            )
          })}
        </ol>
      </nav>

      <div className="sidebar__privacy">
        <svg viewBox="0 0 16 20" width="16" height="20" aria-hidden="true">
          <path d="M3 8V5a5 5 0 0 1 10 0v3" fill="none" stroke="currentColor" strokeWidth="1.8" />
          <rect x="0" y="8" width="16" height="11" rx="2.5" fill="currentColor" />
        </svg>
        <div>
          <strong>Daten bleiben lokal</strong>
          <p>Nichts wird auf einem Server gespeichert.</p>
        </div>
      </div>
    </aside>
  )
}
