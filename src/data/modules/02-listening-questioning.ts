import type { Module } from '@/types/content'

export const listeningQuestioning: Module = {
  id: 'listening-questioning',
  title: 'Aktives Zuhören & Fragetechniken',
  description:
    'Wer gut zuhört und klug fragt, steuert Gespräche: Stufen des Zuhörens, Paraphrasieren, Fragetechniken vom Trichter bis zur zirkulären Frage.',
  category: 'communication',
  lessons: [
    {
      id: 'listening-active',
      title: 'Aktives Zuhören',
      theory: [
        {
          kind: 'text',
          heading: 'Ein Workshop, in dem alle genickt haben',
          body: 'Anforderungs-Workshop für eine Reklamations-App. Frau Brandt, Key-Userin aus dem Kundenservice, erklärt den heutigen Ablauf: „Die Gutschrift gibt eigentlich der Teamleiter frei, meistens jedenfalls." Du hast den Freigabe-Workflow in diesem Moment schon im Kopf modelliert, nickst und notierst: „Freigabe: Teamleiter". Drei Wochen später im Sprint-Review fragt sie: „Und wo sind die Fälle über 500 Euro? Die gehen doch an die Bereichsleitung."\n\nFrau Brandt hatte die Ausnahme angekündigt, mit „eigentlich" und „meistens jedenfalls". Du hast die Wörter gehört, aber nicht aufgenommen, weil du innerlich schon bei der Lösung warst. Eine Rückfrage von zehn Sekunden hätte zwei Tage Umbau gespart. Diese Lektion zeigt dir, wie du so zuhörst, dass dir solche Stellen auffallen, und wie du dein Verständnis prüfst, bevor du darauf baust.',
        },
        {
          kind: 'text',
          heading: 'Zuhören, um zu verstehen',
          body: 'Die meisten Menschen hören nicht zu, um zu verstehen – sie hören zu, um zu antworten. Während das Gegenüber noch spricht, formulieren wir innerlich schon unsere Erwiderung, suchen nach Gegenargumenten oder schweifen gedanklich zur nächsten Deadline ab. In der Beratung kommt eine weitere Variante dazu: Wir bauen im Kopf schon die Lösung. Das Ergebnis ist dasselbe: Wir verpassen einen Teil, interpretieren den Rest und wundern uns über Missverständnisse.\n\nAktives Zuhören ist das Gegenprogramm. Der Begriff geht auf den Psychologen Carl Rogers zurück. Du richtest deine volle Aufmerksamkeit auf das Gegenüber, prüfst dein Verständnis laut und gibst dem anderen das Gefühl, wirklich gehört zu werden. Das ist kein weiches „Nice-to-have", sondern Handwerk mit handfestem Nutzen: weniger Rückfragen, bessere Anforderungsklärung, schnellere Deeskalation in Konflikten.',
        },
        {
          kind: 'text',
          heading: 'Die drei Stufen des aktiven Zuhörens',
          body: 'Aktives Zuhören lässt sich in drei aufeinander aufbauende Stufen gliedern. Stufe 1 ist das aufmerksame Zuhören: Blickkontakt, zugewandte Haltung, kurze Bestätigungssignale („mhm", Nicken) – und vor allem: nicht unterbrechen, Handy weg, Laptop zu.\n\nStufe 2 ist das Paraphrasieren: Du gibst den Sachinhalt mit eigenen Worten wieder („Wenn ich dich richtig verstehe, geht es dir vor allem darum, dass der Termin unrealistisch ist?"). Das klingt simpel, hat aber doppelte Wirkung: Du prüfst dein Verständnis, und das Gegenüber kann sofort korrigieren.\n\nStufe 3 ist das Verbalisieren von Gefühlen: Du spiegelst die emotionale Ebene, die mitschwingt („Ich habe den Eindruck, das ärgert dich ziemlich."). Gerade in angespannten Situationen wirkt das oft wie ein Ventil – das Gegenüber fühlt sich ernst genommen und kann wieder sachlich werden.',
        },
        {
          kind: 'flow',
          title: 'Drei Stufen und was sie bewirken',
          steps: [
            {
              label: 'Aufmerksam zuhören',
              text: 'Der andere merkt, dass du bei ihm bist, und erzählt weiter.',
            },
            {
              label: 'Paraphrasieren',
              text: 'Du gibst die Sache zurück, er bestätigt oder korrigiert.',
            },
            {
              label: 'Gefühle verbalisieren',
              text: 'Du sprichst an, was mitschwingt, und der Druck lässt nach.',
            },
          ],
          caption:
            'Jede Stufe baut auf der vorigen auf. Die Gliederung in drei Stufen ist eine verbreitete Darstellung aus dem Kommunikationstraining.',
        },
        {
          kind: 'table',
          headers: ['Stufe', 'Technik', 'Beispielformulierung'],
          rows: [
            [
              '1 – Aufmerksam zuhören',
              'Zuwendung, Signale, nicht unterbrechen',
              '„Erzähl mal – ich höre zu."',
            ],
            [
              '2 – Paraphrasieren',
              'Sachinhalt mit eigenen Worten wiedergeben',
              '„Verstehe ich richtig: Das Budget reicht nur für eine der beiden Maßnahmen?"',
            ],
            [
              '3 – Gefühle verbalisieren',
              'Emotionale Ebene ansprechen',
              '„Das klingt, als wärst du von der Entscheidung ziemlich enttäuscht."',
            ],
          ],
        },
        {
          kind: 'example',
          title: 'Im Workshop: Frau Brandt beschreibt die Freigabe',
          bad: 'Du nickst, notierst „Freigabe: Teamleiter" und fragst: „Gut. Und wie geht es nach der Freigabe weiter?"',
          good: '„Ich fasse kurz zusammen, damit ich es richtig aufnehme: Im Normalfall gibt der Teamleiter die Gutschrift frei. Sie sagen meistens – in welchen Fällen läuft es anders?"',
          note: 'Die Paraphrase gibt Frau Brandt die Gelegenheit zu korrigieren, und die Nachfrage greift genau das Wort auf, hinter dem die Ausnahme steckt. Weichmacher wie „eigentlich", „meistens" oder „normalerweise" weisen in Anforderungsgesprächen oft auf einen Sonderfall hin.',
        },
        {
          kind: 'text',
          heading: 'Paraphrasieren, ohne wie ein Papagei zu klingen',
          body: 'Eine gute Paraphrase ist kürzer als das Original und steht in deinen eigenen Worten. Wörtliches Wiederholen wirkt papageienhaft und prüft nichts: Einen Satz kannst du nachsprechen, ohne ihn verstanden zu haben. Drei Dinge machen sie brauchbar:\n\n1. Verdichten: aus drei Minuten Erzählung den Kern in ein bis zwei Sätzen.\n2. Als Frage formulieren, nicht als Feststellung: „Verstehe ich richtig, dass …?" lässt Raum für Korrektur.\n3. Ordnen, wenn vieles durcheinander kam: „Ich höre zwei Themen, den Termin und die Zuständigkeit."\n\nIm Kundengespräch lohnt sich die Paraphrase immer dann, wenn du gleich etwas aufschreibst, schätzt oder baust. Ein „Nein, nicht ganz" ist dabei kein Misserfolg, sondern genau der Zweck.',
        },
        {
          kind: 'example',
          title: 'Ein Kollege berichtet frustriert von einem Kundentermin',
          bad: '„Ach, das kenne ich, mir ist letztes Jahr was viel Schlimmeres passiert – warte, das muss ich dir erzählen. Und übrigens: Du hättest das von Anfang an schriftlich festhalten müssen."',
          good: '„Verstehe ich richtig: Der Kunde hat die Anforderungen mitten im Projekt geändert, und du sollst es trotzdem im alten Zeitplan schaffen? Das klingt richtig frustrierend. Was wäre aus deiner Sicht jetzt der nächste Schritt?"',
          note: 'Die erste Antwort zieht das Thema auf sich und schiebt einen Ratschlag nach, um den niemand gebeten hat. Die zweite paraphrasiert die Sache, benennt das Gefühl und gibt dem Kollegen mit einer offenen Frage das Steuer zurück.',
        },
        {
          kind: 'text',
          heading: 'Gefühle ansprechen – auch beim Kunden',
          body: 'Stufe 3 fällt in der IT vielen am schwersten, weil sie nach Psychologie klingt. Gemeint ist etwas Einfaches: Du sagst in einem Satz, was du wahrnimmst, und zwar als Eindruck, nicht als Diagnose. „Ich merke, das ärgert Sie" kann der andere annehmen oder zurechtrücken. „Sie sind ja ganz schön aufgebracht" ist ein Urteil.\n\nWer sich mit seinem Ärger ernst genommen fühlt, muss ihn nicht mehr lauter beweisen. Beim Kunden nennst du das Gefühl und seinen Grund in einem Atemzug und gehst erst danach zur Sache über. Verständnis zeigen heißt dabei weder zustimmen noch Schuld übernehmen.',
        },
        {
          kind: 'example',
          title: 'Im Jour fixe: Herr Demir ärgert sich über die zweite Terminverschiebung',
          bad: '„Die Verschiebung liegt an den Testdaten, die wir aus Ihrem Haus erst letzte Woche bekommen haben. Das stand auch so im Statusbericht."',
          good: '„Zwei Verschiebungen nacheinander, und Sie haben den Termin intern schon angekündigt – ich verstehe, dass Sie das ärgert. Was ist für Sie jetzt am wichtigsten: ein neuer Termin, auf den Sie sich verlassen können, oder ein Teil der Funktionen zum alten Datum?"',
          note: 'Die erste Antwort mag stimmen, kommt aber als Schuldzuweisung an, und Herr Demir wird lauter. Die zweite nimmt erst den Ärger und seinen Grund auf und fragt dann, was er braucht. Über die Testdaten könnt ihr reden, sobald er wieder zuhört.',
        },
        {
          kind: 'text',
          heading: 'Typische Zuhör-Fehler',
          body: 'Die häufigsten Fehler wirken harmlos, zerstören aber genau das, was Zuhören leisten soll. Meist sind sie gut gemeint; entscheidend ist, was beim anderen ankommt. Lies die Tabelle mit einem Gespräch der letzten Tage im Kopf.\n\nDie Faustregel für alle sechs: erst vollständig verstehen, dann – und nur wenn gewünscht – bewerten oder raten.',
        },
        {
          kind: 'table',
          headers: ['Gewohnheit', 'Daran erkennst du sie', 'Gegenmittel'],
          rows: [
            [
              'Unterbrechen und Sätze zu Ende führen',
              'Du beendest die Sätze anderer. Das signalisiert: „Ich weiß schon, was du sagen willst."',
              'Ausreden lassen und danach zwei Sekunden warten.',
            ],
            [
              'Ungefragte Ratschläge',
              'Deine Sätze beginnen mit „Du musst einfach …". Du überspringst das Verstehen und belehrst.',
              'Fragen, ob ein Rat gewünscht ist.',
            ],
            [
              'Das Gespräch auf sich selbst ziehen',
              'Du sagst „Das kenne ich, bei mir war das so …". Aus dem Zuhören wird eine Bühne für den Zuhörer.',
              'Die eigene Geschichte zurückhalten, bis sie gefragt ist.',
            ],
            [
              'Scheinzuhören',
              'Du nickst, sagst „mhm" und checkst nebenbei Mails. Das fliegt fast immer auf, spätestens bei der ersten Rückfrage.',
              'Ganz zuhören oder ehrlich einen späteren Zeitpunkt anbieten.',
            ],
            [
              'Vorschnelles Bewerten',
              'Du sagst „Das siehst du falsch", bevor der andere fertig ist. Wer sich beim Erzählen schon verurteilt fühlt, hört auf, offen zu sprechen.',
              'Erst paraphrasieren, dann die eigene Sicht sagen.',
            ],
            [
              'Im Kopf schon die Lösung bauen',
              'Du denkst beim Zuhören an Datenmodell und Workflow und überhörst Wörter wie „eigentlich" oder „meistens".',
              'Stichworte notieren statt Lösungen. Modelliert wird nach dem Gespräch.',
            ],
          ],
        },
        {
          kind: 'example',
          title:
            'E-Mail einer Key-Userin: „Schon wieder testen? Wir haben auch noch ein Tagesgeschäft."',
          bad: '„Hallo Frau Kessler, der Test ist im Projektplan vorgesehen und Voraussetzung für die Abnahme. Bitte führen Sie ihn bis Freitag durch."',
          good: '„Hallo Frau Kessler, Sie testen die Erfassungsmaske jetzt zum dritten Mal, und das neben dem Tagesgeschäft – ich verstehe, dass das zu viel wird. Geht es Ihnen vor allem um den Zeitaufwand? Dann grenze ich den Test auf die zwei geänderten Felder ein, das sind etwa zehn Minuten. Wenn mehr dahintersteckt, rufe ich Sie gern an."',
          note: 'Schriftlich fehlen Nicken und Tonfall, deshalb muss das Zuhören im Text stehen: erst wiedergeben, was angekommen ist, dann das Verständnis als Frage prüfen, danach der Vorschlag. Die erste Antwort ist korrekt und sagt Frau Kessler trotzdem, dass ihr Einwand niemanden interessiert.',
        },
        {
          kind: 'text',
          heading: 'Im Gespräch: vier Handgriffe',
          body: 'Wenn jemand etwas Wichtiges erzählt oder du merkst, dass du innerlich schon antwortest:\n\n1. Störquellen weg: Laptop zu, oder ansagen, dass du mitschreibst. Geht es gerade nicht, biete einen festen späteren Zeitpunkt an.\n2. Ausreden lassen und auf Weichmacher achten: „eigentlich", „meistens", „im Prinzip".\n3. Paraphrasieren, bevor du antwortest: den Kern in ein bis zwei Sätzen, als Frage.\n4. Wenn Ärger oder Sorge mitschwingt: das Gefühl in einem Satz ansprechen. Erst danach kommt deine Sicht, dein Vorschlag oder die nächste Frage.',
        },
        {
          kind: 'phrases',
          title: 'Sätze zum Mitnehmen',
          items: [
            {
              situation: 'Du willst prüfen, ob du eine Anforderung richtig verstanden hast',
              phrase:
                'Ich fasse kurz zusammen, was bei mir angekommen ist. Korrigieren Sie mich bitte.',
            },
            {
              situation: 'Jemand sagt „eigentlich", „meistens" oder „normalerweise"',
              phrase: 'Sie sagen meistens. Wann läuft es anders?',
            },
            {
              situation: 'Der Kunde ist verärgert',
              phrase:
                'Ich merke, dass Sie das ärgert, und kann es nachvollziehen. Was ist für Sie jetzt am wichtigsten?',
            },
            {
              situation:
                'Ein Kollege will etwas loswerden, und dir liegt schon ein Rat auf der Zunge',
              phrase: 'Willst du eine Idee dazu hören, oder erst mal nur erzählen?',
            },
            {
              situation: 'Du kannst gerade nicht richtig zuhören',
              phrase:
                'Ich will dir richtig zuhören, und das geht gerade nicht. Passt es um Viertel nach zwei?',
            },
          ],
        },
        {
          kind: 'keypoints',
          title: 'Das Wichtigste in Kürze',
          points: [
            'Aktives Zuhören heißt: verstehen wollen, nicht antworten wollen.',
            'Drei Stufen: aufmerksam zuhören, Paraphrasieren (Sachinhalt), Verbalisieren (Gefühle).',
            'Paraphrasieren prüft Verständnis und gibt dem Gegenüber die Chance zur Korrektur.',
            'Gefühle verbalisieren deeskaliert – wer sich verstanden fühlt, kann wieder sachlich werden.',
            'Typische Fehler: unterbrechen, ungefragte Ratschläge, das Thema auf sich selbst ziehen.',
            'Im Kundengespräch: Wörter wie „eigentlich" und „meistens" kündigen Ausnahmen an. Nachfragen, bevor du baust.',
          ],
        },
      ],
      exercises: [
        {
          kind: 'quiz',
          id: 'listening-active-q1',
          question: 'Was unterscheidet Paraphrasieren (Stufe 2) vom Verbalisieren (Stufe 3)?',
          options: [
            {
              text: 'Paraphrasieren gibt den Sachinhalt mit eigenen Worten wieder, Verbalisieren spricht die mitschwingenden Gefühle an.',
              correct: true,
              explanation:
                'Genau: Stufe 2 arbeitet auf der Sachebene („Verstehe ich richtig, dass …?"), Stufe 3 auf der Gefühlsebene („Das scheint dich zu ärgern.").',
            },
            {
              text: 'Paraphrasieren ist die Wiederholung Wort für Wort, Verbalisieren ist die Zusammenfassung in eigenen Worten.',
              correct: false,
              explanation:
                'Wörtliches Wiederholen wirkt papageienhaft und ist keine der Stufen. Paraphrasieren heißt gerade: mit eigenen Worten den Sachinhalt wiedergeben.',
            },
            {
              text: 'Verbalisieren bedeutet, dem Gegenüber einen Lösungsvorschlag anzubieten, sobald man das Problem verstanden hat.',
              correct: false,
              explanation:
                'Nein – Verbalisieren spiegelt Gefühle, es löst nichts. Ungefragte Lösungsvorschläge sind sogar ein typischer Zuhör-Fehler.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'listening-active-q2',
          question:
            'Eine Kollegin schildert aufgebracht einen Konflikt mit ihrem Teamlead. Welche Reaktion entspricht aktivem Zuhören?',
          options: [
            {
              text: '„Ich höre raus, dass dich vor allem ärgert, dass die Entscheidung über deinen Kopf hinweg getroffen wurde – stimmt das?"',
              correct: true,
              explanation:
                'Richtig: Du verbalisierst das Gefühl (Ärger), benennst den vermuteten Kern und stellst dein Verständnis zur Prüfung – das Gegenüber kann bestätigen oder korrigieren.',
            },
            {
              text: '„Da würde ich an deiner Stelle sofort zum Abteilungsleiter gehen und das eskalieren."',
              correct: false,
              explanation:
                'Ein ungefragter Ratschlag überspringt das Verstehen. Erst zuhören und klären, was die Kollegin braucht – vielleicht will sie gar keine Eskalation, sondern erst mal sortieren.',
            },
            {
              text: '„Ach, Teamleads sind alle gleich. Bei meinem war das letztes Jahr genauso, pass auf, was da passiert ist …"',
              correct: false,
              explanation:
                'Damit ziehst du das Gespräch auf dich selbst – ein klassischer Zuhör-Fehler. Die Kollegin und ihr Anliegen verschwinden aus dem Fokus.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'listening-active-q3',
          question:
            'Ein Teammitglied erzählt dir von einem Problem, und du antwortest: „Das kenne ich gut, bei mir war das letztes Jahr noch viel extremer – pass auf …" Warum ist das ein Zuhör-Fehler?',
          options: [
            {
              text: 'Du ziehst das Gespräch auf dich selbst – das Gegenüber und sein Anliegen verschwinden aus dem Fokus, obwohl es gerade um sie gehen sollte.',
              correct: true,
              explanation:
                'Richtig. Gut gemeinte Eigenbeispiele machen aus dem Zuhören eine Bühne für den Zuhörer. Erst vollständig verstehen – eigene Erfahrungen können später kommen, wenn sie wirklich helfen und erwünscht sind.',
            },
            {
              text: 'Es ist kein Fehler – geteilte Erfahrungen zeigen Empathie und verbinden.',
              correct: false,
              explanation:
                'Die Absicht ist oft empathisch, die Wirkung aber nicht: Das Gegenüber wollte gehört werden und sitzt nun im Publikum deiner Geschichte. Empathie zeigt sich zuerst im Nachfragen und Spiegeln.',
            },
            {
              text: 'Der Fehler liegt nur darin, dass du übertreibst („viel extremer") – ohne Übertreibung wäre die Antwort in Ordnung.',
              correct: false,
              explanation:
                'Auch ohne Übertreibung bleibt das Muster dasselbe: Der Fokus wandert vom Erzählenden zu dir. Genau dieser Fokuswechsel ist der Zuhör-Fehler.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'listening-active-q4',
          question:
            'Warum wirkt das Verbalisieren von Gefühlen (Stufe 3) gerade in angespannten Situationen oft deeskalierend?',
          options: [
            {
              text: 'Wer sich mit seinem Ärger ernst genommen fühlt, muss ihn nicht mehr lauter beweisen – und kann wieder sachlich werden.',
              correct: true,
              explanation:
                'Genau: Das Ansprechen der Emotion („Ich merke, das ärgert dich richtig") wirkt wie ein Ventil. Ignorierte Gefühle dagegen suchen sich ihren Weg – meist in Lautstärke oder Sturheit.',
            },
            {
              text: 'Weil das Benennen von Gefühlen das Gegenüber verunsichert und dadurch ruhiger macht.',
              correct: false,
              explanation:
                'Verunsichern ist weder Ziel noch Wirkung: Das Verbalisieren signalisiert Verständnis, nicht Überlegenheit – und genau dieses Sich-verstanden-Fühlen senkt die Anspannung.',
            },
            {
              text: 'Weil man damit dem Gegenüber zeigt, dass seine Aufregung unangemessen ist.',
              correct: false,
              explanation:
                'Das wäre eine Bewertung und würde eskalieren. Verbalisieren beschreibt die wahrgenommene Emotion wertfrei – es sagt „ich sehe dich", nicht „du übertreibst".',
            },
          ],
        },
        {
          kind: 'scenario',
          id: 'listening-active-s1',
          situation:
            'Du bist mitten in einer wichtigen Analyse, als ein Kollege an deinen Platz kommt: „Hast du kurz Zeit? Das Gespräch mit dem Kunden eben lief richtig schlecht, ich muss das mal loswerden." Du merkst, dass er aufgewühlt ist – aber deine Analyse muss in zwei Stunden fertig sein.',
          choices: [
            {
              text: 'Laptop zuklappen oder ehrlich sein: „Ich will dir wirklich zuhören, aber ich muss bis 14 Uhr liefern. Passt es, wenn wir uns um 14:15 für eine halbe Stunde zusammensetzen?"',
              quality: 'best',
              feedback:
                'Sehr gut: Halbherziges Nebenbei-Zuhören würde beiden nicht helfen. Du nimmst sein Anliegen ernst, bist ehrlich über deine Lage und bietest einen verbindlichen Alternativtermin – das ist echtes Zuhören, nur zeitversetzt.',
            },
            {
              text: '„Klar, erzähl" – und du hörst mit einem Ohr zu, während du weitertippst und ab und zu „mhm" sagst.',
              quality: 'bad',
              feedback:
                'Scheinzuhören fliegt fast immer auf: Dein Kollege merkt, dass er dir gerade egal ist – das beschädigt die Beziehung mehr, als ein ehrliches „Jetzt gerade nicht" es je könnte. Und deine Analyse leidet auch.',
            },
            {
              text: '„Puh, schlechte Kundengespräche gehören dazu, das wird schon wieder. Kopf hoch!" – und du wendest dich wieder deinem Bildschirm zu.',
              quality: 'ok',
              feedback:
                'Immerhin ehrlich kurz – aber die Floskel bagatellisiert sein Anliegen, ohne dass er gehört wurde. Ohne Alternativangebot bleibt bei ihm hängen: „Mit dir kann ich nicht reden." Ein konkreter späterer Termin hätte wenig gekostet.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'listening-active-f1',
          task: 'Ein Teammitglied sagt zu dir: „Ich habe keine Lust mehr, in diesem Projekt immer alles zweimal zu machen. Erst heißt es so, dann wieder anders – und am Ende bin ich schuld." Formuliere eine Antwort nach aktivem Zuhören: eine Paraphrase des Sachinhalts UND eine Verbalisierung des Gefühls.',
          placeholder: 'Paraphrase (Sachinhalt): …\nVerbalisierung (Gefühl): …',
          sampleSolution:
            'Paraphrase: „Wenn ich dich richtig verstehe, ändern sich die Anforderungen im Projekt immer wieder, du musst Arbeit doppelt machen – und hinterher wird die Verantwortung bei dir abgeladen?"\nVerbalisierung: „Das klingt, als wärst du richtig frustriert und fühlst dich unfair behandelt. Habe ich das richtig wahrgenommen?"',
          checklist: [
            'Ich habe den Sachinhalt mit eigenen Worten wiedergegeben, nicht wörtlich wiederholt.',
            'Ich habe das vermutete Gefühl benannt (z.B. Frust, Ärger, Ohnmacht).',
            'Ich habe mein Verständnis als Frage formuliert, nicht als Feststellung.',
            'Ich habe keinen Ratschlag gegeben und das Thema nicht auf mich gezogen.',
          ],
        },
        {
          kind: 'scenario',
          id: 'listening-active-s2',
          situation:
            'Anforderungs-Workshop für eine Reisekosten-App. Du hast noch sechs Punkte auf der Agenda und vierzig Minuten Zeit. Frau Albers, Key-Userin aus der Buchhaltung, lehnt sich zurück und sagt: „Uns wurden schon zwei Tools versprochen, die Arbeit abnehmen sollten. Am Ende haben wir alles doppelt gepflegt."',
          choices: [
            {
              text: '„Das kann ich gut verstehen. Diesmal sind Sie ja von Anfang an eingebunden, das macht den Unterschied. Lassen Sie uns mit den Belegarten weitermachen."',
              quality: 'ok',
              feedback:
                'Du zeigst Verständnis, aber als Floskel: Was du verstanden hast, sagst du nicht. Dass es diesmal anders wird, hat Frau Albers schon zweimal gehört. Ihre Erfahrung bleibt ungenutzt, und ihre Skepsis sitzt weiter mit am Tisch.',
            },
            {
              text: '„Zweimal ein neues Tool und danach doppelte Pflege – da wäre ich auch skeptisch. Was genau mussten Sie damals doppelt erfassen?"',
              quality: 'best',
              feedback:
                'Du gibst die Sache in eigenen Worten wieder, nimmst die Skepsis ernst und fragst nach. Die Antwort ist zugleich eine Anforderung: Du erfährst, welche doppelte Erfassung die neue App auf keinen Fall wiederholen darf. Die zwei Minuten sind gut angelegt, denn wer sich gehört fühlt, arbeitet im Rest des Workshops mit.',
            },
            {
              text: '„Das lag vermutlich an den damaligen Tools. Mendix ist deutlich flexibler, das sehen Sie gleich in der Demo. Kommen wir zu den Belegarten."',
              quality: 'bad',
              feedback:
                'Du erklärst ihre Erfahrung weg und verkaufst, statt zuzuhören. Bei Frau Albers kommt an: Mein Einwand stört den Ablauf. Sie wird für den Rest des Workshops höflich nicken und ihre Bedenken dort äußern, wo du sie nicht mehr hörst.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'listening-active-f2',
          task: 'Transfer auf deinen Alltag: Nimm ein Gespräch aus den letzten zwei Wochen, in dem du zu früh geantwortet, eine Lösung angeboten oder nur nebenbei zugehört hast – im Workshop, im Jour fixe, im Daily oder am Telefon. Schreibe auf, was dein Gegenüber gesagt hat und wie du reagiert hast. Benenne deinen Zuhör-Fehler und formuliere, was du heute sagen würdest: eine Paraphrase, wenn es passt eine Verbalisierung des Gefühls, und eine offene Frage.',
          placeholder:
            'Gesagt wurde: „…"\nMeine Reaktion damals: …\nMein Zuhör-Fehler: …\nParaphrase: „…"\nGefühl (falls passend): „…"\nOffene Frage: „…"',
          sampleSolution:
            'Für dein eigenes Gespräch gibt es keine einzig richtige Lösung. So kann eine vollständige Bearbeitung aussehen:\n\nGesagt wurde: „Die Maske ist ja ganz hübsch, aber im Lager hat keiner Zeit, zwölf Felder auszufüllen." (Lagerleiter in der Demo)\nMeine Reaktion damals: Ich habe sofort erklärt, dass acht der zwölf Felder vorbelegt sind, und weiterpräsentiert.\nMein Zuhör-Fehler: Ich war schon bei der Lösung und habe seinen Einwand bewertet, statt zu verstehen, was ihm Sorgen macht.\nParaphrase: „Wenn ich Sie richtig verstehe, ist die Maske für den Alltag im Lager zu lang – Ihre Leute haben pro Wareneingang nur wenige Sekunden?"\nGefühl: „Ich höre die Sorge heraus, dass die App im Lager am Ende nicht genutzt wird."\nOffene Frage: „Wie läuft ein Wareneingang heute ab, wenn es schnell gehen muss?"',
          checklist: [
            'Ich habe aufgeschrieben, was wirklich gesagt wurde, nicht meine Deutung davon.',
            'Ich habe meinen Zuhör-Fehler konkret benannt.',
            'Meine Paraphrase gibt den Sachinhalt in eigenen Worten wieder und ist als Frage formuliert.',
            'Meine neue Antwort enthält weder Ratschlag noch Rechtfertigung noch eine eigene Geschichte.',
            'Ich habe mir ein Gespräch der nächsten Tage vorgenommen, in dem ich vor dem Antworten paraphrasiere.',
          ],
        },
      ],
    },
    {
      id: 'listening-questions',
      title: 'Fragetechniken',
      theory: [
        {
          kind: 'text',
          heading: 'Ein Erstgespräch mit lauter Ja-Antworten',
          body: 'Erstgespräch mit Herrn Winkler, Leiter Logistik bei einem möglichen Neukunden. Er möchte „eine App für die Tourenplanung". Du hast eine halbe Stunde und eine Liste: „Planen Sie heute in Excel?" – „Ja." „Brauchen Sie eine Anbindung an SAP?" – „Ja, sicher." Am Ende hast du zwölf Häkchen und schreibst ein Angebot. Zwei Wochen später kommt die Absage: Ein anderer Anbieter habe „das eigentliche Problem besser verstanden".\n\nDas eigentliche Problem waren Lieferscheine auf Papier, die erst drei Tage nach der Tour in der Abrechnung ankommen. Danach hast du nicht gefragt, und Herr Winkler hat nur beantwortet, was gefragt war. Deine Fragen haben dein eigenes Bild bestätigt, statt seins sichtbar zu machen. Diese Lektion zeigt dir, welche Frageform was leistet, in welcher Reihenfolge du sie einsetzt und womit du ein Gespräch löst, das festhängt.',
        },
        {
          kind: 'text',
          heading: 'Wer fragt, führt',
          body: 'Wer fragt, führt – dieser alte Vertriebssatz gilt für jedes Business-Gespräch. Mit Fragen steuerst du, worüber gesprochen wird, in welcher Tiefe und in welchem Ton. Gute Fragen öffnen Räume, bringen verdeckte Informationen ans Licht und lassen das Gegenüber selbst auf Lösungen kommen. Schlechte Fragen verhören, manipulieren oder würgen das Gespräch ab.\n\nDas wichtigste Handwerkszeug ist die Unterscheidung zwischen offenen und geschlossenen Fragen – und das Wissen, wann welche Form die richtige ist.',
        },
        {
          kind: 'text',
          heading: 'Offene und geschlossene Fragen',
          body: 'Offene Fragen beginnen mit einem W-Wort (Was, Wie, Welche, Wodurch, Wozu) und laden zu ausführlichen Antworten ein: „Wie ist der Termin aus deiner Sicht gelaufen?" Sie eignen sich zum Gesprächseinstieg, zur Bedarfsklärung und immer dann, wenn du Informationen gewinnen willst, die du noch nicht kennst. Vorsicht nur bei „Warum"-Fragen an Personen: „Warum hast du das so gemacht?" klingt schnell nach Rechtfertigungsdruck – „Was war der Grund für diese Entscheidung?" fragt dasselbe, ohne anzuklagen.\n\nGeschlossene Fragen lassen sich mit Ja oder Nein beantworten: „Schaffen wir den Termin am Freitag?" Sie verengen das Gespräch – und genau das ist manchmal gewollt: um Entscheidungen herbeizuführen, Vereinbarungen zu bestätigen oder Vielredner zu fokussieren. Als Einstiegsfrage sind sie dagegen Gift: Auf „Gibt es Probleme im Projekt?" folgt oft ein reflexhaftes „Nein" – und das Gespräch ist vorbei, bevor es begonnen hat.',
        },
        {
          kind: 'example',
          title: 'Erstgespräch mit Herrn Winkler: der Einstieg',
          bad: '„Planen Sie Ihre Touren heute in Excel? Und brauchen Sie eine Anbindung an SAP?"',
          good: '„Nehmen Sie mich mal mit durch eine Tour: Was passiert vom Auftrag bis zur Rechnung? … Und an welcher Stelle kostet Sie das heute am meisten Zeit oder Nerven?"',
          note: 'Die geschlossenen Fragen prüfen nur, was du dir schon gedacht hast. Die offene Frage lässt Herrn Winkler seinen Ablauf erzählen, und dabei kommen die Lieferscheine von selbst zur Sprache. Nach Excel und SAP kannst du später immer noch fragen.',
        },
        {
          kind: 'text',
          heading: 'Die Trichtertechnik: von breit nach eng',
          body: 'Die Trichtertechnik kombiniert beide Frageformen in einer bewährten Reihenfolge: Du startest breit mit offenen Fragen („Wie läuft die Zusammenarbeit mit dem Dienstleister?"), verengst dann mit konkretisierenden Fragen („Welche der Lieferungen war verspätet?") und schließt mit geschlossenen Fragen ab, die Ergebnisse festnageln („Sind wir uns einig, dass wir die Abnahmekriterien schriftlich festhalten?"). So sammelst du erst das ganze Bild und sicherst am Ende konkrete Vereinbarungen.\n\nBeide Enden des Trichters werden gern vergessen. Wer oben zu eng einsteigt, erfährt nur, wonach er gefragt hat. Wer unten nicht schließt, geht mit vier Seiten Notizen und ohne eine einzige Vereinbarung aus dem Workshop.',
        },
        {
          kind: 'flow',
          title: 'Der Fragetrichter',
          steps: [
            { label: 'Öffnen', text: 'Offene Fragen: Was? Wie? Erzählen Sie mal …' },
            { label: 'Konkretisieren', text: 'Nachhaken: Was genau? Wie oft? Zum Beispiel?' },
            { label: 'Festhalten', text: 'Geschlossene Fragen: Können wir das so festhalten?' },
          ],
          caption: 'Erst das ganze Bild, dann die Einzelheiten, am Ende die Vereinbarung.',
        },
        {
          kind: 'example',
          title: 'Bedarfsklärung mit einer internen Kundin',
          bad: '„Du willst doch sicher auch, dass wir das schlanke Standard-Dashboard nehmen, oder? Das reicht doch völlig, da sind wir uns ja wohl einig."',
          good: '„Was soll das neue Dashboard für euch leisten? … Welche drei Kennzahlen sind dabei am wichtigsten? … Verstehe. Können wir dann festhalten: Wir starten mit Umsatz, Marge und Forecast, der Rest kommt in Phase 2?"',
          note: 'Die gute Variante ist ein Trichter in drei Fragen: offen nach dem Zweck, konkretisierend nach den Kennzahlen, geschlossen zur Vereinbarung. Die schlechte ist eine Suggestivfrage. Die Kundin kann nur zustimmen oder einen Streit anfangen.',
        },
        {
          kind: 'text',
          heading: 'Systemische Fragen: wenn das Gespräch festhängt',
          body: 'Systemische Fragen kommen aus der systemischen Therapie und Beratung und gehören heute zum Handwerkszeug im Coaching. Sie lohnen sich, wenn ein Gespräch festgefahren ist. Zirkuläre Fragen wechseln die Perspektive: „Was würde der Kunde sagen, wenn er unsere Diskussion hören könnte?" Hypothetische Fragen öffnen Denkräume: „Angenommen, das Budget wäre kein Thema – was würdest du dann vorschlagen?" Skalierungsfragen machen Diffuses greifbar: „Auf einer Skala von 1 bis 10 – wie zufrieden bist du mit dem Projektstand? Was müsste passieren, damit es ein Punkt mehr wird?"\n\nBei der Skalierungsfrage zählt die Nachfrage mehr als die Zahl: Aus einem vagen „geht so" wird eine 6, und aus der Frage nach der 7 wird ein konkreter nächster Schritt.',
        },
        {
          kind: 'table',
          headers: ['Fragetyp', 'Zweck', 'Beispiel'],
          rows: [
            [
              'Offene Frage',
              'Informationen gewinnen, Gespräch öffnen',
              '„Wie siehst du den aktuellen Projektstand?"',
            ],
            [
              'Geschlossene Frage',
              'Entscheidung oder Bestätigung einholen',
              '„Können wir das so festhalten?"',
            ],
            [
              'Zirkuläre Frage',
              'Perspektivwechsel anstoßen',
              '„Wie würde das Support-Team diese Änderung bewerten?"',
            ],
            [
              'Hypothetische Frage',
              'Denkblockaden lösen',
              '„Angenommen, wir hätten doppelt so viel Zeit – was wäre anders?"',
            ],
            [
              'Skalierungsfrage',
              'Diffuses messbar machen',
              '„Von 1 bis 10: Wie sicher bist du, dass wir liefern können?"',
            ],
          ],
        },
        {
          kind: 'example',
          title:
            'Im Workshop: Vertrieb und Controlling streiten seit zwanzig Minuten über Pflichtfelder',
          bad: '„Wir drehen uns im Kreis. Können wir uns jetzt bitte auf eine Variante einigen?"',
          good: '„Ich würde gern kurz die Blickrichtung wechseln. Angenommen, die App läuft seit einem halben Jahr: Woran merkt ein Außendienstler beim Kunden, dass sie ihm hilft? Und was braucht das Controlling dann mindestens, um den Zahlen zu trauen?"',
          note: 'Die geschlossene Frage verlangt eine Einigung, die es noch nicht gibt. Die hypothetische Frage holt beide Seiten aus ihrer Position und lässt sie vom Ergebnis her denken. Aus „viele Felder gegen wenige Felder" wird die Frage, welche Felder wirklich gebraucht werden.',
        },
        {
          kind: 'text',
          heading: 'Typische Fragefehler',
          body: 'Die meisten Fragefehler passieren aus Eile oder weil du die Antwort schon zu kennen glaubst. Am teuersten ist die Suggestivfrage: Sie legt dem Gegenüber die Antwort in den Mund („Da sind wir uns doch einig, oder?"). Du bekommst Zustimmung, aber nicht die echte Meinung. Einwände bleiben unausgesprochen, bis sie teuer werden, und wer sich manipuliert fühlt, vertraut dir beim nächsten Mal weniger. In der Runde ist der Druck am größten: Vor anderen zu widersprechen kostet Überwindung, also nicken viele und tragen die Entscheidung innerlich nicht mit.',
        },
        {
          kind: 'table',
          headers: ['Gewohnheit', 'Daran erkennst du sie', 'Gegenmittel'],
          rows: [
            [
              'Suggestivfrage',
              'Deine Frage endet auf „oder?" oder enthält „doch sicher".',
              'Neutral fragen: „Wie sehen Sie das?" Und ein Nein aushalten.',
            ],
            [
              'Geschlossener Einstieg',
              'Du bekommst kurze Antworten und redest selbst am meisten.',
              'Mit Was oder Wie beginnen.',
            ],
            [
              'Warum-Frage an Personen',
              'Dein Gegenüber rechtfertigt sich, statt zu erklären.',
              '„Was war der Grund für …?"',
            ],
            [
              'Kettenfragen',
              'Du stellst drei Fragen in einem Atemzug. Beantwortet wird nur die bequemste.',
              'Eine Frage stellen, dann schweigen.',
            ],
            [
              'Die Pause nicht aushalten',
              'Nach zwei Sekunden Stille formulierst du um oder gibst die Antwort selbst vor.',
              'Still bis fünf zählen.',
            ],
            [
              'Nach Funktionen statt nach dem Problem fragen',
              'Du fragst „Brauchen Sie einen Export?", bevor du den Ablauf kennst.',
              'Erst Ablauf und Engpass klären, dann Funktionen.',
            ],
          ],
        },
        {
          kind: 'example',
          title: 'Ein Kollege hat die Schnittstelle anders gebaut als abgesprochen',
          bad: '„Warum hast du das nicht über den REST-Service gemacht?"',
          good: '„Du liest die Daten direkt aus der Datenbank. Was war der Grund für diese Entscheidung? Ich will verstehen, was gegen den REST-Service sprach."',
          note: 'Inhaltlich fragen beide dasselbe. Die Warum-Frage klingt nach Vorwurf, und wer sich angeklagt fühlt, rechtfertigt sich und lässt Unangenehmes weg. Die neutrale Frage bekommt die ehrlichere Antwort.',
        },
        {
          kind: 'example',
          title: 'Per E-Mail: Rückmeldung zum Fachkonzept einholen',
          bad: '„Anbei das Fachkonzept. Gibt es von Ihrer Seite noch Anmerkungen?"',
          good: '„Anbei das Fachkonzept. Zwei Fragen dazu, Antwort bis Donnerstag reicht: 1. Bei welchem Fall aus Ihrem Alltag würde die Freigabe aus Kapitel 3 nicht funktionieren? 2. Von 1 bis 10: Wie gut trifft das Konzept Ihre heutige Arbeit – und was fehlt zur 10?"',
          note: 'Auf die geschlossene Sammelfrage kommt schriftlich oft gar keine Antwort, und Schweigen ist keine Zustimmung. Zwei gezielte offene Fragen machen das Antworten leicht. Die Skalierungsfrage holt auch die Vorbehalte, die niemand von sich aus aufschreibt.',
        },
        {
          kind: 'text',
          heading: 'Vor und im Gespräch: fünf Schritte',
          body: 'Für einen Workshop oder ein Erstgespräch genügen fünf Minuten Vorbereitung:\n\n1. Ziel aufschreiben: Was willst du am Ende wissen, was soll vereinbart sein?\n2. Zwei bis drei offene Einstiegsfragen notieren, die mit Was oder Wie beginnen.\n3. Im Gespräch eine Frage stellen, dann schweigen. Die Antwort mit „Was genau?", „Wie oft?" oder „Haben Sie ein Beispiel?" vertiefen.\n4. Vor dem Ende zusammenfassen und mit geschlossenen Fragen festhalten, was gilt und wer was bis wann tut.\n5. Wenn es festhängt: die Perspektive wechseln (zirkulär), eine Annahme setzen (hypothetisch) oder nach einer Zahl fragen (Skalierung).',
        },
        {
          kind: 'phrases',
          title: 'Sätze zum Mitnehmen',
          items: [
            {
              situation: 'Einstieg in ein Erstgespräch oder einen Workshop',
              phrase: 'Nehmen Sie mich mal mit: Wie läuft das heute ab, von Anfang bis Ende?',
            },
            {
              situation: 'Du suchst den eigentlichen Engpass',
              phrase: 'An welcher Stelle kostet Sie das am meisten Zeit oder Nerven?',
            },
            {
              situation: 'Eine Antwort bleibt allgemein',
              phrase: 'Haben Sie ein Beispiel aus der letzten Woche?',
            },
            {
              situation: 'Die Diskussion dreht sich im Kreis',
              phrase: 'Was würden Ihre Anwender sagen, wenn sie uns gerade zuhören könnten?',
            },
            {
              situation: 'Ein Zeit- oder Budgetargument blockiert jede Idee',
              phrase: 'Angenommen, der Termin wäre kein Thema: Was würden Sie dann vorschlagen?',
            },
            {
              situation: 'Jemand sagt „passt schon" oder „geht so"',
              phrase:
                'Von 1 bis 10: Wie zufrieden sind Sie mit dem Stand? Und was fehlt zur nächsten Zahl?',
            },
            {
              situation: 'Am Ende eines Termins',
              phrase: 'Können wir das so festhalten? Und wer kümmert sich bis wann darum?',
            },
          ],
        },
        {
          kind: 'keypoints',
          title: 'Das Wichtigste in Kürze',
          points: [
            'Offene Fragen (W-Fragen) öffnen Gespräche und liefern Informationen; geschlossene Fragen verengen und sichern Entscheidungen.',
            'Trichtertechnik: offen einsteigen, konkretisieren, mit geschlossenen Fragen Vereinbarungen festnageln.',
            'Systemische Fragen (zirkulär, hypothetisch, Skalierung) lösen festgefahrene Gespräche.',
            '„Warum"-Fragen an Personen vermeiden – „Was war der Grund …?" fragt dasselbe ohne Anklage.',
            'Suggestivfragen untergraben Vertrauen: Wer ehrliche Antworten will, fragt neutral.',
            'Eine Frage stellen, dann schweigen. Erst nach Ablauf und Engpass fragen, dann nach Funktionen.',
          ],
        },
      ],
      exercises: [
        {
          kind: 'quiz',
          id: 'listening-questions-q1',
          question: 'Was beschreibt die Trichtertechnik?',
          options: [
            {
              text: 'Ein Gespräch mit offenen Fragen breit beginnen, dann konkretisieren und am Ende mit geschlossenen Fragen Vereinbarungen sichern.',
              correct: true,
              explanation:
                'Richtig: vom Breiten ins Enge – erst das ganze Bild sammeln, dann fokussieren, zuletzt Ergebnisse festnageln.',
            },
            {
              text: 'Möglichst viele Fragen in kurzer Zeit stellen, um das Gegenüber unter Druck zu setzen.',
              correct: false,
              explanation:
                'Das wäre ein Verhör, keine Technik. Die Trichtertechnik beschreibt die Reihenfolge der Frageformen, nicht ihr Tempo oder ihre Menge.',
            },
            {
              text: 'Mit geschlossenen Ja/Nein-Fragen einsteigen und das Gespräch dann mit offenen Fragen ausklingen lassen.',
              correct: false,
              explanation:
                'Genau umgekehrt: Geschlossene Fragen am Anfang würgen das Gespräch ab. Der Trichter startet offen und endet geschlossen.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'listening-questions-q2',
          question:
            'Warum sind Suggestivfragen wie „Da sind wir uns doch einig, oder?" im Business-Kontext problematisch?',
          options: [
            {
              text: 'Sie legen dem Gegenüber die Antwort in den Mund – man erfährt nicht die echte Meinung, und das Gegenüber fühlt sich manipuliert.',
              correct: true,
              explanation:
                'Genau: Kurzfristig erzeugen Suggestivfragen Schein-Zustimmung, langfristig kosten sie Vertrauen – und wichtige Einwände bleiben unausgesprochen, bis sie teuer werden.',
            },
            {
              text: 'Sie sind zu lang und kosten im Meeting unnötig Zeit.',
              correct: false,
              explanation:
                'Die Länge ist nicht das Problem – Suggestivfragen sind oft sogar kurz. Problematisch ist, dass sie die Antwort vorwegnehmen statt sie zu erfragen.',
            },
            {
              text: 'Sie sind nur in schriftlicher Kommunikation problematisch, mündlich kann das Gegenüber ja widersprechen.',
              correct: false,
              explanation:
                'Gerade mündlich wirkt der soziale Druck am stärksten: Vor anderen einer Suggestivfrage zu widersprechen kostet Überwindung – viele nicken lieber und tragen die Entscheidung innerlich nicht mit.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'listening-questions-q3',
          question:
            'Du willst von einem Kollegen wissen, wieso er eine Entscheidung so getroffen hat. Warum ist „Was war der Grund für diese Entscheidung?" besser als „Warum hast du das so gemacht?"',
          options: [
            {
              text: '„Warum"-Fragen an Personen klingen schnell nach Rechtfertigungsdruck – die Was-Formulierung fragt dasselbe, ohne anzuklagen.',
              correct: true,
              explanation:
                'Richtig. Inhaltlich sind beide Fragen identisch, aber „Warum hast du …" löst bei vielen einen Verteidigungsreflex aus. Die neutrale Formulierung bekommt die ehrlichere Antwort.',
            },
            {
              text: 'Weil „Warum"-Fragen geschlossene Fragen sind und nur Ja/Nein-Antworten zulassen.',
              correct: false,
              explanation:
                '„Warum" ist ein W-Wort und damit eine offene Frage. Das Problem liegt nicht in der Frageform, sondern im anklagenden Unterton gegenüber Personen.',
            },
            {
              text: 'Der Unterschied ist reine Höflichkeitskosmetik – auf die Antwort hat die Formulierung keinen Einfluss.',
              correct: false,
              explanation:
                'Doch, erheblich: Wer sich angeklagt fühlt, rechtfertigt sich und lässt Unangenehmes weg. Wer neutral gefragt wird, erklärt offen – inklusive der Zweifel, die dich eigentlich interessieren.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'listening-questions-q4',
          question:
            'Eine Diskussion in deinem Team dreht sich im Kreis, weil alle nur die eigene Sicht wiederholen. Welcher Fragetyp bringt am gezieltesten eine neue Perspektive ins Gespräch?',
          options: [
            {
              text: 'Eine zirkuläre Frage wie „Was würde unser Kunde sagen, wenn er diese Diskussion hören könnte?"',
              correct: true,
              explanation:
                'Richtig. Zirkuläre Fragen zwingen zum Perspektivwechsel: Plötzlich argumentiert niemand mehr für die eigene Position, sondern alle denken aus einer dritten Sicht – das löst festgefahrene Fronten.',
            },
            {
              text: 'Eine geschlossene Frage wie „Sind wir uns jetzt einig?"',
              correct: false,
              explanation:
                'Geschlossene Fragen sichern Ergebnisse, die schon da sind – in einer festgefahrenen Diskussion erzwingen sie höchstens eine Scheinabstimmung, keine neue Sichtweise.',
            },
            {
              text: 'Eine Suggestivfrage wie „Ihr seht doch auch, dass mein Vorschlag der beste ist?"',
              correct: false,
              explanation:
                'Damit verhärtest du die Fronten zusätzlich: Suggestivfragen verteidigen die eigene Position, statt die Perspektive zu wechseln – genau das Gegenteil dessen, was die Diskussion braucht.',
            },
          ],
        },
        {
          kind: 'scenario',
          id: 'listening-questions-s1',
          situation:
            'Du übernimmst ein laufendes Projekt und führst das Übergabegespräch mit dem bisherigen Projektleiter. Du vermutest, dass es verdeckte Probleme gibt – im Statusbericht steht aber überall Grün. Wie steigst du ins Gespräch ein?',
          choices: [
            {
              text: '„Wie läuft das Projekt aus deiner Sicht wirklich – was läuft gut, und wo würdest du als Erstes genauer hinschauen?"',
              quality: 'best',
              feedback:
                'Sehr gut: Zwei offene Fragen, die ausdrücklich auch nach Risiken fragen, ohne anzuklagen. So bekommst du das ehrlichste Bild – und kannst danach mit konkretisierenden Fragen in die Tiefe gehen (Trichtertechnik).',
            },
            {
              text: '„Gibt es irgendwelche Probleme, von denen ich wissen sollte?"',
              quality: 'ok',
              feedback:
                'Besser als gar nicht zu fragen – aber die geschlossene Frage lädt zum bequemen „Nein, eigentlich nicht" ein. Gerade bei heiklen Themen brauchst du offene Fragen, die das Erzählen leichter machen als das Abwiegeln.',
            },
            {
              text: '„Der Bericht ist ja überall grün – da ist doch sicher einiges geschönt, oder?"',
              quality: 'bad',
              feedback:
                'Eine Suggestivfrage mit eingebautem Vorwurf: Dein Gegenüber geht in die Verteidigung und macht dicht. Selbst wenn dein Verdacht stimmt – so erfährst du es garantiert nicht.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'listening-questions-f1',
          task: 'Dein Team diskutiert seit 20 Minuten ergebnislos, ob ein Release verschoben werden soll. Formuliere drei Fragen, um die Diskussion zu lösen: eine zirkuläre Frage, eine hypothetische Frage und eine Skalierungsfrage.',
          placeholder: 'Zirkulär: …\nHypothetisch: …\nSkalierung: …',
          sampleSolution:
            'Zirkulär: „Was würden unsere Key-Account-Kunden sagen, wenn sie zwischen einem pünktlichen Release mit bekannten Bugs und zwei Wochen Verzögerung wählen müssten?"\nHypothetisch: „Angenommen, der Termin stünde nicht im Vertrag – würden wir dann verschieben? Und was sagt uns das?"\nSkalierung: „Auf einer Skala von 1 bis 10: Wie sicher sind wir, dass die kritischen Bugs bis zum Termin behoben sind? Was genau fehlt uns auf eine 8?"',
          checklist: [
            'Ich habe eine zirkuläre Frage gestellt, die eine andere Perspektive einbezieht (Kunde, anderes Team, Chef).',
            'Ich habe eine hypothetische Frage formuliert („Angenommen …"), die eine Denkblockade löst.',
            'Ich habe eine Skalierungsfrage mit konkreter Skala und einer Nachfrage formuliert.',
            'Alle Fragen sind offen und neutral formuliert, ohne Suggestion oder versteckten Vorwurf.',
          ],
        },
        {
          kind: 'scenario',
          id: 'listening-questions-s2',
          situation:
            'Anforderungs-Workshop für ein Angebotsportal, noch zehn Minuten. Der Vertriebsleiter und die Controllerin haben eine Stunde lang offen erzählt, du hast vier Seiten Notizen. Bei der Freigabegrenze für Rabatte waren sich die beiden erkennbar nicht einig, dann ist das Thema versandet. Wie nutzt du die restliche Zeit?',
          choices: [
            {
              text: 'Du sagst: „Bei der Rabattgrenze sind wir uns ja im Grunde einig. Ich schreibe 10 Prozent ins Protokoll, das passt doch für alle, oder?"',
              quality: 'bad',
              feedback:
                'Eine Suggestivfrage, die einen Konflikt zudeckt. Vor der Runde widerspricht jetzt vermutlich niemand, aber die Uneinigkeit ist nicht weg. Sie taucht bei der Abnahme wieder auf, und dann steht deine Zahl im Protokoll.',
            },
            {
              text: 'Du fragst offen in die Runde: „Was ist Ihnen zum Schluss noch wichtig, das wir heute bisher nicht ausreichend besprochen haben?"',
              quality: 'ok',
              feedback:
                'Eine gute Frage zum falschen Zeitpunkt. Zehn Minuten vor Schluss öffnet sie den Trichter noch einmal, statt ihn zu schließen: Du bekommst neue Themen und weiterhin keine Entscheidung zur Rabattgrenze. In der Mitte des Workshops wäre sie richtig gewesen.',
            },
            {
              text: 'Du fasst drei Punkte zusammen und fragst: „Können wir das so festhalten? Und wer entscheidet die Rabattgrenze bis Freitag?"',
              quality: 'best',
              feedback:
                'Das ist das untere Ende des Trichters: zusammenfassen und mit geschlossenen Fragen festhalten, was gilt. Den offenen Punkt redest du nicht weg, sondern gibst ihm einen Verantwortlichen und einen Termin. So verlässt du den Workshop mit Vereinbarungen statt nur mit Notizen.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'listening-questions-f2',
          task: 'Transfer auf deinen Alltag: Nimm ein Gespräch der kommenden Tage, in dem du etwas herausfinden willst – einen Workshop, ein Erstgespräch, einen Jour fixe oder eine Abstimmung im Team. Bereite deinen Fragetrichter schriftlich vor: dein Ziel, zwei offene Einstiegsfragen, zwei konkretisierende Fragen, eine geschlossene Abschlussfrage und eine systemische Frage für den Fall, dass das Gespräch festhängt.',
          placeholder:
            'Gespräch und Ziel: …\nOffen 1: „…"\nOffen 2: „…"\nKonkretisierend 1: „…"\nKonkretisierend 2: „…"\nGeschlossen zum Abschluss: „…"\nFalls es festhängt: „…"',
          sampleSolution:
            'Für dein eigenes Gespräch gibt es keine einzig richtige Lösung. So kann ein vollständiger Trichter aussehen:\n\nGespräch und Ziel: Jour fixe mit der Key-Userin aus dem Einkauf am Donnerstag. Ich will verstehen, weshalb die Testfälle seit zwei Wochen liegen, und einen neuen Termin vereinbaren.\nOffen 1: „Wie läuft das Testen bei Ihnen im Moment?"\nOffen 2: „Was macht es schwer, die Testfälle im Alltag unterzubringen?"\nKonkretisierend 1: „Bei welchen der zwölf Testfälle hakt es genau?"\nKonkretisierend 2: „Wie viel Zeit brauchen Sie für einen Testfall?"\nGeschlossen zum Abschluss: „Halten wir fest: die sechs Fälle zur Bestellanlage bis Dienstag, der Rest in der Woche danach – passt das?"\nFalls es festhängt: „Angenommen, Sie hätten nur eine Stunde: Welche Fälle wären Ihnen am wichtigsten?"',
          checklist: [
            'Ich habe aufgeschrieben, was ich am Ende des Gesprächs wissen oder vereinbart haben will.',
            'Meine Einstiegsfragen beginnen mit Was oder Wie und lassen sich nicht mit Ja oder Nein beantworten.',
            'Meine konkretisierenden Fragen zielen auf Beispiele, Mengen oder Einzelfälle.',
            'Meine Abschlussfrage hält eine konkrete Vereinbarung fest.',
            'Keine meiner Fragen ist suggestiv oder beginnt mit einem anklagenden Warum.',
          ],
        },
      ],
    },
  ],
}
