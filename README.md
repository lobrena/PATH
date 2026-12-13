# PATH – Physiotherapeutisches Assessment- und Therapie-Handbuch

Web-App für die Praktikumsdokumentation (React + Vite). Läuft nur im Browser, ohne Server.

**Stand: Schritt 1 – Grundgerüst.** Alle Seiten sind klickbar, die Formulare sind noch Platzhalter.

## Starten

Voraussetzung: [Node.js](https://nodejs.org) (Version 20 oder neuer).

```bash
npm install      # einmalig: Pakete installieren
npm run dev      # Entwicklungsserver starten → http://localhost:5173
npm run build    # fertige Seite in den Ordner dist/ bauen
```

## Aufbau

```
src/
  main.jsx            Einstieg: Schrift, Farben, Router
  App.jsx             Welche Adresse zeigt welche Seite
  styles/
    tokens.css        Alle Farben, Abstände, Rundungen (hier Farben ändern!)
    global.css        Grundstile für die ganze Seite
  data/
    steps.js          Die 7 Schritte: Titel, Untertitel, geplante Karten
  components/         Wiederverwendbare Bausteine
    Logo.jsx          PATH-Logo
    Button.jsx        Buttons (primary, accent, secondary, ghost)
    Card.jsx          Weiße Karte mit Titel
    Topbar.jsx        Obere Leiste
    Sidebar.jsx       Seitenleiste mit den 7 Schritten
    StepLayout.jsx    Rahmen für jeden Schritt (Titel, Inhalt, Zurück/Weiter)
  pages/
    StartPage.jsx     Startseite
    StepPage.jsx      Seite für alle 7 Schritte (welcher, steht in der Adresse)
```

Jede Komponente hat ihre eigene CSS-Datei daneben (z. B. `Button.css`).

## Adressen

- `#/` – Startseite
- `#/schritt/stammdaten`, `#/schritt/anamnese`, … `#/schritt/abschluss`

Das `#` in der Adresse (HashRouter) sorgt dafür, dass die Seite auf GitHub Pages ohne Server-Einstellungen funktioniert.

## Nächste Schritte

1. ~~Grundgerüst: Layout, Farben, Navigation~~
2. Startseite fertig + Dialog „Dokumentation fortsetzen“
3. Formular-Bausteine + Stammdaten und Anamnese
4. Befund, Diagnose, Ziele, Verlauf, Abschluss
5. Speichern als PDF mit eingebettetem XML, wieder hochladen
