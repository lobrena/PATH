/**
 * infoTexte.jsx – Texte für „Über PATH“ und „Hilfe“ (Links oben auf der Startseite)
 * =====================================================================
 *
 * Angezeigt in components/InfoDialog.jsx, geöffnet aus components/Topbar.jsx.
 * Aufbau wie data/handbuchTexte.jsx: title + content (JSX mit h3, p, ul, strong …).
 */

export const INFO = {
  ueber: {
    title: 'Über PATH',
    content: (
      <>
        <p>
          <strong>PATH</strong> – Physiotherapeutisches Assessment- und Therapie-Handbuch – begleitet Studierende des
          Instituts Physiotherapie der FH JOANNEUM durch die PT-Prozessdokumentation im Praktikum: Schritt für Schritt
          von den Stammdaten bis zum Endbefund, mit Handbuchauszügen und Hinweisen direkt beim jeweiligen Abschnitt.
        </p>

          <h3>Datenschutz</h3>
          <ul>
              <li>
                  Sämtliche Eingaben werden ausschließlich lokal im Browser des verwendeten Geräts gespeichert. Eine Übertragung
                  an Server oder Dritte findet nicht statt.
              </li>
              <li>
                  Patient:innendaten sind vollständig zu anonymisieren. Namen, Geburtsdaten, Adressen und sonstige
                  identifizierende Merkmale dürfen nicht erfasst werden; Angaben zu Alter und Geschlecht sind ausreichend.
              </li>
              <li>
                  Exportierte Dateien (PDF, XML) sind vertraulich zu behandeln und gemäß den geltenden Datenschutzbestimmungen
                  aufzubewahren bzw. zu löschen.
              </li>
              <li>
                  Bei Nutzung eines gemeinsam verwendeten Geräts wird empfohlen, die gespeicherten Daten nach Abschluss der
                  Dokumentation über „Neu starten“ zu entfernen.
              </li>
          </ul>

        <h3>Entstehung</h3>
        <p>Entwickelt im Rahmen des Bachelorprojekts.</p>
      </>
    ),
  },

  hilfe: {
    title: 'Hilfe',
    content: (
      <>
        <h3>So funktioniert’s</h3>
        <ul>
          <li>
            <strong>Neu starten</strong> beginnt eine leere Dokumentation, <strong>Dokumentation fortsetzen</strong>{' '}
            macht dort weiter, wo du aufgehört hast.
          </li>
          <li>Die Schritte stehen links in der Seitenleiste – du kannst jederzeit zwischen ihnen wechseln.</li>
          <li>
            Am Ende jedes Schritts <strong>„Schritt abgeschlossen“</strong> anhaken (Selbsteinschätzung). Die
            Seitenleiste zeigt, welche Schritte offen, in Bearbeitung oder abgeschlossen sind.
          </li>
        </ul>

        <h3>Symbole</h3>
        <ul>
          <li><strong>Pinguin:</strong> kurzer Tipp zum Abschnitt.</li>
          <li>
            <strong>Buch:</strong> Auszug aus dem Handbuch. Mit → dockt er rechts an, so kannst du daneben
            weiterschreiben.
          </li>
          <li><strong>⟳ in 4.1:</strong> lädt die Hypothesen aus 2.1 zum Bewerten.</li>
        </ul>

        <h3>Speichern</h3>
        <ul>
          <li>Alles wird automatisch im Browser gespeichert – auch nach dem Schließen ist es wieder da.</li>
          <li>
            Das gilt nur für diesen Browser auf diesem Gerät. Im privaten Fenster oder nach dem Löschen des
            Browserverlaufs ist es weg – deshalb zwischendurch die <strong>XML speichern</strong>.
          </li>
        </ul>

        <h3>Export</h3>
        <ul>
          <li>
            <strong>PDF</strong> – zum Abgeben und Drucken. Enthält alle Eingaben zusätzlich als Anhang.
          </li>
          <li><strong>XML</strong> – zum Weiterarbeiten, z. B. auf einem anderen Gerät.</li>
          <li>Beides geht im letzten Schritt „Abschluss &amp; Export“ oder oben rechts in jedem Schritt.</li>
        </ul>

        <h3>Auf einem anderen Gerät weiterarbeiten</h3>
        <p>
              Startseite → <strong>Dokumentation fortsetzen</strong> → <strong>Aus Datei laden</strong> und die XML (oder
              die PDF aus PATH) wählen.
        </p>
        <div className="handbuch__merke">
              Wird die PDF nachträglich bearbeitet oder neu gespeichert (z. B. in Vorschau, Acrobat oder über „Drucken als
              PDF“), können die enthaltenen PATH-Daten verloren gehen. Die PDF lässt sich dann zwar weiterhin öffnen, aber nicht
              mehr in PATH laden. Zum Weiterarbeiten daher immer die <strong>XML-Datei</strong> aufbewahren.
        </div>
      </>
    ),
  },
}
