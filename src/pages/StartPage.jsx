import Topbar from '../components/Topbar.jsx'
import Button from '../components/Button.jsx'
import './StartPage.css'

/*
  Startseite – vorerst eine einfache Version mit "Neu starten".
  Die Karte "Dokumentation fortsetzen" mit Upload und das Dialogfenster
  bauen wir im nächsten Schritt.
*/
export default function StartPage() {
  return (
    <div className="start">
      <Topbar variant="start" />
      <main className="start__main">
        <h1 className="start__title">PATH</h1>
        <p className="start__subtitle">
          dein Begleiter für die Dokumentation im Praktikum – von der Anamnese bis zur Behandlung
        </p>
        <div className="start__actions">
          <Button to="/schritt/stammdaten">Neu starten →</Button>
          <Button variant="secondary" disabled title="Kommt im nächsten Schritt">
            Dokumentation fortsetzen
          </Button>
        </div>
      </main>
    </div>
  )
}
