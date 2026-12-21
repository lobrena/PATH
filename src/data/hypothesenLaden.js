/**
 * hypothesenLaden.js – Hypothesen aus 2.1 in die Evaluierung (4.1) laden
 * =====================================================================
 *
 * ZWECK
 *   Gleicht die Liste in 4.1 mit dem aktuellen Stand von 2.1 ab.
 *   Wird verwendet vom Knopf ⟳ oben in der Karte (alle Kategorien)
 *   und vom Knopf „⟳ neu laden“ bei jeder Kategorie (nur diese).
 *
 * REGELN beim Laden einer Kategorie
 *   - Jede Zeile aus 2.1 ist eine Hypothese (Aufzählungszeichen werden entfernt).
 *   - Schon geladene Hypothesen bleiben, wie sie sind (Bewertung UND bearbeiteter Text).
 *   - Neue Zeilen aus 2.1 kommen dazu, Bewertung „nicht überprüft“.
 *   - Zeilen, die in 2.1 gelöscht oder geändert wurden, verschwinden auch hier.
 *     (Eine in 2.1 geänderte Zeile kommt als neue Zeile wieder – ohne Bewertung.)
 *   - Hypothesen, die in 4.1 selbst erstellt wurden (Bewertung „neu“), bleiben immer.
 *
 * Erkennungsmerkmal: das Feld „original“ = Text aus 2.1 beim Laden.
 * Selbst erstellte Hypothesen haben kein „original“.
 */

/**
 * @param {Object[]} liste        aktuelle Liste aus 4.1
 * @param {{id: string}[]} kategorien  die Kategorien (data/hypothesen.js)
 * @param {Object<string, string>} quelle  Texte aus 2.1 je Kategorie
 * @param {string|null} [nurKategorie]  id einer Kategorie, oder null = alle laden
 * @returns {Object[]} die neue Liste
 */
export function hypothesenLaden(liste, kategorien, quelle, nurKategorie = null) {
  const ergebnis = []

  for (const k of kategorien) {
    const bisher = liste.filter((h) => h.kategorie === k.id)

    // andere Kategorie → unverändert übernehmen
    if (nurKategorie && k.id !== nurKategorie) {
      ergebnis.push(...bisher)
      continue
    }

    // 1. Hypothesen aus 2.1, in der Reihenfolge von 2.1
    const vorrat = bisher.filter((h) => h.original != null) // bereits geladene
    for (const zeile of zeilenAus(quelle[k.id])) {
      const i = vorrat.findIndex((h) => h.original === zeile)
      if (i >= 0) {
        ergebnis.push(vorrat[i]) // schon da → behalten wie bearbeitet
        vorrat.splice(i, 1) // nicht doppelt verwenden
      } else {
        ergebnis.push({ id: crypto.randomUUID(), kategorie: k.id, text: zeile, status: 'offen', original: zeile })
      }
    }

    // 2. selbst erstellte Hypothesen dahinter
    ergebnis.push(...bisher.filter((h) => h.original == null))
  }

  return ergebnis
}

/** Text aus 2.1 → einzelne Hypothesen (eine pro Zeile, ohne Aufzählungszeichen) */
export function zeilenAus(text = '') {
  return text
    .split('\n')
    .map((z) => z.replace(/^\s*[-–•*➜→>]+\s*/, '').trim())
    .filter(Boolean)
}

/**
 * Ist die Liste auf dem Stand von 2.1? (für den grünen ⟳-Knopf)
 * true, wenn Laden nichts ändern würde UND schon etwas aus 2.1 geladen ist.
 *
 * @param {Object[]} liste
 * @param {{id: string}[]} kategorien
 * @param {Object<string, string>} quelle
 * @returns {boolean}
 */
export function istAktuell(liste, kategorien, quelle) {
  const geladen = hypothesenLaden(liste, kategorien, quelle)
  const gleich = geladen.length === liste.length && geladen.every((h) => liste.some((x) => x.id === h.id))
  return gleich && liste.some((h) => h.original != null)
}
