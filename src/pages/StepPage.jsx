/**
 * StepPage.jsx – Seite für einen Schritt (Route „/schritt/:slug“)
 * =====================================================================
 *
 * Liest den Schritt aus der Adresse (z. B. #/schritt/anamnese) und zeigt
 * dessen Inhalt im gemeinsamen Rahmen (StepLayout: Seitenleiste, Titel,
 * Weiter/Zurück, „Schritt abgeschlossen“).
 * Unbekannte Adresse → zurück zur Startseite.
 *
 * NEUEN SCHRITT HINZUFÜGEN
 *   1. Eintrag in data/steps.js (slug, title …)
 *   2. Komponente in steps/ anlegen
 *   3. hier in STEP_CONTENT unter demselben slug eintragen
 *   4. Felder in export/inhalt.js eintragen (für die PDF)
 */

import { Navigate, useParams } from 'react-router-dom'
import StepLayout from '../components/StepLayout.jsx'
import Stammdaten from '../steps/Stammdaten.jsx'
import Anamnese from '../steps/Anamnese.jsx'
import Planung from '../steps/Planung.jsx'
import Untersuchung from '../steps/Untersuchung.jsx'
import Diagnose from '../steps/Diagnose.jsx'
import Verlauf from '../steps/Verlauf.jsx'
import Evaluierung from '../steps/Evaluierung.jsx'
import Abschluss from '../steps/Abschluss.jsx'
import { stepIndex } from '../data/steps.js'

// slug aus data/steps.js → Inhalt des Schritts
const STEP_CONTENT = {
  stammdaten: Stammdaten,
  anamnese: Anamnese,
  planung: Planung,
  untersuchung: Untersuchung,
  diagnose: Diagnose,
  verlauf: Verlauf,
  evaluierung: Evaluierung,
  abschluss: Abschluss,
}

export default function StepPage() {
  const { slug } = useParams()
  const index = stepIndex(slug)
  const Content = STEP_CONTENT[slug]

  if (index === -1 || !Content) return <Navigate to="/" replace />

  return (
    <StepLayout index={index}>
      <Content />
    </StepLayout>
  )
}
