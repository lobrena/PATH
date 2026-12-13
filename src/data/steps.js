// Die 7 Schritte der Dokumentation. Reihenfolge = Reihenfolge in der App.
// slug wird Teil der Adresse, z. B. #/schritt/anamnese
// sections = die Karten, die in diesem Schritt geplant sind (aus dem Figma-Entwurf)
export const STEPS = [
  {
    slug: 'stammdaten',
    title: 'Stammdaten',
    subtitle: 'Grunddaten zu deinem Praktikum und zur Patientin bzw. zum Patienten.',
    sections: ['Praktikant:in', 'Patient:in', 'Bestätigung'],
  },
  {
    slug: 'anamnese',
    title: 'Anamnese',
    subtitle: 'Was berichtet die Patientin? Halte Beschwerden, Verlauf und Alltag fest.',
    sections: ['Hauptproblem & Schmerz', 'Red Flags', 'Vorgeschichte & Medikation', 'Aktivität & Partizipation (ICF)'],
  },
  {
    slug: 'befund',
    title: 'Befund',
    subtitle: 'Untersuchung im Seitenvergleich – nach Neutral-Null-Methode dokumentieren.',
    sections: ['Bewegungsausmaß (ROM)', 'Kraft (MRC 0–5)', 'Inspektion & Palpation', 'Assessments'],
  },
  {
    slug: 'diagnose',
    title: 'Hypothesen & Diagnose',
    subtitle: 'Fasse die Befunde nach ICF zusammen und formuliere deine Arbeitshypothese.',
    sections: ['Physiotherapeutische Diagnose nach ICF', 'Kontextfaktoren', 'Arbeitshypothese'],
  },
  {
    slug: 'ziele',
    title: 'Ziele & Therapieplan',
    subtitle: 'Formuliere SMARTe Ziele und plane passende Maßnahmen.',
    sections: ['Ziele (SMART)', 'Maßnahmen'],
  },
  {
    slug: 'verlauf',
    title: 'Behandlung & Verlauf',
    subtitle: 'Dokumentiere jede Behandlung und wie die Patientin darauf reagiert.',
    sections: ['Behandlungsprotokoll', 'Zwischenbefund', 'Reflexion zum Verlauf'],
  },
  {
    slug: 'abschluss',
    title: 'Abschluss & Export',
    subtitle: 'Prüfe deine Dokumentation und speichere sie als PDF.',
    sections: ['Vollständigkeit', 'Notiz an die Praxisanleitung', 'Speichern als PDF / XML'],
  },
]

export const stepIndex = (slug) => STEPS.findIndex((s) => s.slug === slug)
