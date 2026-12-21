/**
 * HypothesenListe.jsx – Hypothesenevaluierung (4.1)
 * =====================================================================
 *
 * ZWECK
 *   Zeigt die Hypothesen aus 2.1 als Liste und lässt jede einzeln
 *   bewerten. Der Text kann hier geändert werden und es können neue
 *   Hypothesen dazukommen. 2.1 selbst wird dabei NICHT verändert –
 *   die Liste ist eine eigene Kopie.
 *
 * DARSTELLUNG (Legende aus dem Formular)
 *   ✓ bestätigt            → fett
 *   ✗ verworfen            → durchgestrichen
 *   ? noch nicht überprüft → kursiv
 *   + neu erstellt         → normal
 *
 * LADEN AUS 2.1
 *   Alle Kategorien: Knopf ⟳ oben in der Karte (steps/Diagnose.jsx).
 *   Eine Kategorie:  Knopf „⟳ neu laden“ neben ihrem Titel (hier).
 *   Die Regeln stehen in data/hypothesenLaden.js.
 *
 * LÖSCHEN
 *   Nur selbst erstellte Hypothesen (+ neu) haben ein ×.
 *   Hypothesen aus 2.1 lassen sich hier nicht löschen – nur in 2.1 selbst
 *   (danach „neu laden“).
 *
 * VERWENDET IN
 *   - steps/Diagnose.jsx (4.1)
 *
 * DATENFORMAT (was gespeichert wird)
 *   [
 *     { id, kategorie: 'quelle', text: 'Hüftgelenk re.', status: 'bestaetigt', original: 'Hüftgelenk re.' },
 *     { id, kategorie: 'schmerz', text: 'nozizeptiv', status: 'neu' },
 *   ]
 *   kategorie = id aus data/hypothesen.js
 *   status    = 'bestaetigt' | 'verworfen' | 'offen' | 'neu'
 *   original  = Text, wie er aus 2.1 geladen wurde (fehlt bei selbst erstellten).
 *               Damit erkennt das Laden, was schon da ist,
 *               auch wenn der Text hier inzwischen geändert wurde.
 *
 * Styles: HypothesenListe.css
 */

import { useLayoutEffect, useRef } from 'react'
import { hypothesenLaden, zeilenAus } from '../data/hypothesenLaden.js'
import './HypothesenListe.css'

/**
 * Die vier Bewertungen, in der Reihenfolge der Knöpfe.
 * zeichen = was auf dem Knopf steht; titel = Erklärung (Tooltip und Legende)
 */
const STATUS = [
  { id: 'bestaetigt', zeichen: '✓', titel: 'bestätigt' },
  { id: 'verworfen', zeichen: '✗', titel: 'verworfen' },
  { id: 'offen', zeichen: '?', titel: 'nicht überprüft' },
  { id: 'neu', zeichen: '+', titel: 'neu' },
]

/**
 * @param {Object}   props
 * @param {{id: string, titel: string}[]} props.kategorien  die Kategorien (data/hypothesen.js)
 * @param {Object<string, string>} props.quelle  Texte aus 2.1 je Kategorie, z. B. { quelle: 'Hüfte\nLWS' }
 * @param {Object[]} props.value     die Liste (siehe DATENFORMAT). Leer = []
 * @param {(liste: Object[]) => void} props.onChange
 */
export default function HypothesenListe({ kategorien, quelle, value, onChange }) {
  const liste = Array.isArray(value) ? value : []

  // ---------- Ändern ----------

  function aendern(id, patch) {
    onChange(liste.map((h) => (h.id === id ? { ...h, ...patch } : h)))
  }

  function loeschen(id) {
    onChange(liste.filter((h) => h.id !== id))
  }

  function neueHypothese(kategorie) {
    onChange([...liste, { id: crypto.randomUUID(), kategorie, text: '', status: 'neu' }])
  }

  /** Eine Kategorie neu aus 2.1 laden (Regeln: data/hypothesenLaden.js) */
  function kategorieLaden(kategorie) {
    onChange(hypothesenLaden(liste, kategorien, quelle, kategorie))
  }

  // ---------- Darstellung ----------

  return (
    <div className="hyp">
      {/* Legende: Zeichen in seiner Farbe + Wort im passenden Schriftstil */}
      <p className="hyp__legende">
        Legende:{' '}
        {STATUS.map((s) => (
          <span key={s.id} className="hyp__beispiel">
            <span className={`hyp__zeichen hyp__zeichen--${s.id}`}>{s.zeichen}</span>{' '}
            <span className={`hyp--${s.id}`}>{s.titel}</span>
          </span>
        ))}
      </p>

      {/* eine Gruppe pro Kategorie */}
      {kategorien.map((k) => {
        const eintraege = liste.filter((h) => h.kategorie === k.id)
        return (
          <section key={k.id} className="hyp__gruppe" aria-label={k.titel}>
            {/* Titel links, „neu laden“ rechts (nur wenn in 2.1 etwas steht) */}
            <div className="hyp__gruppenkopf">
              <h3 className="hyp__titel">{k.titel}</h3>
              {zeilenAus(quelle[k.id]).length > 0 && (
                <button
                  type="button"
                  className="hyp__neu-laden"
                  title={`${k.titel}: Hypothesen aus 2.1 neu laden`}
                  onClick={() => kategorieLaden(k.id)}
                >
                  ⟳ neu laden
                </button>
              )}
            </div>

            {eintraege.map((h) => (
              <div key={h.id} className="hyp__zeile">
                {/* Bewertung: vier kleine Knöpfe mit Zeichen (Erklärung als Tooltip) */}
                <div className="hyp__status" role="group" aria-label="Bewertung">
                  {STATUS.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      className={`hyp__knopf hyp__zeichen--${s.id}`}
                      title={s.titel}
                      aria-label={s.titel}
                      aria-pressed={h.status === s.id}
                      onClick={() => aendern(h.id, { status: s.id })}
                    >
                      {s.zeichen}
                    </button>
                  ))}
                </div>

                {/* Text der Hypothese, im Stil und in der Farbe ihrer Bewertung */}
                <HypotheseText
                  text={h.text}
                  status={h.status}
                  onChange={(t) => aendern(h.id, { text: t })}
                  label={`${k.titel}: Hypothese`}
                />

                {/* löschen nur bei selbst erstellten; Hypothesen aus 2.1 werden in 2.1 gelöscht */}
                {h.original == null ? (
                  <button
                    type="button"
                    className="hyp__loeschen"
                    title="Hypothese löschen"
                    aria-label={`Hypothese „${h.text}“ löschen`}
                    onClick={() => loeschen(h.id)}
                  >
                    ×
                  </button>
                ) : (
                  <span />
                )}
              </div>
            ))}

            <button type="button" className="hyp__neu" onClick={() => neueHypothese(k.id)}>
              + neue Hypothese
            </button>
          </section>
        )
      })}
    </div>
  )
}

/** Textfeld einer Hypothese: einzeilig, wächst mit dem Text. */
function HypotheseText({ text, status, onChange, label }) {
  const ref = useRef(null)

  useLayoutEffect(() => {
    const el = ref.current
    el.style.height = 'auto'
    el.style.height = `${el.scrollHeight + 2}px`
  }, [text])

  return (
    <textarea
      ref={ref}
      // hyp--… = Schriftstil (fett/durchgestrichen/kursiv), hyp__zeichen--… = Farbe des Randes links
      className={`hyp__text hyp--${status} hyp__zeichen--${status}`}
      rows={1}
      value={text}
      placeholder="Hypothese eingeben …"
      aria-label={label}
      onChange={(e) => onChange(e.target.value)}
    />
  )
}
