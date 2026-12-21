/**
 * handbuchTexte.jsx – Texte für das Handbuch (Pop-up / Panel rechts)
 * =====================================================================
 *
 * ZUORDNUNG
 *   Der Schlüssel muss genau dem handbuch="…" der Karte entsprechen, z. B.
 *     <Card title="1.3 Geschichte …" handbuch="anamnese.geschichte">
 *   Gibt es keinen Eintrag, zeigt die Karte keinen Handbuch-Knopf.
 *
 * AUFBAU EINES EINTRAGS
 *   title    Überschrift im Fenster
 *   content  Inhalt als JSX:
 *     <h3>Zwischenüberschrift</h3>
 *     <p>Absatz</p>
 *     <ul><li>Aufzählungspunkt</li></ul>      ← in <ul> nur <li>, Text davor als <p>
 *     <strong>fett</strong>  <em>kursiv</em>
 *     <div className="handbuch__merke">…</div>     gelb umrandeter Merkkasten
 *     <p className="handbuch__beispiel">…</p>      graue Beispiele
 *   Aussehen der Klassen: components/HandbuchAnzeige.css (Farben aus tokens.css)
 *
 * VERWENDET IN
 *   - components/HandbuchAnzeige.jsx (Anzeige), components/HandbuchButton.jsx (Knopf)
 */

export const HANDBUCH = {
  // ---------- Stammdaten ----------

  'stammdaten.patient': {
    title: 'Handbuchauszug',
    content: (
      <>
        <h3>Datenschutz</h3>
        <p>
          Alle personenbezogenen Daten müssen in der Dokumentation so anonymisiert werden, dass Rückschlüsse auf die
          Identität der Patient:innen ausgeschlossen sind. Hierzu sind Namen, Geburtsdaten, Adressen und andere
          identifizierende Merkmale zu entfernen. Die Anonymisierung ist strikt zu gewährleisten, um den Datenschutz
          und die Vertraulichkeit gemäß den geltenden rechtlichen Vorgaben zu wahren.
        </p>
      </>
    ),
  },

  // ---------- Anamnese ----------

  'anamnese.hauptproblemziel': {
    title: 'Handbuchauszug',
    content: (
      <>
        <h3>1.1 Subjektives Hauptproblem & Ziel</h3>
        <ul>
          <li>
            Diese beiden Punkte werden als Aktivität oder/und Partizipation dokumentiert und können durch Angabe von
            Funktionen genauer beschrieben werden.
          </li>
          <li>
            Kann die:der Patient:in kein subjektives Hauptproblem oder Ziel formulieren, dann wird versucht das
            Hauptproblem und das Ziel im Rahmen der Fremdanamnese (Angehörige, Krankenakte) zu erheben.
          </li>
          <li>
            Hat ein:e Patient:in eingangs kein subjektives Ziel, so kann im Rahmen der Anamnese oder der gemeinsamen
            Zielvereinbarung nach der Funktionsuntersuchung versucht werden dieses zu erarbeiten. Falls dies scheitert,
            wird auch dieser Umstand dokumentiert.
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
            Wodurch wurden Zeichen und Symptome ausgelöst? (spontan, Trauma, hohe Belastung, bestimmte Aktivität,
            Erkrankungsgeschehen, …)
          </li>
          <li>Was wurde zur Abklärung bisher unternommen? (Aufnahme in KH, OP, Hausarzt, Röntgen)</li>
          <li>
            Wie wurde bis jetzt mit den Problemen umgegangen? (Vorgehen von Arzt, bisherige Therapie, eigenes Handeln,
            …)
          </li>
          <li>Wie haben sich Zeichen und Symptome seit Ihrem Auftreten verändert?</li>
          <li>„alte Geschichte“: gab es bereits zuvor einmal ähnliche Zeichen und Symptome?</li>
        </ul>
      </>
    ),
  },

  'anamnese.bodychart': {
    title: 'Handbuchauszug',
    content: (
      <>
        <h3>Zeichen und Symptome auf ICF-Ebene Struktur – Body Chart</h3>
        <p>
          <em>(Dies stellt den einzigen Abschnitt im Befund dar, den Sie handschriftlich ausführen dürfen)</em>
        </p>
        <ul>
          <li>
            Einzeichnung der aktuellen Symptome. Diese werden mit 1, 2, … (1 = Hauptsymptom) bezeichnet. Zu jedem
            Symptom werden Lokalisation, Qualität, 24h-Verhalten und Quantität (maximaler Schmerz
            schmerzverstärkenden Verhalten bzw. Haltungen, minimaler Schmerz bei schmerzreduzierenden Verhalten bzw.
            Haltungen) vermerkt.
          </li>
          <li>
            Angrenzende- bzw. kontralaterale Bereiche (zum Hauptsymptom) werden nach Symptomen befragt und, falls
            symptomfrei, abgehakt.
          </li>
          <li>Narben, größere Hautdefekte werden eingezeichnet.</li>
          <li>
            Sind keine aktuellen lokalen Symptome vorhanden, wird die Body Chart nicht verwendet. Symptome wie
            „Schwäche“, „Atemnot“, „Hemiparese“ werden mit einer Nummer neben dem Bodychart vermerkt, aber nicht
            eingezeichnet.
          </li>
        </ul>

        <h3>Zusammenhang der Zeichen und Symptome</h3>
        <ul>
          <li>
            Etwaige Zusammenhänge zwischen Aktivitäten bzw. Restriktionen und Symptomen oder Zusammenhänge zwischen
            mehreren Symptomen aus der Body Chart (siehe 24h-Verhalten) werden aufgezeigt.
            <p className="handbuch__beispiel">
              Beispiele: A1 ≠ 1 oder 1 = 2 oder A3 ≥ 2
              <br />
              Beispiel Nervensystem: wenn mehrere Symptome im Nervenverlauf zusammenhängen: 1 (=LWS-Schmerz) → 2
              (=Sprunggelenkssymptomatik) und damit eventuell die Notwendigkeit der ZNS-Kontrollfragen und eine
              neurologische Untersuchung auslösen.
            </p>
          </li>
        </ul>
        <div className="handbuch__merke">
          Es kann festgestellt werden, ob eine Aktivität symptomauslösend oder verstärkend ist oder zur
          Aufrechterhaltung eines Symptoms beiträgt („Pathologie“, „beitragende Faktoren“) und ob eine Struktur
          mehrere Symptome auslöst.
        </div>
        <div className="handbuch__merke">
          Es lassen sich daraus Hypothesen in den Gruppen „Quelle der Symptome“, „Schmerz“, „beitragende Faktoren“ und „Einschränkungen in Struktur und Funktion“ ableiten.
        </div>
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
            Symptomstärke eines (oder mehrerer) Symptome aus der Bodychart eingetragen werden. Es soll nur eine Skala
            verwendet werden.
          </li>
        </ul>
        <div className="handbuch__merke">
          Aus Body Chart (inklusive Symptom- und Schmerzeinschätzung) ergeben sich:
          <ol>
            <li>wesentliche Retestparameter aus der Anamnese für die Überprüfung der Behandlung</li>
            <li>Ableitung der Belastbarkeit für die Untersuchungsplanung</li>
            <li>Hinweise für Hypothesen in der Gruppe „psychosozialer Status“</li>
          </ol>
        </div>
      </>
    ),
  },

  'anamnese.sozialanamnese': {
    title: 'Handbuchauszug',
    content: (
      <>
        <h3>1.5 Sozialanamnese</h3>
        <p>
          Diese soll ein gutes Bild von der täglichen Aktivität und Belastung der Patient:innen aufzeigen. Beruf inkl.
          Belastung (Sitzen, Heben, hohe Stressbelastung, …); Hobby, Sport, … inkl. Häufigkeit, … (z.B.: „Tennis“:
          seit wann? wie oft? auch Turniere?); Haushalt (wie viele Personen; Kinder, Enkelkinder/zu pflegende
          Angehörigen zu versorgen? …)
        </p>
        <ul>
          <li>
            Es ist darauf zu achten, dass positive Aspekte für die:den Patient:in erkannt werden, um auch mögliche
            Ressourcen darzustellen. Symptom- bzw. krankheitsbedingte Restriktionen werden hier noch nicht
            dokumentiert.
          </li>
          <li>
            <strong>Kontextfaktoren:</strong> hier werden <strong>Förderfaktoren (+)</strong> ODER{' '}
            <strong>Barrieren (−)</strong>, die sich bereits aus der Sozialanamnese ableiten lassen, dokumentiert.
            Dieser Bereich kann sich von Einstellungen und Beliefs (personenbezogene Kontextfaktoren) bis hin zu
            rechtlichen Gegebenheiten (umweltbezogene Kontextfaktoren) erstrecken.
          </li>
        </ul>
        <div className="handbuch__merke">
          Aus der Sozialanamnese mit den Kontextfaktoren, dem subjektiven Hauptproblem und Ziel lassen sich Hypothesen
          für die Gruppen „Fähigkeiten bzw. Einschränkung in Aktivität und Partizipation“ und „psychosozialer Status“
          ableiten.
        </div>
      </>
    ),
  },

  'anamnese.aktivitaet': {
    title: 'Handbuchauszug',
    content: (
      <>
        <h3>1.6 Zeichen und Symptome auf ICF-Ebene Aktivität/Partizipation</h3>
        <p>
          Hier werden auf Aktivitäts- und Partizipationsebene die möglichen Tätigkeiten und die Teilhabe der
          Patient:innen im Alltag inklusive des Kontextes für die Durchführung (wie viel Hilfe, welche Hilfsmittel
          wobei) beschrieben.
        </p>
        <ul>
          <li>Die Information kommt aus dem Anamnesegespräch bzw. der Fremdanamnese (Angehörige, Krankenakte).</li>
          <li>Diese werden mit A1, A2 … P1, P2 in der Tabelle dokumentiert.</li>
        </ul>
      </>
    ),
  },

    'anamnese.nrsAktivitaet': {
        title: 'Handbuchauszug',
        content: (
            <>
                <h3>NRS Aktivität / Partizipation</h3>
                <p>Hier kann in eine weitere Skala die subjektive Einschränkung einer Aktivität/Partizipation
                    eingetragen werden. Besonders bei Patient:innen ohne akute Symptome auf der Bodychart ergibt
                    sich hier ein wesentlicher Retest-Parameter.</p>
                <div className="handbuch__merke">
                    Es lassen sich Hypothesen in den Gruppen „Fähigkeit bzw. Einschränkungen in Aktivität &
                    Partizipation“ und „psychosozialer Status“ bilden.
                </div>
            </>

        ),
    },

  'anamnese.inspektion': {
    title: 'Handbuchauszug',
    content: (
      <>
        <h3>1.7 Verdeckte Inspektion</h3>
        <p>
          Darunter ist ein „erster Eindruck“, den ein:e Therapeut:in von der:dem Patient:in bekommt zu verstehen. Bei
          der verdeckten Inspektion werden die Patient:innen bei einer Aktivität (=spontanes Bewegungsverhalten) bzw.
          in einer Situation beobachtet, ohne sich beobachtet zu fühlen. Diese Beobachtung beginnt daher bereits in den
          ersten Minuten des Kontakts, hier fühlen sich die Patient:innen noch nicht beobachtet und man erhält
          Informationen über das normale Bewegungsverhalten des:der Betroffenen.
        </p>
        <ul>
          <li>
            Therapeut:innen beobachten die Bewegungsausführung, die Haltung oder die Interaktion, schränken aber nicht
            durch eine Instruktion ein bzw. verändern die Ausführung nicht.
          </li>
          <li>
            Ziel dieser verdeckten Inspektion ist die Generierung erster Hinweise (=Hypothesen) auf eine veränderte
            Aktivität oder Funktion. Die Untersuchung soll diese Hypothesen dann bestätigen oder verwerfen.
          </li>
        </ul>
      </>
    ),
  },

    'anamnese.spezielleFragen': {
        title: 'Handbuchauszug',
        content: (
            <>
                <h3>1.8 Spezielle Fragen</h3>
                <p>
                    Hier ist Platz für Sicherheitsfragen („red-flags“) und ZNS-Kontrollfragen. Es lassen sich Hypothesen zur
                    Gruppe „Vorsicht/ Kontraindikationen/ red flags“ ableiten.
                </p>
                <ul>
                    <li>
                        <strong>Beispiele:</strong> starke Nachtschmerzen? ungewollter Gewichtsverlust? Kortisongabe? bösartige
                        Erkrankungen (Chemotherapie, Bestrahlungen) in der Krankengeschichte? Fieber? Medikamente wie Blutverdünner?
                        … Blutzuckereinstellung Diabetes mellitus, Blutdruckeinstellung bei art. Hypertonie, … WS-Stabilität,
                        Kreislaufstörungen oder Wärmeregulationsstörungen bei Para- und Tetra-Symptomatik, Uthoff-Phänomen bei
                        Multipler Sklerose, …
                    </li>
                </ul>

                <h3>ZNS-Kontrollfragen</h3>
                <ul>
                    <li>p+n (Kribbeln): direkte Belastung oder Pathologie des Nervs oder des Nervensystems</li>
                    <li>
                        H+N (Husten und Niesen): abdomineller Druck erhöht Reiz auf mögliche nozizeptiv aktive Strukturen wie BS
                        oder Nervenwurzel
                    </li>
                    <li>B+D (Blase und Darm): Hinweis auf Beteiligung von S2 und S3 durch platzfordernden Prozess</li>
                    <li>Reithose (siehe B+D)</li>
                    <li>Gehen auf Watte (Rückenmarksbeteiligung)</li>
                    <li>Schwindel (vor allem bei HWS-Problematik)</li>
                </ul>
                <p>
                    Wenn diese Fragen indiziert sind, dann wird auch eine negative Beantwortung dieser wesentlichen Fragen
                    dokumentiert (vollständige Dokumentation, Absicherung).
                </p>
                <div className="handbuch__merke">
                    Diese ZNS-Kontrollfragen unterstützen die Einschätzung über die Beteiligung des Nervensystems vor allem bei
                    Überlegungen aus dem Wirkbereich Bewegungssystem.
                </div>
            </>
        ),
    },

    'planung.hypothesen': {
        title: 'Handbuchauszug',
        content: (
            <>
                <h3>2.1 Hypothesen</h3>
                <ul>
                    <li>
                        Hier werden die aus der Anamnese erhobenen Informationen als Hypothesen notiert und den entsprechenden
                        Hypothesengruppen zugeordnet.
                    </li>
                    <li>
                        Das Ausfüllen ist im Rahmen der PT-Prozessdokumentationen für Studierende verpflichtend. (Ausnahmen jeweils
                        die 3. PT-Prozesse in den Praktika 5, 6 und 7)
                    </li>
                </ul>
                <p>
                    Die aus der Anamnese erhobenen Hypothesen sind die Grundlage für eine Planung der nachfolgenden Untersuchung.
                    Dadurch soll ein planvolles, organisiertes und sicheres Vorgehen gewährleistet werden.
                </p>
                <p>
                    Zentraler Betrachtungspunkt in der (Physio)-Therapie stellen die Fähigkeiten bzw. Einschränkungen in
                    Aktivität &amp; Partizipation dar. Diese werden von allen anderen Hypothesengruppen beeinflusst bzw.
                    beeinflussen sich die anderen Hypothesengruppen untereinander (dies soll in der Abbildung durch die
                    Überschneidungen der einzelnen Kreise der Hypothesengruppen klar dargestellt sein).
                </p>
                <p>Die Hypothesen werden folgenden Gruppen zugeordnet:</p>

                <p><strong>Fähigkeiten und Einschränkungen bei Aktivitäten und Partizipation</strong></p>
                <ul>
                    <li>Welche Einschränkungen und Restriktionen auf Ebene der Aktivitäten und Partizipation liegen vor?</li>
                </ul>

                <p><strong>Quelle der Symptome</strong></p>
                <ul>
                    <li>Welche Strukturen können am Problem beteiligt sein?</li>
                </ul>

                <p><strong>Pathologie</strong></p>
                <ul>
                    <li>Welche Pathologie liegt den Einschränkungen in Struktur und Funktion zugrunde?</li>
                    <li>Welche Art von Gewebemechanismus ist am Wirken (z. B.: Wundheilung)?</li>
                </ul>

                <p><strong>Schmerzmechanismus</strong></p>
                <ul>
                    <li>Welcher Schmerzmechanismus ist dominant?</li>
                </ul>

                <p><strong>Einschränkungen in Struktur und Funktion</strong></p>
                <ul>
                    <li>
                        Welche Symptome imponieren? (z.B.: Motorische Kontrolle, Parese, Sensibilitätsstörungen,
                        Koordinationsstörung, Spastik, Ventilationsstörung, Durchblutungsstörung, Bewegungseinschränkung, …)
                    </li>
                    <li>Welche Dysfunktion liegt vor?</li>
                </ul>

                <p><strong>Beitragende Faktoren</strong></p>
                <ul>
                    <li>
                        Welche Faktoren begünstigen das Hauptproblem oder tragen zur längeren Aufrechterhaltung desselben bei?
                    </li>
                    <li>Berücksichtigen von physischen Faktoren, psychosozialen Faktoren, Verhalten, …</li>
                </ul>

                <p><strong>Psycho-sozialer Status</strong></p>
                <ul>
                    <li>Wie nimmt die:der Patient:in ihre Erkrankung, ihre Einschränkungen wahr?</li>
                    <li>Wie kann das Gesundheits- beziehungsweise Krankheitsverständnis der Patient:innen interpretiert werden?</li>
                    <li>Welche anderen Erfahrungen haben Patient:innen bereits gemacht (Krankheit, Therapie, …)?</li>
                    <li>Welche Coping-Strategien, Motivation zur eigenen Mithilfe, Zielsetzung, … zeigt die:der Patient:in?</li>
                </ul>

                <p><strong>Vorsicht / Kontraindikationen / red flags</strong></p>
                <ul>
                    <li>
                        Welche Faktoren können die Untersuchung oder Behandlung limitieren? z.B. etwaige Zusatzerkrankungen,
                        ärztliche Vorgaben, allgemeinen Gesundheitszustand, Medikamente.
                    </li>
                    <li>
                        Werden klare Kontraindikationen erkannt, wird keine Untersuchung durchgeführt, bevor diese nicht weiter
                        abgeklärt wurden!
                    </li>
                </ul>

                <p><strong>Prognose</strong></p>
                <ul>
                    <li>
                        Welche Förderfaktoren bzw. Barrieren im Sinne der ICF lassen sich erheben, die auf die Prognose bezogen auf
                        die Therapie und Rehabilitation Einfluss nehmen können (es soll bzw. kann hier keine Prognose der Erkrankung
                        gestellt werden)!
                    </li>
                    <li>Wie beeinflusst die Progredienz der Erkrankung das Vorgehen?</li>
                </ul>

                <p><strong>Management</strong></p>
                <ul>
                    <li>Wie muss die Untersuchung und Behandlung angelegt werden?</li>
                    <li>Gibt es Priorisierungen oder Schwerpunkte?</li>
                    <li>
                        Welche Überlegungen zum interprofessionellen Handeln, der Schulung von Angehörigen, der Hilfsmittelanpassung
                        etc. gibt es?
                    </li>
                </ul>

                <div className="handbuch__merke">
                    <p>
                        Es ist nicht bei jeder:m Patient:in möglich, alle 10 Gruppen auszufüllen, da dazu die Angaben aus der
                        Anamnese eventuell nicht ausreichen.
                    </p>
                    <ul>
                        <li>
                            In einzelnen Gruppen (vor allem „Quelle der Symptome“ und „beitragende Faktoren“) können sehr viele
                            mögliche Hypothesen aufgezählt werden, die nach der Untersuchung zu einem überwiegenden Teil verworfen
                            werden könnten.
                        </li>
                        <li>
                            Es darf Mehrfachnennungen geben, d.h. es ist möglich, dass ein Zeichen/Symptom in unterschiedlichen
                            Hypothesengruppen eine wesentliche Rolle spielt. Dies muss allerdings in dem jeweiligen Kontext der
                            Hypothesengruppe formuliert werden, d.h. es müssen Gedanken, warum ein Zeichen/Symptom auch auf eine
                            zweite oder dritte Hypothesengruppe Einfluss nimmt, klar nachvollziehbar dargestellt werden.
                        </li>
                    </ul>
                </div>
            </>
        ),
    },

    'planung.belastbarkeit': {
        title: 'Handbuchauszug',
        content: (
            <>
                <h3>2.2 Belastbarkeit</h3>
                <p>
                    Wie ist die Belastbarkeit der:des Patient:in in Hinblick auf die Untersuchung einzuschätzen? Zur Beurteilung
                    wird u.a. beachtet:
                </p>
                <ul>
                    <li>momentane Erkrankung (Schweregrad, Symptomatik, Wundheilungsphase, …)</li>
                    <li>Vitalparameter</li>
                    <li>Zusatzerkrankungen (Herz-Kreislauferkrankungen, Osteoporose, Adipositas, Diabetes, …)</li>
                    <li>Alter und Konstitution</li>
                    <li>
                        Trainingszustand (Konstitutions- Trainingszustand der:des Patient:in vor der aktuellen Symptomatik, der
                        Erkrankung, …)
                    </li>
                    <li>Ermüdungsanfälligkeit (Fatigue)</li>
                    <li>Temperaturempfindlichkeit (z.B. bei MS Uthoff-Phänomen)</li>
                    <li>psychische Belastbarkeit</li>
                    <li>kognitive Belastbarkeit (Konzentration und Aufmerksamkeit, dual-task-Fähigkeit, …)</li>
                </ul>
                <p>
                    Die Belastbarkeit kann somit als <strong>gering</strong>, <strong>mäßig</strong> oder <strong>gut</strong>{' '}
                    angegeben werden, wobei zusätzlich Faktoren dokumentiert werden, die zu dieser Einschätzung führen.
                </p>
                <p className="handbuch__beispiel">
                    z.B.: gering (wegen Schwindel und schlechtem AZ aufgrund der Multimorbidität)
                    <br />
                    mäßig (wegen Akutphase nach OP und hohem Patientenalter)
                </p>
                <p>
                    Bei Patient:innen, die in ihrer Hauptproblematik Schmerzen angeben, wird eine Einteilung in eine der
                    klinischen Gruppen (SI, ROM/EOR, MOM + N-Faktoren) vorgenommen, um eine Einschätzung über die Auslösung der
                    Schmerzen zu bekommen.
                </p>
            </>
        ),
    },

    'planung.messungen': {
        title: 'Handbuchauszug',
        content: (
            <>
                <h3>2.3 Planung der physischen Untersuchung</h3>
                <p>
                    Die Planung der folgenden Untersuchungen bezieht sich auf die aufgestellten Hypothesen. Jede Untersuchung
                    bzw. Messung muss sich einer Hypothese zuordnen lassen. Es erfolgt die Priorisierung der Hypothesen und
                    Untersuchungen und die Festlegung der Abläufe der Untersuchungen (inklusive ASTE und Hilfsmittel) unter
                    Einbeziehung des subjektiven Ziels der:des Patient:in.
                </p>

                <p><strong>Mögliche Überlegungen in der Planung der Inspektion:</strong></p>
                <ul>
                    <li>Konstitution</li>
                    <li>Notwendigkeit einer lokalen Inspektion: Narbe(n), lokale Entzündungszeichen, Trophik, …</li>
                    <li>
                        Allgemeine Inspektion (ASTE für Beurteilung, gesamte Statik oder Augenmerk auf z.B. Beinachsen, Rumpf, …)
                    </li>
                </ul>
                <p>
                    Wenn die Haltung bei den Hypothesen als beitragender Faktor zum Hauptproblem aufscheint oder im Rahmen der
                    Inspektion als solcher dazu kommt, muss eine standardisierte Haltungsanalyse unbedingt durchgeführt werden.
                </p>

                <p><strong>Mögliche Überlegungen in der Planung der Palpation:</strong></p>
                <ul>
                    <li>
                        Welche Strukturen (Info aus den Hypothesen, aus der Inspektion, aus der Bewegungsanalyse) werden palpiert?
                    </li>
                    <li>
                        Welche Qualitäten (Tonus der Muskulatur, Trophik, Temperatur und Elastizität, Verschieblichkeit/Beweglichkeit
                        der Haut oder Narbe, Schmerzempfindlichkeit) werden palpiert?
                    </li>
                </ul>
                <p>
                    Die Palpation kann direkt nach der Inspektion erfolgen, es kann aber auch sinnvoll sein, erst im Zuge einer
                    passiven Funktionsuntersuchung die Palpation durchzuführen.
                </p>

                <p>
                    <strong>
                        Welche Untersuchungen und Messungen werden für die Evaluierung ihrer Hypothesen benötigt?
                    </strong>{' '}
                    Diese inkludieren:
                </p>
                <ul>
                    <li>Haltungsanalyse</li>
                    <li>Bewegungsanalysen</li>
                    <li>Untersuchungen für Strukturen und Funktionen</li>
                    <li>Untersuchung und Einschätzungen der Aktivitäten und Partizipation</li>
                </ul>
                <p>
                    So weit als möglich, werden valide und reliable Testverfahren und Assessments verwendet, stehen diese nicht
                    zur Verfügung, müssen die Testungen standardisiert und objektiv durchgeführt werden.
                </p>

                <p className="handbuch__beispiel">
                    <p><strong>Beispiele:</strong></p>
                    <ul>
                    <li>
                        Überlegungen zum Bewegungsablauf (Lagewechsel im Bett, Aufsitzen im Bett, Sitz, Aufstehen aus dem Sitz,
                        Stand, Gang, Stiegen steigen, Frisieren, Bücken, Atmung, …) die herangezogen werden, um ein bestmögliches
                        Bild vom aktuellen Aktivitätsniveau der:des Patient:in zu bekommen und um eine Untersuchung planen zu können.
                        Aus welchem Bewegungsablauf können die Defizite auf Struktur- und Funktionsebene am besten abgebildet werden?
                    </li>
                    <li>
                        Welche Funktionen werden untersucht (z.B.: kardiovaskuläre Funktionen, Atmung, Sensibilität, Neurodynamik,
                        Tonus/Reflexe, Gelenksbeweglichkeit, …)?
                    </li>
                    <li>
                        Welche Strukturen werden untersucht (z.B.: Gelenk, Bandstrukturen, Muskulatur, Sehnen, Nerven, …)?
                    </li>
                    <li>
                        Welche Assessments bilden die Patientin, den Patienten auf Aktivitäts- und Partizipationsebene am besten ab
                        (6-min-walking-test, Ergometer-Test, ETUG, FRT, BBS, TCT, Star-Exkursion-Test, cores, …)?
                    </li>
                    <li>
                        Welche Strukturen und Funktionen werden untersucht und wie können diese objektiviert werden (z.B.: MuFu,
                        Goniometer, Ratschow-Test, ABI-Messung, …)?
                    </li>
                    <li>
                        Welche Ergebnisse aus dem medizinischen Bereich oder von anderen Gesundheitsberufen sind wichtig für die
                        Darstellung des Krankheitsverlaufs?
                    </li>
                </ul>
            </p>
            </>
        ),
    },

    'untersuchung.inspektion': {
        title: 'Handbuchauszug',
        content: (
            <>
                <h3>3.1 Inspektion &amp; Palpation</h3>
                <p>
                    Mit den Untersuchungen sollen alle zuvor erstellten Hypothesen entsprechend ihrer Priorisierung (nicht immer
                    können alle Hypothesen innerhalb der ersten Therapieeinheit untersucht werden) bestätigt oder verworfen werden.
                </p>
                <ul>
                    <li>
                        Untersuchungsergebnisse, die als Wiederbefundsparameter verwendet werden, werden mittels Asterisk (*)
                        gekennzeichnet (dies gilt auch für die Anamnese).
                    </li>
                </ul>

                <p><strong>Hinweise zur Dokumentation der Inspektion</strong> (hierfür kann und soll die Grafik genutzt werden):</p>
                <ul>
                    <li>Angaben von Auffälligkeiten der lokalen Inspektion</li>
                    <li>
                        Es wird Größe und Gewicht des:der Patient:in vermerkt werden. Dies kann auch lediglich mittels Einschätzung
                        des Ernährungszustandes geschehen (über-, unter-, normalgewichtig). Sollte es für die
                        Patient:innenproblematik nicht relevant erscheinen, dann kann diese Information auch ganz weggelassen
                        werden.
                    </li>
                </ul>

                <p><strong>Hinweise zur Dokumentation der Palpation</strong></p>
                <ul>
                    <li>Temperatur</li>
                    <li>Narbe (Wundheilung, Narbenqualität …)</li>
                    <li>Trophik der Haut, des Bindegewebes</li>
                    <li>Muskeltonus</li>
                    <li>Druckdolenz</li>
                    <li>Puls, Atembewegungen</li>
                    <li>Alignment z.B.: Subluxation im GHG</li>
                </ul>
            </>
        ),
    },

    'untersuchung.aktivitaet': {
        title: 'Handbuchauszug',
        content: (
            <>
                <h3>3.2 Aktivität und Partizipation</h3>
                <p><strong>Hinweise zur Dokumentation von Bewegungsanalysen:</strong></p>
                <p>
                    Die Haltungs- und Bewegungsanalyse (inklusive Ganganalyse) beinhaltet meist eine quantitative und qualitative
                    Beschreibung.
                </p>
                <ul>
                    <li>
                        Ausgangsstellung (ASTE) (z.B. RL, Sitz mit Sitzniveaus, Stand mit UFS/BOS; Intensität der muskulären
                        Beanspruchung etc.),
                    </li>
                    <li>Bewegungsweg sowie die</li>
                    <li>Endstellung (ESTE).</li>
                </ul>
            </>
        ),
    },

    'untersuchung.funktion': {
        title: 'Handbuchauszug',
        content: (
            <>
                <h3>3.3 Struktur und Funktion</h3>
                <p>
                    <strong>
                        Hinweise zur Dokumentation der weiteren Funktionsuntersuchungen, Assessments und Zusatzuntersuchungen:
                    </strong>
                </p>
                <p>Hier soll eine Unterteilung in die ICF-Ebenen Aktivität/Partizipation und Struktur/Funktion vorgenommen werden.</p>
                <p><strong>Beispiele:</strong></p>
                <ul>
                    <li>Muskelkraft (MuFu)</li>
                    <li>aktive (und evtl. passive) Gelenksbeweglichkeit mittels Neutral-0-Methode</li>
                    <li>passive Bewegungen (physiologische und/oder Zusatzbewegungen)</li>
                    <li>Umfangmessungen (Ödeme, Atrophie)</li>
                    <li>Koordinationsprüfungen</li>
                    <li>Tonusprüfung inkl. Reflexe (Spastik, Rigor)</li>
                    <li>Blutdruck-Puls-Werte</li>
                    <li>Assessments: Zuordnung zu Struktur/Funktion, Aktivität/Partizipation</li>
                </ul>
            </>
        ),
    },

    'diagnose.hypothesen': {
        title: 'Handbuchauszug',
        content: (
            <>
                <h3>4.1 Hypothesenevaluierung</h3>
                <p>
                    In der zweiten Hypothesenaufstellung werden die evaluierten und bestätigten Hypothesen aus allen
                    Hypothesengruppen stichwortartig zusammengeführt. Hypothesen, die sich bestätigt haben, werden{' '}
                    <strong>fett</strong> gekennzeichnet, verworfene Hypothesen <s>durchgestrichen</s> und noch nicht überprüfte{' '}
                    <em>kursiv</em> geschrieben. Neu aufgestellte Hypothesen müssen hier ebenso vermerkt werden.
                </p>
                <div className="handbuch__merke">
                    Die zweite Aufstellung der Hypothesengruppen kann keine reine Kopie der Hypothesen auf der
                    Untersuchungs-Planungsseite sein. Die Hypothesen werden durch die Untersuchung evaluiert und ev. werden im
                    Rahmen der Untersuchung auch neue Hypothesen hinzugefügt.
                </div>
            </>
        ),
    },

    'diagnose.diagnose': {
        title: 'Handbuchauszug',
        content: (
            <>
                <h3>4.2 Physiotherapeutische Diagnose</h3>
                <p>
                    Eine gut strukturierte physiotherapeutische Diagnose kann die Kommunikation zwischen Therapeut:in und
                    Patient:in vereinfachen, indem durch diese klar kommuniziert wird, welche Einschränkungen auf Struktur- und
                    Funktionsebene der Aktivitätseinschränkung der:des Patient:in zu Grunde liegen. Weiters erleichtert eine
                    physiotherapeutische Diagnose die Kommunikation zwischen verschiedenen therapeutischen Berufsgruppen.
                </p>
                <div className="handbuch__merke">
                    <ul>
                        <li>
                            Für die PT-Prozessdokumentationen im Rahmen des Studiums gilt: Die PT-Diagnose muss die ärztliche
                            Zuweisungsdiagnose und relevante (d.h. das Hauptproblem unterhaltende) Nebendiagnosen beinhalten.
                        </li>
                        <li>
                            Die PT-Diagnose basiert auf den Ebenen der ICF. Sie müssen die Aktivitätsebene beschreiben und die dafür
                            ursächlichen Einschränkungen auf der Struktur- und Funktionsebene.
                        </li>
                        <li>Sie wird in ganzen Sätzen formuliert.</li>
                    </ul>
                </div>

                <div className="handbuch__beispiel">
                    <p><strong>Beispiele für eine physiotherapeutische Diagnose:</strong></p>

                    <p><strong>1) Orthopädie/Traumatologie:</strong></p>
                    <p>
                        Nach der Implantation einer Knie-TEP re. am xx.xx. bedingt durch eine fortgeschrittene Gonarthrose zeigen
                        sich noch Hinweise auf eine verzögerte Wundheilung und eine Bewegungseinschränkung im Kniegelenk in der
                        sagittalen Ebene (FLEX), sowie ein stark reduzierter Allgemeinzustand in Bezug auf die motorische
                        Belastbarkeit.
                    </p>
                    <p>
                        Der Körperabschnitt Beine zeigt – auch bedingt durch belastungsabhängige Schmerzen im Kniegelenk – eine
                        insuffiziente Stütz- und Spielfunktion, die zu Ausweichbewegungen und Hink-Mechanismen führen und derzeit
                        ein Gehen ohne Stützkrücken nicht ermöglichen. Ein entlastetes Gehen mit Krücken im 3-Punkt-Gang ist mit
                        einer Gangleistung von 100 m (bei ebenem Boden/Gang) begrenzt. Da Herr X trotz seines fortgeschrittenen
                        Alters präoperativ regelmäßig sportlich aktiv war, ist er jetzt wegen des langwierigen Heilungsverlaufes
                        und der daraus resultierenden allgemeinen Schwäche sehr verunsichert.
                    </p>

                    <p><strong>2) Interne:</strong></p>
                    <p>
                        Herr L. wurde wegen der diagnostizierten COPD-Grad 3 zur Physiotherapie überwiesen. Er fühlt sich bei
                        Alltagsaktivitäten durch die Dyspnoe (am stärksten ausgelöst beim Stiegen steigen in den zweiten Stock)
                        beeinträchtigt. Der hohe Tabakkonsum und die Adipositas (BMI: 32) tragen zu dieser Symptomatik bei.
                        Zusätzlich auftretende Hustenanfälle mit Sekretexpektoration schränken ihn bei der Teilnahme an
                        gesellschaftlichen Veranstaltungen ein.
                    </p>
                    <p>
                        Die eingeschränkte Thoraxmobilität durch den bestehenden Fassthorax verursacht zusätzlich nozizeptive,
                        bewegungsabhängige Schmerzen im cervico-thorakalen Übergang.
                    </p>

                    <p><strong>3) Neurologie:</strong></p>
                    <p>
                        Hr. K. weist in Folge des Insultes eine rechtsseitige brachio-facial betonte Hemiparese auf. Im FOT besteht
                        eine zentrale Facialisparese rechts mit einer Insuffizienz des M. orbicularis oris infolgedessen ein
                        Speichelfluss imponiert. Hr. K. weist eine motorisch betonte Aphasie auf, die den Patienten im Alltag
                        einschränkt. Durch die Verwendung einer Symboltafel ist eine Kommunikation jedoch möglich. Es besteht keine
                        Schluckstörung, die Aspirationsgefahr ist jedoch aufgrund des herabgesetzten Würge- und Hustenreflexes
                        erhöht.
                    </p>
                    <p>
                        Bezogen auf die betroffene OE besteht eine hochgradige Parese (KG1) mit ausgeprägter Subluxationsstellung im
                        GHG. Der Patient weist ein gutes Armhandling auf. Hr. K. hat motorisch beginnenden Zugang zu Armsenkern und
                        Adduktoren im GHG. Die Sensibilität ist im distalen Armbereich deutlich herabgesetzt. Ein funktioneller
                        Armeinsatz ist folglich noch nicht möglich.
                    </p>
                    <p>
                        In Bezug auf die Fortbewegungsfunktion weist Hr. K. momentan das funktionelle Niveau für einen
                        selbstständigen Bewegungsübergang Sitz/Stand auf. Gehen ist nur mit maximaler Unterstützung/Fazilitation
                        von zwei Hilfspersonen für einige Schritte möglich und folglich noch nicht alltags- und therapierelevant.
                    </p>
                </div>
            </>
        ),
    },

    'diagnose.ziele': {
        title: 'Handbuchauszug',
        content: (
            <>
                <h3>4.3 Zielvereinbarung</h3>
                <ul>
                    <li>
                        Das Hauptziel muss auf Aktivitäts- und/oder Partizipationsebene formuliert werden. Kann die:der Patient:in
                        bei der Definition nicht mitwirken, muss der:die Therapeut:in, eigenständig oder in Absprache mit
                        Angehörigen ein realistisches Ziel formulieren.
                    </li>
                    <li>
                        Die Teilziele auf Struktur-, Funktions- und / oder Aktivitätsebene werden möglichst exakt im Rahmen der
                        SMART-Kriterien beschrieben und sollen eine logische Schlussfolgerung vom funktionellen Hauptproblem der:des
                        Patient:in sein.
                    </li>
                </ul>

                <div className="handbuch__beispiel">
                    <p><strong>Beispiele Aktivitäten/Partizipation:</strong></p>
                    <ul>
                        <li>
                            RS-Handling im außerhäuslichen Bereich (Überwinden von Gehsteigkanten, Stufen, Schrägen etc.) innerhalb der
                            nächsten drei Wochen
                        </li>
                        <li>
                            Freier sicherer Stand ohne Hilfsmittel für 20 min. im häuslichen Bereich bis zum Ende des
                            Rehabilitationsaufenthaltes
                        </li>
                        <li>
                            selbstständig den täglichen Einkauf tätigen können (nächstgelegener Supermarkt ~500 m); bis zum Ende der
                            Therapieserie (6 Wochen)
                        </li>
                    </ul>
                    <p><strong>Beispiel SMARTE Ziele:</strong></p>
                    <ul>
                        <li>
                            Beweglichkeit aktiv S.0/0/100 im re. Kniegelenk bis zum Ende des Reha-Aufenthalts. „Beweglichkeit
                            verbessern“ ist ein Hinweis auf mögliche Behandlungsmaßnahmen, aber kein Teilziel.
                        </li>
                        <li>
                            Kraftzunahme der Schultergelenksmuskulatur rechts (KG 5) für selbstständigen, sicheren Transfer mit
                            Rutschbrett über beide Seiten (2-mal hintereinander) innerhalb der nächsten 3 Wochen im Rehasetting
                        </li>
                        <li>Tonusreduktion bei M. triceps surae rechts von MAS/3 auf MAS/1 bis zum Ende der nächsten Woche</li>
                        <li>
                            Sensibilitätsverbesserung an rechter OE (volarer Unterarmbereich) für 2-Punkt-Diskrimination wie im
                            Seitenvergleich bis zur nächsten Teambesprechung
                        </li>
                    </ul>
                </div>

                <h3>Ressourcen</h3>
                <p>
                    Welche Ressourcen hat die:der Patient:in um die Ziele zu erreichen? Für die Formulierung werden die
                    Informationen aus der Anamnese und weiterführenden Befragungen genutzt.
                </p>
                <div className="handbuch__beispiel">
                    <p><strong>Beispiel:</strong></p>
                    <ul>
                        <li>
                            Die:der Patient:in hat eine realistische Einschätzung zum zeitlichen Aufwand, der mit der Therapie
                            verbunden ist und hat sich freie Zeitkapazitäten bereits organisiert.
                        </li>
                        <li>
                            Die:der Patient:in hat tagsüber eine Kinderbetreuung, sodass Trainings- und Übungseinheiten möglich sind.
                        </li>
                        <li>
                            Die:der Patient:in hat eine sehr positive Einstellung zu seinem Heilungsprozess, da er bereits einige
                            Krankheitserfahrungen gemacht hat und diese positiv gemeistert hat.
                        </li>
                        <li>
                            Die:der Patient:in hat ein ausgeprägtes soziales und familiäres Umfeld, die zur Erlangung der
                            Lebensumstellung beitragen können.
                        </li>
                        <li>
                            Die:der Patient:in hat finanzielle Ressourcen für eine Adaption des Wohnumfeldes (behindertengerechte
                            Umgestaltung/Adaptation).
                        </li>
                    </ul>
                </div>

                <h3>Prognose</h3>
                <p>
                    Diese Überlegung bezieht sich hier auf die Zielerreichbarkeit. Hier wird kritisch angegeben, unter welchen
                    Voraussetzungen das Ziel erreicht werden kann, evtl. auch in welchem Zeitraum das Ziel erreichbar ist.
                </p>
                <div className="handbuch__beispiel">
                    <p><strong>Beispiel:</strong></p>
                    <ul>
                        <li>
                            „Mit gesteigerter Eigenverantwortung der Patientin und einer Einhaltung der Teilbelastungsvorgaben kann
                            das Ziel in 4 bis 6 Wochen erreicht werden.“
                        </li>
                        <li>
                            „Bei Ausbleiben eines weiteren Krankheitsschubes und weiterhin guter Mitarbeit der Patientin ist das Ziel
                            innerhalb des Reha-Aufenthalts erreichbar.“
                        </li>
                        <li>
                            „Das Ziel kann nur mit gesteigerter Motivation des Patienten und Adaptation der Wohnverhältnisse erreicht
                            werden.“
                        </li>
                    </ul>
                </div>

                <h3>Behandlungsplanung</h3>
                <p>
                    Hier werden die geplanten Maßnahmen und die Retests pro Teilziel, die Sie für die Evaluierung der Maßnahmen
                    einsetzen, eingetragen.
                </p>
            </>
        ),
    },

    'verlauf.einheiten': {
        title: 'Handbuchauszug',
        content: (
            <>
                <h3>5. Behandlung und Therapieverlauf</h3>
                <p><strong>Dokumentation von:</strong></p>
                <ul>
                    <li>Datum / Dauer der Therapie</li>
                    <li>Anfangs-Wiederbefund, AZ, Tagesverfassung, Krankheitsverlauf, …</li>
                    <li>
                        gesetzte Maßnahmen, durchgeführte Techniken, Übungen, …: mit Zeitangabe / Wiederholungsangabe /
                        Auffälligkeiten (AWB; subjektive Angaben der Patientin, des Patienten, …) / eventuell Retest-Parameter nach
                        der jeweiligen Maßnahme
                    </li>
                    <li>Abschlusswiederbefund am Ende der Einheit</li>
                </ul>
            </>
        ),
    },

    'evaluierung.endbefund': {
        title: 'Handbuchauszug',
        content: (
            <>
                <h3>6. Evaluierung und Endbefund</h3>
                <p>
                    Dieser Punkt enthält die Überprüfung der Hypothesen und die Zielerreichung und einen Therapieausblick. Die
                    Dokumentation hier muss die:den Patient:in mit ihrer:seiner Symptomatik/Symptomatologie zum Zeitpunkt der
                    Beendigung der Therapie auf allen Ebenen der ICF abbilden. Außerdem soll die Dokumentation Hinweise für das
                    weitere Procedere (weiterführende Therapie, Heimprogramm etc.) enthalten.
                </p>
                <ul>
                    <li>
                        Ziel ist es, das Ergebnis in Bezug auf die Zielerreichung zu dokumentieren, mögliche weitere Ziele für eine
                        weitere Therapie zu definieren und einen Therapieausblick zu geben.
                    </li>
                    <li>
                        Somit ist eine Darstellung des Therapieerfolgs nach außen, zum Beispiel zur:zum überweisenden Arzt:Ärztin
                        oder dem Sozialversicherungsträger aber auch gegenüber der:des Patient:in jederzeit möglich.
                    </li>
                </ul>
            </>
        ),
    },
}
