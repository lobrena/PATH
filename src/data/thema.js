/**
 * thema.js – heller oder dunkler Modus
 * =====================================================================
 *
 * Der Modus steht als Attribut am <html>-Element: data-theme="dunkel"
 * (fehlt es, gilt der helle Modus). Die Farben dazu: styles/dunkelmodus.css.
 * Die Wahl wird im Browser gemerkt (localStorage 'path.thema').
 *
 * Damit beim Laden nichts kurz hell aufblitzt, setzt ein kleines Skript in
 * index.html den Modus schon, bevor React startet.
 *
 * VERWENDET IN
 *   - components/ThemaKnopf.jsx
 */

const SCHLUESSEL = 'path.thema'

/** @returns {'hell' | 'dunkel'} */
export function aktuellesThema() {
  return document.documentElement.dataset.theme === 'dunkel' ? 'dunkel' : 'hell'
}

/** @param {'hell' | 'dunkel'} thema */
export function themaSetzen(thema) {
  if (thema === 'dunkel') document.documentElement.dataset.theme = 'dunkel'
  else delete document.documentElement.dataset.theme
  try {
    localStorage.setItem(SCHLUESSEL, thema)
  } catch {
    // ohne Browser-Speicher wird die Wahl nur nicht gemerkt
  }
}
