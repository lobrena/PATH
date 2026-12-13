import { Navigate, useParams } from 'react-router-dom'
import StepLayout from '../components/StepLayout.jsx'
import Card from '../components/Card.jsx'
import Anamnese from '../steps/Anamnese.jsx'
import Stammdaten from '../steps/Stammdaten.jsx'
import { STEPS, stepIndex } from '../data/steps.js'

// Welche Schritte schon ein echtes Formular haben. Neue kommen hier dazu.
const STEP_CONTENT = {
    anamnese: Anamnese,
    stammdaten: Stammdaten
}

export default function StepPage() {
    const { slug } = useParams()
    const index = stepIndex(slug)
    if (index === -1) return <Navigate to="/" replace />

    const step = STEPS[index]
    const Content = STEP_CONTENT[slug]

    return (
        <StepLayout index={index}>
            {Content ? (
                <Content />
            ) : (
                <div className="card-grid">
                    {step.sections.map((section) => (
                        <Card key={section} title={section}>
                            <div className="placeholder">Formular folgt</div>
                        </Card>
                    ))}
                </div>
            )}
        </StepLayout>
    )
}

