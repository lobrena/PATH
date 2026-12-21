import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'

// Inter wird mitgeliefert statt von Google Fonts geladen:
// keine Verbindung zu Google, also DSGVO-freundlich.
import '@fontsource/inter/400.css'
import '@fontsource/inter/500.css'
import '@fontsource/inter/600.css'
import '@fontsource/inter/700.css'
import '@fontsource/inter/800.css'

import './styles/tokens.css'
import './styles/global.css'
import './styles/dunkelmodus.css' // nach tokens.css: überschreibt die Farben im dunklen Modus
import App from './App.jsx'
import { DokuProvider } from './state/DokuContext.jsx'

// HashRouter: Adressen sehen aus wie .../#/schritt/anamnese.
// Das funktioniert auf GitHub Pages ohne Server-Einstellungen.
// DokuProvider: gemeinsamer Speicher für alle Eingaben (state/DokuContext.jsx).
createRoot(document.getElementById('root')).render(
    <StrictMode>
        <HashRouter>
            <DokuProvider>
                <App />
            </DokuProvider>
        </HashRouter>
    </StrictMode>,
)