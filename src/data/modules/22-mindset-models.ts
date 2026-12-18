import type { Module } from '@/types/content'

export const mindsetModels: Module = {
  id: 'mindset-models',
  title: 'Mindset-Modelle: wie Haltung entsteht',
  description:
    'Drei Modelle, die erklären, woher Haltung kommt und wie sie sich verändern lässt: Growth Mindset, die Hawkins-Skala und das Lernzonenmodell – jeweils mit dem, was belegt ist, und dem, was nur als Faustregel taugt.',
  category: 'mindset',
  lessons: [
    {
      id: 'models-growth',
      title: 'Growth Mindset: Können ist ein Stand, kein Urteil',
      theory: [
        {
          kind: 'text',
          heading: 'Zwei Schätzungen im Refinement',
          body: 'Dienstag, Refinement. Das Team übernimmt die Anbindung an die neue Event-Plattform des Kunden. Weder Tobias noch Nadine haben je mit Kafka gearbeitet. Beide sind seit vier Jahren Entwickler, beide gelten als zuverlässig.\n\nTobias wird zuerst gefragt. Er sagt: „Drei Tage, das ist ja im Kern nur eine Schnittstelle." Eine Rückfrage stellt er nicht – wer fragt, zeigt, dass er es nicht weiß. Er arbeitet die Woche über still, am achten Tag ist die Story noch offen. Im Code-Review merkt Lena, die Architektin, zwei Stellen an. Tobias antwortet mit einer langen Begründung, warum es nicht anders ging, und ist den Rest des Tages schlecht gelaunt.\n\nNadine sagt im selben Refinement: „Mit Kafka habe ich noch nicht gearbeitet. Ich brauche zwei Tage, um einen Durchstich zu bauen, danach schätze ich. Lena, hast du am Mittwoch eine Stunde für mich?" Ihre Story ist am sechsten Tag fertig. Lenas Anmerkungen aus dem Review übernimmt sie in ihre Notizen.\n\nBeide hatten denselben Wissensstand. Der Unterschied lag darin, was eine Wissenslücke für sie bedeutet: für Tobias ein Urteil über ihn, für Nadine eine Angabe zum Stand. Darum geht es in dieser Lektion.',
        },
        {
          kind: 'text',
          heading: 'Zwei Selbstbilder: fest oder veränderbar',
          body: 'Die Psychologin Carol Dweck (Stanford) beschreibt in ihrem Buch „Mindset" (2006, deutsch: „Selbstbild") zwei Annahmen, die Menschen über ihre eigenen Fähigkeiten haben:\n\nStatisches Selbstbild (Fixed Mindset): Können ist eine feste Eigenschaft. Man hat Talent für Architektur, für Moderation, für Kundengespräche – oder eben nicht. Jede Aufgabe wird damit zur Prüfung, die zeigt, wie viel davon vorhanden ist.\nDynamisches Selbstbild (Growth Mindset): Können ist ein Stand, der sich durch Strategie, Anstrengung und Rückmeldung verändert. Eine Aufgabe zeigt, wo du gerade stehst und was als Nächstes zu lernen ist.\n\nAus der Annahme folgt das Verhalten. Wer jede Aufgabe als Prüfung erlebt, hat gute Gründe, schwierige Aufgaben zu meiden, Fragen zu verstecken und Kritik abzuwehren – all das schützt das Prüfungsergebnis. Wer eine Aufgabe als Standortbestimmung erlebt, hat diese Gründe nicht. Tobias hat sich nicht dumm verhalten. Er hat sich folgerichtig verhalten, ausgehend von einer Annahme, die ihn teuer zu stehen kommt.',
        },
        {
          kind: 'table',
          headers: ['Situation', 'Statisches Selbstbild', 'Dynamisches Selbstbild'],
          rows: [
            [
              'Eine Aufgabe in unbekannter Technologie',
              '„Das liegt mir nicht." Du gibst sie ab oder schätzt zu knapp, um sicher zu wirken.',
              '„Das kann ich noch nicht." Du nennst die Lücke und planst die Einarbeitung ein.',
            ],
            [
              'Du verstehst im Meeting etwas nicht',
              'Du nickst und suchst abends allein nach der Antwort.',
              'Du fragst nach – am ersten Tag, nicht am achten.',
            ],
            [
              'Kritik im Code-Review',
              'Du hörst: „Du bist nicht gut genug." Du begründest und verteidigst.',
              'Du hörst: „An dieser Stelle geht es besser." Du fragst nach dem Wie.',
            ],
            [
              'Eine Kollegin ist deutlich besser als du',
              'Ihr Können ist eine Bedrohung. Du meidest den Vergleich oder suchst ihre Schwächen.',
              'Ihr Können ist eine Quelle. Du fragst, wie sie vorgeht.',
            ],
            [
              'Ein Workshop ist dir misslungen',
              '„Ich bin kein Moderator." Du übernimmst keinen mehr.',
              '„Der Einstieg war zu lang." Du änderst eine Sache und moderierst wieder.',
            ],
          ],
        },
        {
          kind: 'example',
          title:
            'Im Refinement: Du sollst eine Story in einer Technologie schätzen, die du nicht kennst',
          bad: '„Drei Tage. Das ist ja im Kern nur eine Schnittstelle."',
          good: '„Mit Kafka habe ich noch nicht gearbeitet. Ich baue bis Donnerstag einen Durchstich und schätze dann. Wenn ihr heute eine Zahl braucht: fünf bis acht Tage, mit dem Hinweis, dass sie unsicher ist."',
          note: 'Die erste Antwort schützt den Eindruck von Kompetenz und kostet das Team eine Woche Planungssicherheit. Die zweite nennt die Lücke als Stand und liefert trotzdem, was das Team braucht: einen Termin für die belastbare Schätzung und eine Spanne für heute.',
        },
        {
          kind: 'text',
          heading: 'Was die Forschung zeigt – und wie weit sie trägt',
          body: 'Der bekannteste Befund stammt von Claudia Mueller und Carol Dweck (1998). Kinder lösten Aufgaben und wurden danach gelobt – die einen für ihre Intelligenz, die anderen für ihre Anstrengung. Vor die Wahl gestellt, griffen die für Intelligenz gelobten Kinder anschließend häufiger zu leichteren Aufgaben: Wer als klug gilt, setzt mit einer schweren Aufgabe diesen Ruf aufs Spiel.\n\nDu solltest auch die Grenzen kennen. Spätere große Untersuchungen finden nur bescheidene Effekte, die vom Umfeld abhängen. Eine Metaanalyse von Sisk und Kollegen (2018) kam auf schwache Zusammenhänge zwischen Selbstbild und Leistung. Eine landesweite US-Studie von Yeager und Kollegen (2019, erschienen in Nature) fand den Nutzen einer kurzen Intervention vor allem bei leistungsschwächeren Schülern. Diese Untersuchungen stammen überwiegend aus Schule und Studium, nicht aus Softwareprojekten.\n\nDas Modell ist also kein Hebel, der Leistung zuverlässig steigert. Es ist eine Brille, mit der du vier Verhaltensweisen bei dir erkennst, die im Projekt Zeit und Geld kosten: Schwieriges meiden, Fragen verstecken, Kritik abwehren, Stärkere als Bedrohung sehen. Dafür reicht es, und dafür nutzt du es hier.',
        },
        {
          kind: 'text',
          heading: 'Vier Stufen: warum Lernen sich zuerst schlechter anfühlt',
          body: 'Ein zweites Modell erklärt, an welcher Stelle das statische Selbstbild zuschlägt. Die vier Stufen der Kompetenz werden meist Noel Burch zugeschrieben, der sie in den 1970er-Jahren bei Gordon Training International verwendet hat. Es ist ein Erfahrungsmodell aus der Trainingspraxis, kein Messinstrument.\n\nDie Aussage: Auf dem Weg von „kann ich nicht" zu „kann ich" liegt eine Stufe, auf der du zum ersten Mal siehst, was dir alles fehlt. Dein Können ist dort bereits gewachsen, dein Gefühl sagt das Gegenteil. Wer Können für eine feste Eigenschaft hält, liest dieses Gefühl als Beweis und hört auf. Wer die Stufe kennt, weiß: An dieser Stelle findet Lernen statt.\n\nWähle die Stufen nacheinander an, am besten von unten nach oben.',
        },
        {
          kind: 'ladder',
          title: 'Die vier Stufen der Kompetenz',
          groups: [
            {
              label: 'Du kannst es',
              tone: 'strong',
              levels: [
                {
                  value: '4',
                  label: 'Unbewusste Kompetenz',
                  text: 'Du kannst es, ohne darüber nachzudenken.',
                  detail:
                    'Du moderierst ein Refinement und merkst nebenbei, wer noch nichts gesagt hat. Die Technik läuft im Hintergrund, deine Aufmerksamkeit ist bei den Menschen. Die Kehrseite: Du kannst oft nicht mehr erklären, wie du es machst – und unterschätzt, wie schwer es für Neue ist.',
                },
                {
                  value: '3',
                  label: 'Bewusste Kompetenz',
                  text: 'Du kannst es, wenn du dich konzentrierst.',
                  detail:
                    'Dein dritter Workshop gelingt, weil du den Ablauf auf einer Karte hast und dich daran hältst. Es kostet Kraft, und eine unerwartete Frage bringt dich noch aus dem Takt. Was jetzt hilft, ist Wiederholung: dieselbe Art von Termin, mehrmals hintereinander.',
                },
              ],
            },
            {
              label: 'Du kannst es noch nicht',
              tone: 'soft',
              levels: [
                {
                  value: '2',
                  label: 'Bewusste Inkompetenz',
                  text: 'Du siehst zum ersten Mal, was dir fehlt.',
                  detail:
                    'Deine erste Schätzung in der neuen Technologie lag um das Doppelte daneben, in deiner ersten Workshop-Moderation hat nach zehn Minuten der Kunde das Wort geführt. Hier fühlt sich Lernen am schlechtesten an, obwohl du mehr weißt als vorher. Das statische Selbstbild steigt an dieser Stelle aus: „Das liegt mir nicht." Der passende Satz lautet: „Jetzt weiß ich, was ich üben muss."',
                  highlight: true,
                },
                {
                  value: '1',
                  label: 'Unbewusste Inkompetenz',
                  text: 'Du weißt nicht, was du nicht weißt.',
                  detail:
                    'Vor der ersten Moderation denkst du: „Das ist ja nur ein Meeting mit Agenda." Vor der ersten Schätzung: „Im Kern nur eine Schnittstelle." Die Stufe fühlt sich angenehm an, weil dir die Schwierigkeiten noch nicht begegnet sind. Verlassen kannst du sie nur durch einen Versuch oder durch jemanden, der dir sagt, was du übersiehst.',
                },
              ],
            },
          ],
          caption:
            'Der Übergang von Stufe 1 auf Stufe 2 fühlt sich wie ein Rückschritt an und ist der größte Fortschritt. Wer ihn als Urteil über sich liest, bricht ab, bevor Stufe 3 erreichbar ist.',
        },
        {
          kind: 'example',
          title: 'Im Code-Review: Die Architektin merkt zwei Stellen in deinem Pull Request an',
          bad: '„Das ging nicht anders, weil die Bibliothek das so vorgibt. Außerdem war die Story viel zu knapp geschätzt."',
          good: '„Die zweite Stelle verstehe ich noch nicht ganz. Was wäre dein Ansatz für die Fehlerbehandlung? Dann baue ich das heute um."',
          note: 'Die erste Antwort verteidigt dich, obwohl niemand dich angegriffen hat – angemerkt wurde der Code. Die zweite behandelt die Anmerkung als Information, holt die fehlende Strategie ab und nennt einen nächsten Schritt. Das Wort „noch" hält fest, dass es um einen Stand geht.',
        },
        {
          kind: 'text',
          heading: 'Niemand hat ein Mindset – jeder hat Auslöser',
          body: 'Dweck selbst warnt vor zwei Missverständnissen, die sie als falsches Growth Mindset bezeichnet.\n\nErstens: Es gibt keine Menschen mit dem einen oder dem anderen Selbstbild. Jeder trägt beide in sich und hat Auslöser, die ihn ins statische ziehen. Häufig sind es Kritik vor Publikum, ein Kollege, der schneller ist, eine Aufgabe außerhalb des eigenen Fachgebiets oder ein Fehler vor dem Kunden. Wer von sich sagt „Ich habe ein Growth Mindset", hat seine Auslöser nur noch nicht gesucht.\n\nZweitens: Anstrengung allein genügt nicht. Wer dreimal auf dieselbe Weise scheitert und sich dafür lobt, sich bemüht zu haben, lernt nichts. Lernen braucht drei Dinge zusammen: einen Versuch, eine Rückmeldung und eine veränderte Strategie beim nächsten Versuch. „Ich muss mich mehr anstrengen" ist deshalb selten der richtige Schluss. Der richtige lautet: „Was mache ich beim nächsten Mal anders?"\n\nDas handlichste Werkzeug ist ein einzelnes Wort. „Ich kann nicht vor Kunden präsentieren" ist ein Urteil. „Ich kann noch nicht frei vor Kunden präsentieren" ist ein Stand – und der Satz verlangt nach einer Fortsetzung: Was wäre der nächste Schritt? Wie du solche Schritte für Auftritte staffelst, zeigt die Übungstreppe im Modul „Mindset für den Auftritt".',
        },
        {
          kind: 'cycle',
          title: 'Der Lernkreis: Anstrengung braucht Rückmeldung und eine neue Strategie',
          steps: [
            {
              label: 'Aufgabe über deinem Stand',
              text: 'Etwas, das du noch nicht sicher kannst.',
            },
            {
              label: 'Versuch',
              text: 'Du machst es – mit dem Wissen, dass es nicht glatt läuft.',
            },
            {
              label: 'Rückmeldung',
              text: 'Du fragst gezielt: Was hat an welcher Stelle nicht funktioniert?',
            },
            {
              label: 'Neue Strategie',
              text: 'Du änderst eine Sache und legst den nächsten Versuch fest.',
            },
          ],
          center: 'Können wächst',
          caption:
            'Fehlt die Rückmeldung oder die neue Strategie, drehst du dich im Kreis: gleiche Anstrengung, gleiches Ergebnis. Mehr Mühe auf demselben Weg ist kein Lernen.',
        },
        {
          kind: 'example',
          title: 'Selbstgespräch: Dein erster Anforderungsworkshop ist dir entglitten',
          bad: '„Ich bin einfach kein Moderator. Das überlasse ich in Zukunft wieder Lena."',
          good: '„Nach zehn Minuten hat der Abteilungsleiter die Agenda übernommen, weil ich kein Ziel für den Termin genannt hatte. Beim nächsten Mal steht das Ziel auf der ersten Folie, und ich frage Lena, wie sie Vielredner einfängt."',
          note: 'Der erste Gedanke macht aus einem Termin eine Eigenschaft und beendet das Üben. Der zweite benennt eine Ursache, die sich ändern lässt, und holt eine Strategie von jemandem, der es kann. Der Workshop war derselbe.',
        },
        {
          kind: 'flow',
          title: 'Wenn du merkst, dass du dich verteidigst: fünf Schritte',
          steps: [
            {
              label: 'Auslöser bemerken',
              text: 'Du rechtfertigst dich, wirst still oder suchst die Schwäche des anderen.',
            },
            {
              label: 'Urteil übersetzen',
              text: 'Aus „Ich kann das nicht" wird „Ich kann das noch nicht".',
            },
            {
              label: 'Lücke benennen',
              text: 'Was genau fehlt: Wissen, Übung oder eine Rückmeldung?',
            },
            {
              label: 'Fragen',
              text: 'Eine Person, die es kann: „Wie gehst du dabei vor?"',
            },
            {
              label: 'Nächsten Versuch festlegen',
              text: 'Eine Änderung, ein Termin.',
            },
          ],
          caption:
            'Schritt 1 ist der schwierigste. Das statische Selbstbild meldet sich nicht als Gedanke, sondern als Impuls, dich zu schützen.',
        },
        {
          kind: 'example',
          title: 'Du gibst einer Junior-Entwicklerin Rückmeldung zu ihrer ersten Kundendemo',
          bad: '„Super gemacht, du bist ein echtes Präsentationstalent!"',
          good: '„Dass du mit dem Fall aus der Buchhaltung eingestiegen bist statt mit der Architektur, hat den Kunden sofort abgeholt. Bei der Frage zur Performance hast du geraten – für die nächste Demo legen wir vorher die drei wahrscheinlichsten Fragen fest."',
          note: 'Lob für Talent klingt großzügig und macht die nächste Demo riskanter: Wer als Talent gilt, kann diesen Ruf nur verlieren. Die zweite Rückmeldung nennt, welches Vorgehen gewirkt hat und welches als Nächstes dazukommt. Das passt zum Befund von Mueller und Dweck – und zu Dwecks Warnung, dass Lob für bloße Mühe nicht reicht.',
        },
        {
          kind: 'text',
          heading: 'Typische Muster – und wie du sie bei dir findest',
          body: 'Das statische Selbstbild tritt selten als Überzeugung auf. Du erkennst es an Gewohnheiten, die jede für sich vernünftig wirken. Prüfe an deinen letzten vier Wochen im Projekt, welche du kennst.',
        },
        {
          kind: 'table',
          headers: ['Muster', 'Daran erkennst du es', 'Gegenmittel'],
          rows: [
            [
              'Fragen verstecken',
              'Du suchst abends allein nach einer Antwort, die eine Kollegin in fünf Minuten hätte.',
              'Eine feste Regel: Nach dreißig Minuten ohne Fortschritt fragst du.',
            ],
            [
              'Nur Sicheres übernehmen',
              'In der Sprint-Planung greifst du zu den Stories, die du schon dreimal gebaut hast.',
              'Pro Sprint eine Aufgabe nehmen, bei der du etwas noch nicht kannst – und das ansagen.',
            ],
            [
              'Kritik als Urteil hören',
              'Nach einem Review denkst du über den Reviewer nach statt über die Anmerkung.',
              'Eine Rückfrage zur Sache stellen: „Wie würdest du es lösen?"',
            ],
            [
              'Stärkere als Bedrohung sehen',
              'Du bist erleichtert, wenn dem besten Kollegen ein Fehler passiert.',
              'Ihn um eine Stunde bitten und eine konkrete Vorgehensweise abschauen.',
            ],
            [
              'Etiketten vergeben',
              'Du sagst über dich oder andere: „Ich bin kein Zahlenmensch", „Sie ist keine Präsentatorin".',
              'Das Etikett durch einen Stand ersetzen: „noch nicht", dazu der nächste Schritt.',
            ],
            [
              'Mühe statt Strategie',
              'Nach einem Misserfolg nimmst du dir vor, dich mehr anzustrengen – und gehst genauso vor.',
              'Festlegen, was du anders machst und wessen Rückmeldung du dazu holst.',
            ],
          ],
        },
        {
          kind: 'phrases',
          title: 'Sätze zum Mitnehmen',
          items: [
            {
              situation: 'Du sollst etwas schätzen, das du noch nie gemacht hast',
              phrase:
                'Das habe ich noch nicht gemacht. Ich baue bis Donnerstag einen Durchstich und schätze dann.',
            },
            {
              situation: 'Du verstehst im Termin einen Begriff nicht',
              phrase: 'Den Begriff kenne ich noch nicht. Was genau ist bei Ihnen damit gemeint?',
            },
            {
              situation: 'Du bekommst Kritik im Review',
              phrase: 'Danke. Wie würdest du die Stelle lösen?',
            },
            {
              situation: 'Eine Kollegin kann etwas deutlich besser als du',
              phrase:
                'Deine Workshops laufen ruhiger als meine. Wie bereitest du den Einstieg vor?',
            },
            {
              situation: 'Etwas ist dir misslungen (Selbstgespräch)',
              phrase:
                'Was genau hat nicht funktioniert, und was mache ich beim nächsten Mal anders?',
            },
            {
              situation: 'Du lobst jemanden',
              phrase:
                'Der Einstieg mit dem Praxisfall hat gewirkt. Nimm den für die nächste Demo wieder.',
            },
            {
              situation: 'Du hörst dich sagen, dass du etwas nicht kannst',
              phrase: 'Das kann ich noch nicht. Der nächste Schritt wäre …',
            },
          ],
        },
        {
          kind: 'keypoints',
          title: 'Das Wichtigste in Kürze',
          points: [
            'Statisches Selbstbild: Können ist eine feste Eigenschaft, jede Aufgabe eine Prüfung. Dynamisches Selbstbild: Können ist ein Stand, der sich durch Strategie, Anstrengung und Rückmeldung verändert (Carol Dweck).',
            'Im Projekt zeigt sich das statische Selbstbild an vier Dingen: Schwieriges meiden, Fragen verstecken, Kritik abwehren, Stärkere als Bedrohung sehen.',
            'Niemand hat nur ein Selbstbild. Kenne deine Auslöser – oft Kritik vor Publikum, der Vergleich mit Besseren oder Aufgaben außerhalb deines Fachgebiets.',
            'Auf Stufe 2 der Kompetenzstufen fühlt sich Lernen am schlechtesten an. Das Gefühl zeigt Fortschritt an, kein fehlendes Talent.',
            'Anstrengung allein genügt nicht: Lernen braucht Versuch, Rückmeldung und eine veränderte Strategie.',
            'Das Modell ist eine Brille für dein eigenes Verhalten, kein Garant für Leistung: Große Studien finden nur bescheidene, vom Umfeld abhängige Effekte.',
          ],
        },
      ],
      exercises: [
        {
          kind: 'quiz',
          id: 'models-growth-q1',
          question: 'Was unterscheidet nach Carol Dweck das statische vom dynamischen Selbstbild?',
          options: [
            {
              text: 'Die Annahme über Können: eine feste Eigenschaft, die jede Aufgabe prüft – oder ein Stand, der sich durch Strategie, Anstrengung und Rückmeldung verändert.',
              correct: true,
              explanation:
                'Richtig. Es geht um eine Annahme über Fähigkeiten, nicht um Optimismus. Aus ihr folgt, ob eine schwierige Aufgabe als Gefahr oder als Lerngelegenheit erscheint.',
            },
            {
              text: 'Die Grundstimmung: Menschen mit dynamischem Selbstbild denken positiv, Menschen mit statischem negativ.',
              correct: false,
              explanation:
                'Mit positivem Denken hat das Modell nichts zu tun. Auch jemand mit bester Laune kann überzeugt sein, dass Talent feststeht – und deshalb schwierige Aufgaben meiden.',
            },
            {
              text: 'Die Begabung: Wer ein dynamisches Selbstbild hat, lernt von Natur aus schneller.',
              correct: false,
              explanation:
                'Das wäre selbst eine statische Sicht. Das Modell beschreibt, wie jemand über Können denkt, nicht, wie viel er mitbringt.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'models-growth-q2',
          question:
            'Du hast deinen ersten Kundenworkshop moderiert und siehst danach zum ersten Mal, was alles schiefgehen kann. Auf welcher Stufe der Kompetenz stehst du – und was bedeutet das?',
          options: [
            {
              text: 'Bewusste Inkompetenz: Du weißt jetzt, was dir fehlt. Es fühlt sich wie ein Rückschritt an und ist die Voraussetzung für gezieltes Üben.',
              correct: true,
              explanation:
                'Richtig. Dein Können ist seit gestern nicht gesunken, du siehst nur mehr. An dieser Stelle steigt das statische Selbstbild aus – und genau hier beginnt das Lernen.',
            },
            {
              text: 'Unbewusste Inkompetenz: Du hast gezeigt, dass du für Moderation nicht geeignet bist.',
              correct: false,
              explanation:
                'Unbewusst inkompetent warst du vor dem Workshop, als du die Schwierigkeiten noch nicht kanntest. Und über Eignung sagt ein erster Versuch nichts – das wäre die Lesart des statischen Selbstbilds.',
            },
            {
              text: 'Bewusste Kompetenz: Du kannst es, musst dich aber noch konzentrieren.',
              correct: false,
              explanation:
                'Dort bist du, wenn der Workshop mit Konzentration gelingt. Nach einem ersten Versuch, der dir die Lücken gezeigt hat, stehst du eine Stufe darunter.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'models-growth-q3',
          question: 'Wie belastbar ist die Forschung zum Growth Mindset nach heutigem Stand?',
          options: [
            {
              text: 'Der Grundgedanke ist untersucht, die Effekte sind aber bescheiden und vom Umfeld abhängig – eine große US-Studie fand Nutzen vor allem bei leistungsschwächeren Schülern.',
              correct: true,
              explanation:
                'Richtig. Sisk und Kollegen (2018) und Yeager und Kollegen (2019) zeichnen ein nüchternes Bild. Das Modell taugt als Brille für dein eigenes Verhalten, nicht als Leistungsgarantie.',
            },
            {
              text: 'Sie ist eindeutig: Wer sein Selbstbild ändert, steigert seine Leistung deutlich und dauerhaft.',
              correct: false,
              explanation:
                'So wird es oft verkauft. Die großen Untersuchungen finden nur kleine Effekte, und die hängen davon ab, bei wem und in welchem Umfeld.',
            },
            {
              text: 'Sie ist widerlegt: Das Selbstbild hat keinen Einfluss auf das Verhalten.',
              correct: false,
              explanation:
                'Das geht zu weit. Die Effekte sind klein, aber vorhanden. Dass Lob für Intelligenz Kinder zu leichteren Aufgaben greifen lässt (Mueller und Dweck, 1998), ist ein klassischer Befund.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'models-growth-q4',
          question:
            'Ein Kollege liegt zum dritten Mal mit derselben Art zu schätzen weit daneben und sagt: „Nicht schlimm, ich bleibe dran. Hauptsache, ich strenge mich an." Wie ordnet die Lektion das ein?',
          options: [
            {
              text: 'Als falsches Growth Mindset: Anstrengung ohne Rückmeldung und ohne veränderte Strategie wiederholt nur den Fehler.',
              correct: true,
              explanation:
                'Richtig. Lernen braucht Versuch, Rückmeldung und eine neue Strategie zusammen. Die passende Frage wäre: Was mache ich bei der nächsten Schätzung anders?',
            },
            {
              text: 'Als vorbildliches Growth Mindset: Er lässt sich von Rückschlägen nicht entmutigen.',
              correct: false,
              explanation:
                'Durchhalten ist nur die halbe Sache. Dweck warnt ausdrücklich davor, bloße Mühe zu loben – ohne neue Strategie ändert sich am Ergebnis nichts.',
            },
            {
              text: 'Als statisches Selbstbild: Er hält sich für unfähig zu schätzen.',
              correct: false,
              explanation:
                'Das sagt er gerade nicht. Sein Problem ist kein Urteil über sich, sondern dass er aus drei Versuchen keine Änderung ableitet.',
            },
          ],
        },
        {
          kind: 'scenario',
          id: 'models-growth-s1',
          situation:
            'Sprint-Planung. Eure Architektin Lena fragt, wer die Anbindung an das neue Identity-Management übernimmt. Du hast mit OAuth bisher nur am Rand zu tun gehabt. Die Aufgabe ist sichtbar: Das Ergebnis wird in zwei Wochen dem Kunden gezeigt. Dein Kollege Sven, der das Thema gut kennt, ist mit einer anderen Story ausgelastet.',
          choices: [
            {
              text: 'Du sagst: „Ich übernehme das. OAuth kenne ich noch nicht tief, ich plane zwei Tage Einarbeitung ein. Sven, kann ich dich am Mittwoch eine halbe Stunde zu den Stolperstellen fragen?"',
              quality: 'best',
              feedback:
                'Du nimmst die Aufgabe, nennst die Lücke als Stand und baust dir Rückmeldung ein, bevor du sie brauchst. Das Team kann mit den zwei Tagen planen, und Sven weiß, was auf ihn zukommt.',
            },
            {
              text: 'Du übernimmst die Aufgabe ohne Kommentar und arbeitest dich abends ein, damit im Daily niemand merkt, wie neu das Thema für dich ist.',
              quality: 'ok',
              feedback:
                'Du gehst die schwierige Aufgabe an, das ist die richtige Richtung. Aber du versteckst die Lücke und verzichtest auf Svens Wissen. Wenn es hakt, erfährt das Team es spät – und du lernst langsamer als nötig.',
            },
            {
              text: 'Du schaust auf dein Notebook und wartest, bis sich jemand anderes meldet. Sichtbar scheitern willst du vor dem Kunden nicht.',
              quality: 'bad',
              feedback:
                'Das schützt dich heute und kostet dich das Thema: In einem Jahr kennst du OAuth immer noch nicht. Die Sichtbarkeit der Aufgabe war der Auslöser – genau dort lohnt es sich, den Impuls zu prüfen.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'models-growth-f1',
          task: 'Übersetze vom Urteil zum Stand. Dein Kollege Milan sagt nach einem zähen Termin mit dem Fachbereich drei Sätze:\n\n(a) „Ich bin einfach kein Kundenmensch."\n(b) „Bei Lena sieht das so leicht aus – die hat das eben im Blut."\n(c) „Ich habe mich wirklich bemüht, mehr geht nicht."\n\nSchreibe zu jedem Satz eine Fassung, die einen Stand beschreibt statt ein Urteil, und ergänze jeweils einen konkreten nächsten Schritt.',
          placeholder:
            '(a) Stand: „…" – nächster Schritt: …\n(b) Stand: „…" – nächster Schritt: …\n(c) Stand: „…" – nächster Schritt: …',
          sampleSolution:
            '(a) Stand: „Ich kann Termine mit dem Fachbereich noch nicht so führen, dass am Ende Entscheidungen stehen." Nächster Schritt: für den nächsten Termin zwei Entscheidungsfragen vorbereiten und an den Anfang stellen.\n(b) Stand: „Lena hat eine Vorgehensweise, die ich noch nicht kenne." Nächster Schritt: Lena fragen, wie sie einen solchen Termin vorbereitet, und beim nächsten zuschauen.\n(c) Stand: „Mit meinem bisherigen Vorgehen komme ich nicht weiter." Nächster Schritt: eine Sache ändern – etwa die Agenda vorab schicken – und Lena danach um Rückmeldung bitten.\n\nAuffällig: Satz (c) klingt nach Einsatz, ist aber ebenfalls ein Urteil. Er erklärt die Grenze für erreicht, statt nach einer anderen Strategie zu fragen.',
          checklist: [
            'Jede Fassung beschreibt einen Stand, der sich ändern kann.',
            'In mindestens einer Fassung steht „noch nicht".',
            'Jeder nächste Schritt ist konkret genug, um ihn diese Woche zu tun.',
            'Bei (b) habe ich aus Talent eine Vorgehensweise gemacht, die sich erfragen lässt.',
            'Bei (c) habe ich die Strategie geändert, nicht nur die Anstrengung erhöht.',
          ],
        },
        {
          kind: 'scenario',
          id: 'models-growth-s2',
          situation:
            'Abnahmetermin beim Kunden. Frau Kessler, die Leiterin des Fachbereichs, sagt vor ihrem Team: „Das Rollenkonzept, das Sie uns vorgelegt haben, geht an unserer Praxis vorbei. Bei uns vertreten sich die Sachbearbeiter gegenseitig, das haben Sie überhaupt nicht berücksichtigt." Du hast das Konzept geschrieben und drei Wochen daran gearbeitet.',
          choices: [
            {
              text: '„Die Vertretung habe ich tatsächlich nicht abgebildet. Wie läuft sie bei Ihnen ab – wer vertritt wen, und für wie lange? Dann lege ich Ihnen bis Donnerstag eine überarbeitete Fassung vor."',
              quality: 'best',
              feedback:
                'Du behandelst die Kritik als Information über das Konzept, nicht als Urteil über dich. Die Rückfrage holt genau das Wissen, das dir gefehlt hat, und der Termin zeigt, dass daraus etwas folgt.',
            },
            {
              text: '„Danke für den Hinweis, das nehme ich mit und arbeite es ein."',
              quality: 'ok',
              feedback:
                'Du wehrst nicht ab, das ist gut. Aber du fragst nicht nach, und ohne zu wissen, wie die Vertretung abläuft, rätst du beim Überarbeiten erneut. Die Gelegenheit, die Lücke im Termin zu schließen, bleibt ungenutzt.',
            },
            {
              text: '„Das Konzept basiert auf den Interviews mit Ihren Mitarbeitern. Die Vertretungsregelung hat dort niemand erwähnt."',
              quality: 'bad',
              feedback:
                'In der Sache mag das stimmen, aber die Antwort verteidigt dich und klärt nichts. Frau Kessler muss jetzt ihr Team verteidigen, und das Konzept ist danach genauso unvollständig wie vorher.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'models-growth-f2',
          task: 'Transfer auf deinen Alltag: Suche deinen eigenen Auslöser. Denke an eine Situation aus den letzten vier Wochen, in der du eine Frage nicht gestellt, eine Aufgabe gemieden oder eine Kritik abgewehrt hast. Beschreibe den Auslöser und das Urteil, das du dir dabei gesagt hast, und formuliere es als Stand. Lege dann einen Versuch fest – mit der Person, deren Rückmeldung du holst.',
          placeholder:
            'Die Situation: …\nMein Auslöser: …\nMein Urteil in dem Moment: „…"\nAls Stand formuliert: „… noch nicht …"\nMein nächster Versuch, bis wann: …\nRückmeldung hole ich von: …\nDas mache ich anders als bisher: …',
          sampleSolution:
            'Für deine eigene Situation gibt es keine einzig richtige Lösung. So kann ein vollständiger Eintrag aussehen:\n\nDie Situation: Im Architektur-Review hat der Kollege vom Kunden eine Frage zur Lastverteilung gestellt, und ich habe ausweichend geantwortet.\nMein Auslöser: eine Fachfrage vor Publikum, auf die ich keine Antwort habe.\nMein Urteil in dem Moment: „Als Senior müsste ich das wissen."\nAls Stand formuliert: „Lastverteilung in dieser Größenordnung habe ich noch nicht selbst ausgelegt."\nMein nächster Versuch, bis wann: Ich arbeite die Frage bis Freitag aus und schicke dem Kollegen die Antwort mit zwei Sätzen Begründung.\nRückmeldung hole ich von: Lena – ich bitte sie, meine Antwort vor dem Versand gegenzulesen.\nDas mache ich anders als bisher: Beim nächsten Mal sage ich im Termin: „Das habe ich noch nicht geprüft, Sie bekommen die Antwort bis Freitag."',
          checklist: [
            'Ich habe eine konkrete Situation beschrieben, keine allgemeine Schwäche.',
            'Ich habe den Auslöser benannt: Was genau hat den Schutzimpuls ausgelöst?',
            'Mein Stand-Satz beschreibt etwas, das sich ändern lässt.',
            'Mein Versuch hat ein Datum und eine Person für die Rückmeldung.',
            'Ich habe festgelegt, was ich anders mache, nicht nur, dass ich mich mehr anstrenge.',
          ],
        },
      ],
    },
    {
      id: 'models-hawkins',
      title: 'Hawkins-Skala: aus welcher Haltung du gerade sprichst',
      theory: [
        {
          kind: 'text',
          heading: 'Ein Satz im Lenkungsausschuss',
          body: 'Lenkungsausschuss, Punkt drei der Agenda. Katrin stellt das Migrationskonzept vor, an dem sie drei Wochen gearbeitet hat. Nach der vierten Folie unterbricht Herr Reuter, der IT-Leiter des Kunden: „Das ist mir zu akademisch. Mit unserem Betrieb hat das wenig zu tun."\n\nKatrin antwortet sofort: „Das Konzept folgt dem Vorgehen, das sich in unseren Projekten bewährt hat. Wenn Sie die Unterlagen vorab gelesen hätten, wäre das deutlich geworden." Herr Reuter lehnt sich zurück und verschränkt die Arme. Die Entscheidung wird vertagt.\n\nAuf der Rückfahrt geht Katrin ihre Antwort durch. Inhaltlich war nichts falsch: Das Vorgehen ist bewährt, die Unterlagen lagen seit einer Woche vor. Falsch war, woher der Satz kam. Sie hatte sich angegriffen gefühlt, und die Antwort diente dazu, recht zu behalten. Ihr Kollege Emre hatte einen Monat zuvor in einem anderen Ausschuss fast dieselbe Kritik gehört und gefragt: „An welcher Stelle passt es nicht zu Ihrem Betrieb?" Sein Konzept wurde mit zwei Änderungen beschlossen.\n\nDiese Lektion gibt dir ein Vokabular für den Zustand, aus dem du sprichst – und eine Frage, die du dir stellst, bevor du antwortest.',
        },
        {
          kind: 'text',
          heading: 'Eine Landkarte innerer Zustände',
          body: 'Der US-amerikanische Psychiater David R. Hawkins (1927–2012) hat in seinem Buch „Power vs. Force" (1995, deutsche Ausgabe: „Die Ebenen des Bewusstseins") eine Ordnung innerer Zustände vorgelegt, die er „Map of Consciousness" nennt. Sie reiht siebzehn Zustände auf einer Skala von 1 bis 1000, die Hawkins als logarithmisch beschreibt: von Scham (20) ganz unten über Angst (100), Wut (150) und Stolz (175) bis zu Vernunft (400), Liebe (500) und Erleuchtung (700 bis 1000).\n\nDie wichtigste Stelle ist die 200, bei Hawkins die Ebene Mut. Sie ist seine Trennlinie. Darunter liegen Zustände, die Kraft kosten und über Druck, Abwehr oder Angriff wirken – Hawkins nennt das „Force". Ab 200 beginnen Zustände, die tragen und ohne Gegner auskommen – bei ihm „Power".\n\nKatrins Antwort kam von 175. Stolz fühlt sich stark an und liegt trotzdem unter der Linie: Er hängt davon ab, recht zu haben, und muss deshalb verteidigt werden, sobald jemand widerspricht.',
        },
        {
          kind: 'text',
          heading: 'Was an dieser Skala belegt ist – und was nicht',
          body: 'Bevor du die Skala benutzt, musst du wissen, woher die Zahlen kommen. Hawkins hat sie mit kinesiologischen Muskeltests ermittelt: Aus der Kraft, mit der ein Proband seinen ausgestreckten Arm gegen Druck hält, wird abgelesen, ob eine Aussage zutrifft. Kontrollierte Studien haben die angewandte Kinesiologie nicht als zuverlässiges Messverfahren bestätigt. Die Zahlen sind deshalb keine Messwerte. Aussagen, die auf ihnen aufbauen – etwa, welcher Anteil der Menschheit unter 200 liege –, lassen sich nicht überprüfen. Die oberen Ebenen ab 500 sind spirituelle Lehre, keine Psychologie.\n\nWas bleibt, ist die Reihenfolge. Sie ist ein brauchbares Vokabular für die Selbstbeobachtung: Sie gibt dir Wörter für den Unterschied zwischen „Ich verteidige mich gerade" und „Ich biete gerade etwas an". Dass schon das Benennen hilft, ist unabhängig von Hawkins belegt. Matthew Lieberman und Kollegen (2007) haben gezeigt, dass es die emotionale Reaktion dämpft, wenn man ein Gefühl in Worte fasst. Die Forschung nennt das Affect Labeling.\n\nSo nutzt du die Skala in dieser Lektion: als Leiter mit beschrifteten Sprossen, nicht als Messgerät. Die Zahlen stehen in der Grafik, weil die Ebenen bei Hawkins so bezeichnet sind. Die drei Gruppenüberschriften stammen nicht von ihm, sie sind eine Lesehilfe dieser App.',
        },
        {
          kind: 'ladder',
          title: 'Die Hawkins-Skala: 17 Ebenen von oben nach unten',
          groups: [
            {
              label: 'Ab 500 – spirituelle Stufen bei Hawkins',
              tone: 'muted',
              levels: [
                {
                  value: '700–1000',
                  label: 'Erleuchtung',
                  text: 'Bei Hawkins der Zustand der großen spirituellen Lehrer.',
                },
                {
                  value: '600',
                  label: 'Frieden',
                  text: 'Tiefe innere Ruhe, unabhängig von den Umständen.',
                },
                {
                  value: '540',
                  label: 'Freude',
                  text: 'Anhaltende Heiterkeit, die keinen Anlass braucht.',
                },
                {
                  value: '500',
                  label: 'Liebe',
                  text: 'Bedingungsloses Wohlwollen als Haltung, nicht als Gefühl.',
                  detail:
                    'Die vier Ebenen ab 500 sind spirituelle Lehre. Für schwierige Sätze im Projekt brauchst du sie nicht: Der Abschnitt zwischen Angst und Vernunft reicht aus.',
                },
              ],
            },
            {
              label: '200 bis 400 – trägt: du gestaltest',
              tone: 'strong',
              levels: [
                {
                  value: '400',
                  label: 'Vernunft',
                  text: 'Du verstehst und begründest.',
                  detail:
                    'Du argumentierst mit Daten, Zusammenhängen und Folgen, und ein besseres Argument der Gegenseite überzeugt dich. So klingt es: „Die Lasttests zeigen 800 Millisekunden bei 200 Nutzern. Mit Variante B kommen wir unter 300, sie kostet vier Tage mehr."',
                },
                {
                  value: '350',
                  label: 'Akzeptanz',
                  text: 'Du arbeitest mit dem, was ist.',
                  detail:
                    'Du hörst auf, dir eine andere Ausgangslage zu wünschen, und suchst den besten Weg unter den gegebenen Bedingungen. So klingt es: „Das Budget ist gekürzt, das ist entschieden. Was ist unter dieser Bedingung der beste Umfang?"',
                },
                {
                  value: '310',
                  label: 'Bereitwilligkeit',
                  text: 'Du bietest an.',
                  detail:
                    'Du gehst einen Schritt auf den anderen zu, ohne darauf zu warten, dass er den ersten macht. So klingt es: „Ich kann Ihnen bis morgen zwei Varianten aufbereiten. Würde Ihnen das für die Entscheidung helfen?"',
                },
                {
                  value: '250',
                  label: 'Neutralität',
                  text: 'Du musst nicht gewinnen.',
                  detail:
                    'Du hast eine Position und kannst damit leben, wenn die Entscheidung anders ausfällt. Das macht dich beweglich. So klingt es: „Ich empfehle Variante A. Wenn Sie sich für B entscheiden, setzen wir B um – ich nenne Ihnen nur das Risiko dabei."',
                },
                {
                  value: '200',
                  label: 'Mut',
                  text: 'Du sprichst an, was ist.',
                  detail:
                    'Die Trennlinie bei Hawkins. Du sagst, was du siehst und was du brauchst, als Ich-Aussage und ohne Angriff – auch wenn es unbequem ist. Die Angst ist dabei nicht weg, du sprichst trotzdem. So klingt es: „Ich sehe das anders und möchte es ansprechen: Mit diesem Termin entfallen die Lasttests."',
                  highlight: true,
                },
              ],
            },
            {
              label: 'Unter 200 – kostet Kraft: du verteidigst oder greifst an',
              tone: 'soft',
              levels: [
                {
                  value: '175',
                  label: 'Stolz',
                  text: 'Du musst recht behalten.',
                  detail:
                    'Du fühlst dich stark, solange niemand widerspricht. Bei Kritik verteidigst du deine Lösung, statt sie zu prüfen, weil ein Fehler in ihr sich wie ein Fehler an dir anfühlt. So klingt es: „Das machen wir seit Jahren so, und es hat immer funktioniert."',
                },
                {
                  value: '150',
                  label: 'Wut',
                  text: 'Du greifst an.',
                  detail:
                    'Du hast Energie, und sie richtet sich gegen eine Person. Du suchst einen Schuldigen und verwendest „immer" und „nie". So klingt es: „Sie ändern die Anforderungen jede Woche. So kann niemand arbeiten."',
                },
                {
                  value: '125',
                  label: 'Begierde',
                  text: 'Du willst etwas unbedingt haben.',
                  detail:
                    'Den Auftrag, die Zusage, die Anerkennung – du willst sie so dringend, dass du dafür Dinge versprichst, die du nicht halten kannst. So klingt es: „Das bekommen wir hin, kein Problem, auch bis zum Ersten."',
                },
                {
                  value: '100',
                  label: 'Angst',
                  text: 'Du sicherst dich ab.',
                  detail:
                    'Du erwartest, dass etwas Schlimmes folgt, wenn du klar sprichst. Also schwächst du ab, bis nichts mehr übrig ist, oder du schweigst. So klingt es: „Ich bin nicht sicher, vielleicht sehe ich das falsch, aber eventuell könnte der Termin etwas eng werden."',
                },
                {
                  value: '75',
                  label: 'Trauer',
                  text: 'Du hängst am Verlorenen.',
                  detail:
                    'Du bist bei dem, was nicht mehr zu ändern ist: der gestrichenen Funktion, dem verlorenen Auftrag, dem alten Team. So klingt es: „Früher hätte man uns bei so einer Entscheidung wenigstens gefragt."',
                },
                {
                  value: '50',
                  label: 'Apathie',
                  text: 'Du hast aufgegeben.',
                  detail:
                    'Du erwartest nicht mehr, dass dein Handeln etwas ändert, und tust nur noch das Verlangte. So klingt es: „Ist doch egal, was ich vorschlage. Die entscheiden sowieso anders."',
                },
                {
                  value: '30',
                  label: 'Schuld',
                  text: 'Du klagst dich an.',
                  detail:
                    'Du nimmst einen Fehler als Beweis gegen dich und entschuldigst dich mehrfach, statt ihn zu beheben. So klingt es: „Das ist allein mein Fehler, ich hätte das sehen müssen, es tut mir wirklich leid."',
                },
                {
                  value: '20',
                  label: 'Scham',
                  text: 'Du willst unsichtbar sein.',
                  detail:
                    'Du hältst nicht den Fehler für falsch, sondern dich. Du meldest dich nicht mehr zu Wort, lässt die Kamera aus und hoffst, dass niemand fragt. Einen typischen Satz gibt es hier nicht: Scham schweigt.',
                },
              ],
            },
          ],
          caption:
            'Die Zahlen sind die Bezeichnungen von Hawkins, keine Messwerte. Die drei Gruppen sind eine Lesehilfe dieser App. Für die Arbeit zählt der Bereich von Angst bis Vernunft.',
        },
        {
          kind: 'text',
          heading: 'Die Frage vor dem schwierigen Satz',
          body: 'Der praktische Kern ist eine einzige Frage, die du dir stellst, bevor du in einer heiklen Situation antwortest: Aus welcher Ebene spreche ich gleich?\n\nDie Frage wirkt, weil derselbe Inhalt je nach Ebene anders ankommt. „Der Termin ist nicht zu halten" kann eine Absicherung sein (Angst), ein Vorwurf (Wut), eine Belehrung (Stolz) oder eine Information mit Vorschlag (Mut, Vernunft). Die Wörter sind fast dieselben. Dein Gegenüber hört den Unterschied trotzdem – und antwortet auf die Ebene, nicht auf den Inhalt. Wer aus Wut spricht, bekommt Abwehr. Wer aus Stolz spricht, bekommt einen Machtkampf.\n\nDu erkennst die Ebene meist schneller am Impuls als am Gedanken. Angst will den Satz abschwächen oder verschlucken. Wut will ihn schärfer machen und sucht ein „immer". Stolz will erklären, warum du recht hast. Mut ist der Moment, in dem du etwas Unbequemes ruhig aussprichst und dabei merkst, dass dein Puls hoch ist.',
        },
        {
          kind: 'example',
          title: 'Im Lenkungsausschuss: Der IT-Leiter nennt dein Konzept „zu akademisch"',
          bad: '„Das Konzept folgt dem Vorgehen, das sich in unseren Projekten bewährt hat. Wenn Sie die Unterlagen vorab gelesen hätten, wäre das deutlich geworden."',
          good: '„Das möchte ich verstehen. An welcher Stelle passt es nicht zu Ihrem Betrieb? Wenn es die Umstellung im laufenden Monat ist, kann ich Ihnen dazu eine zweite Variante zeigen."',
          note: 'Die erste Antwort kommt aus Stolz: Sie verteidigt das Konzept und greift nebenbei an. Die zweite kommt aus Neutralität und Bereitwilligkeit – sie muss nicht gewinnen und bietet etwas an. In der Sache gibt sie nichts auf: Das Konzept bleibt auf dem Tisch, bis klar ist, was fehlt.',
        },
        {
          kind: 'text',
          heading: 'Derselbe Anlass, sechs Ebenen',
          body: 'Nimm Katrins Situation: Der Kunde kritisiert dein Konzept vor dem Lenkungsausschuss. Die Tabelle zeigt, wie die Antwort aus sechs verschiedenen Ebenen klingt und was sie auslöst. Lies sie mit der Frage, welche Zeile dir am vertrautesten ist.',
        },
        {
          kind: 'table',
          headers: ['Ebene', 'So klingt die Antwort', 'Was sie auslöst'],
          rows: [
            [
              'Angst (100)',
              '„Ja, da haben Sie sicher recht. Wir überarbeiten das komplett."',
              'Du gibst ein Konzept auf, ohne zu wissen, was daran nicht passt. Der Ausschuss zweifelt an deiner Arbeit.',
            ],
            [
              'Wut (150)',
              '„Die Anforderungen dafür kamen von Ihren eigenen Leuten. Vielleicht klären Sie das erst intern."',
              'Der Kunde muss sein Team verteidigen. Aus der Sachfrage wird ein Konflikt.',
            ],
            [
              'Stolz (175)',
              '„Dieses Vorgehen ist Standard und hat sich in vielen Projekten bewährt."',
              'Du hast vielleicht recht und verlierst trotzdem: Der Kunde fühlt sich belehrt und beharrt.',
            ],
            [
              'Mut (200)',
              '„Ich stehe hinter dem Konzept und möchte verstehen, wo es für Sie nicht passt."',
              'Die Position ist klar, das Gespräch bleibt offen. Der Kunde muss konkret werden.',
            ],
            [
              'Neutralität (250)',
              '„Gut möglich, dass ein Teil nicht passt. Welcher ist es?"',
              'Niemand muss gewinnen. Die Kritik wird zur Arbeitsgrundlage.',
            ],
            [
              'Akzeptanz (350)',
              '„So überzeugt Sie das Konzept nicht, das nehme ich als Stand. Was muss es leisten, damit Sie zustimmen können?"',
              'Du arbeitest mit der Lage, wie sie ist. Der Kunde nennt seine Bedingung.',
            ],
          ],
        },
        {
          kind: 'example',
          title: 'Der Kunde ändert zum dritten Mal eine abgestimmte Anforderung',
          bad: '„Sie ändern jede Woche die Anforderungen. So können wir nicht arbeiten."',
          good: '„Mich ärgert das, und ich sage Ihnen, warum: Die Maske ist zweimal abgestimmt und gebaut. Eine dritte Änderung kostet vier Tage. Ich brauche von Ihnen eine Entscheidung, welche Fassung gilt."',
          note: 'Beide Antworten enthalten Ärger. Die erste richtet ihn gegen die Person und verallgemeinert. Die zweite ist der Schritt von Wut zu Mut: Sie nennt den Ärger als Ich-Aussage, belegt ihn mit einem Sachverhalt und sagt, was du brauchst. Gelassen musst du dafür nicht sein.',
        },
        {
          kind: 'text',
          heading: 'Einen Schritt höher, nicht ganz nach oben',
          body: 'Der häufigste Fehler im Umgang mit der Skala ist der Versuch, direkt nach oben zu springen. Wer wütend ist und sich Akzeptanz verordnet, spielt Gelassenheit – und der Ärger kommt drei Sätze später als Spitze wieder heraus.\n\nDie brauchbare Regel lautet: Ziele einen Schritt höher. Gemeint ist nicht die nächste Zeile der Skala – niemand muss von Wut erst zu Stolz. Gemeint ist der nächste Zustand, den du ehrlich erreichst. Von den Ebenen unter 200 ist das fast immer Mut.\n\nVon Wut erreichst du Mut, indem du sagst, was dich stört, als Ich-Aussage statt als Vorwurf. Von Angst erreichst du Mut, indem du einen einzigen klaren Satz ohne Abschwächung sagst. Von Stolz erreichst du Mut, indem du zugibst, dass du die Antwort noch nicht kennst, und eine echte Frage stellst.\n\nDeshalb ist die 200 für die Arbeit die wichtigste Marke. Mut genügt, um ein Gespräch von Abwehr auf Gestaltung zu drehen. Neutralität und Akzeptanz folgen oft von selbst, wenn der erste klare Satz gesagt ist.',
        },
        {
          kind: 'example',
          title: 'Im Daily: Deine Story wird nicht fertig, und der Termin beim Kunden wackelt',
          bad: '„Also, ich bin da dran, es ist vielleicht noch ein bisschen was offen, aber ich denke, das könnte eventuell noch klappen."',
          good: '„Die Story wird bis Freitag nicht fertig, mir fehlen zwei Tage. Der Grund ist die Schnittstelle zum Archiv. Ich brauche heute eine Entscheidung, ob wir den Export verschieben."',
          note: 'Die erste Fassung kommt aus Angst: ein Satz voller Abschwächungen, nach dem niemand im Team weiß, woran er ist. Die zweite ist der Schritt auf die Ebene Mut. Die Angst vor der Reaktion ist dabei nicht verschwunden – der Satz wird trotzdem klar gesagt.',
        },
        {
          kind: 'text',
          heading: 'Drei Regeln für den Gebrauch',
          body: 'Die Skala ist ein Werkzeug für die Selbstbeobachtung. Außerhalb davon richtet sie Schaden an. Drei Regeln halten sie dort, wo sie nützt.\n\n1. Nur für deinen eigenen Zustand. Du kannst wissen, aus welcher Ebene du sprichst. Bei anderen rätst du. Und selbst wenn du richtig rätst: „Sie sind gerade im Stolz" hat noch kein Gespräch verbessert.\n2. Nie als Rangordnung von Menschen. Wer Kollegen oder Kunden nach Ebenen sortiert, benutzt die Skala selbst aus Stolz. Sie beschreibt Zustände, keine Personen und keinen Wert.\n3. Ein Zustand ist keine Eigenschaft. Derselbe Mensch ist morgens im Daily auf Vernunft, mittags nach einer Eskalations-E-Mail auf Wut und abends beim Gedanken an die Präsentation auf Angst. Die Frage lautet nie „Auf welcher Ebene bin ich?", sondern „Auf welcher bin ich jetzt gerade?"',
        },
        {
          kind: 'flow',
          title: 'Vor dem schwierigen Satz: vier Schritte',
          steps: [
            {
              label: 'Anhalten',
              text: 'Ein Atemzug, bevor du antwortest. Bei einer E-Mail: Entwurf speichern.',
            },
            {
              label: 'Benennen',
              text: 'Still für dich: „Das ist gerade Wut." Ein Wort genügt.',
            },
            {
              label: 'Einen Schritt höher zielen',
              text: 'Wie lautet der Satz aus Mut: Was sehe ich, was brauche ich?',
            },
            {
              label: 'Sprechen',
              text: 'Ich-Aussage, ein Sachverhalt, eine Bitte oder Frage.',
            },
          ],
          caption:
            'Schritt 2 ist der wirksame: Das Benennen schafft den Abstand, in dem du wählen kannst. Ohne ihn spricht die Ebene für dich.',
        },
        {
          kind: 'example',
          title: 'In der Retrospektive: Du kennst das Modell und wendest es auf einen Kollegen an',
          bad: '„Merkst du eigentlich, dass du gerade voll aus dem Stolz argumentierst? Das ist unter 200."',
          good: '„Ich merke, dass ich mich gerade verteidige, statt zuzuhören. Sag mir noch einmal, was dich an meinem Vorschlag stört."',
          note: 'Die erste Fassung macht aus dem Modell eine Waffe und kommt selbst aus Stolz: Du stellst dich über den Kollegen. Die zweite wendet die Skala auf den einzigen Menschen an, dessen Zustand du kennst. Oft genügt das, damit auch der andere die Verteidigung aufgibt.',
        },
        {
          kind: 'text',
          heading: 'Typische Muster – und wie du sie bei dir findest',
          body: 'Jeder hat eine oder zwei Ebenen, auf die er unter Druck zuverlässig fällt. Wer sie kennt, bemerkt sie früher. Prüfe an deinen letzten schwierigen Gesprächen, welches Muster deines ist.',
        },
        {
          kind: 'table',
          headers: ['Muster', 'Daran erkennst du es', 'Gegenmittel'],
          rows: [
            [
              'Aus Angst abschwächen',
              'Deine Sätze beginnen mit „vielleicht" oder „nur kurz", und nach dem Termin ärgerst du dich über das, was du nicht gesagt hast.',
              'Den einen wichtigen Satz vorher aufschreiben und ohne Abschwächung sagen.',
            ],
            [
              'Aus Wut angreifen',
              'Du verwendest „immer" und „nie" und schreibst E-Mails, die du am nächsten Morgen bereust.',
              'Ärger als Ich-Aussage mit einem einzelnen Sachverhalt. E-Mails über Nacht liegen lassen.',
            ],
            [
              'Aus Stolz recht behalten',
              'Du erklärst zum zweiten Mal, warum deine Lösung richtig ist, und hast noch keine Frage gestellt.',
              'Eine Frage stellen, deren Antwort du nicht kennst.',
            ],
            [
              'Gelassenheit spielen',
              'Du sagst „Alles gut", und zehn Minuten später rutscht dir eine spitze Bemerkung heraus.',
              'Nicht nach oben springen. Den Ärger benennen und einen Schritt höher zielen.',
            ],
            [
              'Andere einstufen',
              'Du denkst über einen Kollegen: „Der kommt auch nie über 150."',
              'Die Skala zurück auf dich richten: Aus welcher Ebene kommt dieser Gedanke?',
            ],
            [
              'Zahlen für Messwerte halten',
              'Du überlegst, ob du „eher 240 oder 260" bist.',
              'Nur die Reihenfolge nutzen. Die Zahlen sind Namen, keine Messung.',
            ],
          ],
        },
        {
          kind: 'phrases',
          title: 'Sätze zum Mitnehmen',
          items: [
            {
              situation: 'Kurz vor einer heiklen Antwort (Selbstgespräch)',
              phrase: 'Aus welcher Ebene spreche ich gleich?',
            },
            {
              situation: 'Du bist wütend und willst es ansprechen',
              phrase: 'Mich ärgert das, und ich sage Ihnen, warum: …',
            },
            {
              situation: 'Du fürchtest die Reaktion auf eine schlechte Nachricht',
              phrase: 'Die Story wird bis Freitag nicht fertig. Mir fehlen zwei Tage.',
            },
            {
              situation: 'Jemand kritisiert deine Lösung',
              phrase: 'Das möchte ich verstehen. An welcher Stelle passt es für Sie nicht?',
            },
            {
              situation: 'Du merkst mitten im Gespräch, dass du dich verteidigst',
              phrase:
                'Ich merke, dass ich mich gerade verteidige. Sagen Sie mir noch einmal, was Sie stört.',
            },
            {
              situation: 'Du hast eine Empfehlung, die Entscheidung liegt beim Kunden',
              phrase:
                'Ich empfehle A. Wenn Sie B wählen, setzen wir B um – ich nenne Ihnen nur das Risiko.',
            },
            {
              situation: 'Eine Entscheidung ist gegen deinen Vorschlag gefallen',
              phrase: 'Das ist entschieden. Was ist unter dieser Bedingung der beste Weg?',
            },
          ],
        },
        {
          kind: 'keypoints',
          title: 'Das Wichtigste in Kürze',
          points: [
            'Die Hawkins-Skala ordnet 17 innere Zustände von Scham (20) bis Erleuchtung (700 bis 1000). Trennlinie ist Mut bei 200: darunter Abwehr und Angriff, darüber Gestaltung.',
            'Die Zahlen sind keine Messwerte: Sie stammen aus kinesiologischen Muskeltests, die sich in kontrollierten Studien nicht als zuverlässiges Verfahren erwiesen haben. Nutze die Reihenfolge als Vokabular, nicht die Zahlen.',
            'Vor einem schwierigen Satz fragst du: Aus welcher Ebene spreche ich gleich? Schon das Benennen dämpft die Reaktion (Affect Labeling, Lieberman und Kollegen 2007).',
            'Stolz liegt unter 200, weil er davon abhängt, recht zu haben. Er klingt stark und verteidigt nur.',
            'Ziele einen Schritt höher, nicht ganz nach oben. Von Angst, Wut und Stolz ist Mut erreichbar: eine klare Ich-Aussage, ein Sachverhalt, eine Bitte.',
            'Nur für deinen eigenen Zustand im Moment. Nie, um andere einzustufen – und ein Zustand ist keine Eigenschaft.',
          ],
        },
      ],
      exercises: [
        {
          kind: 'quiz',
          id: 'models-hawkins-q1',
          question: 'Wo liegt bei Hawkins die Trennlinie, und was trennt sie?',
          options: [
            {
              text: 'Bei 200, der Ebene Mut: darunter Zustände, die Kraft kosten und über Druck, Abwehr oder Angriff wirken, darüber Zustände, die tragen.',
              correct: true,
              explanation:
                'Richtig. Hawkins nennt die beiden Seiten „Force" und „Power". Für die Arbeit ist das die nützlichste Marke, weil Mut von den unteren Ebenen aus erreichbar ist.',
            },
            {
              text: 'Bei 500, der Ebene Liebe: darunter Denken, darüber Fühlen.',
              correct: false,
              explanation:
                'Ab 500 beginnen bei Hawkins die spirituellen Stufen. Seine Trennlinie zwischen Zuständen, die Kraft kosten, und solchen, die tragen, liegt deutlich tiefer.',
            },
            {
              text: 'Bei 175, der Ebene Stolz: Ab hier fühlt man sich stark.',
              correct: false,
              explanation:
                'Stolz fühlt sich stark an, liegt aber unter der Linie. Er hängt davon ab, recht zu haben, und kippt bei Kritik in Verteidigung.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'models-hawkins-q2',
          question: 'Wie sind die Zahlenwerte der Hawkins-Skala entstanden, und was folgt daraus?',
          options: [
            {
              text: 'Durch kinesiologische Muskeltests, die sich in kontrollierten Studien nicht als zuverlässiges Messverfahren erwiesen haben. Die Zahlen sind keine Messwerte, brauchbar ist die Reihenfolge als Vokabular.',
              correct: true,
              explanation:
                'Genau. Deshalb sind auch Aussagen wie der Anteil der Menschheit unter 200 nicht überprüfbar. Der Nutzen für dich liegt im Benennen des eigenen Zustands, und der ist unabhängig von Hawkins belegt.',
            },
            {
              text: 'Durch psychologische Tests mit großen Stichproben. Die Werte sind statistisch abgesichert.',
              correct: false,
              explanation:
                'Solche Studien liegen der Skala nicht zugrunde. Hawkins hat die Werte mit Muskeltests ermittelt, einem Verfahren, das kontrollierten Prüfungen nicht standgehalten hat.',
            },
            {
              text: 'Durch Messung von Hirnströmen. Die Skala gibt eine Frequenz des Bewusstseins an.',
              correct: false,
              explanation:
                'Eine physikalische Messgröße ist die Skala nicht. Die Zahlen stammen aus kinesiologischen Muskeltests und sind Bezeichnungen, keine Messwerte.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'models-hawkins-q3',
          question:
            'Warum liegt Stolz auf der Skala unter der Trennlinie, obwohl er sich stark anfühlt?',
          options: [
            {
              text: 'Weil er davon abhängt, recht zu haben: Bei Kritik muss er verteidigt werden und kippt in Abwehr oder Angriff.',
              correct: true,
              explanation:
                'Richtig. Im Projekt erkennst du ihn daran, dass du deine Lösung zum zweiten Mal erklärst, statt eine Frage zu stellen.',
            },
            {
              text: 'Weil Selbstbewusstsein im Beruf grundsätzlich schadet.',
              correct: false,
              explanation:
                'Das sagt die Skala nicht. Eine klare Position zu vertreten ist Mut oder Vernunft. Stolz ist die Variante, die Widerspruch nicht aushält.',
            },
            {
              text: 'Weil Stolz nur eine schwächere Form von Wut ist.',
              correct: false,
              explanation:
                'Es sind verschiedene Zustände: Wut greift an, Stolz verteidigt die eigene Überlegenheit. Gemeinsam ist ihnen nur, dass beide einen Gegner brauchen.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'models-hawkins-q4',
          question:
            'Du liest eine E-Mail des Kunden und bist wütend. In zehn Minuten beginnt der Termin mit ihm. Was empfiehlt die Lektion?',
          options: [
            {
              text: 'Einen Schritt höher zielen: den Ärger für dich benennen und im Termin als Ich-Aussage mit Sachverhalt und Bitte ansprechen.',
              correct: true,
              explanation:
                'Richtig. Von Wut ist Mut erreichbar. Du musst nicht gelassen sein, du musst nur vom Vorwurf zur Ich-Aussage wechseln.',
            },
            {
              text: 'Dir Akzeptanz verordnen und im Termin so tun, als wäre nichts.',
              correct: false,
              explanation:
                'Der Sprung über mehrere Ebenen gelingt selten. Gespielte Gelassenheit hält ein paar Sätze, dann kommt der Ärger als Spitze heraus.',
            },
            {
              text: 'Den Ärger nutzen und dem Kunden deutlich sagen, dass es so nicht weitergeht.',
              correct: false,
              explanation:
                'Das ist die Ebene Wut selbst. Der Kunde antwortet auf den Angriff mit Abwehr, und über die Sache sprecht ihr danach nicht mehr.',
            },
          ],
        },
        {
          kind: 'scenario',
          id: 'models-hawkins-s1',
          situation:
            'Architektur-Runde im Team. Du hast vor zwei Wochen ein Caching-Konzept vorgestellt, das beschlossen wurde. Heute sagt dein Kollege Jan vor allen: „Ich habe mir das noch einmal angesehen. Bei den Stammdaten bekommen wir damit veraltete Werte in der Anzeige. Ich glaube, das Konzept trägt so nicht." Dir wird warm, und dein erster Impuls ist, die Entscheidung von vor zwei Wochen zu verteidigen.',
          choices: [
            {
              text: 'Du atmest einmal durch, benennst für dich „Das ist Stolz" und sagst: „Zeig mir den Fall mit den Stammdaten. Wenn das so ist, müssen wir an der Stelle nachbessern."',
              quality: 'best',
              feedback:
                'Du hast die Ebene bemerkt, benannt und einen Schritt höher angesetzt. Die Bitte prüft Jans Einwand in der Sache. Ob das Konzept trägt, klärt sich am Fall – und du bleibst derjenige, der es verantwortet.',
            },
            {
              text: 'Du sagst: „Okay, dann nehmen wir das Caching eben wieder raus, wenn du meinst."',
              quality: 'ok',
              feedback:
                'Du vermeidest den Machtkampf, aber du gibst ein beschlossenes Konzept auf, ohne den Einwand geprüft zu haben. Das ist Nachgeben, keine Neutralität. Vielleicht genügt eine Ausnahme für die Stammdaten.',
            },
            {
              text: 'Du sagst: „Das haben wir vor zwei Wochen ausführlich diskutiert und entschieden. Die Stammdaten ändern sich so selten, dass das in der Praxis keine Rolle spielt."',
              quality: 'bad',
              feedback:
                'Das ist die Antwort aus Stolz: Sie verteidigt die Entscheidung, statt den Fall anzusehen. Wenn Jan recht hat, erfahrt ihr es später vom Kunden – und Jan überlegt sich beim nächsten Mal, ob er etwas sagt.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'models-hawkins-f1',
          task: 'Schreibe eine Antwort auf drei Ebenen. Situation: Im Sprint-Review sagt der Product Owner des Kunden, Herr Albers, vor allen Beteiligten: „Das Team hat diesen Sprint wieder nicht geliefert, was zugesagt war." Tatsächlich fehlt eine von sieben Stories, weil die Testdaten des Kunden vier Tage zu spät kamen.\n\nSchreibe deine Antwort dreimal: (a) aus Angst, (b) aus Wut, (c) aus Mut. Notiere zu (c) in einem Satz, woran man die Ebene erkennt.',
          placeholder:
            '(a) Angst: „…"\n(b) Wut: „…"\n(c) Mut: „…"\nDaran erkennt man die Ebene Mut: …',
          sampleSolution:
            '(a) Angst: „Ja, das tut uns leid, das war vielleicht etwas optimistisch geplant. Wir schauen, dass wir das irgendwie aufholen."\n(b) Wut: „Das liegt ja wohl an Ihnen. Hätten Sie die Testdaten pünktlich geliefert, wäre alles fertig."\n(c) Mut: „Sechs von sieben Stories sind fertig. Die siebte fehlt, weil die Testdaten vier Tage nach dem vereinbarten Termin kamen. Ich möchte, dass wir heute einen festen Liefertermin für die Daten des nächsten Sprints vereinbaren."\n\nDaran erkennt man die Ebene Mut: Die Antwort nennt den Sachverhalt vollständig, auch den unbequemen Teil, greift niemanden an und endet mit dem, was gebraucht wird. Fassung (a) übernimmt eine Schuld, die nicht besteht. Fassung (b) enthält dieselbe Tatsache wie (c), aber als Vorwurf.',
          checklist: [
            'Fassung (a) schwächt ab oder übernimmt Schuld, die nicht besteht.',
            'Fassung (b) richtet sich gegen die Person oder verallgemeinert.',
            'Fassung (c) nennt den Sachverhalt mit Zahl oder Datum.',
            'Fassung (c) kommt ohne Vorwurf und ohne Abschwächung aus.',
            'Fassung (c) endet mit einer Bitte, einer Frage oder einem Vorschlag.',
          ],
        },
        {
          kind: 'scenario',
          id: 'models-hawkins-s2',
          situation:
            'Du betreust als Consultant die Einführung eines Ticketsystems. Der Bereichsleiter des Kunden, Herr Dorn, ruft dich an und ist laut: „Meine Leute verlieren seit dem Go-live jeden Tag eine Stunde mit Ihrem System. Wenn das bis Freitag nicht besser wird, ziehen wir den Stecker." Du weißt, dass sein Team die angebotene Schulung abgesagt hat. Du merkst, wie dein Ärger steigt.',
          choices: [
            {
              text: '„Eine Stunde am Tag ist zu viel. Ich möchte wissen, wo die Zeit verloren geht. Kann ich morgen früh zwei Ihrer Mitarbeiter eine halbe Stunde bei der Arbeit begleiten? Dann sage ich Ihnen bis Mittwoch, was wir bis Freitag ändern können – und wo eine Schulung der schnellere Weg ist."',
              quality: 'best',
              feedback:
                'Du antwortest nicht auf seine Wut, sondern von einer Ebene, die trägt: Bereitwilligkeit mit einem konkreten Angebot. Die abgesagte Schulung bleibt nicht unter dem Tisch, sie kommt als Lösung zurück statt als Vorwurf.',
            },
            {
              text: '„Ich verstehe Ihren Ärger. Ich nehme das mit und melde mich bis morgen mit einem Vorschlag."',
              quality: 'ok',
              feedback:
                'Du greifst nicht an und verschaffst dir Zeit, um aus dem Ärger herauszukommen – das ist legitim. Aber Herr Dorn hat danach nichts in der Hand, und du weißt immer noch nicht, wo die Stunde verloren geht.',
            },
            {
              text: '„Herr Dorn, Ihr Team hat die Schulung abgesagt, die genau das verhindert hätte. Das System funktioniert, es wird nur nicht richtig bedient."',
              quality: 'bad',
              feedback:
                'Sachlich hast du einen Punkt, aber der Satz kommt aus Wut und Stolz zugleich. Herr Dorn muss jetzt sein Team verteidigen, und die Drohung mit dem Stecker wird wahrscheinlicher. Dieselbe Information hätte als Angebot gewirkt.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'models-hawkins-f2',
          task: 'Transfer auf deinen Alltag: Nimm ein Gespräch oder eine E-Mail aus den letzten zwei Wochen, nach der du unzufrieden mit dir warst. Bestimme, aus welcher Ebene du gesprochen oder geschrieben hast und woran du das erkennst. Formuliere dann denselben Inhalt einen Schritt höher. Notiere zum Schluss, auf welche Ebene du unter Druck am häufigsten fällst.',
          placeholder:
            'Die Situation: …\nMein Satz damals: „…"\nDie Ebene, aus der er kam: …\nDaran erkenne ich sie: …\nEinen Schritt höher wäre: …\nDerselbe Inhalt von dort: „…"\nMeine häufigste Ebene unter Druck: …',
          sampleSolution:
            'Für deine eigene Situation gibt es keine einzig richtige Lösung. So kann ein vollständiger Eintrag aussehen:\n\nDie Situation: Die Projektleiterin hat mir am Donnerstag eine zusätzliche Auswertung für den Kunden aufgetragen.\nMein Satz damals: „Klar, mache ich." Abends habe ich mich bei einem Kollegen darüber beschwert.\nDie Ebene, aus der er kam: Angst – vor dem Eindruck, nicht belastbar zu sein.\nDaran erkenne ich sie: Ich habe zugestimmt, obwohl ich wusste, dass es nicht passt, und den Ärger woanders abgeladen.\nEinen Schritt höher wäre: Mut.\nDerselbe Inhalt von dort: „Die Auswertung kann ich machen. Dann wird die Schnittstelle erst am Dienstag fertig. Was hat Vorrang?"\nMeine häufigste Ebene unter Druck: Angst bei Vorgesetzten, Stolz bei fachlicher Kritik von Kollegen.',
          checklist: [
            'Ich habe einen echten Satz aus einer konkreten Situation aufgeschrieben.',
            'Ich habe die Ebene an einem Merkmal festgemacht, nicht nur geraten.',
            'Meine neue Fassung liegt einen Schritt höher, nicht ganz oben.',
            'Die neue Fassung enthält denselben Inhalt wie die alte.',
            'Ich habe die Skala nur auf mich angewendet, nicht auf die andere Person.',
          ],
        },
      ],
    },
    {
      id: 'models-learning-zone',
      title: 'Komfortzone, Lernzone, Panikzone: wo du wächst',
      theory: [
        {
          kind: 'text',
          heading: 'Zweimal raus aus der Komfortzone',
          body: 'David und Selin sind Entwickler im selben Team, beide fachlich stark, beide haben seit Jahren nichts außerhalb des Teams präsentiert. Ihre Teamleiterin Ines will das ändern.\n\nBei David meint sie es gut und macht es schnell: Am Dienstag überträgt sie ihm die Quartalspräsentation am Donnerstag – vor dem Vorstand des Kunden, fünfundzwanzig Personen, mit der Kostenprognose, die bisher ein Kollege gepflegt hat. „Da wächst du rein." David verliert nach drei Minuten den Faden, liest die Folien ab und kann die Rückfrage des Finanzvorstands nicht beantworten. Ines übernimmt. Danach sagt er: „Ich habe es ja gesagt. Ich kann das nicht." Ein Jahr lang lehnt er jede Präsentation ab.\n\nMit Selin geht Ines anders vor. Selin zeigt zuerst ihr eigenes Feature im internen Review. Zwei Wochen später stellt sie dasselbe Feature im Sprint-Review vor drei Ansprechpartnern des Kunden vor, Ines sitzt dabei und übernimmt die kaufmännischen Fragen. Nach vier Monaten trägt Selin den technischen Teil der Quartalspräsentation selbst vor.\n\nBeide haben ihre Komfortzone verlassen. Selin ist in der Lernzone gelandet, David in der Panikzone. Der Unterschied lag nicht im Talent, sondern in der Dosis.',
        },
        {
          kind: 'text',
          heading: 'Drei Zonen: Komfort, Lernen, Panik',
          body: 'Das Lernzonenmodell teilt Anforderungen in drei Bereiche, die wie Ringe umeinander liegen. Im deutschsprachigen Raum wird es meist dem Erlebnispädagogen Tom Senninger zugeschrieben („Abenteuer leiten – in Abenteuern lernen", 2000).\n\nKomfortzone: Was du sicher kannst. Routine, vertraute Menschen, bekannte Themen. Hier arbeitest du zuverlässig und erholst dich.\nLernzone: Was dich fordert, aber machbar ist. Du bist angespannt, musst dich vorbereiten und machst Fehler – Fehler, die du dir leisten kannst.\nPanikzone: Was dich überfordert. Die Anspannung ist so hoch, dass du nichts mehr aufnimmst. Du lernst dort nichts über die Sache, nur etwas über dich: dass du so etwas künftig meidest.\n\nVerwandt ist ein Gedanke des Psychologen Lew Wygotski, die Zone der nächsten Entwicklung: Am besten lernst du, was du allein noch nicht schaffst, mit Unterstützung aber gerade so. Das Lernzonenmodell ist eine Faustregel aus der pädagogischen Praxis, kein vermessenes Modell – es gibt keinen Test, der dir sagt, wo deine Lernzone endet. Als Sortierhilfe vor einer Zusage taugt es trotzdem.',
        },
        {
          kind: 'circles',
          title: 'Drei Zonen – Beispiele aus dem Beratungsalltag',
          rings: [
            {
              label: 'Komfortzone – das kannst du sicher',
              items: ['Daily im eigenen Team', 'Code-Review', 'Status an die Projektleitung'],
            },
            {
              label: 'Lernzone – fordert dich, ist machbar',
              items: [
                'eigenes Feature im Review',
                'Sprint-Review vor drei Kunden',
                'Workshop mit Rückhalt',
              ],
            },
            {
              label: 'Panikzone – überfordert dich',
              items: [
                'Vorstandstermin über Nacht',
                'fremdes Thema vor Publikum',
                'Eskalation allein führen',
              ],
            },
          ],
          caption:
            'So sehen die Ringe für David aus der Eingangsgeschichte aus. Deine sind anders gefüllt: Was für eine Kollegin Routine ist, kann für dich Panikzone sein – und umgekehrt.',
        },
        {
          kind: 'text',
          heading: 'Die Grenzen sind persönlich und beweglich',
          body: 'Drei Eigenschaften des Modells entscheiden darüber, ob du es richtig anwendest.\n\nDie Komfortzone ist kein Makel. Der verbreitete Spruch, das Leben beginne am Ende der Komfortzone, übersieht, wozu sie da ist: Dort lieferst du verlässlich, und dort erholst du dich von der Lernzone. Wer jede Woche an allen Fronten Neues tut, lernt nicht schneller, er erschöpft.\n\nDie Grenzen sind persönlich. Ob eine Aufgabe in der Lernzone liegt, steht nicht in der Aufgabe. Dieselbe Präsentation ist für Selin im vierten Monat Lernzone und war für David Panikzone. Deshalb kann niemand von außen sicher sagen, was dir zuzumuten ist – und du nicht, was einem Kollegen zuzumuten ist.\n\nDie Grenzen verschieben sich. Was du mehrfach in der Lernzone getan hast, wandert in die Komfortzone: Selins Sprint-Review ist nach dem fünften Mal Routine. Das gilt auch rückwärts. Wer ein Jahr lang nicht präsentiert, findet die Bühne weiter draußen wieder als vorher.',
        },
        {
          kind: 'spectrum',
          title: 'Woran du merkst, in welcher Zone du gerade bist',
          lowPole: 'Unterforderung',
          highPole: 'Überforderung',
          zones: [
            {
              label: 'Komfortzone',
              text: 'Du arbeitest nebenbei, nichts überrascht dich. Am Ende des Tages weißt du nichts Neues.',
            },
            {
              label: 'Lernzone',
              text: 'Du bist angespannt und wach, bereitest dich gründlicher vor als sonst und bemerkst deine Fehler, während sie passieren.',
              highlight: true,
            },
            {
              label: 'Panikzone',
              text: 'Dein Kopf wird leer, du klammerst dich an den Text. Danach erinnerst du dich an das Gefühl, nicht an den Inhalt.',
            },
          ],
          caption:
            'Nervosität allein zeigt nicht die Panikzone an – sie gehört zur Lernzone. Das Warnsignal ist, dass du nicht mehr aufnimmst, was im Raum geschieht.',
        },
        {
          kind: 'example',
          title:
            'Die Teamleiterin bietet dir die Quartalspräsentation vor dem Vorstand an – in zwei Tagen',
          bad: '„Nein, das ist nichts für mich. Ich bin kein Präsentator."',
          good: '„Ich möchte da hin, aber in zwei Tagen und mit dem Kostenthema ist das für mich zu viel auf einmal. Vorschlag: Ich übernehme am Donnerstag den Teil zur Schnittstelle, den kenne ich, und du den Rest. Beim nächsten Quartal nehme ich einen größeren Teil."',
          note: 'Die erste Antwort verteidigt die Komfortzone mit einem Etikett. Die zweite lehnt nicht ab und springt nicht: Sie verhandelt die Dosis. Ein bekanntes Thema vor großem Publikum ist eine neue Sache statt drei – und die Teamleiterin bekommt eine Zusage mit Richtung.',
        },
        {
          kind: 'text',
          heading: 'Dosieren: eine Stellschraube auf einmal',
          body: 'Ob eine Aufgabe in der Lernzone oder in der Panikzone landet, hängt selten an einer einzelnen Schwierigkeit. Es hängt daran, wie viele auf einmal neu sind. David hatte drei gleichzeitig: ein großes Publikum, ein fremdes Thema und zwei Tage Vorlauf.\n\nDie Regel für die Dosis: Verändere eine Stellschraube und halte die anderen im Gewohnten. Wer zum ersten Mal vor zwanzig Personen spricht, nimmt ein Thema, das er im Schlaf kennt. Wer ein neues Thema vorstellt, tut es zuerst im eigenen Team. Die Tabelle zeigt sechs Stellschrauben, die im Beratungsalltag immer wieder vorkommen.',
        },
        {
          kind: 'table',
          headers: ['Stellschraube', 'Gewohnt', 'Ein Schritt weiter'],
          rows: [
            ['Publikum', 'das eigene Team', 'drei Ansprechpartner des Kunden'],
            ['Thema', 'dein eigenes Feature', 'ein Thema, in das du dich einarbeiten musst'],
            [
              'Tragweite',
              'ein Zwischenstand, nichts wird entschieden',
              'eine Entscheidung hängt am Termin',
            ],
            ['Rolle', 'du trägst einen Teil bei', 'du leitest den Termin'],
            ['Rückhalt', 'eine erfahrene Kollegin sitzt dabei', 'du bist allein beim Kunden'],
            [
              'Vorlauf',
              'eine Woche Vorbereitung mit Probedurchlauf',
              'zwei Tage, kein Probedurchlauf',
            ],
          ],
        },
        {
          kind: 'example',
          title: 'Du planst deinen ersten Anforderungsworkshop beim Kunden',
          bad: 'Du sagst zu, den ganztägigen Workshop mit zwölf Teilnehmern aus vier Abteilungen allein zu leiten – zu einem Fachgebiet, das du seit einer Woche kennst.',
          good: 'Du schlägst vor: „Ich leite den Block am Vormittag zum Antragsprozess, den kenne ich aus dem Vorprojekt. Sandra leitet den Nachmittag, und ich schreibe mit. Den nächsten Workshop leite ich ganz."',
          note: 'Im ersten Fall sind Rolle, Publikum, Thema und Rückhalt gleichzeitig neu. Im zweiten ist es nur die Rolle, für einen halben Tag und mit einer erfahrenen Kollegin im Raum. Der Nachmittag ist dabei nicht verloren: Wer zusieht und mitschreibt, bereitet die zweite Hälfte für das nächste Mal vor.',
        },
        {
          kind: 'text',
          heading: 'Unterstützung verschiebt die Grenze',
          body: 'Wygotskis Gedanke hat eine praktische Folge: Unterstützung kann aus einer Aufgabe der Panikzone eine der Lernzone machen. Du musst die Aufgabe dafür nicht immer kleiner machen, du kannst dir etwas dazustellen. Drei Formen kommen im Projekt häufig vor.\n\nVorbereitung: Ein Probedurchlauf vor zwei Kollegen sorgt dafür, dass der Termin beim Kunden nicht mehr dein erstes Mal ist. Die drei wahrscheinlichsten Fragen vorab zu beantworten, verkleinert das Unbekannte.\nRückhalt im Raum: Eine Kollegin, mit der vorher vereinbart ist, welche Fragen sie übernimmt. Wichtig ist die Absprache – wer ungefragt gerettet wird, lernt vor allem, dass er gerettet werden muss.\nEin Ausgang: Ein Satz für den Moment, in dem es zu viel wird. „Das kläre ich und melde mich bis morgen" hält dich im Gespräch.\n\nFür alle, die andere entwickeln – als Teamleiterin, als erfahrener Kollege, als Mentor –, gilt dieselbe Logik. „Da wächst du rein" ist keine Unterstützung. Gut gemeinte Überforderung ist ein sicherer Weg, jemandem beizubringen, dass er etwas nicht kann. Frag vorher, was daran neu ist, und stell den Rückhalt dazu. Wie du solche Schritte für Auftritte über Wochen staffelst, zeigt die Übungstreppe im Modul „Mindset für den Auftritt".',
        },
        {
          kind: 'example',
          title: 'Du übergibst einem jüngeren Kollegen zum ersten Mal einen Kundentermin',
          bad: '„Den Abstimmungstermin am Donnerstag machst du allein. Ins kalte Wasser, so habe ich es auch gelernt."',
          good: '„Ich möchte, dass du den Abstimmungstermin am Donnerstag leitest. Was daran wäre neu für dich? … Gut, dann machen wir am Mittwoch einen Durchlauf. Ich sitze dabei und übernehme nur, wenn es um die Vertragsfragen geht."',
          note: 'Das kalte Wasser hat bei denen funktioniert, für die es zufällig Lernzone war – die anderen erzählen später nicht davon. Die zweite Fassung fragt nach der persönlichen Grenze, statt sie zu raten, und vereinbart den Rückhalt vorher. Der Kollege leitet trotzdem den ganzen Termin.',
        },
        {
          kind: 'flow',
          title: 'Bevor du zusagst: die Dosis in fünf Schritten prüfen',
          steps: [
            {
              label: 'Neues zählen',
              text: 'Publikum, Thema, Tragweite, Rolle, Rückhalt, Vorlauf: Was davon ist neu?',
            },
            {
              label: 'Auf eins kürzen',
              text: 'Mehr als eine Stellschraube neu? Verhandle Umfang, Rolle oder Termin.',
            },
            {
              label: 'Rückhalt einbauen',
              text: 'Probedurchlauf, Kollegin im Raum, ein Satz als Ausgang.',
            },
            {
              label: 'Zusagen',
              text: 'Mit dem, was du brauchst: „Ich mache das, wenn …"',
            },
            {
              label: 'Auswerten',
              text: 'Was war Lernzone, was zu viel? Den nächsten Schritt festlegen.',
            },
          ],
          caption:
            'Verhandelt wird die Dosis, nicht das Ob. Wer nur Ja oder Nein kennt, landet abwechselnd in der Panikzone und in der Komfortzone.',
        },
        {
          kind: 'example',
          title: 'Selbstgespräch: Eine Präsentation vor dem Kundenvorstand ist dir entglitten',
          bad: '„Ich habe es gewusst. Ich kann das einfach nicht, und ich mache es nie wieder."',
          good: '„Das war Panikzone: großes Publikum, fremdes Thema, zwei Tage Vorlauf – drei neue Dinge auf einmal. Über mein Präsentieren sagt das wenig. Nächsten Monat stelle ich mein eigenes Feature im Sprint-Review vor."',
          note: 'Der erste Gedanke zieht aus einer falschen Dosis einen Schluss über die eigene Fähigkeit. Genau so lehrt die Panikzone Vermeidung. Der zweite benennt, was zu viel war, und legt gleich einen Versuch in der Lernzone fest – je länger die Pause, desto weiter rückt die Bühne nach außen.',
        },
        {
          kind: 'text',
          heading: 'Typische Muster – und wie du sie bei dir findest',
          body: 'Mit den Zonen kann man sich nach zwei Seiten verschätzen: zu wenig wagen oder zu viel auf einmal. Beide Fehler haben dasselbe Ergebnis – die Komfortzone wächst nicht. Prüfe an deinem letzten halben Jahr, welches Muster du kennst.',
        },
        {
          kind: 'table',
          headers: ['Muster', 'Daran erkennst du es', 'Gegenmittel'],
          rows: [
            [
              'Die Komfortzone zum Etikett machen',
              'Du sagst „Ich bin halt kein Moderator" und meinst: Ich habe es seit zwei Jahren nicht getan.',
              'Einen Schritt mit einer einzigen neuen Stellschraube suchen und ansagen.',
            ],
            [
              'Der Sprung ins kalte Wasser',
              'Du sagst Ja zu einer Aufgabe, bei der Publikum, Thema und Tragweite gleichzeitig neu sind.',
              'Vor der Zusage zählen, was neu ist, und auf eins kürzen.',
            ],
            [
              'Aus der Panikzone ein Urteil ziehen',
              'Nach einem misslungenen Termin lehnst du alles Ähnliche ab.',
              'Die Dosis auswerten statt dich selbst – und bald einen kleineren Versuch ansetzen.',
            ],
            [
              'Nur Ja oder Nein kennen',
              'Auf ein Angebot antwortest du mit Annahme oder Ablehnung, nie mit einer Bedingung.',
              'Die Dosis verhandeln: „Ich mache das, wenn …".',
            ],
            [
              'Dauerhaft in der Lernzone',
              'Seit Monaten ist jede Woche etwas neu, und du bist auch nach dem Urlaub müde.',
              'Routineaufgaben bewusst behalten. Erholung findet in der Komfortzone statt.',
            ],
            [
              'Andere ins kalte Wasser werfen',
              'Du sagst „Da wächst du rein", ohne zu fragen, was für den anderen neu ist.',
              'Vorher fragen, Rückhalt vereinbaren, danach gemeinsam auswerten.',
            ],
          ],
        },
        {
          kind: 'phrases',
          title: 'Sätze zum Mitnehmen',
          items: [
            {
              situation: 'Dir wird eine Aufgabe angeboten, die in dieser Form zu groß ist',
              phrase:
                'Ich möchte das machen. So ist es mir zu viel auf einmal – ich übernehme den Teil zu …',
            },
            {
              situation: 'Du willst von dir aus einen Schritt in die Lernzone gehen',
              phrase: 'Ich würde im nächsten Sprint-Review gern mein Feature selbst vorstellen.',
            },
            {
              situation: 'Du brauchst Rückhalt bei einem ersten Mal',
              phrase:
                'Kannst du dabeisitzen und die Vertragsfragen übernehmen? Den Rest leite ich.',
            },
            {
              situation: 'Im Termin wird es dir zu viel',
              phrase: 'Das kläre ich und melde mich bis morgen Mittag bei Ihnen.',
            },
            {
              situation: 'Etwas ist dir entglitten (Selbstgespräch)',
              phrase: 'Was davon war neu – und was nehme ich beim nächsten Mal heraus?',
            },
            {
              situation: 'Du übergibst jemandem eine neue Aufgabe',
              phrase: 'Was daran wäre neu für dich, und was brauchst du von mir?',
            },
            {
              situation: 'Jemand sagt dir, du würdest da schon hineinwachsen',
              phrase:
                'Gern. Dafür brauche ich einen Probedurchlauf und dich beim ersten Mal im Raum.',
            },
          ],
        },
        {
          kind: 'keypoints',
          title: 'Das Wichtigste in Kürze',
          points: [
            'Drei Zonen: In der Komfortzone lieferst du und erholst dich, in der Lernzone wächst du, in der Panikzone lernst du nur Vermeidung.',
            'Das Lernzonenmodell (meist Tom Senninger zugeschrieben) ist eine Faustregel, kein vermessenes Modell. Die Grenzen sind persönlich – niemand kann sie von außen sicher bestimmen.',
            'Die Grenzen verschieben sich mit Übung nach außen und rücken zurück, wenn du lange aussetzt.',
            'Dosiere über eine Stellschraube: Publikum, Thema, Tragweite, Rolle, Rückhalt oder Vorlauf – eine davon neu, der Rest gewohnt.',
            'Unterstützung kann aus Panikzone Lernzone machen: Probedurchlauf, abgesprochener Rückhalt im Raum, ein Satz als Ausgang.',
            'Verhandle die Dosis, statt nur Ja oder Nein zu sagen – für dich selbst und wenn du anderen etwas überträgst.',
          ],
        },
      ],
      exercises: [
        {
          kind: 'quiz',
          id: 'models-learning-zone-q1',
          question: 'Was passiert nach dem Lernzonenmodell in der Panikzone?',
          options: [
            {
              text: 'Die Überforderung ist so groß, dass du nichts über die Sache lernst – du lernst vor allem, solche Situationen künftig zu meiden.',
              correct: true,
              explanation:
                'Richtig. Deshalb ist der Sprung ins kalte Wasser riskant: Er kann genau das Gegenteil dessen bewirken, was er soll.',
            },
            {
              text: 'Du lernst am schnellsten, weil der Druck am höchsten ist.',
              correct: false,
              explanation:
                'Das ist die Logik hinter „Da wächst du rein". Ab einem bestimmten Punkt nimmst du nichts mehr auf. Fordernd und machbar ist die Lernzone, nicht die Panikzone.',
            },
            {
              text: 'Du lernst dasselbe wie in der Lernzone, es fühlt sich nur schlechter an.',
              correct: false,
              explanation:
                'Der Unterschied liegt nicht nur im Gefühl. In der Lernzone bemerkst du deine Fehler und kannst reagieren, in der Panikzone bleibt vom Termin vor allem die Erinnerung an die Überforderung.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'models-learning-zone-q2',
          question: 'Welche Rolle hat die Komfortzone im Modell?',
          options: [
            {
              text: 'Sie ist der Bereich, in dem du zuverlässig lieferst und dich erholst – und sie wächst, wenn du regelmäßig in die Lernzone gehst.',
              correct: true,
              explanation:
                'Genau. Sie ist kein Makel, sondern die Basis. Wer sie nie verlässt, hat ein Problem – wer sie nie aufsucht, auch.',
            },
            {
              text: 'Sie ist der Bereich, den du so schnell wie möglich dauerhaft verlassen solltest.',
              correct: false,
              explanation:
                'Wer dauerhaft außerhalb arbeitet, erschöpft. Lernen braucht den Wechsel zwischen Fordern und Erholen.',
            },
            {
              text: 'Sie ist bei allen Menschen in einem Beruf etwa gleich groß.',
              correct: false,
              explanation:
                'Die Grenzen sind persönlich. Was für eine Kollegin Routine ist, kann für dich Lernzone oder Panikzone sein.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'models-learning-zone-q3',
          question:
            'Du sollst zum ersten Mal vor zwanzig Personen beim Kunden präsentieren. Wie dosierst du nach der Regel der Lektion?',
          options: [
            {
              text: 'Du hältst alles andere im Gewohnten: ein Thema, das du sehr gut kennst, ausreichend Vorlauf und ein Probedurchlauf.',
              correct: true,
              explanation:
                'Richtig. Das Publikum ist die eine neue Stellschraube. Thema, Vorlauf und Rückhalt bleiben vertraut – so landet der Termin in der Lernzone.',
            },
            {
              text: 'Du nimmst gleich ein neues Thema dazu, damit sich die Aufregung doppelt lohnt.',
              correct: false,
              explanation:
                'Zwei neue Stellschrauben zugleich verdoppeln nicht den Lerneffekt. Sie erhöhen das Risiko, in der Panikzone zu landen.',
            },
            {
              text: 'Du bereitest dich bewusst wenig vor, um das Improvisieren unter Druck zu lernen.',
              correct: false,
              explanation:
                'Damit nimmst du dir den Rückhalt und machst den Vorlauf zur zweiten neuen Größe. Improvisieren übst du besser in einem Rahmen, in dem ein Fehler wenig kostet.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'models-learning-zone-q4',
          question:
            'Wie belastbar ist das Lernzonenmodell, und was folgt daraus für die Anwendung?',
          options: [
            {
              text: 'Es ist eine Faustregel aus der pädagogischen Praxis ohne Messverfahren. Wo deine Lernzone endet, findest du nur durch eigene Beobachtung heraus.',
              correct: true,
              explanation:
                'Richtig. Es gibt keinen Test für die Zonengrenzen. Das Modell hilft dir, vor einer Zusage die richtige Frage zu stellen: Wie viel daran ist neu?',
            },
            {
              text: 'Es ist ein vermessenes Modell: Die Zonengrenzen lassen sich mit einem Fragebogen bestimmen.',
              correct: false,
              explanation:
                'Einen solchen Test kennt das Modell nicht. Es stammt aus der Erlebnispädagogik und ist eine Sortierhilfe, keine Diagnostik.',
            },
            {
              text: 'Es ist widerlegt und sollte nicht mehr verwendet werden.',
              correct: false,
              explanation:
                'Es ist nicht widerlegt, es ist nur nicht vermessen. Als Faustregel für die Dosis einer neuen Aufgabe bleibt es brauchbar, solange du es nicht für eine Messung hältst.',
            },
          ],
        },
        {
          kind: 'scenario',
          id: 'models-learning-zone-s1',
          situation:
            'Deine Teamleiterin Ines kommt am Dienstag zu dir: „Am Donnerstag ist Lenkungsausschuss, und Markus ist krank. Du stellst die Budgetprognose vor – du kennst das Projekt ja. Da wächst du rein." Du hast noch nie vor dem Lenkungsausschuss gesprochen, die Budgetzahlen hat bisher Markus gepflegt, und am Donnerstag wird über die Freigabe der nächsten Phase entschieden.',
          choices: [
            {
              text: '„Ich will das gern lernen. Am Donnerstag wären für mich Publikum, Thema und Tragweite gleichzeitig neu. Mein Vorschlag: Ich stelle den technischen Stand vor, den kenne ich, und du die Budgetprognose. Die Zahlen gehe ich vorher mit dir durch, damit ich sie beim nächsten Mal übernehmen kann."',
              quality: 'best',
              feedback:
                'Du lehnst nicht ab und springst nicht. Du nennst, was neu wäre, kürzt auf eine Stellschraube – das Publikum – und zeigst die Richtung für das nächste Mal. Ines bekommt eine Lösung für Donnerstag und einen Entwicklungsschritt dazu.',
            },
            {
              text: '„Das ist mir zu heikel. Kannst du die Prognose selbst vorstellen? Ich bereite dir die Folien vor."',
              quality: 'ok',
              feedback:
                'Du schützt dich vor der Panikzone, und für Donnerstag ist das vertretbar. Aber du bleibst vollständig in der Komfortzone und lässt die Gelegenheit aus, einen Teil zu übernehmen. Beim nächsten Mal stehst du am selben Punkt.',
            },
            {
              text: '„Okay, mache ich." Du arbeitest dich zwei Abende lang in die Tabellen von Markus ein und hoffst, dass niemand nachfragt.',
              quality: 'bad',
              feedback:
                'Drei neue Stellschrauben, kein Rückhalt, zwei Tage Vorlauf. Wenn der Ausschuss nachfragt, stehst du mit fremden Zahlen allein da – in einem Termin, an dem die Freigabe hängt. Das Risiko tragen du und das Projekt.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'models-learning-zone-f1',
          task: 'Dosiere die Aufgabe. Deine Kollegin Paula ist seit einem Jahr im Team, fachlich stark und hat bisher nur in internen Terminen präsentiert. Sie soll in drei Wochen die Schulung für vierzig Anwender des Kunden halten – ganztägig, allein, zu einem Modul, das sie nicht selbst gebaut hat. Sie sagt dir: „Ich habe zugesagt, aber ich schlafe seitdem schlecht."\n\nSchreibe auf: (1) welche Stellschrauben für Paula gleichzeitig neu sind, (2) wie die Aufgabe aussieht, wenn nur eine davon neu bleibt, (3) welchen Rückhalt sie einbaut und (4) den Satz, mit dem Paula das bei der Projektleiterin anspricht.',
          placeholder:
            'Gleichzeitig neu: …\nDie Aufgabe mit einer neuen Stellschraube: …\nRückhalt, den Paula einbaut: …\nPaulas Satz an die Projektleiterin: „…"',
          sampleSolution:
            'Gleichzeitig neu: Publikum (vierzig externe Anwender statt des eigenen Teams), Thema (ein Modul, das sie nicht gebaut hat), Rolle (ganztägig allein leiten), Rückhalt (niemand ist dabei).\n\nDie Aufgabe mit einer neuen Stellschraube: Paula schult das Modul, das sie selbst gebaut hat, vor einer von zwei Gruppen mit je zwanzig Anwendern. Neu bleibt das externe Publikum. Das fremde Modul schult der Kollege, der es gebaut hat.\n\nRückhalt, den Paula einbaut: ein Probedurchlauf vor zwei Kollegen in der Woche davor und ein Kollege im Raum, der Fragen zur Berechtigungsvergabe übernimmt.\n\nPaulas Satz an die Projektleiterin: „Ich möchte die Schulung machen. In der jetzigen Form sind für mich vier Dinge gleichzeitig neu, das ist zu viel. Ich schlage vor, dass ich mein eigenes Modul vor einer Gruppe schule und Jens dabei ist. Die nächste Schulung übernehme ich dann ganz."',
          checklist: [
            'Ich habe mindestens drei Stellschrauben benannt, die gleichzeitig neu sind.',
            'In meiner Fassung bleibt genau eine Stellschraube neu.',
            'Ich habe Rückhalt eingebaut, der vorher abgesprochen ist.',
            'Paulas Satz lehnt nicht ab, sondern verhandelt die Dosis.',
            'Der Satz nennt einen nächsten Schritt nach dieser Schulung.',
          ],
        },
        {
          kind: 'scenario',
          id: 'models-learning-zone-s2',
          situation:
            'Du bist als Consultant beim Kunden und sollst dessen Fachbereich befähigen, das neue Reporting selbst zu pflegen. Dein Ansprechpartner Herr Lorenz sagt: „Frau Yilmaz übernimmt das ab Montag komplett. Sie hat zwar noch nie mit dem Tool gearbeitet, aber sie ist clever. Zeigen Sie ihr das am Freitag in einer Stunde, dann läuft das." Frau Yilmaz sitzt daneben und sagt nichts.',
          choices: [
            {
              text: '„Frau Yilmaz kann das übernehmen, davon gehe ich aus. Damit es ab Montag wirklich läuft, schlage ich drei Schritte vor: Am Freitag bauen wir gemeinsam einen Bericht, nächste Woche baut sie zwei allein und ich schaue drüber, und vier Wochen lang bin ich für Fragen erreichbar. Frau Yilmaz, was davon würde Ihnen helfen?"',
              quality: 'best',
              feedback:
                'Du stellst nicht die Fähigkeit von Frau Yilmaz infrage, sondern die Dosis. Der Plan macht aus einem Sprung drei Schritte mit Rückhalt – und die Frage gibt ihr das Wort, das sie sich vor ihrem Vorgesetzten nicht genommen hat.',
            },
            {
              text: 'Du hältst am Freitag die Stunde wie gewünscht und gibst Frau Yilmaz danach unter vier Augen deine Durchwahl für Notfälle.',
              quality: 'ok',
              feedback:
                'Die Durchwahl ist ein Stück Rückhalt, und du hast erkannt, dass sie ihn braucht. Aber die Übergabe bleibt ein Sprung, und Frau Yilmaz muss von sich aus zugeben, dass sie nicht weiterkommt. Das Risiko für das Reporting bleibt.',
            },
            {
              text: '„Kein Problem, eine Stunde reicht. Das Tool ist selbsterklärend."',
              quality: 'bad',
              feedback:
                'Du bestätigst eine Planung, die Frau Yilmaz in die Panikzone schickt: neues Werkzeug, volle Verantwortung, kein Rückhalt. Wenn das Reporting im ersten Monat falsche Zahlen liefert, fällt das auf sie und auf dein Projekt zurück.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'models-learning-zone-f2',
          task: 'Transfer auf deinen Alltag: Beschreibe deine eigenen drei Zonen für ein Feld, in dem du wachsen willst – etwa Präsentieren, Moderieren, Kundengespräche oder ein Fachthema. Ordne jeder Zone zwei bis drei konkrete Situationen zu. Wähle dann einen Schritt in die Lernzone für die nächsten vier Wochen: Welche Stellschraube ist neu, was bleibt gewohnt, welchen Rückhalt baust du ein?',
          placeholder:
            'Mein Feld: …\nKomfortzone: …\nLernzone: …\nPanikzone: …\nMein Schritt in den nächsten vier Wochen: …\nNeu daran ist: …\nGewohnt bleibt: …\nMein Rückhalt: …\nDas spreche ich an bei: „…"',
          sampleSolution:
            'Für dein eigenes Feld gibt es keine einzig richtige Lösung. So kann ein vollständiger Eintrag aussehen:\n\nMein Feld: Termine mit dem Kunden leiten.\nKomfortzone: Fachfragen im Termin beantworten; meinen Teil im Sprint-Review zeigen; Protokoll schreiben.\nLernzone: das Refinement mit dem Product Owner des Kunden leiten; im Review die Fragen zu allen Stories annehmen.\nPanikzone: den Lenkungsausschuss allein bestreiten; ein Eskalationsgespräch mit dem Bereichsleiter führen.\nMein Schritt in den nächsten vier Wochen: Ich leite das Refinement am 14.\nNeu daran ist: die Rolle – ich führe durch den Termin.\nGewohnt bleibt: die Teilnehmer, die Stories, der Rahmen.\nMein Rückhalt: Ich schicke die Agenda am Vortag, und unsere Projektleiterin sitzt dabei und greift nur bei Budgetfragen ein.\nDas spreche ich an bei: der Projektleiterin – „Ich würde das Refinement am 14. gern leiten. Kannst du dabeisitzen und mir danach sagen, was du anders gemacht hättest?"',
          checklist: [
            'Ich habe für jede Zone konkrete Situationen eingetragen, keine allgemeinen Begriffe.',
            'Mein Schritt liegt in der Lernzone: fordernd, aber machbar.',
            'Genau eine Stellschraube ist neu, die anderen bleiben gewohnt.',
            'Ich habe einen Rückhalt benannt und mit wem ich ihn abspreche.',
            'Mein Schritt hat ein Datum in den nächsten vier Wochen.',
          ],
        },
      ],
    },
  ],
}
