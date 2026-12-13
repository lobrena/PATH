/*
  Texte für das Handbuch-Pop-up.
  Jeder Eintrag hat einen Schlüssel (z. B. 'stammdaten.patient'), einen Titel und den Inhalt.

  So trägst du den Text aus dem Handbuch ein:
    <h3>Zwischenüberschrift</h3>
    <p>Ein Absatz Text.</p>
    <ul>
      <li>Aufzählungspunkt</li>
    </ul>
    <strong>fett</strong>  und  <em>kursiv</em>
*/
export const HANDBUCH = {
    'stammdaten.praktikant': {
        title: 'Stammdaten – Praktikant:in',
        content: (
            <>
                <p>[Hier den Text aus dem Handbuch zu den Angaben der Praktikant:in einfügen.]</p>
            </>
        ),
    },

    'stammdaten.patient': {
        title: 'Handbuchauszug',
        content: (
            <>
                <h3>Datenschutz</h3>
                <p>Alle personenbezogenen Daten müssen in der Dokumentation so anonymisiert werden, dass
                    Rückschlüsse auf die Identität der Patient:innen ausgeschlossen sind. Hierzu sind Namen,
                    Geburtsdaten, Adressen und andere identifizierende Merkmale zu entfernen. Die Anonymisierung
                    ist strikt zu gewährleisten, um den Datenschutz und die Vertraulichkeit gemäß den geltenden
                    rechtlichen Vorgaben zu wahren.</p>
            </>
        ),
    },

    'anamnese.hauptproblemziel': {
        title: 'Handbuchauszug',
        content: (
            <>
                <h3>1.1 Subjektives Hauptproblem & Ziel</h3>
                <ul>
                    <li>
                        Diese beiden Punkte werden als Aktivität oder/und Partizipation dokumentiert und können
                        durch Angabe von Funktionen genauer beschrieben werden.
                    </li>
                    <li>
                        Kann die:der Patient:in kein subjektives Hauptproblem oder Ziel formulieren, dann wird
                        versucht das Hauptproblem und das Ziel im Rahmen der Fremdanamnese (Angehörige,
                        Krankenakte) zu erheben.
                    </li>
                    <li>
                        Hat ein:e Patient:in eingangs kein subjektives Ziel, so kann im Rahmen der Anamnese oder
                        der gemeinsamen Zielvereinbarung nach der Funktionsuntersuchung versucht werden
                        dieses zu erarbeiten. Falls dies scheitert, wird auch dieser Umstand dokumentiert.
                    </li>
                </ul>
            </>
        ),
    },

    'anamnese.geschichte': {
        title: 'Handbuchauszug',
        content: (
            <>
                <h3>1.2 Geschichte der Zeichen und Symptome</h3>
                <ul>
                    <li>
                        Wodurch wurden Zeichen und Symptome ausgelöst? (spontan, Trauma, hohe Belastung, bestimmte
                        Aktivität, Erkrankungsgeschehen, …)
                    </li>
                    <li>
                        Was wurde zur Abklärung bisher unternommen? (Aufnahme in KH, OP, Hausarzt, Röntgen)
                    </li>
                    <li>
                        Wie würde bis jetzt mit den Problemen umgegangen? (Vorgehen von Arzt, bisherige Therapie,
                        eigenes Handeln, …)
                    </li>
                    <li>
                        Wie haben sich Zeichen und Symptome seit Ihrem Auftreten verändert?
                    </li>
                    <li>
                        „alte Geschichte“: gab es bereits zuvor einmal ähnliche Zeichen und Symptome?
                    </li>
                </ul>
            </>
        ),
    },

    'anamnese.bodychart': {
        title: 'Handbuchauszug',
        content: (
            <>
                <h3>Zeichen und Symptome auf ICF-Ebene Struktur – Body Chart</h3>
                <p><em>(Dies stellt den einzigen Abschnitt im Befund dar, den Sie handschriftlich ausführen dürfen)</em></p>
                <ul>
                    <li>
                        Einzeichnung der aktuellen Symptome. Diese werden mit 1, 2, … (1 = Hauptsymptom)
                        bezeichnet. Zu jedem Symptom werden Lokalisation, Qualität, 24h-Verhalten und Quantität
                        (maximaler Schmerz schmerzverstärkenden Verhalten bzw. Haltungen, minimaler Schmerz
                        bei schmerzreduzierenden Verhalten bzw. Haltungen) vermerkt.
                    </li>
                    <li>
                        Angrenzende- bzw. kontralaterale Bereiche (zum Hauptsymptom) werden nach Symptomen
                        befragt und, falls symptomfrei, abgehakt.
                    </li>
                    <li>Narben, größere Hautdefekte werden eingezeichnet.</li>
                    <li>
                        Sind keine aktuellen lokalen Symptome vorhanden, wird die Body Chart nicht verwendet.
                        Symptome wie „Schwäche“, „Atemnot“, „Hemiparese“ werden mit einer Nummer neben
                        dem Bodychart vermerkt, aber nicht eingezeichnet.
                    </li>
                </ul>

                <h3>VAS/NRS</h3>
                <ul>
                    <li>
                        Visuelle-Analoge-Schmerzskala (VAS) und Numerische-Rating-Scale (NRS): Hier kann die subjektive
                        Symptomstärke eines (oder mehrerer) Symptome aus der Bodychart eingetragen werden. Es soll
                        nur eine Skala verwendet werden.
                    </li>

                     <div
                        style={{
                        border: '2px solid #f5b800', // Gelb-orange Rahmenfarbe
                        borderRadius: '18px',        // Abgerundete Ecken
                        padding: '12px 16px',        // Innenabstand zum Text
                        marginTop: '1rem',           // Abstand nach oben
                        marginLeft: '-16px',         // Zieht den Rahmen nach links, damit der Text bündig steht
                     }}>
                        Aus Body Chart (inklusive Symptom- und Schmerzeinschätzung) ergeben sich:
                        <ul style={{ listStyleType: 'none', paddingLeft: '1.2rem' }}>
                            <li><strong>1.</strong> wesentliche Retestparameter aus der Anamnese für die Überprüfung der Behandlung</li>
                            <li><strong>2.</strong> Ableitung der Belastbarkeit für die Untersuchungsplanung</li>
                            <li><strong>3.</strong> Hinweise für Hypothesen in der Gruppe „psychosozialer Status“</li>
                        </ul>
                        </div>

                </ul>

                <h3>Zusammenhang der Zeichen und Symptome</h3>
                <ul>
                    <li>
                        Etwaige Zusammenhänge zwischen Aktivitäten bzw. Restriktionen und Symptomen oder
                        Zusammenhänge zwischen mehreren Symptomen aus der Body Chart (siehe 24h-Verhalten)
                        werden aufgezeigt.
                        <div style={{ color: '#888888', marginTop: '0.4rem' }}>
                            Beispiele: A1 ≠ 1 oder 1 = 2 oder A3 ≥ 2
                            <br />
                            Beispiel Nervensystem: wenn mehrere Symptome im Nervenverlauf zusammenhängen: 1 (=LWS-Schmerz) → 2 (=Sprunggelenkssymptomatik) und damit eventuell die Notwendigkeit der ZNS-Kontrollfragen und eine neurologische Untersuchung auslösen.
                        </div>
                    </li>

                        <div
                            style={{
                                border: '2px solid #f5b800', // Gelb-orange Rahmenfarbe
                                borderRadius: '18px',        // Abgerundete Ecken
                                padding: '12px 16px',        // Innenabstand zum Text
                                marginTop: '1rem',           // Abstand nach oben
                                marginLeft: '-16px',         // Zieht den Rahmen nach links, damit der Text bündig steht
                            }}
                        >
                            Es kann festgestellt werden, ob eine Aktivität symptomauslösend oder verstärkend ist oder zur
                            Aufrechterhaltung eines Symptoms beiträgt („Pathologie“, „beitragende Faktoren“) und ob eine
                            Struktur mehrere Symptome auslöst.
                        </div>

                </ul>

            </>
        ),
    },

    'anamnese.vasnrs': {
        title: 'Handbuchauszug',
        content: (
            <>
                <h3>VAS/NRS</h3>
                <ul>
                    <li>
                        Visuelle-Analoge-Schmerzskala (VAS) und Numerische-Rating-Scale (NRS): Hier kann die subjektive
                        Symptomstärke eines (oder mehrerer) Symptome aus der Bodychart eingetragen werden. Es soll
                        nur eine Skala verwendet werden.
                    </li>

                    <div
                        style={{
                            border: '2px solid #f5b800', // Gelb-orange Rahmenfarbe
                            borderRadius: '18px',        // Abgerundete Ecken
                            padding: '12px 16px',        // Innenabstand zum Text
                            marginTop: '1rem',           // Abstand nach oben
                            marginLeft: '-16px',         // Zieht den Rahmen nach links, damit der Text bündig steht
                        }}>
                        Aus Body Chart (inklusive Symptom- und Schmerzeinschätzung) ergeben sich:
                        <ul style={{ listStyleType: 'none', paddingLeft: '1.2rem' }}>
                            <li><strong>1.</strong> wesentliche Retestparameter aus der Anamnese für die Überprüfung der Behandlung</li>
                            <li><strong>2.</strong> Ableitung der Belastbarkeit für die Untersuchungsplanung</li>
                            <li><strong>3.</strong> Hinweise für Hypothesen in der Gruppe „psychosozialer Status“</li>
                        </ul>
                    </div>

                </ul>
            </>
        ),
    },


    'anamnese.sozialanamnese': {
        title: 'Handbuchauszug',
        content: (
            <>
                <h3>1.5 Sozialanamnese </h3>
                <ul>

                     Diese soll ein gutes Bild von der täglichen Aktivität und Belastung der Patient:innen aufzeigen.
                     Beruf inkl. Belastung (Sitzen, Heben, hohe Stressbelastung, …); Hobby, Sport, … inkl. Häufigkeit, …
                     (z.B.: „Tennis“: seit wann? wie oft? auch Turniere?); Haushalt (wie viele Personen; Kinder,
                     Enkelkinder/zu pflegende Angehörigen zu versorgen? ...)

                    <li>
                        Es ist darauf zu achten, dass positive Aspekte für die:den Patient:in erkannt werden, um auch
                        mögliche Ressourcen darzustellen. Symptom- bzw. krankheitsbedingte Restriktionen
                        werden hier noch nicht dokumentiert.
                    </li>
                    <li>
                        <strong>Kontextfaktoren:</strong> hier werden <strong> Förderfaktoren (+) </strong>  ODER <strong> Barrieren (-)</strong>, die sich bereits aus
                        der Sozialanamnese ableiten lassen, dokumentiert. Dieser Bereich kann sich von Einstellungen und Beliefs (personenbezogene Kontextfaktoren) bis hin zu rechtlichen
                        Gegebenheiten (umweltbezogene Kontextfaktoren) erstrecken.
                    </li>

                    <div
                        style={{
                            border: '2px solid #f5b800', // Gelb-orange Rahmenfarbe
                            borderRadius: '18px',        // Abgerundete Ecken
                            padding: '12px 16px',        // Innenabstand zum Text
                            marginTop: '1rem',           // Abstand nach oben
                            marginLeft: '-16px',         // Zieht den Rahmen nach links, damit der Text bündig steht
                        }}
                    >
                        Aus der Sozialanamnese mit den Kontextfaktoren, dem subjektiven Hauptproblem und Ziel
                        lassen sich Hypothesen für die Gruppen „Fähigkeiten bzw. Einschränkung in Aktivität und
                        Partizipation“ und „psychosozialer Status“ ableiten.
                    </div>
                </ul>
            </>
        ),
    },

    'anamnese.aktivitaet': {
        title: 'Handbuchauszug',
        content: (
            <>
                <h3>1.6 Zeichen und Symptome auf ICF-Ebene Aktivität/Partizipation </h3>
                <ul>

                    Hier werden auf Aktivitäts- und Partizipationsebene die möglichen Tätigkeiten und die Teilhabe der
                    Patient:innen im Alltag inklusive des Kontextes für die Durchführung (wie viel Hilfe, welche
                    Hilfsmittel wobei) beschrieben.
                    <li> Die Information kommt aus dem Anamnesegespräch bzw. der Fremdanamnese (Angehörige, Krankenakte). </li>
                    <li> Diese werden mit A1, A2 … P1, P2 in der Tabelle dokumentiert. </li>

                </ul>
            </>
        ),
    },

    'anamnese.inspektion': {
        title: 'Handbuchauszug',
        content: (
            <>
                <h3>1.7 Verdeckte Inspektion</h3>
                <ul>

                    Darunter ist ein „erster Eindruck“, den ein:e Therapeut:in von der:dem Patient:in bekommt zu
                    verstehen. Bei der verdeckten Inspektion werden die Patient:innen bei einer Aktivität (=spontanes
                    Bewegungsverhalten) bzw. in einer Situation beobachtet, ohne sich beobachtet zu fühlen. Diese
                    Beobachtung beginnt daher bereits in den ersten Minuten des Kontakts, hier fühlen sich die
                    Patient:innen noch nicht beobachtet und man erhält Informationen über das normale
                    Bewegungsverhalten des:der Betroffenen.
                    <li> Therapeut:innen beobachten die Bewegungsausführung, die Haltung oder die Interaktion,
                        schränken aber nicht durch eine Instruktion ein bzw. verändern die Ausführung nicht. </li>
                    <li> Ziel dieser verdeckten Inspektion ist die Generierung erster Hinweise (=Hypothesen) auf
                        eine veränderte Aktivität oder Funktion. Die Untersuchung soll diese Hypothesen dann
                        bestätigen oder verwerfen. </li>

                </ul>
            </>
        ),
    },

    'anamnese.spezielleFragen': {
        title: 'Handbuchauszug',
        content: (
            <>
                <h3>1.8 Spezielle Fragen</h3>
                <ul>

                    Hier ist Platz für Sicherheitsfragen („red-flags“) und ZNS-Kontrollfragen
                    <li> <strong> Beispiele:</strong> starke Nachtschmerzen? ungewollter Gewichtsverlust? Kortisongabe? bösartige Erkrankungen
                        (Chemotherapie, Bestrahlungen) in der Krankengeschichte? Fieber? Medikamente wie Blutverdünner? …
                        Blutzuckereinstellung Diabetes mellitus, Blutdruckeinstellung bei art. Hypertonie, ...
                        WS-Stabilität, Kreislaufstörungen oder Wärmeregulationsstörungen bei Para- und Tetra-Symptomatik,
                        Uthoff-Phänomen bei Multipler Sklerose, ... </li>

                </ul>
            </>
        ),
    },

}
