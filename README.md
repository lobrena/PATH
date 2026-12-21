# PATH – Physiotherapeutisches Assessment- und Therapie-Handbuch

Web-App, die Studierende des Instituts Physiotherapie (FH JOANNEUM) Schritt für Schritt durch die
PT-Prozessdokumentation im Praktikum führt – von den Stammdaten bis zum Export als PDF.

- läuft nur im Browser, **ohne Server und ohne Datenbank**
- alle Eingaben bleiben im Browser des jeweiligen Geräts (localStorage)
- Export als **PDF** (Layout des Instituts, mit eingebetteter XML) und als **XML** zum Weiterarbeiten
- gebaut mit **React + Vite**, veröffentlicht über **GitHub Pages**

---

## Starten

Voraussetzung: [Node.js](https://nodejs.org) ab Version 20.

```bash
npm install      # einmalig: Pakete installieren
npm run dev      # Entwicklungsserver → http://localhost:5173
npm run build    # fertige Seite in den Ordner dist/ bauen
npm run preview  # die gebaute Seite aus dist/ lokal ansehen
```

## Veröffentlichen

Bei jedem `git push` auf `main` baut GitHub die Seite automatisch und veröffentlicht sie
(`.github/workflows/deploy.yml`). Fortschritt und Fehler: Reiter **Actions** im Repository.

Einmalig einzustellen: *Settings → Pages → Source: „GitHub Actions“*.

`vite.config.js` verwendet `base: './'` (relative Pfade) und die App einen **HashRouter**
(Adressen wie `…/#/schritt/anamnese`) – so funktioniert die Seite auf GitHub Pages ohne weitere Einstellungen.

---

## Funktionen

| Bereich | Was es gibt |
|---|---|
| Startseite | Neu starten, Dokumentation fortsetzen (aus dem Browser oder aus XML/PDF), Über PATH, Hilfe |
| 8 Schritte | Stammdaten · Anamnese · Planung · Untersuchung · Diagnose & Behandlung · Verlauf · Evaluierung · Abschluss & Export |
| Seitenleiste | einklappbar, Status je Schritt: offen / in Bearbeitung / abgeschlossen (Haken „Schritt abgeschlossen“) |
| Hilfen | Info-Pinguin (kurzer Tipp) und Handbuch-Auszug je Karte – als Pop-up oder rechts angedockt |
| Zeichnen | Body Chart (1.4), Haltungs-Grafik (3.1) – mit Maus, Finger oder Stift |
| Skalen | VAS/NRS für Symptome (1.4) und NRS für Aktivitäten A1, P1 … (1.6) |
| Hypothesen | in 2.1 schreiben, in 4.1 aus 2.1 laden und bewerten (fett / durchgestrichen / kursiv) |
| Export | PDF im Layout des Instituts (immer hell) und XML; beides wieder ladbar |
| Darstellung | heller und dunkler Modus (☾ / ☀︎ in der Topbar), am Handy und Tablet nutzbar |

---

## Aufbau

```
index.html                Titel, Favicon, Skript gegen Aufblitzen im dunklen Modus
vite.config.js            Vite-Einstellungen (base: './')
public/                   Favicon (SVG + PNG für Safari)
.github/workflows/        automatisches Veröffentlichen auf GitHub Pages

src/
  main.jsx                Einstieg: Schrift, Farben, Router, gemeinsamer Speicher
  App.jsx                 welche Adresse zeigt welche Seite

  styles/
    tokens.css            ALLE Farben, Abstände, Rundungen (hier Farben ändern)
    dunkelmodus.css       dieselben Token mit dunklen Werten + neue Token
    global.css            Grundstile für die ganze Seite

  state/
    DokuContext.jsx       gemeinsamer Speicher aller Eingaben (useFeld, useDaten …)
    HandbuchContext.jsx   welcher Handbuch-Eintrag offen ist, Pop-up oder Panel

  data/
    steps.js              die 8 Schritte (slug, Titel, Untertitel)
    schrittStatus.js      offen / in Bearbeitung / abgeschlossen
    handbuchTexte.jsx     Texte der Handbuch-Auszüge (Schlüssel = handbuch="…" der Karte)
    infoTexte.jsx         Texte für „Über PATH“ und „Hilfe“
    hypothesen.js         die 10 Hypothesen-Kategorien (2.1 und 4.1)
    hypothesenLaden.js    Regeln zum Übernehmen der Hypothesen aus 2.1 nach 4.1
    symptome.js           Symptom-Farben (Body Chart, Haltung, VAS, PDF)
    kennungen.js          A1, A2, P1 … für die Tabelle in 1.6
    koerper.js, haltung.js  Zeichnungen der Körper- und Haltungs-Grafik
    thema.js              heller / dunkler Modus

  components/             wiederverwendbare Bausteine, jeweils mit eigener CSS-Datei
                          (Card, TextFeld, Tabelle, BodyChart, VasNrs, HypothesenListe,
                           HandbuchAnzeige, FortsetzenDialog, Topbar, Sidebar, StepLayout …)

  steps/                  Inhalt der 8 Schritte (Stammdaten.jsx … Abschluss.jsx)
  pages/                  StartPage.jsx, StepPage.jsx

  export/
    inhalt.js             welche Felder in welcher Reihenfolge in die PDF kommen
    pdfExport.js          PDF erstellen (pdf-lib)
    xmlExport.js          XML erstellen und wieder einlesen (mit Prüfung)
    dateiLaden.js         XML oder PDF beim „Fortsetzen“ einlesen
    pdfLesen.js           eingebettete XML aus einer PATH-PDF holen
    herunterladen.js      Datei im Browser herunterladen
```

Jede Datei beginnt mit einem Kommentar, der erklärt, wofür sie da ist und was sie speichert.

---

## So funktioniert das Speichern

Alle Eingaben liegen in **einem** Objekt im gemeinsamen Speicher (`state/DokuContext.jsx`),
z. B. `{ 'anamnese.geschichte': 'Seit 3 Wochen …', 'stammdaten.alter': '67' }`.
Es wird bei jeder Änderung im Browser gespeichert (`localStorage`, Schlüssel `path.dokumentation`).

Ein Feld wird so angebunden:

```jsx
const [text, setText] = useFeld('anamnese.geschichte')
```

Für Textfelder gibt es die Kurzform:

```jsx
<TextFeld speicher="anamnese.geschichte" titel="1.3 Geschichte" />
```

**Wichtig:** `useState` nur für vorübergehende Einstellungen (gewähltes Werkzeug, offener Dialog) –
alles, was zur Dokumentation gehört, über `useFeld`, sonst geht es beim Schrittwechsel verloren
und fehlt in PDF und XML.

---

## Häufige Änderungen

**Neues Feld in einem Schritt**
1. Im Schritt (`src/steps/…`) `useFeld('<schritt>.<name>')` bzw. `<TextFeld speicher="…">` einbauen
2. In `src/export/inhalt.js` eintragen – sonst fehlt es in der PDF

**Handbuch-Auszug für eine Karte**
- Eintrag in `src/data/handbuchTexte.jsx` mit demselben Schlüssel wie `handbuch="…"` der Karte.
  Ohne Eintrag erscheint kein Buch-Symbol.

**Kurzer Tipp (Info-Pinguin)**
- bei einer Karte: `<Card info="…">`
- bei einer Hypothesen-Kategorie: `info: '…'` in `src/data/hypothesen.js`

**Farben ändern**
- `src/styles/tokens.css` (hell) und `src/styles/dunkelmodus.css` (dunkel)
- Symptom-Farben: `src/data/symptome.js` (die `id` nie ändern – sie wird gespeichert)

**Neuer Schritt**
1. Eintrag in `src/data/steps.js`
2. Komponente in `src/steps/` anlegen
3. In `src/pages/StepPage.jsx` unter `STEP_CONTENT` eintragen
4. Felder in `src/export/inhalt.js` eintragen

---

## Datenschutz

- Keine Server, keine Datenbank, keine Verbindung zu Dritten (auch die Schrift Inter wird mitgeliefert).
- Eingaben liegen nur im Browser des verwendeten Geräts; „Neu starten“ löscht sie.
- Patient:innendaten müssen anonymisiert sein: keine Namen, Geburtsdaten oder Adressen.

## Hinweise

- Eine PDF, die nachträglich bearbeitet oder neu gespeichert wird (z. B. in Vorschau), kann die
  eingebettete XML verlieren und lässt sich dann nicht mehr laden – zum Weiterarbeiten die XML aufbewahren.
- Safari zeigt SVG-Favicons nicht zuverlässig an; deshalb gibt es zusätzlich `favicon-32.png`.
  Safari speichert Favicons sehr lange – ein altes Symbol auf `localhost` ist kein Fehler im Projekt.
