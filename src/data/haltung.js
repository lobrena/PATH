/**
 * haltung.js – Zeichnung für die Haltungs-Grafik der Inspektion
 * =====================================================================
 *
 * ZWECK
 *   Die Strichfigur aus dem Handbuch (3.1 Inspektion), nachgezeichnet als
 *   SVG-Pfade. Wird in components/HaltungsGrafik.jsx angezeigt.
 *
 * KOORDINATEN
 *   Jede Ansicht ist 160 breit und 510 hoch (viewBox="0 0 160 510").
 *   Kopf oben bei y ≈ 10, Füße unten bei y ≈ 500.
 *
 * ÄNDERN
 *   Jede Zeile ist ein Linienstück der Figur (M = Startpunkt, L = gerade Linie,
 *   Q / C = Kurve, A = Kreisbogen). Zum Anpassen am besten in Figma öffnen.
 */

export const HALTUNG = {
  // Seitenansicht: Kopf, Wirbelsäule mit Schwingungen, Becken, Bein, Fuß
  seitlich: [
    'M 59 22 Q 54 26 55 37 Q 56 49 65 58 Q 69 62 75 64.5 Q 84 68 94 62', // Kopf / Gesicht und Kinn in einem Zug
    'M 80.5 65.7 L 80.5 86 Q 80 96 76 106 Q 69 120 66 136 L 64.5 162 L 65.5 182 Q 67 196 71 207 Q 77 220 80 230 L 79 248 L 78 259', // Wirbelsäule
    'M 50 282 Q 54 271 62 265 Q 71 258 80 259 Q 93 259 101 265 Q 108 271 111 281', // Becken
    'M 76.5 296 L 76.5 388', // Oberschenkel
    'M 76.5 404 L 76.5 488 L 63 499 M 76.5 488 L 109 499', // Unterschenkel und Fuß
  ].join(' '),

  // Frontalansicht: Kopf, Wirbelsäule, Schultern, Schulterblätter, Becken, Beine
  // Symmetrisch zur Mittellinie x = 80 (Wirbelsäule)
  frontal: [
    'M 109.5 36 A 29.5 29.5 0 1 1 50.5 36 A 29.5 29.5 0 1 1 109.5 36', // Kopf
    'M 80 66 L 80 260', // Wirbelsäule (endet genau am Becken)
    'M 70 93 L 90 93', // Querstrich Hals
    'M 15.5 102 L 47.5 94', // Schulter links im Bild
    'M 112.5 94 L 144.5 102', // Schulter rechts im Bild
    'M 56.5 125 L 56.5 147 Q 55.5 166 42.5 166 Q 31.5 166 29.5 152', // Schulterblatt links im Bild
    'M 103.5 125 L 103.5 147 Q 104.5 166 117.5 166 Q 128.5 166 130.5 152', // Schulterblatt rechts im Bild
    'M 24 245.5 L 47 246 C 56 248 62 258 70 260 L 90 260 C 98 258 104 248 113 246 L 136 245.5', // Becken
    'M 70.5 268 L 80 292 L 89.5 268', // Steißbein (V), mittig unter der Wirbelsäule
    'M 39.5 288 L 39.5 388 M 39.5 401 L 39.5 494', // Bein links im Bild
    'M 120.5 288 L 120.5 388 M 120.5 401 L 120.5 494', // Bein rechts im Bild
  ].join(' '),
}
