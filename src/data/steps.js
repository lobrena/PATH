/**
 * steps.js – die Schritte der Dokumentation
 * =====================================================================
 * Reihenfolge in dieser Liste = Reihenfolge in der App
 * (Seitenleiste, Fortschrittsbalken, Weiter/Zurück).
 *
 *   slug     → Teil der Adresse, z. B. #/schritt/anamnese
 *              (nur a–z, keine Umlaute/Leerzeichen; muss mit dem
 *              Schlüssel in STEP_CONTENT in pages/StepPage.jsx übereinstimmen)
 *   title    → Name des Schritts
 *   subtitle → kurze Beschreibung unter dem Titel
 */
export const STEPS = [
  {
    slug: 'stammdaten',
    title: 'Stammdaten',
    subtitle: 'Grunddaten zu deinem Praktikum und zur Patientin bzw. zum Patienten.',
  },
  {
    slug: 'anamnese',
    title: 'Anamnese',
    subtitle: 'Was berichtet die Patientin? Halte Beschwerden, Verlauf und Alltag fest.',
  },
  {
    slug: 'planung',
    title: 'Planung',
    subtitle: 'Hypothesen und geplante Untersuchungen',
  },
  {
    slug: 'untersuchung',
    title: 'Untersuchung',
    subtitle: 'Physische Untersuchungen/Messungen',
  },
  {
    slug: 'diagnose',
    title: 'Diagnose & Behandlung',
    subtitle: 'Physiotherapeutische Diagnose & Behandlungsplanung',
  },
  {
    slug: 'verlauf',
    title: 'Behandlung & Therapieverlauf',
    subtitle: 'Dokumentation des Therapieverlaufs',
  },
  {
    slug: 'evaluierung',
    title: 'Evaluierung & Endbefund',
    subtitle: '',
  },
  {
    slug: 'abschluss',
    title: 'Abschluss & Export',
    subtitle: 'Prüfe deine Dokumentation und speichere sie als PDF.',
    ohneHaken: true, // kein „Schritt abgeschlossen“ – der letzte Schritt ist nur der Export
  },
]

export const stepIndex = (slug) => STEPS.findIndex((s) => s.slug === slug)
