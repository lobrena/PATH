/**
 * inhalt.js – was in die PDF kommt, in welcher Reihenfolge und mit welchen Titeln
 * =====================================================================
 *
 * ZWECK
 *   Die Daten im gemeinsamen Speicher haben nur technische Namen
 *   (z. B. 'anamnese.geschichte'). Für die PDF braucht es die Überschriften
 *   aus dem Formular. Diese Liste ordnet beides einander zu.
 *
 * AUFBAU
 *   INHALT = Liste der Kapitel (1. Anamnese, 2. Planung …)
 *     kapitel.abschnitte = Liste der Abschnitte (1.1, 1.2 …)
 *       abschnitt.felder = Liste der Felder
 *       abschnitt.nebeneinander = Felder mit eigener Überschrift in Spalten
 *                                 nebeneinander (statt felder), z. B. 1.1 und 1.2
 *   Das Kapitel „Stammdaten“ steht in der PDF auf dem Deckblatt
 *   (links Praktikant:in, rechts Patient:in), nicht im Hauptteil.
 *
 * FELD-TYPEN (typ) – wie das Feld in der PDF gezeichnet wird (siehe pdfExport.js)
 *   'text'        (Standard) Titel + Text
 *   'datum'       Datum 2026-12-20 → 20.12.2026
 *   'tabelle'     Tabelle; spalten = [[id, Überschrift], …]; breiten = Anteile (optional);
 *                 kennung = Spalte mit A/P → wird als A1, P1 … gedruckt (optional)
 *   'kontext'     Kontextfaktoren mit + / − (Anamnese 1.5)
 *   'bodychart'   Body Chart als Zeichnung + Symptom-Liste
 *   'vas'         VAS/NRS-Skalen; Einträge aus bodyChart = Name der Body Chart (Symptome 1, 2 …)
 *                 ODER aktivitaeten = Name der Tabelle 1.6 (A1, P1 …)
 *   'haltung'     Haltungs-Grafik der Inspektion als Zeichnung
 *   'hypothesen'  Hypothesenevaluierung (fett / durchgestrichen / kursiv)
 *
 * WICHTIG BEIM ÄNDERN
 *   Wird in einem Schritt ein Feld hinzugefügt, umbenannt oder entfernt,
 *   muss es auch hier angepasst werden – sonst fehlt es in der PDF.
 *   (In der XML ist es trotzdem immer drin, weil die XML alle Daten speichert.)
 */

import { HYPOTHESEN } from '../data/hypothesen.js'

/** Kategorien von 2.3 – gleiche Liste wie UNTERSUCHUNGEN in steps/Planung.jsx */
const UNTERSUCHUNGEN = [
  { id: 'inspektion', titel: 'Inspektion' },
  { id: 'palpation', titel: 'Palpation' },
  { id: 'strukturfunktion', titel: 'Untersuchung von Strukturen, Funktionen' },
  { id: 'aktivitaet', titel: 'Untersuchung von Aktivität und Partizipation (Bewegungsanalysen)' },
]

export const INHALT = [
  {
    titel: 'Stammdaten',
    abschnitte: [
      {
        titel: 'Praktikant:in',
        felder: [
          { name: 'stammdaten.vorname', titel: 'Vorname' },
          { name: 'stammdaten.nachname', titel: 'Nachname' },
          { name: 'stammdaten.kennzahl', titel: 'Studierendenkennzahl' },
          { name: 'stammdaten.befunddatum', titel: 'Datum der Befundaufnahme', typ: 'datum' },
        ],
      },
      {
        titel: 'Patient:in',
        felder: [
          { name: 'stammdaten.setting', titel: 'Therapie-Setting' },
          { name: 'stammdaten.alter', titel: 'Alter' },
          { name: 'stammdaten.geschlecht', titel: 'Geschlecht' },
          { name: 'stammdaten.diagnose', titel: 'Zuweisungsdiagnose' },
          { name: 'stammdaten.anordnung', titel: 'Therapieanordnung' },
          { name: 'stammdaten.medikamente', titel: 'Medikamente' },
          { name: 'stammdaten.zusatzinfo', titel: 'Zusatzerkrankungen / Zusatzinfo' },
        ],
      },
    ],
  },
  {
    titel: '1. Anamnese',
    abschnitte: [
      {
        // 1.1 und 1.2 nebeneinander, wie in der Vorlage
        nebeneinander: [
          { name: 'anamnese.hauptproblem', titel: '1.1 Subjektives Hauptproblem' },
          { name: 'anamnese.ziel', titel: '1.2 Subjektives Ziel' },
        ],
      },
      { titel: '1.3 Geschichte der Zeichen und Symptome', felder: [{ name: 'anamnese.geschichte' }] },
      {
        titel: '1.4 Zeichen und Symptome auf ICF-Ebene Struktur – Body Chart',
        felder: [{ name: 'anamnese.bodyChart', typ: 'bodychart' }],
      },
      { titel: 'VAS/NRS', felder: [{ name: 'anamnese.vasNrs', typ: 'vas', bodyChart: 'anamnese.bodyChart' }] },
      {
        titel: '1.5 Sozialanamnese',
        felder: [
          { name: 'anamnese.sozialanamnese' },
          { name: 'anamnese.kontextPerson', titel: 'Personenbezogene Kontextfaktoren', typ: 'kontext' },
          { name: 'anamnese.kontextUmwelt', titel: 'Umweltbezogene Kontextfaktoren', typ: 'kontext' },
        ],
      },
      {
        titel: '1.6 Zeichen und Symptome auf ICF-Ebene Aktivität/Partizipation',
        felder: [
          {
            name: 'anamnese.aktivitaeten',
            typ: 'tabelle',
            kennung: 'art', // Spalte A/P → in der PDF als A1, P1 … (data/kennungen.js)
            breiten: [0.1, 0.3, 0.6],
            spalten: [
              ['art', 'A / P'],
              ['aktivitaet', 'Aktivität / Partizipation'],
              ['kontext', 'Kontext (Wie viel Hilfe wobei? Wer? Wie?)'],
            ],
          },
          { name: 'anamnese.nrsAktivitaet', titel: 'NRS Aktivität / Partizipation', typ: 'vas', aktivitaeten: 'anamnese.aktivitaeten' },
        ],
      },
      { titel: '1.7 Verdeckte Inspektion', felder: [{ name: 'anamnese.inspektion' }] },
      { titel: '1.8 Spezielle Fragen', felder: [{ name: 'anamnese.spezielleFragen' }] },
    ],
  },
  {
    titel: '2. Planung der Untersuchung',
    abschnitte: [
      {
        titel: '2.1 Hypothesen',
        felder: HYPOTHESEN.map((h) => ({ name: `planung.hypothese.${h.id}`, titel: h.titel })),
      },
      { titel: '2.2 Belastbarkeit', felder: [{ name: 'planung.belastbarkeit' }] },
      {
        titel: '2.3 Planung der physischen Untersuchung',
        felder: UNTERSUCHUNGEN.map((u) => ({ name: `planung.untersuchung.${u.id}`, titel: u.titel })),
      },
    ],
  },
  {
    titel: '3. Überprüfung der Hypothesen durch die physische Untersuchung / Messung',
    abschnitte: [
      {
        titel: '3.1 Inspektion & Palpation',
        felder: [
          { name: 'untersuchung.groesse', titel: 'Größe (cm)' },
          { name: 'untersuchung.gewicht', titel: 'Gewicht (kg)' },
          { name: 'untersuchung.ernaehrung', titel: 'Ernährungszustand' },
          { name: 'untersuchung.inspektion', titel: 'Auffälligkeiten der lokalen Inspektion' },
          { name: 'untersuchung.haltung', typ: 'haltung' },
          { name: 'untersuchung.palpation', titel: 'Palpation' },
          {
            name: 'untersuchung.hypothesenInspektion',
            titel: '» inkl. Hypothesenevaluierung nach der Inspektion / Palpation',
          },
        ],
      },
      {
        titel: '3.2 Aktivität und Partizipation',
        felder: [
          {
            name: 'untersuchung.bewegungsanalyse',
            titel: 'Untersuchung von Aktivität und Partizipation (Bewegungsanalyse)',
          },
          { name: 'untersuchung.hypothesenBewegung', titel: '» inkl. Hypothesenevaluierung nach der Bewegungsanalyse' },
        ],
      },
      {
        titel: '3.3 Struktur und Funktion',
        felder: [
          { name: 'untersuchung.strukturFunktion', titel: 'Untersuchung von Struktur und Funktion' },
          { name: 'untersuchung.assessments', titel: 'Assessments und Zusatzuntersuchungen' },
          {
            name: 'untersuchung.hypothesenFunktion',
            titel: '» inkl. Hypothesenevaluierung nach der Funktionsuntersuchung, Assessments und Zusatzuntersuchungen',
          },
        ],
      },
    ],
  },
  {
    titel: '4. Diagnose & Behandlung',
    abschnitte: [
      { titel: '4.1 Hypothesenevaluierung', felder: [{ name: 'diagnose.hypothesen', typ: 'hypothesen' }] },
      { titel: '4.2 Physiotherapeutische Diagnose', felder: [{ name: 'diagnose.diagnose' }] },
      {
        titel: '4.3 Zielvereinbarung',
        felder: [
          { name: 'diagnose.ziele', titel: '…auf Aktivitäts- und/oder Partizipationsebene' },
          { name: 'diagnose.teilziele', titel: 'Teilziele (auf Aktivitäts-, Struktur- und Funktionsebene) – SMART' },
          { name: 'diagnose.ressourcen', titel: 'Ressourcen' },
          { name: 'diagnose.prognose', titel: 'Prognose' },
          {
            name: 'diagnose.behandlungsplanung',
            titel: 'Behandlungsplanung',
            typ: 'tabelle',
            spalten: [
              ['teilziel', 'Teilziel'],
              ['massnahmen', 'geplante Maßnahmen'],
              ['retest', 'Retest-Parameter'],
            ],
          },
        ],
      },
    ],
  },
  {
    titel: '5. Behandlung und Therapieverlauf',
    abschnitte: [
      {
        titel: 'Dokumentation des Therapieverlaufs',
        felder: [
          {
            name: 'verlauf.einheiten',
            typ: 'tabelle',
            spalten: [
              ['datum', 'Datum'],
              ['einheit', 'Hypothese(n) / Therapieeinheit'],
              ['behandlung', 'Behandlung und Therapieverlauf inkl. Retest-Ergebnis'],
            ],
            breiten: [0.16, 0.42, 0.42], // Anteil an der Seitenbreite
          },
        ],
      },
    ],
  },
  {
    titel: '6. Evaluierung und Endbefund',
    abschnitte: [
      {
        felder: [
          { name: 'evaluierung.ueberpruefung', titel: 'Überprüfung der Hypothesen und Zielerreichung' },
          { name: 'evaluierung.ausblick', titel: 'Therapieausblick' },
        ],
      },
    ],
  },
]
