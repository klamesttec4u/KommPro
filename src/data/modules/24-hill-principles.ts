import type { Module } from '@/types/content'

export const hillPrinciples: Module = {
  id: 'hill-principles',
  title: 'Erfolgsprinzipien: Napoleon Hill im Praxistest',
  description:
    'Die 13 Schritte aus Napoleon Hills „Denke nach und werde reich" im Überblick – und drei davon im Detail: das klare Ziel, die Mastermind-Gruppe und die Beharrlichkeit. Mit offenem Blick auf die unbelegte Entstehungsgeschichte des Buchs, an der Forschung geprüft und auf Schritte gebracht, die in eine Projektwoche passen.',
  category: 'mindset',
  lessons: [
    {
      id: 'hill-thirteen-steps',
      title: 'Denke nach und werde reich: 13 Schritte, sortiert und geprüft',
      theory: [
        {
          kind: 'text',
          heading: 'Ein Zettel am Bildschirm',
          body: 'Felix hört in einem Podcast, „Denke nach und werde reich" von Napoleon Hill sei das Buch, das alle Erfolgreichen gelesen hätten. Er liest es an einem Wochenende. Am Montag klebt ein Zettel an seinem Bildschirm: „Ich bin Lead Architect bis 31. Dezember." Wie Hill es empfiehlt, liest er den Satz morgens und abends laut und stellt sich vor, wie es sich anfühlt. Drei Monate später klebt der Zettel noch. Mit seinem Teamleiter hat Felix nicht gesprochen, eine Architekturaufgabe hat er nicht übernommen. Sein Fazit: „Esoterik."\n\nSeine Kollegin Katrin hat dasselbe Buch gelesen und drei Dinge daraus gemacht. Sie hat aufgeschrieben, was sie erreichen will und was sie dafür anbietet. Sie hat zwei erfahrene Kollegen gefragt, ob sie sich alle zwei Wochen eine Stunde zusammensetzen. Und als ihr erster Vorschlag abgelehnt wurde, hat sie einen zweiten gemacht. Ein halbes Jahr später verantwortet sie die Architektur eines Teilprojekts.\n\nBeide hatten dieselben dreizehn Kapitel vor sich. Felix hat das Ritual behalten, Katrin die Handlungen. Diese Lektion zeigt dir alle dreizehn Schritte, sagt offen, was an dem Buch zweifelhaft ist, und trennt, was trägt, von dem, was du liegen lassen kannst.',
        },
        {
          kind: 'text',
          heading: 'Was das Buch ist – und was du über seine Entstehung wissen solltest',
          body: 'Napoleon Hill (1883–1970) war ein amerikanischer Autor. „Think and Grow Rich" erschien 1937, in den Jahren der Weltwirtschaftskrise, und gehört zu den meistverkauften Ratgebern überhaupt. Auf Deutsch heißt es „Denke nach und werde reich". Das Buch besteht aus dreizehn Kapiteln, die Hill „Schritte zum Reichtum" nennt.\n\nDrei Dinge solltest du wissen, bevor du damit arbeitest.\n\nErstens: Die Entstehungsgeschichte ist nicht belegt. Hill erzählt, der Stahlunternehmer Andrew Carnegie habe ihn 1908 beauftragt, zwanzig Jahre lang mehr als 500 der erfolgreichsten Männer Amerikas zu befragen und daraus eine Formel abzuleiten. Unabhängige Belege für diesen Auftrag gibt es nicht. Hill hat die Geschichte erst nach Carnegies Tod erzählt, und Carnegies Biograf David Nasaw hat nach eigener Auskunft keinen Hinweis gefunden, dass sich die beiden je begegnet sind. Hills eigene Unternehmungen scheiterten mehrfach, und es gab wiederholt Betrugsvorwürfe gegen ihn. Lies das Buch deshalb als Sammlung der Überzeugungen eines Mannes, nicht als Ergebnis einer Untersuchung.\n\nZweitens: Selbst wenn es die Befragungen gegeben hätte, würden sie wenig beweisen. Wer nur Erfolgreiche fragt, was sie getan haben, erfährt nicht, wie viele dasselbe taten und scheiterten. Dieser Denkfehler heißt Überlebensirrtum (Survivorship Bias): Man sieht nur die, die übrig geblieben sind.\n\nDrittens: Das Buch mischt zwei Sorten von Aussagen. Die eine Sorte sind Empfehlungen, die sich prüfen lassen: ein klares Ziel, ein Plan, gezieltes Wissen, Verbündete, Ausdauer. Die andere Sorte ist ein Weltbild: Gedanken als Schwingungen, das Gehirn als Sender und Empfänger, eine „unendliche Intelligenz". Für die zweite Sorte gibt es keinen Beleg. Diese App arbeitet mit der ersten und kennzeichnet die zweite.\n\nDie Nummern der Schritte unten folgen dem Buch. Die Sortierung in vier Gruppen und die Sätze „Im Projekt" stammen von dieser App.',
        },
        {
          kind: 'ladder',
          title: 'Alle 13 Schritte – nach Tragfähigkeit sortiert',
          groups: [
            {
              label: 'Richtung: wissen, was du willst',
              tone: 'strong',
              levels: [
                {
                  value: '1',
                  label: 'Verlangen',
                  text: 'Ein bestimmtes Ziel, das du wirklich willst. Hills Ausgangspunkt.',
                  detail:
                    'Im Projekt: „Mehr Verantwortung" ist ein Wunsch. „Bis 30. Juni leite ich die Architektur eines Teilprojekts" ist ein Ziel. Hill verlangt dazu ein Datum, eine Gegenleistung und einen Plan, der sofort beginnt. Vertieft in der Lektion zum klaren Ziel.',
                  highlight: true,
                },
                {
                  value: '2',
                  label: 'Glaube',
                  text: 'Die Überzeugung, dass du dein Ziel erreichen kannst.',
                  detail:
                    'Im Projekt: Tragfähig ist die Erwartung, die auf Erfahrung beruht: „Ich habe zwei Workshops mitmoderiert, also schaffe ich einen allein." Die Forschung nennt das Selbstwirksamkeit. Sie wächst aus Belegen, nicht aus Wiederholung – siehe die Lektion zum Erfolgsjournal.',
                },
                {
                  value: '3',
                  label: 'Autosuggestion',
                  text: 'Das Ziel täglich laut lesen und sich am Ziel sehen.',
                  detail:
                    'Im Projekt: Das Ziel regelmäßig vor Augen zu haben, hilft. Sich nur das fertige Ergebnis auszumalen, senkt dagegen nachweislich den Einsatz. Ergänze deshalb immer das Hindernis und den nächsten Schritt – mehr dazu in der Lektion zum klaren Ziel.',
                },
              ],
            },
            {
              label: 'Können und Plan',
              tone: 'soft',
              levels: [
                {
                  value: '4',
                  label: 'Fachwissen',
                  text: 'Gezieltes Wissen schlägt Allgemeinbildung, und du musst nicht alles selbst wissen.',
                  detail:
                    'Im Projekt: Lerne das, was dein Ziel verlangt, und wisse für den Rest, wen du fragst. Wer Lösungsarchitektin werden will, braucht Integrationsmuster dringender als das fünfte Zertifikat in einer Technik, die sie schon beherrscht.',
                },
                {
                  value: '5',
                  label: 'Vorstellungskraft',
                  text: 'Bekanntes neu kombinieren.',
                  detail:
                    'Im Projekt: Die meisten guten Lösungen sind Kombinationen – ein Muster aus dem letzten Projekt, übertragen auf das neue Problem. Hill nennt das synthetische Vorstellungskraft. Seine zweite Sorte, die Eingebung aus einer „unendlichen Intelligenz", ist Glaubenssache.',
                },
                {
                  value: '6',
                  label: 'Organisierte Planung',
                  text: 'Ein Plan, der sofort beginnt – und ersetzt wird, wenn er scheitert.',
                  detail:
                    'Im Projekt: Scheitert Plan A, dann war nach Hill der Plan nicht gut genug, nicht das Ziel. Dann kommt Plan B. Das Kapitel enthält auch eine lange Liste von Ursachen des Scheiterns, die sich als Checkliste für dich selbst eignet.',
                },
              ],
            },
            {
              label: 'Durchziehen',
              tone: 'strong',
              levels: [
                {
                  value: '7',
                  label: 'Entschlossenheit',
                  text: 'Zügig entscheiden, Entscheidungen selten umwerfen.',
                  detail:
                    'Im Projekt: Hill behauptet, Erfolgreiche entschieden schnell und änderten ihre Entscheidungen langsam. Geprüft hat das niemand. Brauchbarer ist die Frage, ob sich eine Entscheidung zurücknehmen lässt – siehe die Lektion zur 72-Stunden-Regel.',
                },
                {
                  value: '8',
                  label: 'Ausdauer',
                  text: 'Weitermachen, wenn der erste Plan scheitert.',
                  detail:
                    'Im Projekt: Der zweite Vorschlag nach einer Absage, die vierte Fassung des Konzepts. Ausdauer gilt dem Ziel, nicht dem Weg – und manchmal ist Aufhören die bessere Entscheidung. Vertieft in der Lektion zur Beharrlichkeit.',
                  highlight: true,
                },
                {
                  value: '9',
                  label: 'Die Macht der Mastermind-Gruppe',
                  text: 'Zwei oder mehr Menschen, die an einem klaren Ziel zusammenarbeiten.',
                  detail:
                    'Im Projekt: Drei Kolleginnen und Kollegen, die sich alle zwei Wochen eine Stunde treffen, je einen Fall mitbringen und Zusagen einfordern. Das ist der Teil des Buchs, der sich am leichtesten sofort umsetzen lässt. Vertieft in der Lektion zur Mastermind-Gruppe.',
                  highlight: true,
                },
              ],
            },
            {
              label: 'Ohne Beleg: zur Kenntnis nehmen',
              tone: 'muted',
              levels: [
                {
                  value: '10',
                  label: 'Umwandlung der sexuellen Energie',
                  text: 'Triebenergie soll in schöpferische Arbeit umgelenkt werden.',
                  detail:
                    'Dafür gibt es keinen Beleg. Übrig bleibt eine Alltagsbeobachtung: Wer für eine Sache brennt, bringt mehr Energie auf. Kein Thema dieser App.',
                },
                {
                  value: '11',
                  label: 'Das Unterbewusstsein',
                  text: 'Es soll Wünsche aufnehmen und in die Wirklichkeit übersetzen.',
                  detail:
                    'Im Projekt: Dass vieles unbewusst abläuft, stimmt – Gewohnheiten und erste Eindrücke zum Beispiel. Dass das Unterbewusstsein Bestellungen entgegennimmt und ausführt, ist nicht belegt. Wirksam wird ein Ziel über das, was du tust.',
                },
                {
                  value: '12',
                  label: 'Das Gehirn',
                  text: 'Hill beschreibt es als Sender und Empfänger von Gedankenschwingungen.',
                  detail:
                    'Das ist Gedankenübertragung und widerspricht dem, was über das Gehirn bekannt ist. Richtig ist nur die Beobachtung dahinter: Gruppen kommen auf anderes als Einzelne – durch Gespräch, nicht durch Schwingungen.',
                },
                {
                  value: '13',
                  label: 'Der sechste Sinn',
                  text: 'Eingebungen als Krönung der anderen zwölf Schritte.',
                  detail:
                    'Im Projekt: Das Bauchgefühl erfahrener Leute ist oft treffsicher, weil es verdichtete Erfahrung ist. Es verdient eine Prüfung, keinen blinden Gehorsam. Hill beschreibt hier auch nächtliche Beratungen mit einem erdachten Kabinett berühmter Männer – eine Denkübung, kein Erkenntnisweg.',
                },
              ],
            },
          ],
          caption:
            'Die Nummern folgen dem Buch; die deutschen Kapiteltitel unterscheiden sich je nach Übersetzung. Die vier Gruppen und die Sätze „Im Projekt" sind eine Lesehilfe dieser App. Umrandet sind die drei Schritte, die in den folgenden Lektionen vertieft werden.',
        },
        {
          kind: 'example',
          title: 'Montagmorgen: zwei Zettel nach demselben Buch',
          bad: '„Ich bin Lead Architect bis 31. Dezember." Morgens und abends laut gelesen. Am Kalender ändert sich nichts.',
          good: '„Bis 30. Juni leite ich die Architektur eines Teilprojekts. Dafür übernehme ich ab sofort die Architekturentscheidungen im Bestellmodul und dokumentiere sie. Mein Hindernis: Ich melde mich in der Architekturrunde nicht zu Wort. Am Donnerstag bringe ich dort meinen ersten Vorschlag ein."',
          note: 'Beide Zettel berufen sich auf Hill. Der erste behält nur das Ritual. Der zweite behält, was an Hills Vorgehen trägt – Ziel, Datum, Gegenleistung, ein Plan, der diese Woche beginnt – und ergänzt, was bei Hill fehlt: das eigene Hindernis.',
        },
        {
          kind: 'text',
          heading: 'Der Forschungs-Check: was trägt, was nicht',
          body: 'Hill selbst liefert keine Belege, die sich prüfen ließen. Zu mehreren seiner Schritte gibt es aber Forschung von anderen. Vier Beispiele zeigen, wie unterschiedlich das Ergebnis ausfällt.\n\nKlares Ziel (Schritt 1): Hills Forderung nach einem bestimmten Ziel mit Datum deckt sich mit der Zielsetzungsforschung von Edwin Locke und Gary Latham: Konkrete, fordernde Ziele führen zu besseren Leistungen als „Gib dein Bestes". Mehr dazu in der Lektion zu den Gesetzen der Gewinner.\n\nSich am Ziel sehen (Schritt 3): Hier widerspricht die Forschung. Gabriele Oettingen und Doris Mayer unterschieden 2002 zwischen Erwartungen und Fantasien. Hochschulabsolventen, die sich ihren Berufseinstieg besonders rosig ausmalten, schrieben weniger Bewerbungen, bekamen weniger Angebote und verdienten zwei Jahre später weniger. Wer dagegen aufgrund seiner bisherigen Erfahrung mit Erfolg rechnete, schnitt besser ab. Das schöne Bild allein nimmt den Antrieb, statt ihn zu geben.\n\nSelbstzuspruch (Schritt 3): Joanne Wood und Kollegen ließen 2009 Versuchspersonen den Satz „Ich bin ein liebenswerter Mensch" wiederholen. Menschen mit geringem Selbstwertgefühl ging es danach schlechter als ohne den Satz. Eine Behauptung, die du dir selbst nicht glaubst, erinnert dich vor allem an den Abstand zur Wirklichkeit.\n\nVerbündete (Schritt 9): Eine Metaanalyse von Benjamin Harkin und Kollegen (2016) über 138 Studien zeigt: Wer seinen Fortschritt regelmäßig überprüft, erreicht seine Ziele eher – und der Effekt ist größer, wenn der Fortschritt festgehalten und anderen berichtet wird. Genau das leistet eine Runde, die nachfragt.\n\nFür die Schritte 10 bis 13 gibt es keine Forschung, die sie stützt. „Gedanken werden Dinge" stimmt nur auf einem Weg: über das, was du nach dem Denken tust.',
        },
        {
          kind: 'table',
          headers: ['Schritt', 'Was trägt', 'Wo du aufpassen solltest'],
          rows: [
            [
              '1 – Verlangen',
              'Ein bestimmtes Ziel mit Datum und Plan verbessert die Leistung. Gut belegt.',
              'Stärke des Wunsches ersetzt keinen Plan. Wer nur intensiv will, hat noch nichts getan.',
            ],
            [
              '2 – Glaube',
              'Die begründete Erwartung, eine Aufgabe zu schaffen, sagt Leistung gut vorher.',
              'Sie entsteht aus eigener Erfahrung, nicht aus Beschwörung. Ohne Belege bleibt sie hohl.',
            ],
            [
              '3 – Autosuggestion',
              'Ein Ziel, das du täglich siehst, gerät nicht aus dem Blick.',
              'Das Ausmalen des Erfolgs senkt den Einsatz. Sätze, die du dir nicht glaubst, schaden eher.',
            ],
            [
              '6 – Organisierte Planung',
              'Ein Plan mit sofortigem Beginn schließt die Lücke zwischen Vorsatz und Handlung.',
              'Nicht jedes Scheitern liegt am Plan. Manchmal ist das Ziel selbst nicht erreichbar.',
            ],
            [
              '8 – Ausdauer',
              'Wer nach Rückschlägen den Weg ändert und weitermacht, kommt weiter als der, der aufhört.',
              'Hill kennt kein Kriterium fürs Aufhören. Ausdauer am falschen Ziel ist teuer.',
            ],
            [
              '9 – Mastermind',
              'Fortschritt anderen zu berichten, erhöht die Chance, ein Ziel zu erreichen.',
              'Hills „dritter Geist", der aus der Gruppe entstehe, ist nicht belegt. Es wirkt das Gespräch.',
            ],
          ],
        },
        {
          kind: 'example',
          title: 'Schritt 2 im Projekt: der Abend vor deinem ersten eigenen Kundenworkshop',
          bad: 'Selbstgespräch: „Ich bin der beste Moderator im Unternehmen. Ich bin der beste Moderator im Unternehmen."',
          good: 'Selbstgespräch: „Ich habe zwei Workshops mitmoderiert, und der Teil zur Priorisierung lief bei mir gut. Die Agenda steht, den Einstieg habe ich zweimal laut geübt. Unsicher bin ich bei Widerspruch – dafür liegt mein Satz bereit: Das nehme ich auf, lassen Sie uns kurz klären, was genau Sie stört."',
          note: 'Der erste Satz ist eine Behauptung, die du dir am Abend vor dem Workshop selbst nicht abnimmst. Die zweite Fassung zählt Belege auf und benennt die Stelle, an der es schwierig werden kann. Das ist Glaube in der Form, die die Forschung stützt: Erwartung aus Erfahrung.',
        },
        {
          kind: 'example',
          title: 'Schritt 6 im Projekt: Dein Antrag auf eine Weiterbildung wird abgelehnt',
          bad: 'Selbstgespräch: „Dann eben nicht. Offenbar will man mich hier nicht weiterentwickeln."',
          good: 'Selbstgespräch: „Plan A war die Zertifizierung auf Firmenkosten. Abgelehnt wurde das Budget, nicht mein Ziel. Plan B: Ich frage Herrn Wolff am Mittwoch, ob ich im nächsten Projekt die Integrationsschicht übernehme und dabei von Timo lerne."',
          note: 'Die erste Fassung macht aus einem abgelehnten Plan ein abgelehntes Ziel und endet ohne Schritt. Die zweite folgt Hills brauchbarster Unterscheidung: Der Plan ist austauschbar, das Ziel bleibt. Sie endet mit einem Termin.',
        },
        {
          kind: 'text',
          heading: 'So liest du Hill mit Gewinn',
          body: 'Der Titel des Buchs sagt „Denke nach". Wirksam wird es dort, wo es dich zum Handeln bringt. Hills eigenes Vorgehen für ein Ziel besteht aus sechs Schritten, und vier davon sind Handlungen: das Ziel genau benennen, die Gegenleistung festlegen, ein Datum setzen, einen Plan machen und sofort beginnen.\n\nDaraus ergibt sich eine einfache Regel: Jeden Satz aus dem Buch, den du behalten willst, übersetzt du in etwas, das ein Dritter beobachten könnte. „Ich glaube fest an mein Ziel" kann niemand sehen. „Ich habe meiner Teamleiterin gesagt, was ich bis Juni erreichen will" schon.\n\nDrei Fragen sortieren jede Aussage. Erstens: Ist das eine Empfehlung oder ein Weltbild? Eine Empfehlung sagt, was du tun sollst. Ein Weltbild sagt, wie die Welt angeblich funktioniert. Zweitens: Welche Handlung folgt daraus – diese Woche, mit Termin? Drittens: Woran würde ich nach vier Wochen merken, ob es wirkt? Lässt sich eine Aussage in keine Handlung übersetzen, kannst du sie stehen lassen. Du musst sie weder glauben noch widerlegen.',
        },
        {
          kind: 'flow',
          title: 'Einen Satz aus dem Buch prüfen: vier Schritte',
          steps: [
            {
              label: 'Aussage notieren',
              text: 'Wörtlich, so wie sie dich angesprochen hat.',
            },
            {
              label: 'Sorte bestimmen',
              text: 'Empfehlung, die sagt, was du tun sollst – oder Weltbild?',
            },
            {
              label: 'In eine Handlung übersetzen',
              text: 'Beobachtbar, mit Wochentag und Uhrzeit. Geht das nicht: stehen lassen.',
            },
            {
              label: 'Vier Wochen testen',
              text: 'Vorher festlegen, woran du merkst, ob es wirkt. Dann behalten oder streichen.',
            },
          ],
          caption:
            'Was sich nicht in eine Handlung übersetzen lässt, kannst du weder testen noch nutzen.',
        },
        {
          kind: 'example',
          title: 'Nachbesprechung: Das Team hat eine Ausschreibung verloren',
          bad: '„Wir haben von Anfang an nicht daran geglaubt. Mit dieser Einstellung konnte das nichts werden."',
          good: '„Lasst uns auseinandernehmen, was passiert ist. Die Referenzen kamen erst am Abgabetag ins Angebot, und mit dem Fachbereich hat vorher niemand gesprochen. Was davon lag bei uns, und was machen wir beim nächsten Mal früher?"',
          note: 'Das ist die Kehrseite von „Gedanken werden Dinge": Wer scheitert, hat dann angeblich falsch gedacht. So wird aus Umständen und Versäumnissen eine Schuldfrage, auf die niemand antworten kann. Die zweite Fassung sucht nach Ursachen, die sich beim nächsten Mal ändern lassen.',
        },
        {
          kind: 'text',
          heading: 'Typische Muster – und wie du sie bei dir findest',
          body: 'Mit diesem Buch gehen Menschen auf wenige, immer gleiche Arten falsch um. Zwei davon sind leichtgläubig, zwei abwehrend, und alle kosten dich den Nutzen. Prüfe, welches Muster du von dir kennst.',
        },
        {
          kind: 'table',
          headers: ['Muster', 'Daran erkennst du es', 'Gegenmittel'],
          rows: [
            [
              'Ritual statt Handlung',
              'Du liest dein Ziel täglich, und dein Kalender sieht aus wie vorher.',
              'Zu jedem Ziel ein Termin in dieser Woche.',
            ],
            [
              'Nur das Ergebnis ausmalen',
              'Du siehst dich am Ziel und fühlst dich schon besser, ohne angefangen zu haben.',
              'Das Hindernis benennen und einen Wenn-Dann-Plan dazuschreiben.',
            ],
            [
              'Alles glauben',
              'Du übernimmst auch Schwingungen und sechsten Sinn, weil der Rest dich überzeugt.',
              'Empfehlung und Weltbild trennen. Nur Empfehlungen testen.',
            ],
            [
              'Alles verwerfen',
              'Die Carnegie-Geschichte ist nicht belegt, also legst du das Buch weg.',
              'Jede Empfehlung einzeln an der Forschung messen.',
            ],
            [
              'Einstellung als Schuldfrage',
              'Du erklärst Misserfolge – eigene oder fremde – mit „falschem Denken".',
              'Nach Ursachen fragen, die sich ändern lassen.',
            ],
            [
              'Allein durchbeißen',
              'Du hältst dein Ziel geheim und fragst niemanden.',
              'Zwei Verbündete suchen und ihnen regelmäßig berichten.',
            ],
          ],
        },
        {
          kind: 'phrases',
          title: 'Sätze zum Mitnehmen',
          items: [
            {
              situation: 'Ein Satz aus einem Ratgeber spricht dich an (Selbstgespräch)',
              phrase: 'Was würde ich diese Woche anders tun, wenn das stimmt?',
            },
            {
              situation: 'Du merkst, dass du dir nur das Ergebnis ausmalst',
              phrase: 'Was steht mir dabei am meisten im Weg – und was tue ich, wenn es auftaucht?',
            },
            {
              situation: 'Dein erster Plan ist gescheitert',
              phrase: 'Abgelehnt wurde der Plan, nicht das Ziel. Was ist Plan B?',
            },
            {
              situation: 'Du zweifelst vor einer neuen Aufgabe',
              phrase: 'Was habe ich schon geschafft, das dem hier ähnelt?',
            },
            {
              situation: 'Jemand erklärt einen Misserfolg mit der falschen Einstellung',
              phrase:
                'Lass uns das an etwas festmachen, das wir ändern können. Was ist konkret passiert?',
            },
            {
              situation: 'Jemand empfiehlt dir das Buch als Geheimformel',
              phrase: 'Welchen Teil davon hast du selbst ausprobiert, und was hat sich geändert?',
            },
          ],
        },
        {
          kind: 'keypoints',
          title: 'Das Wichtigste in Kürze',
          points: [
            '„Denke nach und werde reich" (1937) beschreibt dreizehn Schritte. Die Geschichte vom Auftrag Carnegies und den 500 Befragten ist nicht belegt.',
            'Auch echte Befragungen von Erfolgreichen würden wenig beweisen: Man sieht nicht, wie viele dasselbe taten und scheiterten (Überlebensirrtum).',
            'Das Buch mischt prüfbare Empfehlungen (Ziel, Plan, Fachwissen, Verbündete, Ausdauer) mit einem Weltbild ohne Beleg (Schwingungen, sechster Sinn).',
            'Gut gestützt sind das klare Ziel mit Datum, der Plan mit sofortigem Beginn und das Berichten an andere.',
            'Sich nur am Ziel zu sehen, senkt den Einsatz. Tragfähig ist die Erwartung, die auf eigener Erfahrung beruht.',
            'Übersetze jeden Satz, den du behalten willst, in eine beobachtbare Handlung mit Termin.',
          ],
        },
      ],
      exercises: [
        {
          kind: 'quiz',
          id: 'hill-thirteen-steps-q1',
          question:
            'Was lässt sich über die Entstehungsgeschichte von „Denke nach und werde reich" sagen?',
          options: [
            {
              text: 'Hill erzählt, Andrew Carnegie habe ihn beauftragt, 500 Erfolgreiche zu befragen. Unabhängige Belege dafür gibt es nicht.',
              correct: true,
              explanation:
                'Richtig. Hill hat die Geschichte erst nach Carnegies Tod erzählt, und Carnegies Biograf fand keinen Hinweis auf eine Begegnung. Das Buch ist deshalb als Sammlung von Überzeugungen zu lesen.',
            },
            {
              text: 'Carnegie hat den Auftrag in seiner Autobiografie ausführlich beschrieben.',
              correct: false,
              explanation:
                'Das ist nicht der Fall. Die Geschichte ist nur von Hill selbst überliefert.',
            },
            {
              text: 'Die Protokolle der 500 Gespräche sind archiviert und wurden später wissenschaftlich ausgewertet.',
              correct: false,
              explanation:
                'Solche Protokolle sind nicht bekannt. Wo Forschung zu einem der Schritte passt, stammt sie von anderen und entstand unabhängig vom Buch.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'hill-thirteen-steps-q2',
          question:
            'Angenommen, Hill hätte tatsächlich 500 erfolgreiche Menschen befragt. Warum würde das für seine Formel wenig beweisen?',
          options: [
            {
              text: 'Weil niemand erfährt, wie viele Menschen dasselbe getan haben und trotzdem gescheitert sind.',
              correct: true,
              explanation:
                'Genau. Das ist der Überlebensirrtum: Wer nur die Erfolgreichen betrachtet, kann nicht unterscheiden, was den Erfolg verursacht hat und was auch die Gescheiterten getan haben.',
            },
            {
              text: 'Weil 500 Befragte für eine Statistik grundsätzlich zu wenig sind.',
              correct: false,
              explanation:
                'Die Zahl ist nicht das Problem. Auch 5.000 Erfolgreiche würden nichts beweisen, solange die Vergleichsgruppe fehlt.',
            },
            {
              text: 'Weil erfolgreiche Menschen in Interviews grundsätzlich nicht die Wahrheit sagen.',
              correct: false,
              explanation:
                'Das wäre eine Unterstellung. Das Problem liegt in der Auswahl der Befragten, nicht in ihrer Ehrlichkeit.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'hill-thirteen-steps-q3',
          question:
            'Hill empfiehlt, dich täglich im Besitz deines Ziels zu sehen. Was zeigt die Forschung von Gabriele Oettingen dazu?',
          options: [
            {
              text: 'Wer sich nur das schöne Ergebnis ausmalt, strengt sich weniger an. Hilfreich ist die Erwartung, die auf eigener Erfahrung beruht.',
              correct: true,
              explanation:
                'Richtig. In der Studie von 2002 schrieben Absolventen mit besonders rosigen Fantasien weniger Bewerbungen und verdienten später weniger. Begründete Erwartungen wirkten in die andere Richtung.',
            },
            {
              text: 'Je lebhafter das Bild vom Erfolg, desto größer die Anstrengung.',
              correct: false,
              explanation:
                'Das ist die verbreitete Annahme, und die Studien zeigen das Gegenteil: Das Bild allein nimmt Antrieb.',
            },
            {
              text: 'Vorstellungen von der Zukunft haben keinerlei Einfluss auf das Verhalten.',
              correct: false,
              explanation:
                'Sie haben Einfluss – nur kommt es auf die Sorte an. Fantasien bremsen, begründete Erwartungen helfen.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'hill-thirteen-steps-q4',
          question:
            'Wie gehst du mit den Kapiteln über Gedankenschwingungen und den sechsten Sinn um?',
          options: [
            {
              text: 'Du nimmst sie zur Kenntnis, trennst sie von den prüfbaren Empfehlungen und testest nur, was sich in eine Handlung übersetzen lässt.',
              correct: true,
              explanation:
                'Genau. Du musst das Weltbild weder glauben noch widerlegen, um ein klares Ziel, einen Plan und eine Runde von Verbündeten zu nutzen.',
            },
            {
              text: 'Du übernimmst sie, weil der Rest des Buchs dich überzeugt hat.',
              correct: false,
              explanation:
                'Das ist das Muster „Alles glauben". Dass eine Empfehlung funktioniert, belegt nicht die Erklärung, die der Autor dafür gibt.',
            },
            {
              text: 'Du legst das ganze Buch weg, weil diese Kapitel unseriös sind.',
              correct: false,
              explanation:
                'Das ist das Muster „Alles verwerfen". Damit gibst du auch die Teile auf, die sich gut mit der Forschung decken.',
            },
          ],
        },
        {
          kind: 'scenario',
          id: 'hill-thirteen-steps-s1',
          situation:
            'Euer Team hat eine Ausschreibung verloren. In der Nachbesprechung sagt ein Kollege, der gerade Hill liest: „Wir haben das von Anfang an nicht wirklich gewollt. Wer nicht daran glaubt, gewinnt nicht." Die Stimmung kippt, zwei Kolleginnen schauen auf den Tisch. Du bist als Nächster dran.',
          choices: [
            {
              text: 'Du sagst: „Lass uns das an etwas festmachen, das wir ändern können. Die Referenzen kamen erst am Abgabetag, und mit dem Fachbereich hat niemand gesprochen. Ich frage beim Kunden nach den Gründen, und wir halten drei Punkte für die nächste Ausschreibung fest."',
              quality: 'best',
              feedback:
                'Du lässt den Vorwurf nicht stehen und greifst den Kollegen nicht an. Aus einer Schuldfrage, auf die niemand antworten kann, werden Ursachen und ein nächster Schritt.',
            },
            {
              text: 'Du sagst: „Das ist doch Unsinn. Mit Glauben gewinnt man keine Ausschreibung."',
              quality: 'ok',
              feedback:
                'In der Sache hast du recht, und das Team hört, dass der Vorwurf nicht gilt. Nur streitet ihr jetzt über das Buch statt über die Ausschreibung, und ein nächster Schritt fehlt.',
            },
            {
              text: 'Du stimmst zu: „Stimmt, die Begeisterung hat gefehlt. Beim nächsten Mal müssen alle voll dahinterstehen."',
              quality: 'bad',
              feedback:
                'Jetzt liegt der Misserfolg an der Haltung der Kollegen. Niemand kann daraus etwas lernen, und die tatsächlichen Versäumnisse – späte Referenzen, kein Kontakt zum Fachbereich – bleiben für die nächste Ausschreibung bestehen.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'hill-thirteen-steps-f1',
          task: 'Sortiere und übersetze. Entscheide für jede der vier Aussagen: prüfbare Empfehlung oder Weltbild? Übersetze jede Empfehlung in eine beobachtbare Handlung aus deinem Arbeitsalltag, mit Termin.\n\n(a) „Lege ein Datum fest, bis zu dem du dein Ziel erreicht haben willst."\n(b) „Gedanken senden Schwingungen aus, die Gleiches anziehen."\n(c) „Verbünde dich mit Menschen, die dich bei Ziel und Plan unterstützen."\n(d) „Wenn dein Plan scheitert, ersetze ihn durch einen neuen."',
          placeholder:
            '(a) Sorte: … Handlung mit Termin: …\n(b) Sorte: … Handlung mit Termin: …\n(c) Sorte: … Handlung mit Termin: …\n(d) Sorte: … Handlung mit Termin: …',
          sampleSolution:
            '(a) Empfehlung. Handlung: Ich schreibe heute auf: „Bis 30. Juni moderiere ich einen Kundenworkshop allein", und trage den 30. Juni mit einem Prüftermin im Kalender ein.\n(b) Weltbild. Es sagt nicht, was ich tun soll, und lässt sich nicht testen. Ich lasse es stehen.\n(c) Empfehlung. Handlung: Ich frage morgen nach dem Daily zwei Kolleginnen, ob wir uns alle zwei Wochen donnerstags eine Stunde zusammensetzen.\n(d) Empfehlung. Handlung: Mein Antrag auf die Schulung wurde abgelehnt. Am Mittwoch frage ich meinen Teamleiter, ob ich das Thema stattdessen im nächsten Projekt übernehmen kann.\n\nAndere Handlungen sind möglich. Entscheidend ist, dass (b) als einzige Aussage keine Handlung hergibt.',
          checklist: [
            'Ich habe (a), (c) und (d) als Empfehlungen erkannt und (b) als Weltbild.',
            'Jede Handlung ist beobachtbar: Ein Dritter könnte sehen, ob ich sie getan habe.',
            'Jede Handlung hat einen Termin.',
            'Für (b) habe ich keine Handlung erfunden, sondern die Aussage stehen lassen.',
          ],
        },
        {
          kind: 'scenario',
          id: 'hill-thirteen-steps-s2',
          situation:
            'Du berätst einen Kunden bei der Einführung eines Portals. Der Bereichsleiter, Herr Vogt, eröffnet den Lenkungsausschuss mit den Worten: „Ich habe ein gutes Buch gelesen. Wir brauchen jetzt vor allem den festen Glauben an den Termin, dann schaffen wir den 1. März." Aus deiner Planung weißt du: Zwei Schnittstellen sind noch nicht spezifiziert, und nur mit beiden ist der Termin zu halten.',
          choices: [
            {
              text: 'Du sagst: „Den 1. März als klares Ziel finde ich richtig. Damit er hält, sehe ich ein Hindernis: Zwei Schnittstellen sind noch nicht spezifiziert. Wenn beide Spezifikationen bis 15. Januar vorliegen, ist der Termin realistisch. Wer kann das auf Ihrer Seite zusagen?"',
              quality: 'best',
              feedback:
                'Du nimmst auf, was an seinem Satz trägt – das klare Ziel mit Datum – und ergänzt, was fehlt: das Hindernis und eine Bedingung mit Termin. Herr Vogt bekommt keine Belehrung, sondern eine Entscheidung, die er treffen kann.',
            },
            {
              text: 'Du sagst im Termin nichts dazu und schreibst Herrn Vogt am Nachmittag eine E-Mail mit dem Risiko bei den Schnittstellen.',
              quality: 'ok',
              feedback:
                'Das Risiko ist gemeldet, und du hast ihn nicht vor der Runde korrigiert. Der Ausschuss geht aber in dem Glauben auseinander, der Termin stehe, und die Zusage für die Spezifikationen fehlt weiter.',
            },
            {
              text: 'Du nickst und sagst: „Das Team steht dahinter. Wir schaffen das."',
              quality: 'bad',
              feedback:
                'Du hast vor dem Lenkungsausschuss einen Termin bestätigt, von dem du weißt, dass er an einer offenen Bedingung hängt. Wenn er reißt, wird man sich an deinen Satz erinnern, nicht an die Schnittstellen.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'hill-thirteen-steps-f2',
          task: 'Transfer auf deinen Alltag: Nimm ein berufliches Ziel, das du schon länger mit dir herumträgst. Prüfe es mit vier Fragen:\n\n1. Steht es als beobachtbares Ergebnis mit Datum da?\n2. Worauf stützt sich deine Erwartung, es zu schaffen – welche Belege hast du?\n3. Welche Handlung dazu steht in dieser Woche in deinem Kalender?\n4. Wem berichtest du, wie du vorankommst?',
          placeholder:
            'Mein Ziel bisher: …\n1. Als Ergebnis mit Datum: …\n2. Meine Belege: …\n3. Handlung diese Woche: … – wann: …\n4. Ich berichte an: …',
          sampleSolution:
            'Für dein eigenes Ziel gibt es keine einzig richtige Lösung. So kann eine vollständige Antwort aussehen:\n\nMein Ziel bisher: Ich will sicherer vor Kunden auftreten.\n1. Als Ergebnis mit Datum: Bis 31. Mai stelle ich im Lenkungsausschuss den Projektstatus allein vor, zehn Minuten, ohne dass meine Projektleiterin einspringt.\n2. Meine Belege: Ich habe den Status dreimal intern vorgestellt, und beim letzten Mal kamen keine Rückfragen zur Struktur. Vor Kunden habe ich bisher nur einzelne Folien übernommen.\n3. Handlung diese Woche: Ich bitte meine Projektleiterin, im nächsten Ausschuss den Teil zu den Risiken zu übernehmen. Wann: Mittwoch nach dem Jour fixe.\n4. Ich berichte an: Ben. Wir sprechen jeden zweiten Freitag fünfzehn Minuten darüber, was ich zugesagt und was ich getan habe.',
          checklist: [
            'Mein Ziel beschreibt ein Ergebnis, das ein Dritter beobachten könnte, und hat ein Datum.',
            'Meine Erwartung stützt sich auf mindestens einen konkreten Beleg aus meiner Erfahrung.',
            'Für diese Woche steht eine Handlung mit Zeitpunkt da.',
            'Ich habe eine Person benannt, der ich berichte.',
          ],
        },
      ],
    },
    {
      id: 'hill-definite-goal',
      title: 'Das klare Ziel: Hills sechs Schritte und was ihnen fehlt',
      theory: [
        {
          kind: 'text',
          heading: 'Ein Wunsch, der seit zwei Jahren derselbe ist',
          body: 'Sven ist seit fünf Jahren Entwickler. In jedem Jahresgespräch sagt er denselben Satz: „Ich würde gern mehr in Richtung Architektur gehen." Sein Teamleiter nickt und schreibt es auf. Im Jahr darauf sitzen beide wieder da, und der Satz fällt erneut. Niemand hat Sven etwas verweigert. Der Satz enthält nur nichts, womit ein Teamleiter arbeiten könnte: kein Ergebnis, kein Datum, kein Angebot.\n\nAylin sitzt im selben Team. In ihrem Gespräch sagt sie: „Ich möchte bis zum Sommer die technische Leitung im Portal-Projekt übernehmen. Dafür übernehme ich ab sofort die Schnittstellenabstimmung mit dem Kunden. Was müsste ich Ihnen bis dahin gezeigt haben?" Sie bekommt eine konkrete Antwort, eine Aufgabe und einen Termin für die Zwischenbilanz.\n\nBeide wollen dasselbe. Sven hat einen Wunsch geäußert, Aylin ein Ziel. Den Unterschied hat Napoleon Hill 1937 in sechs Schritte gefasst. Fünf davon halten der Forschung stand. Der sechste braucht eine Korrektur, und um beides geht es in dieser Lektion.',
        },
        {
          kind: 'text',
          heading: 'Hills sechs Schritte',
          body: 'Hill beginnt sein Buch mit dem Verlangen. Er meint damit kein Hoffen und kein „wäre schön", sondern ein bestimmtes Ziel, für das jemand bereit ist, etwas zu geben. Um aus einem Wunsch ein solches Ziel zu machen, nennt er sechs Schritte. Er formuliert sie für Geld; sie lassen sich auf jedes berufliche Ziel übertragen.\n\nDer zweite Schritt wird am häufigsten überlesen und ist im Beruf der wirksamste. Hill schreibt, es gebe nichts umsonst: Wer etwas will, muss festlegen, was er dafür gibt. In einer Organisation bekommt niemand eine Rolle, weil er sie sich wünscht. Eine Rolle bekommt, wer vorher sichtbar etwas übernimmt, das zu ihr gehört. Die Gegenleistung macht aus einem Wunsch ein Angebot, und auf ein Angebot kann dein Gegenüber antworten.',
        },
        {
          kind: 'ladder',
          title: 'Die sechs Schritte – bei Hill und im Projekt',
          groups: [
            {
              label: 'Das Ziel festlegen',
              tone: 'strong',
              levels: [
                {
                  value: '1',
                  label: 'Genau benennen',
                  text: 'Hill: den exakten Betrag festlegen. „Viel Geld" genügt nicht.',
                  detail:
                    'Im Projekt: Nenne das Ergebnis so, dass ein Dritter sehen kann, ob es erreicht ist. Nicht „mehr Architektur", sondern „technische Leitung im Portal-Projekt". Nicht „besser präsentieren", sondern „den Status im Lenkungsausschuss allein vorstellen".',
                },
                {
                  value: '2',
                  label: 'Gegenleistung festlegen',
                  text: 'Hill: bestimmen, was du für dein Ziel geben willst.',
                  detail:
                    'Im Projekt: Welche Aufgabe übernimmst du ab jetzt, die zur angestrebten Rolle gehört? „Dafür übernehme ich die Schnittstellenabstimmung mit dem Kunden." Damit wird aus der Bitte ein Angebot.',
                  highlight: true,
                },
                {
                  value: '3',
                  label: 'Datum setzen',
                  text: 'Hill: einen festen Tag bestimmen, an dem du es erreicht haben willst.',
                  detail:
                    'Im Projekt: „Bis 30. Juni" statt „mittelfristig". Das Datum zwingt dich zurückzurechnen: Was muss dann bis Ende April sichtbar sein, was bis Ende dieses Monats?',
                },
              ],
            },
            {
              label: 'In Gang bringen',
              tone: 'soft',
              levels: [
                {
                  value: '4',
                  label: 'Plan machen und sofort beginnen',
                  text: 'Hill: anfangen, ob du dich bereit fühlst oder nicht.',
                  detail:
                    'Im Projekt: Der erste Schritt liegt in dieser Woche und ist klein: ein Gespräch, ein Entwurf, eine Stunde im Kalender. Das deckt sich mit der Forschung zu Wenn-Dann-Plänen aus der Lektion zur 72-Stunden-Regel.',
                },
                {
                  value: '5',
                  label: 'Aufschreiben',
                  text: 'Hill: Ziel, Gegenleistung, Datum und Plan in einem klaren Satz festhalten.',
                  detail:
                    'Im Projekt: Ein Absatz, den du deiner Teamleiterin vorlesen könntest. Aufschreiben wirkt nicht durch Magie, sondern weil du Lücken siehst und später prüfen kannst, was daraus geworden ist.',
                },
              ],
            },
            {
              label: 'Wachhalten – mit Korrektur',
              tone: 'muted',
              levels: [
                {
                  value: '6',
                  label: 'Täglich lesen und sich am Ziel sehen',
                  text: 'Hill: morgens und abends laut lesen und fühlen, als hättest du es schon.',
                  detail:
                    'Im Projekt: Lies dein Ziel einmal pro Woche und frage dazu: Was steht mir gerade im Weg, und was tue ich, wenn es auftaucht? Das Ausmalen allein senkt den Einsatz. Der nächste Abschnitt erklärt, warum.',
                },
              ],
            },
          ],
          caption:
            'Hill formuliert die Schritte für einen Geldbetrag. Die Übertragung auf berufliche Ziele und die Sätze „Im Projekt" stammen von dieser App. Umrandet ist der Schritt, der im Beruf am meisten bewirkt und am häufigsten fehlt.',
        },
        {
          kind: 'example',
          title: 'Im Jahresgespräch: „Wie stellen Sie sich Ihre Entwicklung vor?"',
          bad: '„Ich würde gern mehr in Richtung Architektur gehen. Vielleicht ergibt sich da ja mal etwas."',
          good: '„Ich möchte bis zum Sommer die technische Leitung im Portal-Projekt übernehmen. Dafür übernehme ich ab sofort die Schnittstellenabstimmung mit dem Kunden. Was müsste ich Ihnen bis dahin gezeigt haben, damit Sie mir das zutrauen?"',
          note: 'Der erste Satz überlässt dem Teamleiter die ganze Arbeit: Er müsste das Ziel erraten, eine Gelegenheit finden und daran denken. Der zweite enthält Ergebnis, Datum und Gegenleistung und endet mit einer Frage, die den Teamleiter zum Mitplanen einlädt.',
        },
        {
          kind: 'text',
          heading: 'Was trägt: Ziel, Gegenleistung, Datum, Plan',
          body: 'Die ersten fünf Schritte decken sich weitgehend mit dem, was die Forschung zeigt. Konkrete, fordernde Ziele wirken stärker als vage; das ist das Kernergebnis der Zielsetzungsforschung von Locke und Latham. Ein Plan, der festlegt, wann und wo du beginnst, verkleinert die Lücke zwischen Absicht und Handlung; das zeigt die Forschung von Peter Gollwitzer zu Wenn-Dann-Plänen.\n\nBeim Aufschreiben ist Vorsicht angebracht. Oft wird dazu eine Studie zitiert: An der Universität Yale hätten 1953 nur drei Prozent eines Jahrgangs ihre Ziele aufgeschrieben, und diese drei Prozent hätten zwanzig Jahre später mehr besessen als alle anderen zusammen. Diese Studie hat es nie gegeben; die Universität selbst hat danach gesucht und nichts gefunden.\n\nBelegt ist etwas Bescheideneres. Die Metaanalyse von Harkin und Kollegen (2016) über 138 Studien zeigt: Wer seinen Fortschritt regelmäßig prüft, erreicht Ziele eher, und der Effekt ist größer, wenn der Fortschritt festgehalten und anderen mitgeteilt wird. Das Aufschreiben ist also ein Werkzeug zum Prüfen. Ein Ziel, das in der Schublade liegt, wirkt nicht besser als eines im Kopf.',
        },
        {
          kind: 'text',
          heading: 'Was fehlt: das Hindernis',
          body: 'Hills sechster Schritt verlangt, dich täglich im Besitz des Ziels zu sehen und zu fühlen. Die Psychologin Gabriele Oettingen untersucht seit den 1990er-Jahren, was solche Bilder bewirken, und kommt zu einem unbequemen Ergebnis: Wer in positiven Zukunftsbildern schwelgt, strengt sich weniger an. Heather Kappes und Oettingen zeigten 2011, dass nach solchen Fantasien sogar die körperliche Aktivierung messbar sinkt. Der Kopf behandelt das Ziel, als wäre ein Teil davon schon erreicht.\n\nVerwandt ist ein Befund von Lien Pham und Shelley Taylor (1999). Studierende, die sich vor einer Prüfung den Weg vorstellten – wann und wo sie lernen –, lernten mehr und schnitten besser ab als jene, die sich die gute Note ausmalten.\n\nOettingens Gegenvorschlag heißt mentale Kontrastierung. Du stellst dir zuerst das Ergebnis vor und direkt danach das Hindernis, das dir auf dem Weg dorthin am meisten im Weg steht – gemeint ist das innere Hindernis, also dein eigenes Verhalten. Dann legst du fest, was du tust, wenn es auftaucht. Als Merkhilfe hat sie daraus vier Schritte gemacht: Wish, Outcome, Obstacle, Plan, kurz WOOP.\n\nDie Methode hat eine ehrliche Nebenwirkung. Hältst du dein Ziel nach dem Blick auf das Hindernis für erreichbar, steigt dein Einsatz. Hältst du es für unerreichbar, lässt du leichter los. Beides ist ein Gewinn gegenüber einem Zettel, den du jahrelang vorliest.',
        },
        {
          kind: 'spectrum',
          title: 'Drei Arten, an ein Ziel zu denken',
          lowPole: 'Nur das Ziel',
          highPole: 'Nur die Hürden',
          zones: [
            {
              label: 'Schwelgen',
              text: 'Du malst dir das Ergebnis aus und fühlst dich gut. Der Einsatz sinkt.',
            },
            {
              label: 'Kontrastieren',
              text: 'Erst das Ergebnis, dann das Hindernis, dann ein Wenn-Dann-Plan. Der Einsatz steigt.',
              highlight: true,
            },
            {
              label: 'Grübeln',
              text: 'Du siehst nur, was dagegen spricht. Das Ziel verliert seine Zugkraft.',
            },
          ],
          caption:
            'Hills sechster Schritt liegt am linken Pol. Die Einteilung folgt Gabriele Oettingen: Wirksam ist die Reihenfolge – erst das Ziel, dann das Hindernis.',
        },
        {
          kind: 'flow',
          title: 'WOOP in fünf Minuten',
          steps: [
            {
              marker: 'W',
              label: 'Wunsch',
              text: 'Was will ich in den nächsten Wochen erreichen? Fordernd, aber machbar.',
            },
            {
              marker: 'O',
              label: 'Ergebnis',
              text: 'Was wäre das Beste daran? Kurz und so konkret wie möglich vorstellen.',
            },
            {
              marker: 'O',
              label: 'Hindernis',
              text: 'Was in mir steht dem am meisten im Weg? Ein Verhalten, eine Gewohnheit, eine Sorge.',
            },
            {
              marker: 'P',
              label: 'Plan',
              text: 'Wenn das Hindernis auftaucht, dann tue ich Folgendes.',
            },
          ],
          caption:
            'Die Buchstaben stehen für Wish, Outcome, Obstacle, Plan. Entscheidend ist, dass das Hindernis nach dem Ergebnis kommt und in dir selbst liegt.',
        },
        {
          kind: 'example',
          title: 'Sonntagabend: Du denkst an dein Ziel für das nächste Quartal',
          bad: 'Selbstgespräch: „Ich sehe mich schon im Lenkungsausschuss stehen, alle hören zu, die Kundin nickt. Das wird großartig."',
          good: 'Selbstgespräch: „Ich will im Mai den Status allein vorstellen. Das Beste daran: Die Kundin kennt mich dann als Ansprechpartner. Mein Hindernis: Ich warte, bis meine Projektleiterin mich fragt. Wenn sie am Mittwoch die Agenda verteilt, dann sage ich: Den Teil zu den Risiken übernehme ich."',
          note: 'Die erste Fassung fühlt sich gut an und endet dort. Die zweite braucht dreißig Sekunden länger, benennt das eigene Verhalten als Hindernis und knüpft die Handlung an ein Ereignis, das sicher eintritt.',
        },
        {
          kind: 'table',
          headers: ['Wunsch', 'Als Ziel nach Hill', 'Hindernis und Wenn-Dann-Plan'],
          rows: [
            [
              '„Ich würde gern mal einen Workshop leiten."',
              'Bis 30. Juni moderiere ich einen Kundenworkshop allein. Dafür bereite ich ab jetzt die Agenden für Lena vor.',
              'Ich traue mich nicht zu fragen. Wenn Lena den nächsten Workshop ankündigt, dann biete ich an, den Einstieg zu übernehmen.',
            ],
            [
              '„Ich müsste mich in Integration besser auskennen."',
              'Bis Ende März setze ich eine Schnittstelle zum ERP-System selbst um. Dafür übernehme ich das Ticket, das seit Wochen liegt.',
              'Abends bin ich zu müde zum Lernen. Wenn ich dienstags das Daily verlasse, dann arbeite ich eine Stunde am Ticket, bevor ich E-Mails lese.',
            ],
            [
              '„Mein Gehalt sollte mal angepasst werden."',
              'Bis 15. Mai führe ich das Gehaltsgespräch. Dafür stelle ich bis Ende April meine Belege aus dem Erfolgsjournal zusammen.',
              'Ich schiebe die Terminanfrage auf. Wenn ich morgen den Rechner starte, dann schreibe ich zuerst die Anfrage an meinen Vorgesetzten.',
            ],
            [
              '„Ich will beim Kunden sichtbarer werden."',
              'Bis Ende des Quartals bin ich in zwei Fachthemen der erste Ansprechpartner der Fachabteilung. Dafür schreibe ich nach jedem Termin das Protokoll.',
              'Im Termin überlasse ich das Reden den anderen. Wenn eine Frage zu meinem Modul kommt, dann antworte ich als Erster.',
            ],
          ],
        },
        {
          kind: 'example',
          title: 'Kick-off beim Kunden: Was soll das Projekt erreichen?',
          bad: '„Wir wollen die Prozesse im Innendienst deutlich effizienter machen und die Digitalisierung voranbringen."',
          good: '„Bis 30. September bearbeitet der Innendienst eine Reklamation in zwei statt in fünf Tagen. Dafür brauchen wir von Ihnen bis Ende Mai zwei Key-User an je einem Tag pro Woche. Das größte Risiko ist die Datenqualität im Altsystem. Wenn die Stichprobe im Juni mehr als fünf Prozent Fehler zeigt, ziehen wir die Bereinigung vor."',
          note: 'Dieselbe Struktur trägt auch ein Projektziel: ein messbares Ergebnis, ein Datum, das, was beide Seiten dafür geben, das wichtigste Hindernis und ein Wenn-Dann-Plan. Dem ersten Satz kann niemand widersprechen – und niemand kann ihn am Ende prüfen.',
        },
        {
          kind: 'text',
          heading: 'Wo die sechs Schritte enden',
          body: 'Nicht jedes Ziel liegt in deiner Hand. Über eine Beförderung entscheiden andere. Formuliere dann den Teil, den du bestimmst: was du bis wann gezeigt haben willst. Die Lektion „Einflussbereich statt Opferhaltung" im Lernpfad Kommunikation hilft bei dieser Trennung.\n\nEin Ziel mit Datum verengt den Blick. Lisa Ordóñez und Kollegen haben 2009 unter dem Titel „Goals Gone Wild" zusammengetragen, was enge Ziele als Nebenwirkung haben können: Alles, was nicht zum Ziel gehört, wird vernachlässigt, und unter Druck wird eher geschönt. Wer nur auf den Termin der Übergabe schaut, spart am Test. Prüfe deshalb bei jedem Ziel, was dafür nicht leiden darf, und schreibe es dazu.\n\nWer etwas Neues lernt, fährt mit einem Verhaltensziel oft besser als mit einem Ergebnisziel. „Ich melde mich in jeder Architekturrunde einmal zu Wort" lässt sich jede Woche erfüllen. „Ich werde als Architekt wahrgenommen" lässt sich nicht steuern.\n\nUnd schließlich: Zeigt dir der Blick auf das Hindernis, dass das Ziel in diesem Jahr nicht erreichbar ist, dann ist das ein Ergebnis und kein Versagen. Du passt das Ziel an oder wählst ein anderes.',
        },
        {
          kind: 'text',
          heading: 'Typische Fehler – und wie du sie bei dir findest',
          body: 'An den sechs Schritten scheitern Menschen selten aus Unwissen. Meist fehlt genau ein Teil, und es ist bei jedem ein anderer.',
        },
        {
          kind: 'table',
          headers: ['Fehler', 'Daran erkennst du ihn', 'Gegenmittel'],
          rows: [
            [
              'Wunsch statt Ziel',
              'In deinem Satz stehen „gern", „mal" oder „mehr in Richtung".',
              'Ergebnis so benennen, dass ein Dritter es abhaken könnte.',
            ],
            [
              'Ziel ohne Gegenleistung',
              'Du wartest, dass dir jemand die Gelegenheit gibt.',
              'Eine Aufgabe der angestrebten Rolle ab sofort übernehmen und das sagen.',
            ],
            [
              'Kein Datum',
              'Du sagst „mittelfristig" oder „wenn es ruhiger wird".',
              'Einen Tag festlegen und zwei Zwischenstände zurückrechnen.',
            ],
            [
              'Schwelgen',
              'Der Gedanke an das Ziel tut gut, und danach machst du weiter wie bisher.',
              'Direkt nach dem Bild das eigene Hindernis benennen.',
            ],
            [
              'Hindernis nur außen',
              'Als Hindernis nennst du den Kunden, die Chefin oder das Budget.',
              'Fragen: Was in meinem Verhalten trägt dazu bei?',
            ],
            [
              'Geheimes Ziel',
              'Außer dir kennt niemand dein Ziel.',
              'Einer Person davon erzählen und einen Termin für den Zwischenstand vereinbaren.',
            ],
          ],
        },
        {
          kind: 'phrases',
          title: 'Sätze zum Mitnehmen',
          items: [
            {
              situation: 'Du willst im Jahresgespräch ein Ziel nennen',
              phrase: 'Ich möchte bis … Folgendes erreichen. Dafür übernehme ich ab sofort …',
            },
            {
              situation: 'Du willst wissen, woran dein Gegenüber dich misst',
              phrase: 'Was müsste ich Ihnen bis dahin gezeigt haben, damit Sie mir das zutrauen?',
            },
            {
              situation: 'Du merkst, dass du dir das Ergebnis nur ausmalst (Selbstgespräch)',
              phrase: 'Schönes Bild. Was in mir steht dem am meisten im Weg?',
            },
            {
              situation: 'Du kennst dein Hindernis (Selbstgespräch)',
              phrase: 'Wenn das auftaucht, dann tue ich Folgendes: …',
            },
            {
              situation: 'Der Kunde nennt ein vages Projektziel',
              phrase:
                'Woran würden Sie in einem halben Jahr erkennen, dass sich das Projekt gelohnt hat?',
            },
            {
              situation: 'Ein Ziel hat einen Termin, und etwas droht darunter zu leiden',
              phrase: 'Was darf für diesen Termin auf keinen Fall leiden?',
            },
            {
              situation: 'Du erzählst einer Kollegin von deinem Ziel',
              phrase: 'Frag mich in zwei Wochen, was ich dafür getan habe.',
            },
          ],
        },
        {
          kind: 'keypoints',
          title: 'Das Wichtigste in Kürze',
          points: [
            'Hills sechs Schritte: genau benennen, Gegenleistung festlegen, Datum setzen, Plan machen und sofort beginnen, aufschreiben, täglich lesen.',
            'Die Gegenleistung macht aus einem Wunsch ein Angebot: Übernimm ab sofort eine Aufgabe, die zur angestrebten Rolle gehört.',
            'Die ersten fünf Schritte decken sich mit der Forschung. Die oft zitierte Yale-Studie über aufgeschriebene Ziele hat es nie gegeben; belegt ist, dass Festhalten und Berichten des Fortschritts hilft.',
            'Sich nur am Ziel zu sehen, senkt den Einsatz (Oettingen). Wirksam ist die mentale Kontrastierung: erst das Ergebnis, dann das eigene Hindernis.',
            'WOOP fasst das zusammen: Wunsch, Ergebnis, Hindernis, Wenn-Dann-Plan.',
            'Formuliere den Teil des Ziels, den du selbst bestimmst, und schreibe dazu, was dafür nicht leiden darf.',
          ],
        },
      ],
      exercises: [
        {
          kind: 'quiz',
          id: 'hill-definite-goal-q1',
          question:
            'Hills zweiter Schritt verlangt festzulegen, was du für dein Ziel gibst. Warum ist das im Beruf so wirksam?',
          options: [
            {
              text: 'Weil aus einem Wunsch ein Angebot wird, auf das dein Gegenüber antworten kann.',
              correct: true,
              explanation:
                'Richtig. „Ich möchte X und übernehme dafür ab sofort Y" gibt deiner Führungskraft etwas, womit sie arbeiten kann. Ein bloßer Wunsch überlässt ihr die ganze Arbeit.',
            },
            {
              text: 'Weil du damit zeigst, dass du bereit bist, dauerhaft unbezahlte Mehrarbeit zu leisten.',
              correct: false,
              explanation:
                'Darum geht es nicht. Gemeint ist eine Aufgabe, die zur angestrebten Rolle gehört und dich dafür sichtbar macht, kein Dauerzustand von Überstunden.',
            },
            {
              text: 'Weil das Unterbewusstsein nur Ziele annimmt, für die ein Preis genannt wurde.',
              correct: false,
              explanation:
                'Das wäre die Erklärung aus Hills Weltbild, und dafür gibt es keinen Beleg. Die Wirkung liegt im Gespräch mit anderen, nicht im Unterbewusstsein.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'hill-definite-goal-q2',
          question:
            'Was ist von der oft zitierten Yale-Studie von 1953 über aufgeschriebene Ziele zu halten?',
          options: [
            {
              text: 'Es hat sie nie gegeben. Belegt ist nur, dass es hilft, Fortschritt festzuhalten und anderen zu berichten.',
              correct: true,
              explanation:
                'Genau. Die Geschichte von den drei Prozent ist eine Legende. Die Metaanalyse von Harkin und Kollegen (2016) stützt das Aufschreiben als Werkzeug zum Prüfen, nicht als Erfolgsgarantie.',
            },
            {
              text: 'Sie belegt, dass aufgeschriebene Ziele das Einkommen verzehnfachen.',
              correct: false,
              explanation:
                'Die Studie existiert nicht, also belegt sie nichts. Zahlen dieser Art sollten dich bei jedem Ratgeber misstrauisch machen.',
            },
            {
              text: 'Sie wurde durchgeführt, ihre Ergebnisse gelten aber nur für Absolventen von Eliteuniversitäten.',
              correct: false,
              explanation:
                'Auch das stimmt nicht: Die Universität selbst hat nach der Studie gesucht und keine Spur davon gefunden.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'hill-definite-goal-q3',
          question: 'Was unterscheidet mentale Kontrastierung vom Schwelgen in einem Zukunftsbild?',
          options: [
            {
              text: 'Nach dem Bild vom Ergebnis kommt das eigene Hindernis – und ein Plan für den Moment, in dem es auftaucht.',
              correct: true,
              explanation:
                'Richtig. Die Reihenfolge ist entscheidend: erst das Ergebnis, dann das Hindernis. So verbindet der Kopf das Ziel mit dem, was dafür zu tun ist.',
            },
            {
              text: 'Man stellt sich das Ergebnis noch lebhafter und mit allen Sinnen vor.',
              correct: false,
              explanation:
                'Das wäre mehr vom Gleichen. Nach Oettingens Studien senkt gerade das intensive Ausmalen den Einsatz.',
            },
            {
              text: 'Man denkt ausschließlich über Hindernisse nach, um nicht enttäuscht zu werden.',
              correct: false,
              explanation:
                'Das ist der andere Pol, das Grübeln. Ohne das Bild vom Ergebnis fehlt der Grund, die Hindernisse anzugehen.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'hill-definite-goal-q4',
          question:
            'Du gehst die vier WOOP-Schritte durch und merkst beim Hindernis: Dieses Ziel ist in diesem Jahr nicht erreichbar. Was bedeutet das?',
          options: [
            {
              text: 'Das ist ein brauchbares Ergebnis: Du passt das Ziel an oder lässt es los und hast die Kraft für ein erreichbares frei.',
              correct: true,
              explanation:
                'Genau. Die Methode erhöht den Einsatz für erreichbare Ziele und erleichtert das Loslassen bei unerreichbaren. Beides ist besser, als ein Ziel jahrelang mitzuschleppen.',
            },
            {
              text: 'Du hast die Methode falsch angewendet, denn sie soll immer motivieren.',
              correct: false,
              explanation:
                'Sie soll Klarheit schaffen, nicht in jedem Fall motivieren. Dass sie auch zum Loslassen führen kann, ist Teil ihrer Wirkung.',
            },
            {
              text: 'Dir fehlt der Glaube. Du solltest das Hindernis ausblenden und fester an das Ziel denken.',
              correct: false,
              explanation:
                'Das wäre der Rückweg zum Schwelgen. Ein Hindernis verschwindet nicht dadurch, dass du es nicht ansiehst.',
            },
          ],
        },
        {
          kind: 'scenario',
          id: 'hill-definite-goal-s1',
          situation:
            'Jahresgespräch. Deine Teamleiterin fragt: „Wo wollen Sie in den nächsten zwölf Monaten hin?" Du möchtest künftig Kundenworkshops leiten. Bisher hast du zwei mitmoderiert, jeweils an der Seite einer erfahrenen Kollegin.',
          choices: [
            {
              text: 'Du sagst: „Ich möchte bis Ende Juni einen Kundenworkshop allein moderieren. Dafür bereite ich ab sofort für Lenas Workshops die Agenda vor und übernehme jeweils einen Block. Was müssten Sie von mir sehen, damit Sie mir einen eigenen zutrauen?"',
              quality: 'best',
              feedback:
                'Ergebnis, Datum, Gegenleistung – und eine Frage, die deine Teamleiterin zur Mitplanerin macht. Sie kann sofort antworten und weiß, worauf sie in den nächsten Monaten achten soll.',
            },
            {
              text: 'Du sagst: „Ich würde gern mehr Workshops machen. Zwei habe ich ja schon mitmoderiert, das lief gut."',
              quality: 'ok',
              feedback:
                'Du nennst die Richtung und einen Beleg, das ist mehr als nichts. Ohne Ergebnis, Datum und Angebot bleibt aber offen, was deine Teamleiterin jetzt tun soll – und im nächsten Jahr sitzt ihr vermutlich wieder hier.',
            },
            {
              text: 'Du sagst: „Ich bin da offen. Ich schaue, was sich im Projekt ergibt."',
              quality: 'bad',
              feedback:
                'Das klingt flexibel und sagt deiner Teamleiterin, dass sie nichts für dich einplanen muss. Die Workshops gehen an die, die danach gefragt haben.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'hill-definite-goal-f1',
          task: 'Mache aus drei Wünschen Ziele. Formuliere zu jedem Wunsch (1) das Ziel als Ergebnis mit Datum, (2) die Gegenleistung, (3) ein inneres Hindernis und (4) einen Wenn-Dann-Plan.\n\n(a) „Ich würde gern mal bei einem Angebot mitschreiben."\n(b) „Ich sollte in Meetings mehr sagen."\n(c) „Ich möchte mich irgendwann auf Datenmigration spezialisieren."',
          placeholder:
            '(a) Ziel: … – Gegenleistung: … – Hindernis: … – Wenn …, dann …\n(b) Ziel: … – Gegenleistung: … – Hindernis: … – Wenn …, dann …\n(c) Ziel: … – Gegenleistung: … – Hindernis: … – Wenn …, dann …',
          sampleSolution:
            '(a) Ziel: Bis 31. März schreibe ich bei einem Angebot das Kapitel zum Lösungsansatz. Gegenleistung: Ich liefere dem Vertrieb für das laufende Angebot bis Freitag die Aufwandsschätzung. Hindernis: Ich warte, bis ich gefragt werde. Wenn im Vertriebs-Jour-fixe das nächste Angebot genannt wird, dann sage ich: „Den Lösungsansatz würde ich gern schreiben."\n\n(b) Ziel: In den nächsten acht Wochen bringe ich in jedem Projektmeeting mindestens einen Beitrag ein. Gegenleistung: Ich lese die Agenda vorher und notiere mir einen Punkt. Hindernis: Ich formuliere im Kopf so lange, bis das Thema vorbei ist. Wenn der Tagesordnungspunkt aufgerufen wird, zu dem ich etwas notiert habe, dann melde ich mich als Erster.\n\n(c) Ziel: Bis 30. September habe ich eine Migration von der Analyse bis zum Abgleich selbst durchgeführt. Gegenleistung: Ich übernehme im aktuellen Projekt die Bereinigung der Stammdaten. Hindernis: Ich fange lieber neue Themen an, als bei einem zu bleiben. Wenn mich ein neues Thema reizt, dann schreibe ich es auf eine Liste und sehe sie erst nach dem 30. September wieder an.\n\nAndere Lösungen sind möglich. Entscheidend ist, dass jedes Hindernis in deinem eigenen Verhalten liegt.',
          checklist: [
            'Jedes Ziel beschreibt ein Ergebnis, das ein Dritter abhaken könnte, und hat ein Datum.',
            'Zu jedem Ziel steht eine Gegenleistung: etwas, das ich ab jetzt übernehme oder liefere.',
            'Jedes Hindernis liegt in meinem eigenen Verhalten, nicht bei anderen.',
            'Jeder Plan hat die Form „Wenn …, dann …" mit einem Auslöser, der sicher eintritt.',
          ],
        },
        {
          kind: 'scenario',
          id: 'hill-definite-goal-s2',
          situation:
            'Kick-off bei einem neuen Kunden. Die Geschäftsführerin, Frau Brandt, sagt zum Projektziel: „Wir wollen mit dem neuen Portal einfach moderner werden und unsere Kunden begeistern." Die Runde nickt. Du sollst im Anschluss den Projektauftrag formulieren.',
          choices: [
            {
              text: 'Du fragst: „Woran würden Sie in einem halben Jahr erkennen, dass sich das Portal gelohnt hat? Ich denke an etwas wie: Wie viele Bestellungen kommen dann über das Portal statt per Telefon? Und was könnte uns auf dem Weg dahin am ehesten aufhalten?"',
              quality: 'best',
              feedback:
                'Du machst aus dem Wunsch ein prüfbares Ergebnis mit Zeitpunkt und fragst gleich nach dem Hindernis. Mit einem Beispiel für eine Messgröße machst du es Frau Brandt leicht, konkret zu werden.',
            },
            {
              text: 'Du schreibst nach dem Termin ein messbares Ziel in den Projektauftrag, wie du es für sinnvoll hältst, und schickst ihn zur Freigabe.',
              quality: 'ok',
              feedback:
                'Der Auftrag bekommt ein prüfbares Ziel, das ist gut. Nur ist es deines und nicht ihres: Ob Frau Brandt sich daran gebunden fühlt, zeigt sich erst, wenn das Ziel unbequem wird.',
            },
            {
              text: 'Du übernimmst die Formulierung in den Projektauftrag: „Ziel: ein modernes Portal, das die Kunden begeistert."',
              quality: 'bad',
              feedback:
                'Diesem Ziel stimmt jeder zu, und am Ende kann niemand sagen, ob es erreicht wurde. Bei der Abnahme wird dann über Geschmack gestritten statt über ein Ergebnis.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'hill-definite-goal-f2',
          task: 'Transfer auf deinen Alltag: Nimm ein eigenes berufliches Ziel für die nächsten drei bis sechs Monate. Schreibe zuerst den Zielsatz nach Hill: Ergebnis, Datum, Gegenleistung und erster Schritt in dieser Woche. Gehe dann die vier WOOP-Schritte durch. Notiere zum Schluss, was für dieses Ziel nicht leiden darf, und wem du davon erzählst.',
          placeholder:
            'Mein Zielsatz: Bis … erreiche ich … Dafür übernehme ich ab sofort … Mein erster Schritt diese Woche: …\nW – Wunsch: …\nO – Ergebnis: …\nO – Hindernis (in mir): …\nP – Wenn …, dann …\nNicht leiden darf: …\nIch erzähle es: …',
          sampleSolution:
            'Für dein eigenes Ziel gibt es keine einzig richtige Lösung. So kann eine vollständige Antwort aussehen:\n\nMein Zielsatz: Bis 30. Juni übernehme ich im Portal-Projekt die fachliche Abstimmung mit dem Kunden für das Modul Reklamation. Dafür schreibe ich ab sofort nach jedem Fachtermin das Protokoll und schlage die nächsten Schritte vor. Mein erster Schritt diese Woche: Am Donnerstag sage ich das meiner Projektleiterin.\nW – Wunsch: Der Kunde wendet sich mit Fragen zur Reklamation direkt an mich.\nO – Ergebnis: Ich entscheide mit, statt Anforderungen nur umzusetzen, und meine Arbeit wird interessanter.\nO – Hindernis: Im Termin halte ich mich zurück, wenn meine Projektleiterin dabei ist, und warte, ob sie antwortet.\nP – Wenn eine Frage zur Reklamation kommt, dann antworte ich als Erster und sage dazu, was ich noch klären muss.\nNicht leiden darf: meine Zusagen im Entwicklungsteam. Die Reviews bleiben bei höchstens einem Tag Wartezeit.\nIch erzähle es: Deniz. Wir sprechen am ersten Montag im Monat darüber.',
          checklist: [
            'Mein Zielsatz enthält Ergebnis, Datum und Gegenleistung.',
            'Mein erster Schritt liegt in dieser Woche.',
            'Mein Hindernis beschreibt mein eigenes Verhalten.',
            'Mein Plan hat die Form „Wenn …, dann …".',
            'Ich habe notiert, was für das Ziel nicht leiden darf, und eine Person benannt.',
          ],
        },
      ],
    },
    {
      id: 'hill-mastermind',
      title: 'Die Mastermind-Gruppe: gemeinsam weiter als allein',
      theory: [
        {
          kind: 'text',
          heading: 'Drei Wochen allein, zehn Minuten am Stehtisch',
          body: 'Nina leitet seit einem halben Jahr ihr erstes Teilprojekt. Ein Key-User des Kunden, Herr Albrecht, vertagt jede Entscheidung: Im Termin stimmt er zu, zwei Tage später kommt eine E-Mail mit neuen Bedenken. Nina versucht es drei Wochen lang allein. Ihren Vorgesetzten will sie nicht fragen, weil sie fürchtet, überfordert zu wirken. Ihr Team will sie nicht fragen, weil sie es führt.\n\nAuf einer Firmenveranstaltung steht sie zufällig mit zwei anderen Projektleitern am Stehtisch und erzählt davon. Nach zehn Minuten hat sie zwei Ideen, auf die sie selbst nicht gekommen wäre. Und sie erfährt, dass einer der beiden mit demselben Kunden dasselbe erlebt hat.\n\nAuf dem Heimweg fragt sie sich, warum so ein Gespräch nur zufällig zustande kommt. Napoleon Hill hat für die geplante Fassung davon einen Namen geprägt: die Mastermind-Gruppe. Es ist der Schritt aus seinem Buch, den du am schnellsten umsetzen kannst – und der am wenigsten Glauben verlangt.',
        },
        {
          kind: 'text',
          heading: 'Hills Idee – und was daran älter ist als Hill',
          body: 'Hill beschreibt die Mastermind-Gruppe als abgestimmtes Zusammenwirken von Wissen und Einsatz zweier oder mehrerer Menschen, die im Geist der Harmonie auf ein bestimmtes Ziel hinarbeiten. Als Beispiele nennt er den Stab von rund fünfzig Männern, mit dem Andrew Carnegie sein Stahlunternehmen geführt habe, und den Kreis um Henry Ford mit Thomas Edison und Harvey Firestone.\n\nHill schreibt der Gruppe zwei Wirkungen zu. Die erste nennt er wirtschaftlich: Du bekommst Rat, Wissen und Unterstützung von Menschen, die mehr oder anderes wissen als du. Die zweite nennt er geistig: Wo zwei Köpfe zusammenkommen, entstehe eine dritte, unsichtbare Kraft, ein „dritter Geist". Die erste Wirkung ist offensichtlich und nützlich. Für die zweite gibt es keinen Beleg, und du brauchst sie nicht.\n\nDie Idee selbst ist älter. Benjamin Franklin gründete 1727 in Philadelphia den „Junto": zwölf Handwerker und Kaufleute, die sich freitagabends trafen, Fragen aus Geschäft, Politik und Wissenschaft erörterten und einander weiterhalfen. Der Kreis bestand über Jahrzehnte. In Deutschland ist eine verwandte Form als kollegiale Beratung verbreitet: Kolleginnen und Kollegen beraten einander nach einem festen Ablauf, ohne Trainer und ohne Vorgesetzte.',
        },
        {
          kind: 'circles',
          title: 'Wer berät dich? Drei Kreise',
          rings: [
            {
              label: 'Mastermind – deine feste Runde',
              items: ['3 bis 5 Personen', 'fester Rhythmus', 'eigene Fälle', 'Zusagen'],
            },
            {
              label: 'Fachleute – bei Bedarf',
              items: ['Mentorin', 'Architekt im Nachbarprojekt', 'früherer Kollege'],
            },
            {
              label: 'Umfeld – prägt nebenbei',
              items: ['dein Team', 'Fach-Community', 'Bücher und Podcasts'],
            },
          ],
          caption:
            'Die meisten Menschen haben die beiden äußeren Kreise und keinen inneren. Der innere entsteht nicht von selbst: Jemand muss einladen.',
        },
        {
          kind: 'text',
          heading: 'Was die Forschung dazu sagt',
          body: 'Einen dritten Geist hat niemand gefunden, eine messbare Wirkung von Gruppen schon. Anita Woolley und Kollegen ließen 2010 knapp 700 Menschen in kleinen Gruppen ganz unterschiedliche Aufgaben lösen. Manche Gruppen waren über alle Aufgaben hinweg besser als andere. Das hing kaum davon ab, wie intelligent das klügste Mitglied war. Es hing davon ab, wie gut die Mitglieder die Stimmung der anderen lesen konnten – und wie gleichmäßig die Redezeit verteilt war. Gruppen, in denen wenige das Gespräch beherrschten, schnitten schlechter ab.\n\nDen zweiten Befund kennst du aus der ersten Lektion: Wer seinen Fortschritt festhält und anderen berichtet, erreicht seine Ziele eher (Harkin und Kollegen, 2016). Eine Runde, die beim nächsten Treffen nachfragt, liefert genau das.\n\nAn einer Stelle ist Hills Rat riskant. Er verlangt vollkommene Harmonie. Der Psychologe Irving Janis hat 1972 beschrieben, was geschieht, wenn Gruppen Einigkeit über alles stellen: Zweifel werden nicht ausgesprochen, Warnungen überhört, und die Gruppe ist sich einer schlechten Entscheidung sehr sicher. Er nannte das Gruppendenken. Eine gute Runde ist freundlich im Ton und widerspricht in der Sache. Amy Edmondson nennt die Voraussetzung dafür psychologische Sicherheit: Jeder kann eine Frage stellen, einen Fehler zugeben oder widersprechen, ohne dafür bloßgestellt zu werden. Das ist etwas anderes als Harmonie.',
        },
        {
          kind: 'table',
          headers: ['', 'Stammtisch', 'Mastermind-Runde', 'Team-Meeting'],
          rows: [
            [
              'Zweck',
              'Kontakt halten, sich Luft machen',
              'Einander bei eigenen Zielen und Fällen voranbringen',
              'Die gemeinsame Arbeit steuern',
            ],
            [
              'Wer',
              'Wer gerade Zeit hat',
              'Feste Runde aus drei bis fünf Personen ohne Weisungsverhältnis',
              'Das Team mit seiner Leitung',
            ],
            [
              'Ablauf',
              'Offen',
              'Fester Ablauf: ein Fall, eine Frage, Beratung, Zusage',
              'Agenda nach Projektlage',
            ],
            [
              'Am Ende',
              'Ein gutes Gefühl',
              'Eine Zusage mit Termin, die beim nächsten Mal geprüft wird',
              'Aufgaben und Beschlüsse',
            ],
          ],
        },
        {
          kind: 'example',
          title: 'Die Einladung: Du willst zwei Kolleginnen für eine Runde gewinnen',
          bad: '„Wir sollten uns eigentlich mal regelmäßig austauschen. Vielleicht gehen wir demnächst zusammen Mittag essen?"',
          good: '„Ich möchte etwas ausprobieren und hätte euch beide gern dabei: alle zwei Wochen donnerstags eine Stunde, zu dritt. Jedes Mal bringt eine von uns einen Fall aus ihrem Projekt mit, die anderen beraten. Am Ende steht eine Zusage, und beim nächsten Mal fragen wir nach. Vier Termine zum Testen, dann entscheiden wir, ob wir weitermachen. Seid ihr dabei?"',
          note: 'Der erste Satz ist nett und verpflichtet zu nichts; daraus wird höchstens ein Mittagessen. Der zweite nennt Rhythmus, Dauer, Ablauf und eine Probezeit. Die Probezeit senkt die Schwelle: Niemand muss sich für immer festlegen.',
        },
        {
          kind: 'text',
          heading: 'Wen du einlädst',
          body: 'Drei bis fünf Personen sind genug. Bei mehr kommt jeder zu selten mit einem eigenen Fall an die Reihe, und die Redezeit verteilt sich schlechter.\n\nSuche Menschen auf ähnlicher Stufe, aber aus anderen Projekten oder mit anderem Hintergrund. Ähnliche Stufe, damit ihr die Lage der anderen kennt. Andere Projekte, damit niemand in den Fall verwickelt ist und ihr verschiedene Erfahrungen mitbringt.\n\nLade niemanden ein, dem du unterstellt bist oder der dir unterstellt ist. Vor der eigenen Chefin gibt kaum jemand zu, dass er nicht weiterweiß – und genau dafür ist die Runde da.\n\nAchte auf zwei Eigenschaften: Die Person hält, was sie zusagt, und sie widerspricht dir, wenn sie anderer Meinung ist. Sympathie hilft, reicht aber nicht.\n\nVereinbart im ersten Treffen drei Regeln: Was besprochen wird, bleibt in der Runde. Kundennamen und vertrauliche Details werden weggelassen oder verfremdet. Und wer nicht kommen kann, sagt ab, statt wegzubleiben.',
        },
        {
          kind: 'flow',
          title: 'Eine Stunde, ein Fall: der Ablauf',
          steps: [
            {
              label: 'Zusagen prüfen (10 Minuten)',
              text: 'Jeder sagt in zwei Sätzen, was er beim letzten Mal zugesagt und was er getan hat.',
            },
            {
              label: 'Fall schildern (10 Minuten)',
              text: 'Eine Person erzählt. Die anderen hören zu und fragen nur nach, was sie nicht verstanden haben.',
            },
            {
              label: 'Schlüsselfrage stellen (5 Minuten)',
              text: 'Die Person fasst zusammen: „Meine Frage an euch ist …" Ein Satz.',
            },
            {
              label: 'Beraten (20 Minuten)',
              text: 'Die anderen sammeln Beobachtungen und Ideen. Die Person mit dem Fall hört zu und schreibt mit.',
            },
            {
              label: 'Auswählen und zusagen (10 Minuten)',
              text: 'Die Person sagt, was sie mitnimmt, was sie bis wann tut, und wem sie es berichtet.',
            },
            {
              label: 'Abschluss (5 Minuten)',
              text: 'Wer bringt beim nächsten Mal den Fall mit? Termin bestätigen.',
            },
          ],
          caption:
            'Der Ablauf ist an die kollegiale Beratung angelehnt, wie sie unter anderem Kim-Oliver Tietze beschrieben hat. Wer den Fall einbringt und wer auf die Zeit achtet, wechselt von Treffen zu Treffen.',
        },
        {
          kind: 'example',
          title: 'Die Schlüsselfrage: Nina bringt ihren Fall ein',
          bad: '„Der Kunde ist einfach schwierig, ihr kennt das ja. Herr Albrecht macht mich wahnsinnig. Was sagt ihr dazu?"',
          good: '„Meine Frage an euch: Wie bringe ich Herrn Albrecht dazu, Entscheidungen im Termin zu treffen und danach dabei zu bleiben? Versucht habe ich schon Vorlagen vorab und ein Einzelgespräch. Beides hat nichts geändert."',
          note: 'Auf „Was sagt ihr dazu?" bekommt Nina Mitgefühl und Geschichten über andere schwierige Kunden. Die zweite Fassung nennt ein Ziel, das in ihrem Einfluss liegt, und sagt, was schon versucht wurde. So fängt die Beratung dort an, wo Nina tatsächlich steht.',
        },
        {
          kind: 'example',
          title: 'Beraten: Du hörst Ninas Fall und bist an der Reihe',
          bad: '„Das hättest du von Anfang an anders aufsetzen müssen. Ich hätte dem längst mit der Eskalation gedroht."',
          good: '„Mir ist aufgefallen: In allen drei Fällen hat er vertagt, wenn sein Bereichsleiter nicht im Raum war. Vielleicht darf er das gar nicht allein entscheiden. Eine Idee: Frag ihn vor dem nächsten Termin, wessen Zustimmung er braucht."',
          note: 'Die erste Fassung bewertet Nina und erzählt, was der Berater selbst getan hätte. Die zweite beginnt mit einer Beobachtung aus Ninas Schilderung, bietet eine Vermutung an und endet mit einer Idee, die sie annehmen oder liegen lassen kann.',
        },
        {
          kind: 'example',
          title: 'Die Zusage: Die Beratung ist vorbei, Nina fasst zusammen',
          bad: '„Danke euch, das war total hilfreich. Ich nehme da ganz viel mit."',
          good: '„Ich nehme zwei Dinge mit. Ich frage Herrn Albrecht bis Dienstag, wessen Zustimmung er für die Freigabe braucht. Und ich schicke die nächste Vorlage mit einer Empfehlung statt mit drei Optionen. In zwei Wochen sage ich euch, was passiert ist."',
          note: 'Der erste Satz ist höflich und folgenlos. Der zweite macht aus einer Stunde Beratung zwei Handlungen mit Termin, und die Runde weiß, wonach sie beim nächsten Mal fragt. Daran hängt die Wirkung: Ohne Zusage ist die Runde ein gutes Gespräch.',
        },
        {
          kind: 'text',
          heading: 'Woran Runden scheitern',
          body: 'Die meisten Runden enden nicht mit einem Streit. Sie werden weich, oder sie schlafen ein. Die folgende Übersicht zeigt sieben Arten, wie eine Runde kippt, und was du im Treffen dagegen sagen kannst. Die meisten davon wirst du früher oder später erleben – auch an dir selbst.',
        },
        {
          kind: 'ladder',
          title: 'Sieben Arten, wie eine Runde kippt',
          groups: [
            {
              label: 'Zu weich',
              tone: 'strong',
              levels: [
                {
                  label: 'Die Jammerrunde',
                  text: 'Alle erzählen, wie schwierig es ist. Niemand stellt eine Frage.',
                  detail:
                    'Im Projekt: Nach zwanzig Minuten über den Kunden hat sich niemand bewegt. Gegenmittel: die Schlüsselfrage einfordern. „Was genau willst du erreichen, und was davon liegt bei dir?"',
                  highlight: true,
                },
                {
                  label: 'Die Harmonie-Runde',
                  text: 'Jede Idee ist „spannend", niemand widerspricht.',
                  detail:
                    'Im Projekt: Eine Kollegin plant, den Kunden zu übergehen, und alle nicken. Gegenmittel: eine Runde, in der jeder ein Risiko nennen muss. „Was könnte an diesem Plan schiefgehen?"',
                },
                {
                  label: 'Zusagen ohne Nachfrage',
                  text: 'Am Ende wird etwas versprochen, beim nächsten Mal fragt niemand.',
                  detail:
                    'Im Projekt: Nach dem dritten Treffen weiß keiner mehr, was beim ersten zugesagt wurde. Gegenmittel: Jedes Treffen beginnt mit den Zusagen des letzten, und eine Person schreibt sie mit.',
                },
              ],
            },
            {
              label: 'Zu hart',
              tone: 'soft',
              levels: [
                {
                  label: 'Ratschläge als Urteil',
                  text: '„Das hättest du anders machen müssen."',
                  detail:
                    'Im Projekt: Wer einen Fall einbringt und dafür bewertet wird, bringt beim nächsten Mal einen harmloseren mit. Gegenmittel: Beiträge beginnen mit „Mir ist aufgefallen …" oder „Eine Idee wäre …".',
                },
                {
                  label: 'Der Dauerredner',
                  text: 'Eine Person füllt die Beratung mit eigenen Geschichten.',
                  detail:
                    'Im Projekt: Zwanzig Minuten Beratung, fünfzehn davon von einem. Gegenmittel: reihum beraten, zwei Minuten pro Person, dann eine zweite Runde. Gleichmäßige Redezeit ist das, was gute Gruppen auszeichnet.',
                },
              ],
            },
            {
              label: 'Zu lose',
              tone: 'muted',
              levels: [
                {
                  label: 'Kein fester Termin',
                  text: '„Wir finden schon wieder einen Termin."',
                  detail:
                    'Im Projekt: Nach dem ersten Go-live fällt ein Treffen aus, dann das zweite, dann fragt keiner mehr. Gegenmittel: Serientermin für ein halbes Jahr. Fällt einer aus, wird er nicht nachgeholt, und der nächste steht.',
                },
                {
                  label: 'Die falsche Besetzung',
                  text: 'Die Chefin sitzt dabei, oder alle kommen aus demselben Projekt.',
                  detail:
                    'Im Projekt: Vor der Vorgesetzten werden nur vorzeigbare Fälle erzählt, und im selben Projekt sind alle Partei. Gegenmittel: ähnliche Stufe, verschiedene Projekte, kein Weisungsverhältnis.',
                },
              ],
            },
          ],
          caption:
            'Die Jammerrunde ist der häufigste Anfang vom Ende: Sie fühlt sich nach Zusammenhalt an und bringt niemanden voran.',
        },
        {
          kind: 'text',
          heading: 'Wo die Runde endet',
          body: 'Die Runde ersetzt keine Eskalation. Wenn ein Projekt in Schieflage ist, gehört das zur Projektleitung oder zum Vorgesetzten, und zwar bald. In der Runde kannst du vorbereiten, wie du es sagst. Die Lektion „Schwierige Gespräche führen" im Lernpfad Kommunikation hilft dir beim Wortlaut.\n\nSie ist kein Ort für vertrauliche Kundendaten. Für eine gute Beratung reicht fast immer die Struktur des Falls: Wer will was, wer entscheidet, was wurde versucht. Namen, Vertragsdetails und Zahlen lässt du weg.\n\nSie ist keine Therapie. Wenn jemand über Wochen erschöpft wirkt oder ein Fall vor allem von einer persönlichen Krise handelt, sagt ihm die Runde, dass sie das sieht, und empfiehlt andere Hilfe.\n\nUnd sie darf enden. Ein fester Prüftermin nach einem halben Jahr – machen wir weiter, ändern wir etwas, hören wir auf? – ist besser als eine Runde, die niemand mehr will und niemand absagt.',
        },
        {
          kind: 'phrases',
          title: 'Sätze zum Mitnehmen',
          items: [
            {
              situation: 'Du lädst zu einer Runde ein',
              phrase:
                'Alle zwei Wochen eine Stunde, zu dritt, jedes Mal ein Fall. Vier Termine zum Testen. Bist du dabei?',
            },
            {
              situation: 'Du bringst einen Fall ein',
              phrase: 'Meine Frage an euch ist: … Versucht habe ich schon …',
            },
            {
              situation: 'Du berätst und willst nicht urteilen',
              phrase: 'Mir ist aufgefallen, dass … Eine Idee wäre …',
            },
            {
              situation: 'Die Runde gleitet ins Klagen ab',
              phrase: 'Was genau willst du erreichen – und was davon liegt bei dir?',
            },
            {
              situation: 'Alle stimmen einem Plan zu',
              phrase: 'Bevor wir weitergehen: Was könnte daran schiefgehen? Jeder ein Punkt.',
            },
            {
              situation: 'Die Beratung ist vorbei',
              phrase: 'Was nimmst du mit, und was tust du bis wann?',
            },
            {
              situation: 'Das Treffen beginnt',
              phrase: 'Was hast du letztes Mal zugesagt, und was ist daraus geworden?',
            },
          ],
        },
        {
          kind: 'keypoints',
          title: 'Das Wichtigste in Kürze',
          points: [
            'Eine Mastermind-Gruppe ist eine feste Runde aus drei bis fünf Personen, die einander bei eigenen Zielen und Fällen voranbringt. Die Idee ist älter als Hill (Franklins Junto, 1727).',
            'Hills „dritter Geist" ist nicht belegt. Belegt ist, dass Gruppen besser arbeiten, wenn die Redezeit gleichmäßig verteilt ist, und dass Berichten an andere beim Erreichen von Zielen hilft.',
            'Harmonie ist kein Ziel: Eine gute Runde ist freundlich im Ton und widerspricht in der Sache.',
            'Lade Menschen auf ähnlicher Stufe aus anderen Projekten ein, ohne Weisungsverhältnis.',
            'Der Ablauf: Zusagen prüfen, Fall schildern, Schlüsselfrage, Beratung, Zusage mit Termin.',
            'Ohne Zusage und Nachfrage bleibt die Runde ein gutes Gespräch.',
          ],
        },
      ],
      exercises: [
        {
          kind: 'quiz',
          id: 'hill-mastermind-q1',
          question: 'Hill schreibt der Mastermind-Gruppe zwei Wirkungen zu. Welche davon trägt?',
          options: [
            {
              text: 'Die wirtschaftliche: Rat, Wissen und Unterstützung von Menschen, die anderes wissen als du.',
              correct: true,
              explanation:
                'Richtig. Dieser Teil ist offensichtlich und nützlich. Die Forschung ergänzt einen zweiten Mechanismus: Wer anderen über seinen Fortschritt berichtet, bleibt eher dran.',
            },
            {
              text: 'Die geistige: Aus zwei Köpfen entsteht ein unsichtbarer dritter Geist.',
              correct: false,
              explanation:
                'Dafür gibt es keinen Beleg. Gruppen kommen auf anderes als Einzelne, weil sie miteinander sprechen.',
            },
            {
              text: 'Keine von beiden: Die Gruppe wirkt nur, wenn ein Trainer sie leitet.',
              correct: false,
              explanation:
                'Kollegiale Beratung funktioniert gerade ohne Trainer und ohne Vorgesetzte. Es braucht einen festen Ablauf, keine Leitung von außen.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'hill-mastermind-q2',
          question:
            'Wovon hing in der Studie von Woolley und Kollegen (2010) ab, wie gut eine Gruppe Aufgaben löste?',
          options: [
            {
              text: 'Davon, wie gleichmäßig die Redezeit verteilt war und wie gut die Mitglieder einander lesen konnten.',
              correct: true,
              explanation:
                'Genau. Gruppen, in denen wenige das Gespräch beherrschten, schnitten schlechter ab. Deshalb lohnt es sich, in der Beratung reihum zu gehen.',
            },
            {
              text: 'Fast ausschließlich davon, wie intelligent das klügste Mitglied war.',
              correct: false,
              explanation:
                'Das war gerade nicht der Fall. Die Intelligenz Einzelner sagte die Leistung der Gruppe kaum vorher.',
            },
            {
              text: 'Davon, wie gut sich die Mitglieder privat verstanden.',
              correct: false,
              explanation:
                'Sympathie wurde nicht als entscheidender Faktor gefunden. Es kam auf die Art des Gesprächs an.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'hill-mastermind-q3',
          question: 'Hill verlangt für die Gruppe vollkommene Harmonie. Was ist daran riskant?',
          options: [
            {
              text: 'Wenn Einigkeit über allem steht, werden Zweifel nicht ausgesprochen – die Gruppe wird sich schlechter Entscheidungen sicher.',
              correct: true,
              explanation:
                'Richtig. Irving Janis nannte das Gruppendenken. Was eine Runde braucht, ist Sicherheit, widersprechen zu können, und das ist etwas anderes als Harmonie.',
            },
            {
              text: 'Nichts. Je harmonischer die Runde, desto besser der Rat.',
              correct: false,
              explanation:
                'Eine Runde, in der jede Idee „spannend" ist, liefert Bestätigung, aber keine Beratung.',
            },
            {
              text: 'Harmonie macht die Treffen zu kurz, weil es nichts zu besprechen gibt.',
              correct: false,
              explanation:
                'Die Dauer ist nicht das Problem. Das Problem ist, dass Bedenken ungesagt bleiben.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'hill-mastermind-q4',
          question: 'Wen lädst du in deine Runde ein?',
          options: [
            {
              text: 'Drei bis fünf Personen auf ähnlicher Stufe aus anderen Projekten, die Zusagen halten und dir widersprechen.',
              correct: true,
              explanation:
                'Genau. Ähnliche Stufe, damit ihr die Lage der anderen kennt; andere Projekte, damit niemand Partei ist; kein Weisungsverhältnis, damit jeder offen reden kann.',
            },
            {
              text: 'Deine Vorgesetzte und zwei Kollegen aus deinem Team, weil sie dein Projekt am besten kennen.',
              correct: false,
              explanation:
                'Vor der eigenen Vorgesetzten gibt kaum jemand zu, dass er nicht weiterweiß, und Kollegen aus demselben Projekt sind Teil des Falls.',
            },
            {
              text: 'Die acht Kolleginnen und Kollegen, mit denen du dich am besten verstehst.',
              correct: false,
              explanation:
                'Acht sind zu viele: Jeder kommt zu selten mit einem eigenen Fall dran. Und Sympathie allein sorgt eher für Zustimmung als für Beratung.',
            },
          ],
        },
        {
          kind: 'scenario',
          id: 'hill-mastermind-s1',
          situation:
            'Eure Runde trifft sich zum fünften Mal. Tobias bringt den Fall ein. Seit fünfzehn Minuten erzählt er, wie unfähig sein Projektleiter ist. Die beiden anderen steuern eigene Geschichten über schlechte Projektleiter bei. Es wird gelacht. Du achtest heute auf die Zeit.',
          choices: [
            {
              text: 'Du sagst: „Ich halte kurz an, wir sind bei Minute fünfzehn. Tobias, was genau willst du erreichen – und was davon liegt bei dir? Sag uns deine Frage in einem Satz, dann beraten wir reihum."',
              quality: 'best',
              feedback:
                'Du nutzt deine Rolle, ohne Tobias bloßzustellen, und führst die Runde zum Ablauf zurück. Die Frage nach dem eigenen Anteil macht aus der Klage einen Fall, zu dem die anderen etwas beitragen können.',
            },
            {
              text: 'Du lässt es laufen. Tobias braucht heute offenbar vor allem ein offenes Ohr, und die Stimmung ist gut.',
              quality: 'ok',
              feedback:
                'Einmal ist das kein Schaden, und manchmal ist Luftablassen nötig. Wenn es die Regel wird, habt ihr einen Stammtisch – und Tobias geht ohne einen Schritt nach Hause.',
            },
            {
              text: 'Du sagst: „Ehrlich gesagt klingt das, als wärst du selbst das Problem. Hast du mal überlegt, wie du auf ihn wirkst?"',
              quality: 'bad',
              feedback:
                'Vielleicht ist an der Vermutung etwas dran, aber so ist sie ein Urteil vor Publikum. Tobias wird sich verteidigen und beim nächsten Mal einen harmloseren Fall mitbringen.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'hill-mastermind-f1',
          task: 'Mache aus einer Klage eine Schlüsselfrage. Eine Kollegin schildert in der Runde:\n\n„Bei uns im Projekt läuft gerade alles durcheinander. Der Product Owner ändert jede Woche die Prioritäten, das Team ist genervt, und ich sitze dazwischen. Letzte Woche haben wir drei Tage an etwas gearbeitet, das dann gestrichen wurde. Ich habe ihm das schon zweimal gesagt, aber es ändert sich nichts. Ich weiß echt nicht mehr, was ich machen soll."\n\nFormuliere (1) eine Schlüsselfrage, die sie stellen könnte – ein Satz, mit einem Ziel, das in ihrem Einfluss liegt – und (2) zwei Beiträge, die du als Berater geben würdest: eine Beobachtung und eine Idee.',
          placeholder:
            'Schlüsselfrage: „Meine Frage an euch ist: …"\nBeobachtung: „Mir ist aufgefallen, dass …"\nIdee: „Eine Idee wäre …"',
          sampleSolution:
            'Schlüsselfrage: „Meine Frage an euch ist: Wie erreiche ich, dass Prioritäten während eines laufenden Sprints nur noch in Ausnahmefällen geändert werden?"\n\nBeobachtung: „Mir ist aufgefallen, dass du es ihm zweimal gesagt hast, aber nicht erzählt hast, was es gekostet hat. Die drei gestrichenen Tage hast du uns genannt – ihm auch?"\n\nIdee: „Eine Idee wäre, ihm nicht die Änderung vorzuwerfen, sondern einen Preis zu nennen: Jede Änderung im Sprint kostet im Schnitt so viele Tage. Und ihm einen festen Zeitpunkt pro Woche anzubieten, an dem er Prioritäten ändern kann."\n\nAndere Fragen sind möglich. Entscheidend ist, dass die Schlüsselfrage ein Ergebnis nennt, auf das die Kollegin Einfluss hat – nicht „Wie ändere ich den Product Owner?".',
          checklist: [
            'Meine Schlüsselfrage ist ein Satz und nennt ein Ziel, das im Einfluss der Kollegin liegt.',
            'Meine Beobachtung bezieht sich auf etwas, das sie tatsächlich gesagt oder ausgelassen hat.',
            'Meine Idee ist ein Angebot, kein Urteil über ihr bisheriges Vorgehen.',
            'Ich habe nicht erzählt, was ich selbst an ihrer Stelle getan hätte.',
          ],
        },
        {
          kind: 'scenario',
          id: 'hill-mastermind-s2',
          situation:
            'Du steckst bei einem Kunden fest: Der Einkaufsleiter verlangt Nachlässe, die dein Angebot unwirtschaftlich machen, und droht mit einem Wettbewerber. Übermorgen trifft sich deine Runde, und du bist mit dem Fall an der Reihe. Zum Fall gehören der Name des Kunden, das Auftragsvolumen und die Kalkulation. Einer aus der Runde arbeitet in einem Bereich, der denselben Kunden betreut.',
          choices: [
            {
              text: 'Du bringst den Fall ohne Kundennamen und ohne Zahlen ein: „Ein Einkaufsleiter verlangt einen Nachlass, bei dem sich der Auftrag nicht mehr rechnet, und droht mit dem Wettbewerb. Meine Frage: Wie halte ich den Preis, ohne das Gespräch abzubrechen?"',
              quality: 'best',
              feedback:
                'Für die Beratung reicht die Struktur des Falls: wer will was, womit wird gedroht, was ist dein Ziel. Du bekommst Rat und hältst die Vertraulichkeit ein. Die Lektionen zur Verhandlung in dieser App liefern der Runde dazu Stoff.',
            },
            {
              text: 'Du bringst den Fall nicht ein, weil er zu heikel ist, und nimmst stattdessen ein kleineres Thema.',
              quality: 'ok',
              feedback:
                'Vertraulich ist das einwandfrei. Du verzichtest aber auf Rat genau dort, wo du ihn am meisten brauchst – obwohl sich der Fall mit wenig Aufwand verfremden ließe.',
            },
            {
              text: 'Du schilderst den Fall mit Kundennamen, Auftragsvolumen und Kalkulation, damit die anderen sich ein genaues Bild machen können. Die Runde ist ja vertraulich.',
              quality: 'bad',
              feedback:
                'Die Vertraulichkeit der Runde entbindet dich nicht von der gegenüber dem Kunden und deinem Arbeitgeber. Preise und Kalkulation gehören nicht in einen Kreis, in dem jemand denselben Kunden betreut – und für die Beratung sind sie nicht nötig.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'hill-mastermind-f2',
          task: 'Transfer auf deinen Alltag: Entwirf deine eigene Runde. Nenne zwei bis vier Personen, die du einladen würdest, und begründe jede Wahl in einem Satz. Lege Rhythmus und Dauer fest. Schreibe die Einladung so, wie du sie abschicken würdest. Notiere zum Schluss den Fall, den du selbst als ersten einbringen würdest, als Schlüsselfrage.',
          placeholder:
            'Person 1: … – weil …\nPerson 2: … – weil …\nRhythmus und Dauer: …\nMeine Einladung: „…"\nMein erster Fall als Schlüsselfrage: „Meine Frage an euch ist: …"',
          sampleSolution:
            'Für deine eigene Runde gibt es keine einzig richtige Lösung. So kann eine vollständige Antwort aussehen:\n\nPerson 1: Carla aus dem Nachbarprojekt – weil sie seit einem Jahr Teilprojekte leitet und sagt, was sie denkt.\nPerson 2: David aus dem Vertrieb – weil er Kunden aus einer anderen Richtung kennt und seine Zusagen hält.\nPerson 3: Lena aus dem Team Integration – weil sie technisch tiefer ist als ich und gute Fragen stellt.\nRhythmus und Dauer: alle zwei Wochen donnerstags von 16 bis 17 Uhr, zunächst vier Termine.\nMeine Einladung: „Ich möchte etwas ausprobieren und hätte dich gern dabei: zu viert, alle zwei Wochen eine Stunde. Jedes Mal bringt einer einen Fall aus seinem Projekt mit, die anderen beraten, am Ende steht eine Zusage. Was besprochen wird, bleibt bei uns. Vier Termine zum Testen, dann entscheiden wir gemeinsam. Bist du dabei? Erster Termin wäre Donnerstag in zwei Wochen."\nMein erster Fall als Schlüsselfrage: „Meine Frage an euch ist: Wie sage ich meinem Projektleiter, dass ich mit der Schätzung für das Release nicht einverstanden bin, ohne dass es wie ein Angriff wirkt?"',
          checklist: [
            'Ich habe zwei bis vier Personen benannt, keine davon ist mir vorgesetzt oder unterstellt.',
            'Zu jeder Person steht ein Grund, der über Sympathie hinausgeht.',
            'Meine Einladung nennt Rhythmus, Dauer, Ablauf und eine Probezeit.',
            'Mein erster Fall steht als Schlüsselfrage in einem Satz da.',
          ],
        },
      ],
    },
    {
      id: 'hill-persistence',
      title: 'Beharrlichkeit: dranbleiben, ohne dich zu verrennen',
      theory: [
        {
          kind: 'text',
          heading: 'Zu früh aufgehört, zu spät aufgehört',
          body: 'Jan ist Berater bei einem Kunden, der jedes Release von Hand testet. Im Lenkungsausschuss schlägt er vor, die Tests zu automatisieren. Die Antwort: „Dafür haben wir dieses Jahr kein Budget." Jan spricht das Thema nie wieder an. „Die wollen das nicht", sagt er im Team. Ein Jahr später führt ein anderes Beratungshaus beim selben Kunden genau das ein.\n\nCarla leitet im selben Unternehmen die Entwicklung eines eigenen Frameworks für Formulare. Nach anderthalb Jahren kämpft das Team bei jedem neuen Formular mit Fehlern, und ein Standardprodukt kann inzwischen mehr. Wenn jemand das anspricht, sagt Carla: „Wir haben da so viel reingesteckt. Jetzt ziehen wir es auch durch."\n\nJan hat zu früh aufgehört, Carla zu spät. Beide verwechseln das Ziel mit dem Weg. Jan gibt mit dem ersten Weg auch das Ziel auf. Carla hält am Weg fest, obwohl er nicht mehr zum Ziel führt. Napoleon Hill hat der Beharrlichkeit ein eigenes Kapitel gewidmet. Es hilft Jan – und es fehlt ihm, was Carla bräuchte.',
        },
        {
          kind: 'text',
          heading: 'Was Hill unter Beharrlichkeit versteht',
          body: 'Für Hill ist Ausdauer das, was aus einem Verlangen ein Ergebnis macht. Die meisten Menschen, schreibt er, geben beim ersten Widerstand auf. Er hält Ausdauer nicht für eine angeborene Eigenschaft, sondern für eine Gewohnheit, die sich aufbauen lässt, und nennt vier Bedingungen: ein bestimmtes Ziel, das du wirklich willst. Ein Plan, an dem du fortlaufend arbeitest. Ein Kopf, der sich von entmutigenden Stimmen nicht abbringen lässt. Und ein Bündnis mit Menschen, die dich ermutigen, bei Ziel und Plan zu bleiben.\n\nAm bekanntesten ist eine Geschichte vom Anfang des Buchs. Ein Mann gräbt in Colorado nach Gold, die Ader versiegt, er gibt auf und verkauft sein Gerät an einen Schrotthändler. Der holt einen Bergbauingenieur, lässt weitergraben und stößt drei Fuß weiter auf die Ader. Die Geschichte lässt sich nicht überprüfen. Sie ist eine Anekdote, und so solltest du sie behandeln.\n\nBrauchbar ist eine andere Stelle. Hill unterscheidet zwischen einer vorübergehenden Niederlage und dem Scheitern. Scheitert ein Plan, dann war der Plan nicht tragfähig – ersetze ihn durch einen neuen und gehe weiter auf dasselbe Ziel zu. Das ist der Satz, der Jan gefehlt hat: Abgelehnt wurde das Budget für dieses Jahr, nicht die Testautomatisierung.',
        },
        {
          kind: 'ladder',
          title: 'Woran Ausdauer scheitert: aus Hills Inventar',
          groups: [
            {
              label: 'Unklar, was du willst',
              tone: 'strong',
              levels: [
                {
                  label: 'Kein klar benanntes Ziel',
                  text: 'Du weißt nicht genau, was du erreichen willst.',
                  detail:
                    'Im Projekt: „Die Qualität muss besser werden" trägt durch keinen Rückschlag, weil niemand sagen kann, wann es geschafft wäre. „Kein Release mehr mit einem Fehler der höchsten Stufe" schon.',
                },
                {
                  label: 'Wünschen statt Wollen',
                  text: 'Du hättest es gern, bist aber nicht bereit, etwas dafür zu geben.',
                  detail:
                    'Im Projekt: Du möchtest, dass der Kunde Tests automatisiert, hast aber selbst noch keinen einzigen automatisiert. Der erste Rückschlag beendet, wofür du nichts eingesetzt hast.',
                },
                {
                  label: 'Kein schriftlicher Plan',
                  text: 'Der Plan existiert nur im Kopf und lässt sich nicht prüfen.',
                  detail:
                    'Im Projekt: Nach einer Absage weißt du nicht, welcher Teil des Vorhabens gescheitert ist. Mit drei aufgeschriebenen Schritten siehst du, dass nur der zweite blockiert ist.',
                },
              ],
            },
            {
              label: 'Ausweichen',
              tone: 'soft',
              levels: [
                {
                  label: 'Aufschieben',
                  text: 'Mit oder ohne Grund, meist mit einer guten Erklärung.',
                  detail:
                    'Im Projekt: Der zweite Anlauf beim Kunden wartet auf „einen besseren Moment". Die Lektion zur 72-Stunden-Regel zeigt, wie aus dem Vorsatz ein Termin wird.',
                },
                {
                  label: 'Entscheidungen weiterreichen',
                  text: 'Du stellst dich einer Frage nicht und gibst sie weiter.',
                  detail:
                    'Im Projekt: „Das muss der Kunde entscheiden" – ohne Vorlage, ohne Empfehlung, ohne Datum. Das Vorhaben liegt dann bei jemandem, dem es weniger wichtig ist als dir.',
                },
                {
                  label: 'Erklärungen statt Pläne',
                  text: 'Du kannst gut begründen, warum es nicht ging.',
                  detail:
                    'Im Projekt: Im Statusbericht stehen drei Gründe für den Verzug und kein Vorschlag. Dreh den Satz um: Was müsste gegeben sein, damit es geht?',
                },
                {
                  label: 'Schuld bei anderen',
                  text: 'Ungünstige Umstände gelten als unvermeidlich.',
                  detail:
                    'Im Projekt: „Die wollen das nicht." Damit gibst du mit der Schuld auch den Einfluss ab. Siehe die Lektion „Einflussbereich statt Opferhaltung" im Lernpfad Kommunikation.',
                  highlight: true,
                },
              ],
            },
            {
              label: 'Zu früh loslassen',
              tone: 'strong',
              levels: [
                {
                  label: 'Beim ersten Rückschlag aufhören',
                  text: 'Eine Absage genügt, und das Thema ist erledigt.',
                  detail:
                    'Im Projekt: Frage nach einer Absage, was genau abgelehnt wurde: das Ziel, dieser Weg, dieser Zeitpunkt oder dieser Preis? Meist ist es einer der letzten drei.',
                },
                {
                  label: 'Angst vor Kritik',
                  text: 'Du lässt es, weil andere es für übertrieben halten könnten.',
                  detail:
                    'Im Projekt: Du bringst den Vorschlag kein zweites Mal ein, um nicht als lästig zu gelten. Wer einen neuen Beleg mitbringt, ist nicht lästig. Lästig ist dieselbe Folie noch einmal.',
                },
                {
                  label: 'Abkürzungen suchen',
                  text: 'Du willst das Ergebnis, ohne den Gegenwert zu liefern.',
                  detail:
                    'Im Projekt: Du hoffst auf einen Beschluss von oben, statt Kollegen einzeln zu überzeugen. Beschlüsse ohne Überzeugung halten bis zur ersten Schwierigkeit.',
                },
              ],
            },
          ],
          caption:
            'Zehn der sechzehn Punkte aus Hills Liste, sinngemäß wiedergegeben. Die drei Gruppen und die Sätze „Im Projekt" stammen von dieser App. Hill hat die Liste als Selbstprüfung gedacht: Sie gilt dir, nicht deinen Kollegen.',
        },
        {
          kind: 'example',
          title: 'Nach der Absage im Lenkungsausschuss: Was Jan sich sagt',
          bad: 'Selbstgespräch: „Die wollen das nicht. Ich habe es angesprochen, mehr kann ich nicht tun."',
          good: 'Selbstgespräch: „Abgelehnt wurde das Budget für dieses Jahr, nicht das Thema. Plan B: Ich automatisiere im eigenen Team die fünf Tests, die am häufigsten brechen, und messe, wie viel Zeit das pro Release spart. Und ich frage Frau Kaiser, welches Problem die Automatisierung für sie lösen müsste, damit sie Budget bekommt."',
          note: 'Die erste Fassung macht aus einer Absage ein Urteil über den Kunden und endet ohne Schritt. Die zweite trennt Ziel und Weg, wie Hill es verlangt, und beschafft, was beim ersten Versuch fehlte: Zahlen und den Blick der Entscheiderin.',
        },
        {
          kind: 'text',
          heading: 'Was die Forschung sagt',
          body: 'Die Psychologin Angela Duckworth hat Hills Thema unter dem Namen Grit bekannt gemacht: Ausdauer und Leidenschaft für langfristige Ziele. In ihren Studien ab 2007 sagte Grit unter anderem vorher, wer die harte Grundausbildung an der Militärakademie West Point durchhielt.\n\nSpätere Forschung hat das Bild zurechtgerückt. Eine Metaanalyse von Marcus Credé und Kollegen (2017) fand: Grit hängt nur mäßig mit Leistung zusammen und unterscheidet sich kaum von Gewissenhaftigkeit, einer lange bekannten Persönlichkeitseigenschaft. Von den beiden Bestandteilen trägt vor allem die Ausdauer bei Anstrengung, weniger das Festhalten an immer demselben Interesse. Ausdauer hilft also – als einer von mehreren Faktoren, nicht als Geheimnis des Erfolgs.\n\nGenauso gut belegt ist die Gegenseite. Carsten Wrosch und Kollegen zeigten 2003: Menschen, die sich von unerreichbaren Zielen lösen und sich neuen zuwenden können, geht es besser als jenen, die festhalten. Und seit den Arbeiten von Barry Staw (1976) sowie Hal Arkes und Catherine Blumer (1985) ist bekannt, was das Loslassen so schwer macht: Je mehr Menschen in ein Vorhaben gesteckt haben, desto eher investieren sie weiter, auch wenn die Aussichten schlecht sind. Was bereits ausgegeben ist, nennt man versunkene Kosten. Sie kommen nicht zurück, gleichgültig, wie du dich entscheidest – und trotzdem bestimmen sie die Entscheidung.\n\nHills Kapitel kennt nur die eine Hälfte. Die Geschichte vom Gold sagt: Die Ader liegt immer drei Fuß weiter. Das lässt sich nie widerlegen, denn wer aufhört, erfährt es nicht. Mit diesem Argument hätte Carla ihr Framework noch zehn Jahre weitergebaut.',
        },
        {
          kind: 'matrix',
          title: 'Dranbleiben, Plan wechseln oder loslassen?',
          xAxis: { label: 'Der Weg', low: 'trägt nicht', high: 'trägt' },
          yAxis: { label: 'Wert des Ziels heute', low: 'gering', high: 'hoch' },
          cells: {
            topLeft: {
              label: 'Plan wechseln',
              text: 'Das Ziel lohnt sich, aber dieser Weg führt nicht hin. Hills Fall: neuer Plan, gleiches Ziel. Was fehlte beim ersten Versuch – Zahlen, Verbündete, der richtige Zeitpunkt?',
              highlight: true,
            },
            topRight: {
              label: 'Dranbleiben',
              text: 'Das Ziel lohnt sich, und es gibt Belege, dass du vorankommst – auch wenn es langsam geht. Hier ist Ausdauer richtig. Nächsten Prüftermin setzen.',
            },
            bottomLeft: {
              label: 'Loslassen',
              text: 'Das Ziel ist heute wenig wert, und der Weg trägt nicht. Beenden, laut aussprechen, festhalten, was ihr gelernt habt, und die Kraft einem neuen Ziel geben.',
            },
            bottomRight: {
              label: 'Aufwand begrenzen',
              text: 'Es läuft, bringt aber wenig. Nicht ausbauen, sondern klein halten – oder fragen, ob sich das Ziel so fassen lässt, dass es sich wieder lohnt.',
            },
          },
          caption:
            'Bewerte den Wert des Ziels so, als würdest du heute neu anfangen. Was du bisher investiert hast, gehört in keine der beiden Achsen.',
        },
        {
          kind: 'example',
          title: 'Teamrunde: Das eigene Framework macht seit Monaten Probleme',
          bad: '„Wir haben anderthalb Jahre da reingesteckt. Das werfen wir jetzt nicht weg. Wir ziehen das durch."',
          good: '„Was wir investiert haben, bekommen wir so oder so nicht zurück. Die Frage ist: Würden wir heute, mit dem, was wir wissen, noch einmal damit anfangen? Ich schlage vor, wir vergleichen bis Monatsende zwei Dinge: sechs weitere Monate Eigenbau und die Umstellung auf das Standardprodukt. Dann entscheiden wir."',
          note: 'Die erste Fassung begründet die Zukunft mit der Vergangenheit; das ist die Falle der versunkenen Kosten. Die zweite stellt die Frage, die dagegen hilft, und macht aus einem Bauchgefühl einen Vergleich mit Termin. Das Ziel – verlässliche Formulare – bleibt; zur Wahl steht der Weg.',
        },
        {
          kind: 'example',
          title: 'Ein Kollege zweifelt an deinem Vorhaben',
          bad: '„Ich lasse mir das nicht schlechtreden. Wer nicht an die Sache glaubt, soll sich raushalten."',
          good: '„Was genau lässt dich zweifeln? … Das mit den Lizenzkosten prüfe ich bis Freitag, das hatte ich nicht gerechnet. Dass es hier noch nie funktioniert hat, nehme ich als Stimmung, nicht als Argument."',
          note: 'Hill rät, den Kopf gegen entmutigende Stimmen zu verschließen. Wörtlich genommen sperrt das auch die Einwände aus, die dich vor einem Fehler bewahren. Die zweite Fassung trennt: Ein Einwand mit Inhalt wird geprüft, bloße Entmutigung nicht.',
        },
        {
          kind: 'text',
          heading: 'Das Abbruchkriterium: vorher festlegen, wann Schluss ist',
          body: 'Mitten in einem Vorhaben bist du der schlechteste Richter darüber, ob es weitergehen soll. Du hast investiert, du hast es anderen angekündigt, und Aufhören fühlt sich wie ein Eingeständnis an. Die verlässlichste Hilfe ist deshalb eine Entscheidung, die du triffst, bevor du anfängst: Woran würde ich erkennen, dass es nicht trägt? Und wann sehe ich nach?\n\nEin Abbruchkriterium besteht aus einer Messgröße, einem Wert und einem Datum. „Wenn nach drei Monaten weniger als zwanzig Nutzer pro Woche mit dem Piloten arbeiten, beenden wir ihn." Der Satz wirkt nicht mutlos. Er zeigt dem Kunden, dass du mit seinem Geld sorgfältig umgehst, und er macht es am Prüftermin leicht, eine Entscheidung zu treffen, die sonst niemand aussprechen will.\n\nDas Kriterium gilt dem Weg. Ist es erreicht, prüfst du mit der Matrix: Lohnt das Ziel noch? Dann kommt ein neuer Plan. Lohnt es nicht mehr, endet das Vorhaben – und zwar ausdrücklich. Ein Projekt, das niemand beendet und niemand betreibt, bindet weiter Aufmerksamkeit und ein schlechtes Gewissen.',
        },
        {
          kind: 'example',
          title: 'Vor dem Start eines Piloten beim Kunden',
          bad: '„Wir probieren das jetzt einfach mal aus und schauen dann, wie es läuft."',
          good: '„Wir geben dem Piloten drei Monate. Erfolg heißt: Mindestens zwanzig Sachbearbeiter nutzen ihn jede Woche. Liegen wir am 30. September darunter, beenden wir ihn und halten fest, woran es lag. Den Termin trage ich heute für uns beide ein."',
          note: 'Nach „schauen, wie es läuft" findet sich in drei Monaten für jedes Ergebnis eine Begründung, weiterzumachen. Die zweite Fassung legt Messgröße, Wert und Datum fest, solange noch niemand etwas zu verteidigen hat.',
        },
        {
          kind: 'flow',
          title: 'Nach einem Rückschlag: fünf Schritte',
          steps: [
            {
              label: 'Benennen, was gescheitert ist',
              text: 'Das Ziel, dieser Weg, dieser Zeitpunkt oder dieser Preis?',
            },
            {
              label: 'Das Ziel neu bewerten',
              text: 'Würde ich heute, mit dem, was ich weiß, noch einmal damit anfangen?',
            },
            {
              label: 'Ursache suchen, die sich ändern lässt',
              text: 'Was fehlte: Zahlen, ein Verbündeter, die Sicht der Entscheiderin?',
            },
            {
              label: 'Neuen Plan festlegen – oder beenden',
              text: 'Plan B mit einem ersten Schritt in dieser Woche. Oder ein ausdrückliches Ende.',
            },
            {
              label: 'Prüftermin und Abbruchkriterium setzen',
              text: 'Messgröße, Wert, Datum. In den Kalender, bevor du weitermachst.',
            },
          ],
          caption:
            'Die ersten beiden Schritte trennen Ziel und Weg. Erst danach lohnt sich die Frage, wie es weitergeht.',
        },
        {
          kind: 'table',
          headers: ['Lage', 'Beharrlich', 'Verrannt'],
          rows: [
            [
              'Dein Vorschlag wurde abgelehnt',
              'Du fragst nach dem Grund und kommst mit einem neuen Beleg wieder.',
              'Du zeigst dieselben Folien ein drittes Mal, nur lauter.',
            ],
            [
              'Ein Vorhaben kommt nicht voran',
              'Du änderst den Weg und prüfst nach einer festen Frist.',
              'Du erhöhst den Einsatz auf demselben Weg und verschiebst die Prüfung.',
            ],
            [
              'Jemand äußert Zweifel',
              'Du prüfst den Inhalt des Einwands und sagst, was du damit machst.',
              'Du ordnest den Zweifler den Entmutigern zu und hörst nicht mehr hin.',
            ],
            [
              'Viel ist schon investiert',
              'Du fragst, ob du heute neu damit anfangen würdest.',
              'Du begründest das Weitermachen mit dem, was es schon gekostet hat.',
            ],
            [
              'Die Kraft lässt nach',
              'Du verkleinerst den nächsten Schritt und holst dir Verbündete.',
              'Du arbeitest Abende und Wochenenden durch und nennst es Ausdauer.',
            ],
          ],
        },
        {
          kind: 'text',
          heading: 'Wo Beharrlichkeit endet',
          body: 'Beharrlichkeit heißt nicht Wiederholung. Wer nach einer Absage unverändert noch einmal dasselbe vorträgt, zeigt keine Ausdauer, sondern dass er die Absage nicht verstanden hat. Jeder neue Anlauf braucht etwas Neues: eine Zahl, einen Fürsprecher, einen kleineren Umfang.\n\nBeharrlichkeit heißt auch nicht Dauerüberlastung. Wer ein Ziel über Monate verfolgt, braucht dafür Kraft über Monate. Die Lektion „Grenzen setzen" im Lernpfad Kommunikation gehört deshalb zu diesem Thema.\n\nUnd sie gilt nicht jedem Ziel. Ein Ziel, das du dir vor zwei Jahren gesetzt hast, stammt von jemandem, der weniger wusste als du heute. Es loszulassen, ist keine Niederlage. Wroschs Forschung zeigt aber, worauf es dabei ankommt: Löse dich und wende dich etwas Neuem zu. Wer nur loslässt, behält die Leere.\n\nZum Schluss eine Verbindung zur vorigen Lektion: Hills vierte Bedingung für Ausdauer ist ein Bündnis mit anderen. Deine Runde ist der beste Ort für die Frage, die du dir allein nicht ehrlich beantwortest: Bleibe ich hier dran, weil es sich lohnt – oder weil ich schon so viel hineingesteckt habe?',
        },
        {
          kind: 'phrases',
          title: 'Sätze zum Mitnehmen',
          items: [
            {
              situation: 'Du hast eine Absage bekommen (Selbstgespräch)',
              phrase:
                'Was genau wurde abgelehnt – das Ziel, der Weg, der Zeitpunkt oder der Preis?',
            },
            {
              situation: 'Du willst nach einer Absage nachfragen',
              phrase: 'Welches Problem müsste der Vorschlag für Sie lösen, damit er infrage kommt?',
            },
            {
              situation: 'Du bringst ein Thema zum zweiten Mal ein',
              phrase:
                'Ich komme darauf zurück, weil ich inzwischen Zahlen habe, die im März fehlten.',
            },
            {
              situation: 'Das Team hält an etwas fest, weil es schon viel gekostet hat',
              phrase: 'Würden wir heute, mit dem, was wir wissen, noch einmal damit anfangen?',
            },
            {
              situation: 'Ein Vorhaben startet',
              phrase: 'Woran würden wir erkennen, dass es nicht trägt – und wann sehen wir nach?',
            },
            {
              situation: 'Jemand zweifelt an deinem Vorhaben',
              phrase: 'Was genau lässt dich zweifeln? Ich möchte den Einwand prüfen.',
            },
            {
              situation: 'Ein Vorhaben soll enden',
              phrase:
                'Wir beenden das zum Monatsende. Das haben wir gelernt, und dorthin geht die Zeit jetzt.',
            },
          ],
        },
        {
          kind: 'keypoints',
          title: 'Das Wichtigste in Kürze',
          points: [
            'Hill hält Ausdauer für eine Gewohnheit, die sich aufbauen lässt: mit einem klaren Ziel, einem Plan, Schutz vor Entmutigung und Verbündeten.',
            'Sein brauchbarster Satz: Scheitert ein Plan, ersetze den Plan, nicht das Ziel. Frage nach jeder Absage, was genau abgelehnt wurde.',
            'Die Forschung zu Grit zeigt: Ausdauer hilft mäßig und ist einer von mehreren Faktoren. Ebenso belegt ist, dass es guttut, sich von unerreichbaren Zielen zu lösen.',
            'Versunkene Kosten kommen nicht zurück. Die Prüffrage lautet: Würde ich heute neu damit anfangen?',
            'Lege vor dem Start ein Abbruchkriterium fest: Messgröße, Wert, Datum.',
            'Ein neuer Anlauf braucht etwas Neues. Dieselbe Folie zum dritten Mal ist keine Beharrlichkeit.',
          ],
        },
      ],
      exercises: [
        {
          kind: 'quiz',
          id: 'hill-persistence-q1',
          question: 'Woran hältst du nach Hill fest, wenn ein Plan scheitert?',
          options: [
            {
              text: 'Am Ziel. Der Plan wird durch einen neuen ersetzt.',
              correct: true,
              explanation:
                'Richtig. Hill unterscheidet die vorübergehende Niederlage vom Scheitern: Ein gescheiterter Plan sagt etwas über den Plan. Das ist der Teil seines Kapitels, der am besten trägt.',
            },
            {
              text: 'Am Plan. Wer den Plan ändert, zeigt Schwäche.',
              correct: false,
              explanation:
                'Das wäre Sturheit. Hill verlangt ausdrücklich, einen untauglichen Plan auszutauschen.',
            },
            {
              text: 'An beidem. Ziel und Plan gehören untrennbar zusammen.',
              correct: false,
              explanation:
                'Gerade diese Gleichsetzung führt zu beiden Fehlern der Lektion: mit dem Weg das Ziel aufzugeben oder am Weg festzuhalten, obwohl er nicht mehr zum Ziel führt.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'hill-persistence-q2',
          question:
            'Die Geschichte vom Goldgräber, der drei Fuß vor der Ader aufgab, wird oft als Argument fürs Weitermachen zitiert. Was ist daran schwach?',
          options: [
            {
              text: 'Sie lässt sich auf jedes Vorhaben anwenden und nie widerlegen: Wer aufhört, erfährt nicht, was drei Fuß weiter gewesen wäre.',
              correct: true,
              explanation:
                'Genau. Ein Argument, das immer fürs Weitermachen spricht, hilft bei der Entscheidung nicht. Dafür brauchst du ein Kriterium, das du vorher festlegst.',
            },
            {
              text: 'Gold liegt in Wirklichkeit meist tiefer als drei Fuß.',
              correct: false,
              explanation:
                'Auf die Geologie kommt es nicht an. Das Problem ist die Logik: Die Geschichte kann jedes Festhalten rechtfertigen.',
            },
            {
              text: 'Nichts. Sie beweist, dass sich Aufgeben nie lohnt.',
              correct: false,
              explanation:
                'Eine einzelne, nicht überprüfbare Anekdote beweist nichts. Die Forschung zeigt außerdem, dass es guttut, sich von unerreichbaren Zielen zu lösen.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'hill-persistence-q3',
          question: 'Was zeigt die Forschung zu Grit nach der Metaanalyse von Credé und Kollegen?',
          options: [
            {
              text: 'Ausdauer hängt mäßig mit Leistung zusammen und unterscheidet sich kaum von Gewissenhaftigkeit. Sie hilft, ist aber kein Erfolgsgeheimnis.',
              correct: true,
              explanation:
                'Richtig. Der nützlichere Bestandteil ist die Ausdauer bei Anstrengung, weniger das Festhalten an immer demselben Interesse.',
            },
            {
              text: 'Grit ist der mit Abstand stärkste Erfolgsfaktor, stärker als Können und Umstände.',
              correct: false,
              explanation:
                'So wurde Grit anfangs oft dargestellt. Die zusammengefassten Daten stützen das nicht.',
            },
            {
              text: 'Ausdauer hat keinerlei Zusammenhang mit Leistung.',
              correct: false,
              explanation:
                'Einen Zusammenhang gibt es, er ist nur kleiner, als Ratgeber versprechen.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'hill-persistence-q4',
          question:
            'Dein Team hat viel in eine Eigenentwicklung gesteckt, die nicht richtig trägt. Welche Frage hilft gegen die Falle der versunkenen Kosten?',
          options: [
            {
              text: 'Würden wir heute, mit dem, was wir wissen, noch einmal damit anfangen?',
              correct: true,
              explanation:
                'Genau. Die Frage blendet aus, was ausgegeben ist und ohnehin nicht zurückkommt, und richtet den Blick auf das, was noch entschieden werden kann.',
            },
            {
              text: 'Wie viel haben wir bisher investiert, und wie rechtfertigen wir das?',
              correct: false,
              explanation:
                'Diese Frage führt geradewegs in die Falle: Je größer die Summe, desto stärker der Drang weiterzumachen.',
            },
            {
              text: 'Wer hat damals entschieden, damit anzufangen?',
              correct: false,
              explanation:
                'Die Schuldfrage macht es noch schwerer aufzuhören, weil dann jemand sein Gesicht verliert.',
            },
          ],
        },
        {
          kind: 'scenario',
          id: 'hill-persistence-s1',
          situation:
            'Du hast vor acht Monaten in deiner Firma einen monatlichen Wissensaustausch für Entwickler gestartet. Anfangs kamen fünfzehn Leute, bei den letzten drei Terminen waren es drei, zweimal dieselben. Du bereitest jeden Termin einen halben Tag vor. Ein Kollege sagt: „Lass es doch, das will offenbar keiner."',
          choices: [
            {
              text: 'Du fragst fünf Leute, die nicht mehr kommen, nach dem Grund, und entscheidest danach. Du legst fest: Ein geändertes Format bekommt drei Termine. Kommen dann nicht mindestens acht Personen, beendest du die Reihe mit einer kurzen Nachricht an alle.',
              quality: 'best',
              feedback:
                'Du trennst Ziel und Weg: Vielleicht ist der Austausch gewollt und nur das Format oder der Termin falsch. Mit Frist und Messgröße legst du jetzt fest, wann Schluss ist – bevor du nach drei weiteren Terminen wieder etwas zu verteidigen hast.',
            },
            {
              text: 'Du stellst die Reihe sofort ein. Drei Teilnehmer rechtfertigen keinen halben Tag Vorbereitung.',
              quality: 'ok',
              feedback:
                'Die Rechnung stimmt, und ein klares Ende ist besser als ein Auslaufen. Du weißt aber nicht, warum die Leute wegblieben – und gibst mit dem Format vielleicht ein Ziel auf, das einen besseren Weg verdient hätte.',
            },
            {
              text: 'Du machst weiter wie bisher. Du hast acht Monate investiert, und irgendwann spricht es sich herum.',
              quality: 'bad',
              feedback:
                'Die acht Monate sind versunkene Kosten, und „irgendwann" ist die Ader, die drei Fuß weiter liegt. Ohne Änderung und ohne Prüftermin spricht nichts dafür, dass Termin zwölf anders verläuft als Termin acht.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'hill-persistence-f1',
          task: 'Ordne vier Lagen in die Matrix ein. Entscheide jeweils: dranbleiben, Plan wechseln, loslassen oder Aufwand begrenzen? Nenne dazu den nächsten Schritt.\n\n(a) Du lernst seit vier Monaten für eine Zertifizierung, die deine nächste Rolle verlangt. Es geht langsamer als geplant, aber die Probeprüfungen werden von Mal zu Mal besser.\n(b) Du willst beim Kunden ein Review-Verfahren einführen. Dein Vorschlag per E-Mail an alle blieb ohne Antwort. Zwei Entwickler haben dir aber gesagt, dass sie es gut fänden.\n(c) Du pflegst seit zwei Jahren ein internes Werkzeug, das außer dir noch zwei Personen nutzen. Seit Kurzem bietet die Plattform dieselbe Funktion von Haus aus.\n(d) Du schreibst jeden Monat einen internen Newsletter. Er wird gelesen und gelobt, hat aber noch nie zu einer Anfrage oder einem Projekt geführt.',
          placeholder:
            '(a) Feld: … Nächster Schritt: …\n(b) Feld: … Nächster Schritt: …\n(c) Feld: … Nächster Schritt: …\n(d) Feld: … Nächster Schritt: …',
          sampleSolution:
            '(a) Dranbleiben. Das Ziel ist wertvoll, und die Probeprüfungen belegen Fortschritt. Nächster Schritt: Prüfungstermin buchen und den Lernplan auf das neue Tempo anpassen.\n(b) Plan wechseln. Das Ziel lohnt sich, die E-Mail an alle war der falsche Weg. Nächster Schritt: Mit den beiden Entwicklern vier Wochen lang Reviews im Kleinen machen und danach das Ergebnis im Team zeigen.\n(c) Loslassen. Das Ziel ist durch die Plattform erledigt, und der Weg kostet weiter Zeit. Nächster Schritt: Den beiden Nutzern ein Enddatum nennen, ihnen beim Umstieg helfen und das Werkzeug abschalten.\n(d) Aufwand begrenzen. Es läuft, bringt aber wenig von dem, wofür es gedacht war. Nächster Schritt: Auf alle zwei Monate umstellen – oder das Ziel neu fassen, etwa jede Ausgabe mit einem konkreten Angebot an einen Fachbereich beenden, und nach drei Ausgaben prüfen.\n\nBei (d) lässt sich auch „Plan wechseln" vertreten, wenn dir das Ziel wichtig ist. Entscheidend ist, dass du den Wert des Ziels und die Tragfähigkeit des Wegs getrennt bewertest.',
          checklist: [
            'Ich habe bei jeder Lage den Wert des Ziels und die Tragfähigkeit des Wegs getrennt bewertet.',
            'Bei (b) habe ich das Ziel behalten und den Weg geändert.',
            'Bei (c) habe ich mich nicht von den zwei investierten Jahren leiten lassen.',
            'Zu jeder Lage steht ein konkreter nächster Schritt.',
          ],
        },
        {
          kind: 'scenario',
          id: 'hill-persistence-s2',
          situation:
            'Du berätst einen Kunden, dessen Altsystem bei jedem Monatsabschluss für Stunden ausfällt. Du hast zweimal vorgeschlagen, den betroffenen Teil neu aufzusetzen. Beide Male hat die IT-Leiterin, Frau Kaiser, abgelehnt: zu teuer, zu riskant. Gestern ist das System wieder ausgefallen. Nächste Woche ist Lenkungsausschuss.',
          choices: [
            {
              text: 'Du bittest Frau Kaiser vor dem Ausschuss um zwanzig Minuten und fragst, was der Vorschlag leisten müsste, damit er für sie infrage kommt. Du bringst die Ausfallzeiten der letzten sechs Monate mit und einen kleineren Umfang: nur der Abschlusslauf, als Pilot mit Abbruchkriterium.',
              quality: 'best',
              feedback:
                'Der dritte Anlauf bringt Neues mit: Zahlen, einen kleineren Umfang und die Frage nach ihrer Sicht. Du sprichst vorher mit ihr statt vor dem Ausschuss gegen sie. Das Abbruchkriterium nimmt ihrem Einwand „zu riskant" die Spitze.',
            },
            {
              text: 'Du lässt das Thema ruhen. Zwei Absagen sind deutlich, und du willst das Verhältnis zu Frau Kaiser nicht belasten.',
              quality: 'ok',
              feedback:
                'Du respektierst ihre Entscheidung, und das Verhältnis bleibt gut. Das Problem besteht aber weiter, und als Berater wirst du auch daran gemessen, ob du ein erkennbares Risiko benannt hast. Abgelehnt wurden Preis und Risiko, nicht das Ziel.',
            },
            {
              text: 'Du zeigst im Lenkungsausschuss noch einmal deine Folien vom letzten Mal und sagst dazu: „Ich habe das bereits zweimal empfohlen. Der Ausfall von gestern gibt mir recht."',
              quality: 'bad',
              feedback:
                'Dieselben Folien mit einem „Ich habe es ja gesagt" sind keine Beharrlichkeit. Du stellst Frau Kaiser vor ihrem Ausschuss bloß und bietest nichts an, was ihre Einwände beantwortet. Sie wird den Vorschlag ein drittes Mal ablehnen, diesmal aus Prinzip.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'hill-persistence-f2',
          task: 'Transfer auf deinen Alltag: Wähle ein Vorhaben, bei dem du gerade einen Rückschlag hattest oder bei dem du unsicher bist, ob du weitermachen sollst. Gehe die fünf Schritte durch: Was genau ist gescheitert oder stockt? Würdest du heute neu damit anfangen? Welche Ursache lässt sich ändern? Was ist dein neuer Plan – oder beendest du es? Welches Abbruchkriterium und welchen Prüftermin legst du fest?',
          placeholder:
            'Mein Vorhaben: …\n1. Gescheitert ist oder es stockt: …\n2. Würde ich heute neu anfangen? … – weil …\n3. Ursache, die sich ändern lässt: …\n4. Neuer Plan oder Ende: … – erster Schritt bis: …\n5. Abbruchkriterium und Prüftermin: …',
          sampleSolution:
            'Für dein eigenes Vorhaben gibt es keine einzig richtige Lösung. So kann eine vollständige Antwort aussehen:\n\nMein Vorhaben: Ich will im Team eine kurze Architekturentscheidung zu jedem größeren Feature schriftlich festhalten.\n1. Gescheitert ist: mein Weg. Ich habe eine Vorlage verschickt und gebeten, sie zu nutzen. Nach sechs Wochen gibt es zwei Einträge, beide von mir.\n2. Würde ich heute neu anfangen? Ja – weil wir im letzten Monat zweimal eine Entscheidung neu diskutiert haben, deren Gründe niemand mehr wusste.\n3. Ursache, die sich ändern lässt: Die Vorlage hatte elf Felder, und niemand hat gesehen, wofür sie gut ist. Ich habe außerdem allein angefangen.\n4. Neuer Plan: Ich kürze die Vorlage auf vier Zeilen und bitte Ben, die nächste Entscheidung gemeinsam mit mir im Refinement auszufüllen, vor dem Team. Erster Schritt bis: Donnerstag.\n5. Abbruchkriterium und Prüftermin: Wenn bis 30. Juni nicht mindestens drei Einträge von anderen als mir stammen, höre ich auf zu werben und führe die Notizen nur noch für meine eigenen Features. Termin steht im Kalender.',
          checklist: [
            'Ich habe benannt, was genau gescheitert ist: das Ziel, der Weg, der Zeitpunkt oder der Umfang.',
            'Ich habe den Wert des Ziels bewertet, ohne meinen bisherigen Aufwand als Grund zu nennen.',
            'Meine Ursache ist etwas, das ich ändern kann.',
            'Mein neuer Plan enthält etwas Neues und einen ersten Schritt mit Termin – oder ein ausdrückliches Ende.',
            'Mein Abbruchkriterium hat Messgröße, Wert und Datum.',
          ],
        },
      ],
    },
  ],
}
