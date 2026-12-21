/**
 * pdfExport.js – die Dokumentation als PDF (mit eingebetteter XML)
 * =====================================================================
 *
 * ZWECK
 *   Erstellt im Browser eine PDF aus allen Eingaben – ohne Server.
 *   Aufbau angelehnt an die Vorlage des Instituts (PT-Prozessdokumentation):
 *   - jede Seite: Kopfzeile „Institut PHYSIOTHERAPIE“ + Logo FH JOANNEUM,
 *     Fußzeile als gelber Balken mit „PT-Prozessdokumentation · Seite x von y“
 *   - Seite 1: Titel, unten links Praktikant:in, rechts Patient:in (Stammdaten)
 *   - ab Seite 2: alle Kapitel in der Reihenfolge von export/inhalt.js
 *   - jedes Kapitel beginnt auf einer neuen Seite
 *   - Überschriften schwarz; unterstrichen ist nur der Titel, nicht die Nummer
 *   Die XML-Datei mit allen Daten (export/xmlExport.js) wird als
 *   Anhang in die PDF eingebettet – so kann die PDF später wieder in
 *   PATH geladen werden.
 *
 * VERWENDET IN
 *   - steps/Abschluss.jsx (wird erst beim Klick auf „Exportieren“ geladen)
 *
 * BIBLIOTHEKEN
 *   pdf-lib          PDF erstellen, Text/Linien/Formen zeichnen, Anhang einbetten
 *   @pdf-lib/fontkit eigene Schrift (Inter) einbetten – nötig für Umlaute & Sonderzeichen
 *   @fontsource/inter  die Schriftdateien (dieselbe Schrift wie auf der Website)
 *   assets/fh-joanneum-logo.png  Logo für die Kopfzeile (aus der Vorlage des Instituts)
 *
 * KOORDINATEN
 *   Eine PDF zählt von UNTEN nach oben (y = 0 ist der untere Rand).
 *   Der „Schreiber“ unten merkt sich die aktuelle Höhe (this.y) und geht
 *   beim Schreiben nach unten. Ist die Seite voll, beginnt er eine neue.
 *
 * FARBEN
 *   Werden beim Export aus styles/tokens.css gelesen (z. B. --text, --fh-gold),
 *   damit Farben nur an einer Stelle festgelegt sind.
 *
 * AUFBAU DIESER DATEI
 *   1. Einstellungen (Seitengröße, Ränder)
 *   2. pdfErstellen() – Hauptfunktion (export)
 *   3. Deckblatt, Kopf-/Fußzeilen und Kapitel
 *   4. Zeichnungen: Body Chart, VAS/NRS, Haltungs-Grafik
 *   5. Schreiber – Text, Überschriften, Tabellen mit Seitenumbruch
 *   6. Hilfsfunktionen (Farben, Sonderzeichen, Datum)
 */

import { PDFDocument, rgb } from 'pdf-lib'
import fontkit from '@pdf-lib/fontkit'
// ?url → Vite liefert die Adresse der Schriftdatei, die dann geladen wird
import interNormalUrl from '@fontsource/inter/files/inter-latin-400-normal.woff?url'
import interFettUrl from '@fontsource/inter/files/inter-latin-700-normal.woff?url'
import interKursivUrl from '@fontsource/inter/files/inter-latin-400-italic.woff?url'
import logoUrl from '../assets/fh-joanneum-logo.png?url'
import { INHALT } from './inhalt.js'
import { alsXml } from './xmlExport.js'
import { KOERPER } from '../data/koerper.js'
import { HALTUNG } from '../data/haltung.js'
import { HYPOTHESEN } from '../data/hypothesen.js'
import { farbWert, symptomListe } from '../data/symptome.js'
import { kennungen, nrsListe } from '../data/kennungen.js'

// ---------- 1. Einstellungen ----------

const SEITE = [595.28, 841.89] // A4 in Punkt (1 Punkt = 1/72 Zoll)
const RAND = 50 // Rand links und rechts
const RAND_OBEN = 90 // oben: Platz für die Kopfzeile mit Logo
const RAND_UNTEN = 70 // unten: Platz für die Fußzeile
const BREITE = SEITE[0] - 2 * RAND // nutzbare Breite
const SPALTEN_ABSTAND = 28 // Abstand zwischen zwei Spalten (Deckblatt, 1.1 / 1.2)

/** Skalen der VAS/NRS – gleiche Liste wie ARTEN in components/VasNrs.jsx */
const VAS_ARTEN = [
  { id: 'max', titel: 'max.' },
  { id: 'aktuell', titel: 'aktuell' },
]

// ---------- 2. Hauptfunktion ----------

/**
 * Erstellt die PDF.
 * @param {Object} daten  alle Daten aus dem gemeinsamen Speicher (useDaten())
 * @returns {Promise<Uint8Array>} die fertige PDF-Datei
 */
export async function pdfErstellen(daten) {
  const doc = await PDFDocument.create()
  doc.registerFontkit(fontkit)

  // Schriften laden und einbetten (subset: nur die verwendeten Zeichen → kleine Datei)
  const [normal, fett, kursiv] = await Promise.all(
    [interNormalUrl, interFettUrl, interKursivUrl].map(async (url) => {
      const bytes = await fetch(url).then((r) => r.arrayBuffer())
      return doc.embedFont(bytes, { subset: true })
    }),
  )

  const logo = await doc.embedPng(await fetch(logoUrl).then((r) => r.arrayBuffer()))

  const s = new Schreiber(doc, { normal, fett, kursiv }, farbenAusTokens())

  deckblatt(s, daten)
  s.neueSeite() // Anamnese beginnt auf Seite 2
  for (const kapitel of INHALT) {
    if (kapitel.titel === 'Stammdaten') continue // steht schon auf dem Deckblatt
    kapitelSchreiben(s, kapitel, daten)
  }
  kopfUndFusszeilen(s, logo)

  // Angaben zur Datei (sieht man z. B. in der Vorschau unter „Informationen“)
  doc.setTitle('PT-Prozessdokumentation')
  doc.setCreator('PATH – Physiotherapeutisches Assessment- und Therapie-Handbuch')
  doc.setLanguage('de-AT')

  // XML mit allen Daten als Anhang einbetten
  await doc.attach(new TextEncoder().encode(alsXml(daten)), 'PATH-Daten.xml', {
    mimeType: 'application/xml',
    description: 'Alle Eingaben dieser Dokumentation – zum Weiterbearbeiten in PATH',
    creationDate: new Date(),
    modificationDate: new Date(),
  })

  return doc.save()
}

// ---------- 3. Deckblatt und Kapitel ----------

/**
 * Seite 1: Titel oben, unten zwei Spalten –
 * links Praktikant:in, rechts Patient:in (Felder und Titel aus export/inhalt.js)
 */
function deckblatt(s, daten) {
  s.y = SEITE[1] - 260
  s.text('PT-Prozessdokumentation', { font: s.schrift.fett, groesse: 30 })
  s.seite.drawRectangle({ x: RAND, y: s.y - 6, width: 70, height: 3, color: s.farbe.gold }) // kurzer gelber Strich
  s.abstand(22)
  s.text(`Erstellt am ${datumText(new Date().toISOString().slice(0, 10))} mit PATH – Physiotherapeutisches Assessment- und Therapie-Handbuch`, {
    groesse: 9,
    farbe: s.farbe.muted,
  })

  const [praktikant, patient] = INHALT[0].abschnitte // Kapitel „Stammdaten“
  const name = [daten['stammdaten.vorname'], daten['stammdaten.nachname']].filter(Boolean).join(' ')

  s.y = 400 // untere Hälfte der Seite
  s.spalten(
    () => {
      s.abschnitt('Praktikant:in', 0)
      s.feld('Name', name)
      for (const feld of praktikant.felder.filter((f) => !['stammdaten.vorname', 'stammdaten.nachname'].includes(f.name))) {
        feldSchreiben(s, feld, daten)
      }
    },
    () => {
      s.abschnitt('Patient:in', 0)
      for (const feld of patient.felder) feldSchreiben(s, feld, daten)
    },
  )
}

/** Auf jeder Seite: Kopfzeile wie in der Vorlage und gelbe Fußzeile mit Seitenzahl */
function kopfUndFusszeilen(s, logo) {
  const seiten = s.doc.getPages()
  const logoHoehe = 24
  const logoBreite = (logo.width / logo.height) * logoHoehe
  seiten.forEach((seite, i) => {
    // Kopfzeile: links „Institut PHYSIOTHERAPIE“, rechts Logo, darunter gelbe Doppellinie
    const oben = SEITE[1] - 36
    seite.drawText('Institut PHYSIOTHERAPIE', { x: RAND, y: oben - logoHoehe + 3, size: 9, font: s.schrift.normal, color: s.farbe.text })
    seite.drawImage(logo, { x: RAND + BREITE - logoBreite, y: oben - logoHoehe, width: logoBreite, height: logoHoehe })
    const linieY = oben - logoHoehe - 8
    seite.drawLine({ start: { x: RAND, y: linieY }, end: { x: RAND + BREITE, y: linieY }, thickness: 1.2, color: s.farbe.gold })
    seite.drawLine({ start: { x: RAND, y: linieY - 2.5 }, end: { x: RAND + BREITE, y: linieY - 2.5 }, thickness: 0.5, color: s.farbe.gold })

    // Fußzeile: gelber Balken, links Titel, rechts Seitenzahl
    const y = 34
    seite.drawRectangle({ x: RAND, y, width: BREITE, height: 17, color: s.farbe.gold })
    seite.drawText('PT-Prozessdokumentation', { x: RAND + 6, y: y + 5, size: 9, font: s.schrift.fett, color: s.farbe.text })
    const t = `Seite ${i + 1} von ${seiten.length}`
    seite.drawText(t, { x: RAND + BREITE - 6 - s.schrift.normal.widthOfTextAtSize(t, 9), y: y + 5, size: 9, font: s.schrift.normal, color: s.farbe.text })
  })
}

/** Ein Kapitel aus export/inhalt.js schreiben */
function kapitelSchreiben(s, kapitel, daten) {
  s.kapitel(kapitel.titel)
  for (const abschnitt of kapitel.abschnitte) {
    // zwei Felder nebeneinander, jedes mit eigener Überschrift (z. B. 1.1 und 1.2)
    if (abschnitt.nebeneinander) {
      s.platz(90)
      s.spalten(
        ...abschnitt.nebeneinander.map((feld) => () => {
          s.abschnitt(feld.titel, 0)
          feldSchreiben(s, { ...feld, titel: undefined }, daten)
        }),
      )
      continue
    }
    // Überschrift nicht allein am Seitenende: bei Zeichnungen gleich genug Platz verlangen
    const typen = abschnitt.felder.map((f) => f.typ)
    const mindestPlatz = typen.includes('bodychart') ? 300 : typen.includes('vas') ? 130 : 50
    if (abschnitt.titel) s.abschnitt(abschnitt.titel, mindestPlatz)
    for (const feld of abschnitt.felder) feldSchreiben(s, feld, daten)
  }
}

/** Ein Feld je nach Typ schreiben (Typen: siehe export/inhalt.js) */
function feldSchreiben(s, feld, daten) {
  const wert = daten[feld.name]
  switch (feld.typ) {
    case 'datum':
      return s.feld(feld.titel, datumText(wert))
    case 'tabelle': {
      if (feld.titel) s.feldTitel(feld.titel)
      let zeilen = Array.isArray(wert) ? wert : []
      if (feld.kennung) {
        // 'A' → 'A1', 'A2' … wie auf der Website (nur zum Drucken, gespeichert bleibt 'A')
        const k = kennungen(zeilen, feld.kennung)
        zeilen = zeilen.map((z) => ({ ...z, [feld.kennung]: k[z.id] ?? '' }))
      }
      return s.tabelle(feld.spalten, zeilen, feld.breiten)
    }
    case 'kontext':
      return kontextSchreiben(s, feld.titel, wert)
    case 'hypothesen':
      return hypothesenSchreiben(s, wert)
    case 'bodychart':
      return bodyChartZeichnen(s, wert)
    case 'vas': {
      // Einträge der Skala: Symptome der Body Chart oder Aktivitäten aus 1.6
      const liste = feld.aktivitaeten ? nrsListe(daten[feld.aktivitaeten], 'art') : symptomListe(daten[feld.bodyChart])
      if (feld.titel) s.feldTitel(feld.titel)
      return vasZeichnen(s, wert, liste)
    }
    case 'haltung':
      return haltungZeichnen(s, wert)
    default:
      return s.feld(feld.titel, wert)
  }
}

/** Kontextfaktoren: eine Zeile pro Faktor, mit + oder − davor */
function kontextSchreiben(s, titel, zeilen) {
  s.feldTitel(titel)
  const eintraege = (Array.isArray(zeilen) ? zeilen : []).filter((z) => z.faktor?.trim())
  if (eintraege.length === 0) return s.leer()
  for (const z of eintraege) {
    s.text(`${z.wertung || '·'}   ${z.faktor}`, { einzug: 8 })
  }
  s.abstand(6)
}

/** 4.1 Hypothesenevaluierung: fett = bestätigt, durchgestrichen = verworfen, kursiv = nicht überprüft */
function hypothesenSchreiben(s, liste) {
  const eintraege = Array.isArray(liste) ? liste.filter((h) => h.text?.trim()) : []
  // Legende – jedes Wort im Stil, den es beschreibt
  const trenner = { text: '   ·   ', farbe: s.farbe.muted }
  s.textTeile(
    [
      { text: 'Legende:   ', farbe: s.farbe.muted },
      { text: 'bestätigt', font: s.schrift.fett },
      trenner,
      { text: 'verworfen', durchgestrichen: true },
      trenner,
      { text: 'noch nicht überprüft', font: s.schrift.kursiv },
      trenner,
      { text: 'neu erstellt (neu)' },
    ],
    9,
  )
  s.abstand(6)
  if (eintraege.length === 0) return s.leer()

  for (const kategorie of HYPOTHESEN) {
    const inKategorie = eintraege.filter((h) => h.kategorie === kategorie.id)
    if (inKategorie.length === 0) continue
    s.feldTitel(kategorie.titel)
    for (const h of inKategorie) {
      const stil = {
        bestaetigt: { font: s.schrift.fett },
        verworfen: { durchgestrichen: true },
        offen: { font: s.schrift.kursiv },
        neu: {},
      }[h.status] ?? {}
      s.text(`– ${h.text}${h.status === 'neu' ? ' (neu)' : ''}`, { einzug: 8, ...stil })
    }
    s.abstand(6)
  }
}

// ---------- 4. Zeichnungen ----------

/** Body Chart: vier Ansichten nebeneinander mit allen Markierungen, darunter die Symptom-Liste */
function bodyChartZeichnen(s, wert) {
  const { elemente = [], texte = {} } = wert && !Array.isArray(wert) ? wert : {}
  const ansichten = ['vorne', 'links', 'hinten', 'rechts']
  const abstand = 12
  const massstab = (BREITE - abstand * 3) / 4 / 200 // jede Ansicht ist 200 × 430
  const hoehe = 430 * massstab

  s.platz(hoehe + 20)
  const oben = s.y
  ansichten.forEach((ansicht, i) => {
    const x = RAND + i * (200 * massstab + abstand)
    // Körper: Linien der Zeichnung (als gefüllte Flächen gespeichert)
    s.seite.drawSvgPath(KOERPER[ansicht].linien, { x, y: oben, scale: massstab, color: s.farbe.text })

    for (const el of elemente.filter((e) => e.ansicht === ansicht)) {
      const farbe = hexZuRgb(farbWert(el.farbe))
      if (el.typ === 'form') {
        s.seite.drawSvgPath(ellipsenPfad(el), {
          x, y: oben, scale: massstab, color: farbe, opacity: 0.5, borderColor: farbe, borderWidth: 0.8,
        })
      } else if (el.typ === 'linie') {
        s.seite.drawSvgPath(punkteZuPfad(el.punkte), { x, y: oben, scale: massstab, borderColor: farbe, borderWidth: 1.3 })
      } else if (el.typ === 'check') {
        const p = `M${el.x - 6} ${el.y} L${el.x - 2} ${el.y + 4.5} L${el.x + 7} ${el.y - 5.5}`
        s.seite.drawSvgPath(p, { x, y: oben, scale: massstab, borderColor: s.farbe.success, borderWidth: 1.5 })
      }
      // Nummer in die Mitte der Form bzw. ans Ende der Linie
      if (el.nummer != null && el.typ !== 'check') {
        const pos = el.typ === 'form' ? { x: el.cx, y: el.cy } : { x: el.punkte.at(-1)[0] + 8, y: el.punkte.at(-1)[1] }
        const t = String(el.nummer)
        const g = 7.5
        s.seite.drawText(t, {
          x: x + pos.x * massstab - s.schrift.fett.widthOfTextAtSize(t, g) / 2,
          y: oben - pos.y * massstab - g / 3,
          size: g, font: s.schrift.fett, color: s.farbe.text,
        })
      }
    }
    // Name der Ansicht darunter
    const name = ansicht
    s.seite.drawText(name, {
      x: x + (200 * massstab - s.schrift.normal.widthOfTextAtSize(name, 8)) / 2,
      y: oben - hoehe - 10, size: 8, font: s.schrift.normal, color: s.farbe.muted,
    })
  })
  s.y = oben - hoehe - 22

  // Symptom-Liste: Nummer + Beschreibung
  const nummern = Object.keys(texte).map(Number).sort((a, b) => a - b)
  for (const n of nummern) {
    if (texte[n]?.trim()) s.feld(`Symptom ${n}`, texte[n])
  }
}

/** VAS/NRS: eine Skala 0–10 pro Art, Kreise mit Symptom-Nummer in der Farbe der Body Chart */
function vasZeichnen(s, werte, liste) {
  const links = RAND + 60
  const rechts = RAND + BREITE - 20
  let etwasDa = false

  for (const art of VAS_ARTEN) {
    // nur Einträge, die es noch gibt; gespeichert unter schluessel (1.6) bzw. nummer (Body Chart)
    const eintraege = liste
      .map((e) => ({ nummer: e.nummer, farbe: e.farbe, wert: werte?.[art.id]?.[e.schluessel ?? e.nummer] }))
      .filter((e) => e.wert != null)
    if (eintraege.length === 0) continue
    etwasDa = true

    // gleiche Werte übereinander stapeln
    const stufen = {}
    for (const e of eintraege) {
      e.stufe = stufen[e.wert] ?? 0
      stufen[e.wert] = e.stufe + 1
    }
    const hoehe = 34 + Math.max(...eintraege.map((e) => e.stufe)) * 15
    s.platz(hoehe + 14)
    const linieY = s.y - hoehe + 8

    s.seite.drawText(art.titel, { x: RAND, y: linieY - 3, size: 9.5, font: s.schrift.fett, color: s.farbe.text })
    s.seite.drawText('0', { x: links - 12, y: linieY - 3, size: 8, font: s.schrift.normal, color: s.farbe.muted })
    s.seite.drawText('10', { x: rechts + 5, y: linieY - 3, size: 8, font: s.schrift.normal, color: s.farbe.muted })
    s.seite.drawLine({ start: { x: links, y: linieY }, end: { x: rechts, y: linieY }, thickness: 1, color: s.farbe.muted, dashArray: [3, 2] })
    for (let i = 0; i <= 10; i++) {
      const x = links + ((rechts - links) * i) / 10
      s.seite.drawLine({ start: { x, y: linieY - 4 }, end: { x, y: linieY + 4 }, thickness: 1, color: s.farbe.muted })
    }
    for (const e of eintraege) {
      const x = links + ((rechts - links) * e.wert) / 10
      const y = linieY + 11 + e.stufe * 15
      const farbe = e.farbe ? hexZuRgb(e.farbe) : s.farbe.faint
      s.seite.drawCircle({ x, y, size: 6.5, color: farbe, opacity: 0.55, borderColor: farbe, borderWidth: 1 })
      const t = String(e.nummer)
      s.seite.drawText(t, { x: x - s.schrift.fett.widthOfTextAtSize(t, 7.5) / 2, y: y - 2.6, size: 7.5, font: s.schrift.fett, color: s.farbe.text })
    }
    s.y -= hoehe + 4

    // Werte zusätzlich als Text, z. B. „1: 9/10 · 2: 3/10“
    const text = eintraege
      .map((e) => `${e.nummer}: ${String(e.wert).replace('.', ',')}/10`)
      .join('   ·   ')
    s.text(text, { einzug: 60, groesse: 8.5, farbe: s.farbe.muted })
    s.abstand(8)
  }
  if (!etwasDa) s.leer()
}

/** Haltungs-Grafik: Strichfigur seitlich und frontal, mit den gezeichneten Strichen */
function haltungZeichnen(s, striche) {
  const liste = Array.isArray(striche) ? striche : []
  const massstab = 0.44 // Ansicht 160 × 510 → ca. 70 × 224 Punkt
  const breite = 160 * massstab
  const hoehe = 510 * massstab

  // Titel und Grafik zusammen auf eine Seite
  s.platz(liste.length ? hoehe + 40 : 30)
  s.feldTitel('Grafik zur Inspektion')
  if (liste.length === 0) return s.leer()
  s.platz(hoehe + 20)
  const oben = s.y
  ;['seitlich', 'frontal'].forEach((ansicht, i) => {
    const x = RAND + 20 + i * (breite + 40)
    s.seite.drawSvgPath(HALTUNG[ansicht], { x, y: oben, scale: massstab, borderColor: s.farbe.text, borderWidth: 1 })
    for (const st of liste.filter((l) => l.ansicht === ansicht)) {
      s.seite.drawSvgPath(punkteZuPfad(st.punkte), {
        x, y: oben, scale: massstab, borderColor: hexZuRgb(farbWert(st.farbe)), borderWidth: 1.4,
      })
    }
    s.seite.drawText(ansicht, {
      x: x + (breite - s.schrift.normal.widthOfTextAtSize(ansicht, 8)) / 2,
      y: oben - hoehe - 10, size: 8, font: s.schrift.normal, color: s.farbe.muted,
    })
  })
  s.y = oben - hoehe - 24
}

// ---------- 5. Schreiber ----------

/**
 * Schreibt von oben nach unten auf die Seiten und beginnt automatisch
 * eine neue Seite, wenn der Platz nicht reicht.
 */
class Schreiber {
  constructor(doc, schrift, farbe) {
    this.doc = doc
    this.schrift = schrift // { normal, fett, kursiv }
    this.farbe = farbe // Farben aus tokens.css
    this.x0 = RAND // linker Rand der aktuellen Spalte
    this.breite = BREITE // Breite der aktuellen Spalte
    this.neueSeite()
  }

  neueSeite() {
    this.seite = this.doc.addPage(SEITE)
    this.y = SEITE[1] - RAND_OBEN
  }

  /**
   * Mehrere Spalten nebeneinander. Jede Funktion schreibt eine Spalte;
   * danach geht es unter der längsten Spalte weiter.
   * (Für kurze Inhalte gedacht – innerhalb einer Spalte gibt es keinen Seitenumbruch.)
   */
  spalten(...inhalte) {
    const start = this.y
    const breite = (BREITE - SPALTEN_ABSTAND * (inhalte.length - 1)) / inhalte.length
    let tiefste = start
    inhalte.forEach((schreibe, i) => {
      this.y = start
      this.x0 = RAND + i * (breite + SPALTEN_ABSTAND)
      this.breite = breite
      schreibe()
      tiefste = Math.min(tiefste, this.y)
    })
    this.x0 = RAND
    this.breite = BREITE
    this.y = tiefste
  }

  /** Neue Seite, falls weniger als `hoehe` Platz bleibt */
  platz(hoehe) {
    if (this.y - hoehe < RAND_UNTEN) this.neueSeite()
  }

  abstand(hoehe) {
    this.y -= hoehe
  }

  /** Text mit automatischem Zeilen- und Seitenumbruch */
  text(inhalt, { font = this.schrift.normal, groesse = 10, farbe = this.farbe.text, einzug = 0, durchgestrichen = false, unterstrichen = false } = {}) {
    const zeilenhoehe = groesse * 1.45
    for (const zeile of umbrechen(sauber(inhalt), font, groesse, this.breite - einzug)) {
      this.platz(zeilenhoehe)
      const x = this.x0 + einzug
      const y = this.y - groesse
      this.seite.drawText(zeile, { x, y, size: groesse, font, color: farbe })
      const b = zeile ? font.widthOfTextAtSize(zeile, groesse) : 0
      if (durchgestrichen && b) {
        this.seite.drawLine({ start: { x, y: y + groesse * 0.32 }, end: { x: x + b, y: y + groesse * 0.32 }, thickness: 0.8, color: farbe })
      }
      if (unterstrichen && b) {
        this.seite.drawLine({ start: { x, y: y - groesse * 0.18 }, end: { x: x + b, y: y - groesse * 0.18 }, thickness: 0.8, color: farbe })
      }
      this.y -= zeilenhoehe
    }
  }

  /**
   * Eine Zeile aus mehreren Teilen in unterschiedlichem Stil (z. B. Legende in 4.1).
   * @param {{text: string, font?: Object, farbe?: Object, durchgestrichen?: boolean}[]} teile
   * @param {number} groesse  Schriftgröße
   */
  textTeile(teile, groesse) {
    const zeilenhoehe = groesse * 1.45
    this.platz(zeilenhoehe)
    const y = this.y - groesse
    let x = this.x0
    for (const { text, font = this.schrift.normal, farbe = this.farbe.text, durchgestrichen = false } of teile) {
      this.seite.drawText(text, { x, y, size: groesse, font, color: farbe })
      const b = font.widthOfTextAtSize(text, groesse)
      if (durchgestrichen) {
        this.seite.drawLine({ start: { x, y: y + groesse * 0.32 }, end: { x: x + b, y: y + groesse * 0.32 }, thickness: 0.8, color: farbe })
      }
      x += b
    }
    this.y -= zeilenhoehe
  }

  /**
   * Kapitel-Überschrift wie in der Vorlage: schwarz, fett, GROSS („1. ANAMNESE“).
   * Jedes Kapitel beginnt auf einer neuen Seite.
   * Größe 11: so passt auch der lange Titel von Kapitel 3 in eine Zeile.
   */
  kapitel(titel) {
    if (this.y < SEITE[1] - RAND_OBEN) this.neueSeite() // nur, wenn die Seite nicht schon leer ist
    this.ueberschrift(titel.toUpperCase(), 11)
    this.abstand(10)
  }

  /**
   * Überschrift mit Nummer: nur der Titel wird unterstrichen, nicht die Nummer
   * (wie in der Vorlage: „1.  ANAMNESE“). Bricht der Titel um, steht die
   * zweite Zeile bündig unter dem Titel, nicht unter der Nummer.
   */
  ueberschrift(titel, groesse) {
    const font = this.schrift.fett
    const teile = titel.match(/^(\d+(?:\.\d+)*\.?)\s+(.*)$/) // „1.4 Zeichen …“ → „1.4“ + „Zeichen …“
    const nummer = teile ? teile[1] : ''
    const rest = teile ? teile[2] : titel
    const nummerBreite = nummer ? font.widthOfTextAtSize(`${nummer}  `, groesse) : 0
    const zeilenhoehe = groesse * 1.45

    umbrechen(sauber(rest), font, groesse, this.breite - nummerBreite).forEach((zeile, i) => {
      this.platz(zeilenhoehe)
      const y = this.y - groesse
      if (i === 0 && nummer) {
        this.seite.drawText(nummer, { x: this.x0, y, size: groesse, font, color: this.farbe.text })
      }
      const x = this.x0 + nummerBreite
      this.seite.drawText(zeile, { x, y, size: groesse, font, color: this.farbe.text })
      const b = font.widthOfTextAtSize(zeile, groesse)
      this.seite.drawLine({ start: { x, y: y - groesse * 0.18 }, end: { x: x + b, y: y - groesse * 0.18 }, thickness: 0.8, color: this.farbe.text })
      this.y -= zeilenhoehe
    })
  }

  /**
   * Abschnitts-Überschrift, z. B. „1.3 Geschichte …“
   * @param {number} [mindestPlatz=50] so viel Platz muss darunter noch frei sein, sonst neue Seite
   */
  abschnitt(titel, mindestPlatz = 50) {
    this.platz(mindestPlatz)
    this.abstand(6)
    this.ueberschrift(titel, 10.5) // schwarz, Titel unterstrichen – wie in der Vorlage
    this.abstand(4)
  }

  /** Titel eines Feldes (klein, fett) */
  feldTitel(titel) {
    if (!titel) return
    this.platz(30)
    this.text(titel, { font: this.schrift.fett, groesse: 9.5 })
  }

  /** Platzhalter für leere Felder */
  leer() {
    this.text('–', { farbe: this.farbe.faint })
    this.abstand(6)
  }

  /** Feld mit Titel und Text; leer → „–“ */
  feld(titel, wert) {
    this.feldTitel(titel)
    const text = typeof wert === 'string' ? wert.trim() : wert != null ? String(wert) : ''
    if (!text) return this.leer()
    this.text(text)
    this.abstand(6)
  }

  /**
   * Tabelle mit Rahmen. Zeilen ohne Inhalt werden weggelassen.
   * Passt eine Zeile nicht mehr auf die Seite, kommt sie auf die nächste –
   * mit wiederholter Kopfzeile.
   * @param {[string, string][]} spalten  [[id, Überschrift], …]
   * @param {Object[]} zeilen
   * @param {number[]} [breiten]  Anteile an der Breite, z. B. [0.2, 0.4, 0.4]
   */
  tabelle(spalten, zeilen, breiten) {
    const gefuellt = zeilen.filter((z) => spalten.some(([id]) => z[id]?.trim()))
    if (gefuellt.length === 0) return this.leer()

    const anteile = breiten ?? spalten.map(() => 1 / spalten.length)
    const spaltenBreiten = anteile.map((a) => a * BREITE)
    const innen = 5 // Abstand Text ↔ Rahmen
    const g = 9 // Schriftgröße in der Tabelle
    const zh = g * 1.4 // Zeilenhöhe

    const zeileZeichnen = (zellen, font, hintergrund) => {
      const umbrochen = zellen.map((t, i) => umbrechen(sauber(t ?? ''), font, g, spaltenBreiten[i] - 2 * innen))
      const hoehe = Math.max(...umbrochen.map((u) => u.length)) * zh + 2 * innen
      return { umbrochen, hoehe, font, hintergrund }
    }
    const kopf = zeileZeichnen(spalten.map(([, t]) => t), this.schrift.fett, this.farbe.tabellenKopf)

    const malen = ({ umbrochen, hoehe, font, hintergrund }) => {
      let x = RAND
      umbrochen.forEach((zeilenText, i) => {
        this.seite.drawRectangle({
          x, y: this.y - hoehe, width: spaltenBreiten[i], height: hoehe,
          borderColor: this.farbe.border, borderWidth: 0.8, color: hintergrund,
        })
        zeilenText.forEach((t, j) => {
          this.seite.drawText(t, { x: x + innen, y: this.y - innen - g - j * zh + 2, size: g, font, color: this.farbe.text })
        })
        x += spaltenBreiten[i]
      })
      this.y -= hoehe
    }

    this.platz(kopf.hoehe + 30)
    malen(kopf)
    for (const z of gefuellt) {
      const zeile = zeileZeichnen(spalten.map(([id]) => z[id]), this.schrift.normal, undefined)
      if (this.y - zeile.hoehe < RAND_UNTEN) {
        this.neueSeite()
        malen(kopf) // Kopfzeile auf der neuen Seite wiederholen
      }
      malen(zeile)
    }
    this.abstand(10)
  }
}

// ---------- 6. Hilfsfunktionen ----------

/** Text in Zeilen aufteilen, die in `breite` passen (Absätze bleiben erhalten) */
function umbrechen(text, font, groesse, breite) {
  const passt = (t) => font.widthOfTextAtSize(t, groesse) <= breite
  const zeilen = []
  for (const absatz of String(text).split('\n')) {
    let zeile = ''
    for (const wort of absatz.split(' ')) {
      const versuch = zeile ? `${zeile} ${wort}` : wort
      if (passt(versuch)) {
        zeile = versuch
        continue
      }
      if (zeile) zeilen.push(zeile)
      // sehr lange Wörter zeichenweise trennen
      zeile = ''
      for (const zeichen of wort) {
        if (passt(zeile + zeichen)) zeile += zeichen
        else {
          zeilen.push(zeile)
          zeile = zeichen
        }
      }
    }
    zeilen.push(zeile)
  }
  return zeilen
}

/**
 * Zeichen ersetzen, die in der eingebetteten Schrift fehlen
 * (die Website-Schrift „Inter latin“ enthält z. B. keine dicken Pfeile).
 */
function sauber(text) {
  return String(text)
    .replace(/[\uFE0E\uFE0F]/g, '') // unsichtbare Varianten-Zeichen
    .replace(/[⬆⇧]/g, '↑')
    .replace(/[⬇⇩]/g, '↓')
    .replace(/[➜→⟶]/g, '»')
    .replace(/[✓✔]/g, '+')
    .replace(/[✗✘]/g, 'x')
    .replace(/\t/g, '    ')
}

/** '2026-12-20' → '20.12.2026' */
function datumText(iso) {
  if (!iso) return ''
  const [j, m, t] = String(iso).split('-')
  return t ? `${t}.${m}.${j}` : String(iso)
}

/** [[x, y], …] → SVG-Pfad "M x y L x y …" */
function punkteZuPfad(punkte) {
  return 'M' + punkte.map((p) => p.join(' ')).join(' L')
}

/** Ellipse (auch gedreht) aus der Body Chart → SVG-Pfad aus 40 Punkten */
function ellipsenPfad({ cx, cy, rx, ry, winkel = 0 }) {
  const w = (winkel * Math.PI) / 180
  const punkte = []
  for (let i = 0; i < 40; i++) {
    const t = (i / 40) * 2 * Math.PI
    const x = rx * Math.cos(t)
    const y = ry * Math.sin(t)
    punkte.push([cx + x * Math.cos(w) - y * Math.sin(w), cy + x * Math.sin(w) + y * Math.cos(w)])
  }
  return punkteZuPfad(punkte) + ' Z'
}

/** Farben aus styles/tokens.css lesen (mit Ersatzwert, falls ein Token fehlt) */
function farbenAusTokens() {
  // Die PDF ist immer hell: dunklen Modus für das Auslesen kurz abschalten.
  // Passiert ohne Neuzeichnen dazwischen – auf dem Bildschirm sieht man nichts.
  const html = document.documentElement
  const thema = html.dataset.theme
  delete html.dataset.theme
  const stil = getComputedStyle(html)
  const token = (name, ersatz) => hexZuRgb(stil.getPropertyValue(name).trim() || ersatz)
  const farben = {
    text: token('--text', '#2D2838'),
    muted: token('--muted', '#6E6779'),
    faint: token('--faint', '#A69FAF'),
    border: token('--border', '#E4DACB'),
    success: token('--success', '#A3CF3E'),
    gold: token('--fh-gold', '#FFC000'), // Gelb der Institutsvorlage (Kopf- und Fußzeile)
    tabellenKopf: token('--bg', '#F6F1E9'), // Hintergrund der Tabellen-Kopfzeile
  }
  if (thema) html.dataset.theme = thema
  return farben
}

/** '#7A5A80' oder '#abc' → Farbe für pdf-lib */
function hexZuRgb(hex) {
  let h = String(hex).replace('#', '').trim()
  if (h.length === 3) h = h.split('').map((c) => c + c).join('')
  if (!/^[0-9a-fA-F]{6}$/.test(h)) return rgb(0.4, 0.4, 0.4) // unbekanntes Format → grau
  const n = parseInt(h, 16)
  return rgb(((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255)
}
