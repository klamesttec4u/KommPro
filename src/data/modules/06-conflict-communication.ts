import type { Module } from '@/types/content'

export const conflictCommunication: Module = {
  id: 'conflict-communication',
  title: 'Konfliktkommunikation',
  description:
    'Konflikte früh erkennen, deeskalieren und klärende Gespräche führen: von den Eskalationsstufen nach Glasl bis zum strukturierten Konfliktgespräch.',
  category: 'communication',
  lessons: [
    {
      id: 'conflict-escalation',
      title: 'Konfliktarten & Eskalationsstufen',
      theory: [
        {
          kind: 'text',
          heading: 'Sechs Wochen Streit um eine Freigabe',
          body: 'Beim Kunden streiten zwei Leute seit sechs Wochen über dieselbe Frage: Soll die Freigabe von Gutschriften in der neuen Mendix-App laufen oder in SAP bleiben? Frau Aydin, Key-Userin im Vertriebsinnendienst, will die App. Herr Brandt, IT-Architekt, will SAP. Du hast Aufwand und Risiken beider Varianten verglichen, zweimal. Inzwischen schreiben sich die beiden nur noch E-Mails mit der Projektleitung in CC, und letzte Woche hat Herr Brandt den Zugang zur Testschnittstelle sperren lassen, ohne jemandem Bescheid zu sagen.\n\nDein Vergleich war sauber und ging am Konflikt vorbei. Herr Brandt wurde beim Projektstart nicht gefragt; ihm geht es weniger um die Freigabe als darum, wer über die Systemlandschaft entscheidet. Und der Streit ist so weit, dass Argumente nichts mehr bewegen. Diese Lektion gibt dir zwei Fragen für jeden Konflikt: Worum geht es wirklich? Und wie weit ist er schon eskaliert?',
        },
        {
          kind: 'text',
          heading: 'Konfliktarten: Worum geht es wirklich?',
          body: 'Konflikte gehören zum Arbeitsalltag: Wo Menschen mit unterschiedlichen Zielen, Rollen und Bedürfnissen zusammenarbeiten, entsteht Reibung. Das Problem ist selten der Konflikt selbst, sondern sein unbemerktes Wachsen. Aus einer kleinen Meinungsverschiedenheit über die Projektpriorität wird erst ein unterschwelliger Dauerstreit, dann ein offener Machtkampf zwischen zwei Abteilungen.\n\nDie erste Frage gilt der Art des Konflikts, denn jede Art braucht einen anderen Lösungsweg:',
        },
        {
          kind: 'table',
          headers: ['Konfliktart', 'Worum es geht', 'Was hilft'],
          rows: [
            [
              'Sachkonflikt',
              'Unterschiedliche Einschätzungen in der Sache: Welches Tool nehmen wir, welcher Weg ist der schnellere?',
              'Daten, Kriterien, ein Test.',
            ],
            [
              'Zielkonflikt',
              'Die Beteiligten wollen Unterschiedliches erreichen: Der Vertrieb will schnelle Zusagen, die Entwicklung stabile Qualität.',
              'Ziele offenlegen, dann gemeinsam oder eine Ebene höher priorisieren.',
            ],
            [
              'Verteilungskonflikt',
              'Knappe Ressourcen: Budget, Personal, Zeit, das Eckbüro.',
              'Nachvollziehbare Regeln für die Vergabe.',
            ],
            [
              'Beziehungskonflikt',
              'Die persönliche Ebene: Antipathie, verletzte Eitelkeit, fehlende Wertschätzung.',
              'Ein Gespräch über die Zusammenarbeit selbst. Weitere Argumente helfen nicht.',
            ],
            [
              'Rollen- und Wertekonflikt',
              'Unklare Zuständigkeiten oder unvereinbare Überzeugungen.',
              'Zuständigkeiten klären; bei Werten Regeln für den Umgang vereinbaren.',
            ],
          ],
        },
        {
          kind: 'text',
          heading: 'Viele Konflikte tarnen sich',
          body: 'Ein Sachkonflikt lässt sich mit Daten und Kriterien lösen, ein Beziehungskonflikt nicht. Viele Konflikte tarnen sich aber: Was wie ein Sachstreit über ein Software-Tool aussieht, ist oft ein Beziehungs- oder Anerkennungskonflikt darunter.\n\nDrei Anzeichen dafür: Die Argumente sind ausgetauscht, und nichts bewegt sich. Die Heftigkeit passt nicht zur Bedeutung der Frage. Und der Streit wandert: Kaum ist ein Punkt geklärt, taucht zwischen denselben Personen der nächste auf.',
        },
        {
          kind: 'iceberg',
          title: 'Der Streit um die Gutschriften-Freigabe: ein Sachkonflikt als Tarnung',
          above: {
            label: 'Vordergründig: ein Sachstreit',
            items: ['Freigabe in der App oder in SAP?', 'Aufwand und Risiken beider Varianten'],
          },
          below: {
            label: 'Darunter: worum es Herrn Brandt geht',
            items: [
              'Wer entscheidet über die Systemlandschaft?',
              'Er wurde beim Projektstart nicht gefragt',
            ],
          },
          caption:
            'Dein Vergleich der Varianten beantwortet nur den Teil über der Wasserlinie. Deshalb bewegt er nichts.',
        },
        {
          kind: 'example',
          title: 'Zweiergespräch mit dem IT-Architekten des Kunden',
          bad: '„Ich habe die Varianten noch einmal gegenübergestellt, Herr Brandt. Die App-Lösung spart zwölf Tage Aufwand."',
          good: '„Herr Brandt, die technischen Argumente liegen seit Wochen auf dem Tisch, und wir kommen nicht weiter. Mein Eindruck: Es geht auch darum, wer über die Systemlandschaft entscheidet. Sie wurden beim Projektstart nicht eingebunden. Ist das ein Teil des Problems?"',
          note: 'Die dritte Gegenüberstellung behandelt einen Sachkonflikt, den es so nicht gibt. Die zweite Version benennt die Ebene darunter als Vermutung und fragt nach.',
        },
        {
          kind: 'text',
          heading: 'Die Eskalationsstufen nach Glasl',
          body: 'Die zweite Frage: Wie weit ist der Konflikt schon? Der Konfliktforscher Friedrich Glasl beschreibt Eskalation als Treppe mit neun Stufen, die abwärts führt. Konflikte ziehen die Beteiligten Stufe für Stufe nach unten, meist ohne dass es jemand bewusst entscheidet – jeder erlebt den eigenen Schritt nur als Antwort auf den des anderen.\n\nDie neun Stufen bilden drei Hauptphasen. In Phase 1 (Win-win) ist eine Lösung, bei der beide gewinnen, noch möglich. In Phase 2 (Win-lose) geht es ums Gewinnen. In Phase 3 (Lose-lose) nimmt man eigenen Schaden in Kauf, solange der andere mehr verliert.',
        },
        {
          kind: 'stairs',
          title: 'Die neun Eskalationsstufen nach Glasl',
          groups: [
            {
              label: 'Win-win: Beide können noch gewinnen',
              steps: ['Verhärtung', 'Debatte und Polemik', 'Taten statt Worte'],
            },
            {
              label: 'Win-lose: Einer soll verlieren',
              steps: ['Images und Koalitionen', 'Gesichtsverlust', 'Drohstrategien'],
            },
            {
              label: 'Lose-lose: Beide verlieren',
              steps: [
                'Begrenzte Vernichtungsschläge',
                'Zersplitterung',
                'Gemeinsam in den Abgrund',
              ],
            },
          ],
          caption: 'Modell nach Friedrich Glasl: „Konfliktmanagement" (1980).',
        },
        {
          kind: 'table',
          headers: ['Stufe', 'Daran erkennst du sie im Projekt'],
          rows: [
            [
              '1 Verhärtung',
              'Dieselben Standpunkte in jedem Termin. Beide glauben noch an eine Lösung im Gespräch.',
            ],
            [
              '2 Debatte und Polemik',
              'Schwarz-Weiß-Argumente, spitze Bemerkungen. Es geht ums Rechthaben, auch vor Zuhörern.',
            ],
            [
              '3 Taten statt Worte',
              'Einer schafft Fakten ohne Absprache: ein gesperrter Zugang, eine allein getroffene Entscheidung.',
            ],
            [
              '4 Images und Koalitionen',
              'Feste Bilder vom anderen („die IT blockiert immer"), Gerüchte, Werben um Verbündete.',
            ],
            [
              '5 Gesichtsverlust',
              'Bloßstellung vor Publikum, etwa im Lenkungsausschuss. Angegriffen wird die Person.',
            ],
            [
              '6 Drohstrategien',
              'Ultimaten und Gegendrohungen: „Wenn das bis Freitag nicht geklärt ist, ziehe ich mein Team ab."',
            ],
            [
              '7 Begrenzte Vernichtungsschläge',
              'Dem anderen wird gezielt geschadet. Eigener Schaden zählt als Gewinn, solange der andere mehr verliert.',
            ],
            [
              '8 Zersplitterung',
              'Die Gegenseite soll handlungsunfähig werden: ihr Team, ihr Budget, ihre Unterstützer.',
            ],
            [
              '9 Gemeinsam in den Abgrund',
              'Der andere soll untergehen, auch um den Preis des eigenen Untergangs.',
            ],
          ],
        },
        {
          kind: 'text',
          heading: 'Wer kann den Konflikt noch lösen?',
          body: 'Die Stufe entscheidet, wer noch helfen kann. In Phase 1 lösen die Beteiligten den Konflikt selbst, im Gespräch oder mit Moderation. „Taten statt Worte" ist die letzte Stufe, auf der das gelingt. Ab Phase 2 schaffen sie es in der Regel nicht mehr allein – es braucht eine dritte Partei. In Phase 3 hilft meist nur noch ein Machteingriff von oben.\n\nIm Eingangsbeispiel hat Herr Brandt mit der gesperrten Schnittstelle Stufe 3 erreicht, und die E-Mails mit CC sind erste Versuche, Verbündete zu gewinnen. Für ein klärendes Gespräch ist es höchste Zeit.',
        },
        {
          kind: 'table',
          headers: ['Phase', 'Stufen nach Glasl', 'Kennzeichen', 'Lösung noch möglich durch'],
          rows: [
            [
              'Win-win (1–3)',
              'Verhärtung, Debatte, Taten statt Worte',
              'Standpunkte verhärten sich, man redet übereinander statt miteinander',
              'Die Beteiligten selbst – Gespräch, Moderation',
            ],
            [
              'Win-lose (4–6)',
              'Koalitionen, Gesichtsverlust, Drohstrategien',
              'Es geht ums Gewinnen; Verbündete werden gesucht, der andere wird bloßgestellt',
              'Externe Hilfe – Mediation, Prozessbegleitung',
            ],
            [
              'Lose-lose (7–9)',
              'Vernichtungsschläge, Zersplitterung, gemeinsam in den Abgrund',
              'Eigener Schaden wird in Kauf genommen, Hauptsache der andere verliert mehr',
              'Machteingriff – Führung, Trennung der Parteien',
            ],
          ],
        },
        {
          kind: 'text',
          heading: 'Frühwarnzeichen: Konflikte beginnen leise',
          body: 'Konflikte beginnen selten mit einem Knall. Sie kündigen sich durch kleine Verhaltensänderungen an: Rückzug, Ironie und spitze Bemerkungen, Dienst nach Vorschrift, Cliquenbildung – und Kommunikation, die nur noch schriftlich läuft, mit Vorgesetzten in CC. Im Projekt heißt das: Tickets statt Anrufe, Kamera aus im Daily.\n\nEine laute Diskussion ist dagegen kein Warnzeichen. Offener, auch hitziger Streit in der Sache ist oft gesund. Gefährlicher ist das Verstummen: wenn nur noch übereinander geredet wird statt miteinander.',
        },
        {
          kind: 'example',
          title: 'Frühwarnzeichen im Team deuten',
          good: 'Die Teamleiterin bemerkt, dass zwei Kollegen seit Wochen nur noch per E-Mail mit CC an sie kommunizieren und in Meetings spitze Bemerkungen fallen. Sie spricht beide einzeln an: „Mir fällt auf, dass die Stimmung zwischen euch angespannt wirkt. Was ist aus deiner Sicht los?" – und setzt dann ein moderiertes Gespräch an, solange der Konflikt noch in Phase 1 ist.',
          bad: 'Die Teamleiterin denkt: „Die sind halt beide etwas schwierig, das renkt sich wieder ein." Drei Monate später haben sich zwei Lager im Team gebildet, Informationen werden gezielt zurückgehalten, und ein Leistungsträger hat innerlich gekündigt.',
          note: 'Der Teamleiterin reichen zwei Beobachtungen, um offen nachzufragen. So nutzt sie die Phase, in der ein moderiertes Gespräch noch genügt.',
        },
        {
          kind: 'text',
          heading: 'Typische Fehler bei schwelenden Konflikten',
          body: 'Als Berater stehst du oft neben dem Konflikt: zwischen Fachbereich und IT, zwischen zwei Kollegen. Vier Gewohnheiten machen es von dort aus schlimmer:',
        },
        {
          kind: 'table',
          headers: ['Gewohnheit', 'Daran erkennst du sie', 'Gegenmittel'],
          rows: [
            [
              'Aussitzen',
              'Du bist erleichtert, wenn das Thema im Termin nicht aufkommt.',
              'Ansprechen, sobald du zwei Frühwarnzeichen siehst.',
            ],
            [
              'Mehr Argumente liefern',
              'Du baust die dritte Gegenüberstellung, und niemand ändert seine Meinung.',
              'Die Ebene unter der Sache ansprechen.',
            ],
            [
              'Partei werden',
              'Eine Seite erzählt dir ihre Version, und du nickst.',
              'Beide Seiten hören, über Abwesende nicht urteilen.',
            ],
            [
              'Zu lange selbst vermitteln',
              'Es wird schon gedroht oder bloßgestellt, und du setzt noch ein Gespräch zu dritt an.',
              'Ab Phase 2 Projektleitung oder Auftraggeber einschalten und eine neutrale Moderation vorschlagen.',
            ],
          ],
        },
        {
          kind: 'example',
          title:
            'Frau Aydin im Chat: „Herr Brandt blockiert doch absichtlich. Das sehen Sie doch auch so?"',
          bad: '„Ehrlich gesagt ja. Die Sperrung war nicht in Ordnung, das spreche ich im Lenkungsausschuss an."',
          good: '„Die Sperrung hat uns zwei Tage gekostet, das sehe ich auch. Warum er sie veranlasst hat, weiß ich nicht. Ich frage ihn heute und schlage dann ein Gespräch mit Ihnen beiden und der Projektleitung vor."',
          note: 'Frau Aydin bietet dir eine Koalition an, ein Kennzeichen von Stufe 4. Die erste Antwort macht dich zur Partei. Die zweite bestätigt die Tatsache, lässt die Deutung „absichtlich" offen und führt zurück ins direkte Gespräch.',
        },
        {
          kind: 'text',
          heading: 'Was du im Moment tun kannst',
          body: 'Wenn dir ein Konflikt auffällt, bei anderen oder bei dir selbst:\n\n1. Beobachtungen sammeln: Was hat wer konkret gesagt oder getan?\n2. Konfliktart bestimmen: Worüber wird gestritten, und worum geht es darunter?\n3. Stufe schätzen: die tiefste, für die du ein beobachtetes Verhalten nennen kannst.\n4. Weg wählen: bis Stufe 3 ansprechen oder moderieren, ab Stufe 4 eine neutrale dritte Person holen, ab Stufe 7 die Führung.\n5. Eigene Rolle prüfen: Bist du Beteiligter, Beobachter oder schon Verbündeter?',
        },
        {
          kind: 'phrases',
          title: 'Sätze zum Mitnehmen',
          items: [
            {
              situation: 'Du bemerkst Spannung zwischen zwei Kollegen',
              phrase:
                'Mir fällt auf, dass die Stimmung zwischen euch angespannt wirkt. Was ist aus deiner Sicht los?',
            },
            {
              situation: 'Die Argumente sind ausgetauscht, und nichts bewegt sich',
              phrase:
                'Wir kommen mit Argumenten nicht weiter. Worum geht es Ihnen dabei eigentlich?',
            },
            {
              situation: 'Jemand will dich auf seine Seite ziehen',
              phrase:
                'Ich verstehe, dass Sie das ärgert. Zu seinen Gründen kann ich nichts sagen, ich frage ihn selbst.',
            },
            {
              situation: 'Jemand hat Fakten geschaffen, ohne sich abzustimmen',
              phrase:
                'Das hat mich überrascht, weil wir es nicht besprochen hatten. Was war der Grund?',
            },
            {
              situation: 'Du merkst, dass du selbst nur noch Mails schreibst',
              phrase: 'Bevor wir uns weiter schreiben: Hast du zehn Minuten für ein Telefonat?',
            },
            {
              situation: 'Der Konflikt ist zu weit für ein Gespräch unter den Beteiligten',
              phrase:
                'Das lösen die beiden nicht mehr allein. Ich schlage vor, dass jemand moderiert, der im Projekt nichts zu gewinnen hat.',
            },
          ],
        },
        {
          kind: 'keypoints',
          title: 'Das Wichtigste in Kürze',
          points: [
            'Konfliktart klären: Sach-, Ziel-, Verteilungs-, Beziehungs- oder Rollenkonflikt – jede Art braucht einen anderen Lösungsweg.',
            'Getarnte Konflikte: Wenn Argumente nichts mehr bewegen, liegt der Streit eine Ebene tiefer.',
            'Glasl beschreibt 9 Eskalationsstufen in 3 Phasen: Win-win (1–3), Win-lose (4–6), Lose-lose (7–9).',
            'Eskalation ist eine Abwärtsbewegung, die niemand bewusst steuert – deshalb früh gegensteuern.',
            'Ab der Win-lose-Phase braucht es in der Regel eine dritte Partei; in der Lose-lose-Phase einen Machteingriff.',
            'Frühwarnzeichen ernst nehmen: Rückzug, Ironie, Dienst nach Vorschrift, Cliquenbildung.',
          ],
        },
      ],
      exercises: [
        {
          kind: 'quiz',
          id: 'conflict-escalation-q1',
          question: 'Wie sind die neun Eskalationsstufen nach Glasl in Hauptphasen gegliedert?',
          options: [
            {
              text: 'In drei Phasen: Win-win (Stufen 1–3), Win-lose (Stufen 4–6) und Lose-lose (Stufen 7–9).',
              correct: true,
              explanation:
                'Richtig. In der ersten Phase ist noch eine Lösung zum Vorteil beider möglich, in der zweiten geht es ums Gewinnen auf Kosten des anderen, in der dritten nehmen beide Schaden.',
            },
            {
              text: 'In zwei Phasen: eine sachliche Phase und eine emotionale Phase.',
              correct: false,
              explanation:
                'Nein – Glasl unterscheidet drei Phasen mit je drei Stufen. Emotionen spielen übrigens auf allen Stufen eine Rolle, nicht erst ab einem bestimmten Punkt.',
            },
            {
              text: 'In neun unabhängige Konfliktarten, die parallel auftreten können.',
              correct: false,
              explanation:
                'Die neun Stufen sind keine Konfliktarten, sondern aufeinanderfolgende Grade der Eskalation – eine Abwärtstreppe, die ein Konflikt durchläuft.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'conflict-escalation-q2',
          question:
            'Zwei Abteilungsleiter suchen offen Verbündete im Haus, stellen sich gegenseitig vor der Geschäftsführung bloß und drohen mit Konsequenzen. Was folgt daraus nach Glasl?',
          options: [
            {
              text: 'Der Konflikt ist in der Win-lose-Phase (Stufen 4–6) – die Beteiligten können ihn allein kaum noch lösen, es braucht eine dritte Partei.',
              correct: true,
              explanation:
                'Genau. Koalitionenbildung, Gesichtsangriffe und Drohstrategien sind die Kennzeichen der Stufen 4–6. Ab hier ist professionelle Unterstützung – etwa Mediation – der realistische Weg.',
            },
            {
              text: 'Das ist noch die harmlose Debattenphase – ein klärendes Gespräch der beiden genügt.',
              correct: false,
              explanation:
                'Bloßstellung und Drohungen gehen weit über Stufe 2 (Debatte) hinaus. Ein unmoderiertes Zweiergespräch würde auf diesem Niveau eher weiter eskalieren.',
            },
            {
              text: 'Der Konflikt ist in der Lose-lose-Phase – jetzt hilft nur noch die Trennung der beiden.',
              correct: false,
              explanation:
                'Noch nicht: In der Lose-lose-Phase (7–9) nehmen die Beteiligten bewusst eigenen Schaden in Kauf. Hier geht es noch ums Gewinnen – das ist Phase 2, und dort kann Mediation noch viel erreichen.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'conflict-escalation-q3',
          question:
            'Warum ist es wichtig, die Konfliktart zu bestimmen, bevor man eine Lösung versucht?',
          options: [
            {
              text: 'Jede Art braucht einen anderen Lösungsweg: Ein Sachkonflikt lässt sich mit Daten und Kriterien lösen, ein Beziehungskonflikt nur über ein Gespräch über die Zusammenarbeit selbst.',
              correct: true,
              explanation:
                'Richtig – und viele Konflikte tarnen sich: Hinter dem scheinbaren Sachstreit über ein Tool steckt oft ein Anerkennungs- oder Beziehungskonflikt. Wer dann weitere Sachargumente liefert, verfehlt die eigentliche Ebene.',
            },
            {
              text: 'Weil nur bestimmte Konfliktarten überhaupt gelöst werden können – die übrigen muss man aussitzen.',
              correct: false,
              explanation:
                'Grundsätzlich ist jede Konfliktart bearbeitbar – aber eben mit unterschiedlichen Mitteln. Aussitzen ist bei keiner Art eine Strategie: Eskalation ist eine Abwärtstreppe, die von allein selten stoppt.',
            },
            {
              text: 'Die Konfliktart bestimmt, wer rechtlich im Unrecht ist und sich entschuldigen muss.',
              correct: false,
              explanation:
                'Um Schuld geht es bei der Einordnung nicht: Sie ist ein Diagnose-Werkzeug, das den passenden Lösungsweg zeigt – Daten und Kriterien beim Sachkonflikt, Klärungsgespräch beim Beziehungskonflikt.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'conflict-escalation-q4',
          question:
            'Welche Signale gelten als Frühwarnzeichen für einen schwelenden Konflikt im Team?',
          options: [
            {
              text: 'Rückzug, Ironie und spitze Bemerkungen, Dienst nach Vorschrift, Cliquenbildung – und Kommunikation, die nur noch schriftlich mit CC an Vorgesetzte läuft.',
              correct: true,
              explanation:
                'Genau: Konflikte beginnen selten mit einem Knall, sondern mit solchen leisen Verhaltensänderungen. Wer sie ernst nimmt und früh anspricht, kann noch in der Win-win-Phase klären – dort lösen die Beteiligten selbst.',
            },
            {
              text: 'Lautstarke Diskussionen in Meetings – solange niemand schreit, ist alles in Ordnung.',
              correct: false,
              explanation:
                'Fast umgekehrt: Offene, auch hitzige Sachdiskussion ist oft gesund. Gefährlicher ist das Verstummen – wenn nicht mehr miteinander, sondern nur noch übereinander geredet wird.',
            },
            {
              text: 'Häufige Krankmeldungen einzelner Mitarbeiter – das ist das einzige verlässliche Signal.',
              correct: false,
              explanation:
                'Krankenstand kann eine Spätfolge sein, hat aber viele Ursachen. Die typischen frühen Zeichen sind Verhaltensänderungen in der Kommunikation: Rückzug, Ironie, Formalisierung, Lagerbildung.',
            },
          ],
        },
        {
          kind: 'scenario',
          id: 'conflict-escalation-s1',
          situation:
            'In deinem Projektteam arbeiten Lena und Tobias seit einem strittigen Meeting kaum noch zusammen. Sie reden nicht mehr direkt miteinander, sondern nur über dich als Projektleitung, und Tobias hat zuletzt eine Entscheidung einfach allein getroffen, die eigentlich abgestimmt werden sollte. Du erkennst: Der Konflikt steht am Übergang von „Debatte" zu „Taten statt Worte".',
          choices: [
            {
              text: 'Du sprichst beide zeitnah einzeln an, hörst dir beide Sichtweisen an und setzt dann ein gemeinsames, von dir moderiertes Klärungsgespräch auf.',
              quality: 'best',
              feedback:
                'Sehr gut: In Phase 1 nach Glasl können die Beteiligten den Konflikt noch selbst lösen – eine neutrale Moderation erhöht die Chancen deutlich. Einzelgespräche vorab nehmen Druck raus und zeigen beiden, dass sie gehört werden.',
            },
            {
              text: 'Du trennst die Aufgaben so, dass sich die beiden möglichst nicht mehr begegnen müssen.',
              quality: 'ok',
              feedback:
                'Das reduziert kurzfristig die Reibung, löst den Konflikt aber nicht – er schwelt weiter und bricht beim nächsten Berührungspunkt wieder auf. Als Übergangsmaßnahme okay, aber ohne Klärungsgespräch verschiebst du das Problem nur.',
            },
            {
              text: 'Du wartest ab – erwachsene Menschen müssen so etwas unter sich regeln können.',
              quality: 'bad',
              feedback:
                'Riskant: Eskalation ist eine Abwärtstreppe, die von allein selten stoppt. „Taten statt Worte" ist die letzte Stufe, auf der die Beteiligten noch selbst lösungsfähig sind – wartest du, landest du in der Win-lose-Phase mit Lagerbildung im ganzen Team.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'conflict-escalation-f1',
          task: 'Denke an einen Konflikt aus deinem Arbeitsumfeld (oder ein realistisches Beispiel). Analysiere ihn schriftlich: Welche Konfliktart liegt vor (ggf. mehrere), auf welcher Glasl-Phase steht er, und woran machst du das fest? Nenne mindestens zwei konkrete Beobachtungen als Belege.',
          placeholder: 'Konfliktart: …\nGlasl-Phase: …\nBeobachtungen/Belege: …',
          sampleSolution:
            'Konfliktart: Vordergründig ein Sachkonflikt über die Urlaubsplanung, dahinter ein Verteilungskonflikt (wer bekommt die Ferienwochen) mit wachsendem Beziehungsanteil.\nGlasl-Phase: Win-win-Phase, Übergang von Stufe 1 (Verhärtung) zu Stufe 2 (Debatte).\nBeobachtungen: 1. Die beiden Kolleginnen wiederholen in jedem Teammeeting dieselben Standpunkte, ohne aufeinander einzugehen – Verhärtung. 2. Zuletzt fielen spitze Bemerkungen („Manche denken wohl nur an sich") – Beginn der Polemik. 3. Noch keine Koalitionenbildung: Beide suchen keine Verbündeten im Team.\nSchluss: Ein moderiertes Gespräch mit klaren Kriterien für die Urlaubsvergabe kann den Konflikt jetzt noch vollständig lösen.',
          checklist: [
            'Ich habe die Konfliktart benannt und zwischen vordergründigem Anlass und dahinterliegendem Konflikt unterschieden.',
            'Ich habe eine Glasl-Phase (und möglichst eine Stufe) zugeordnet.',
            'Ich habe mindestens zwei konkrete, beobachtbare Verhaltensweisen als Beleg genannt.',
            'Ich habe daraus abgeleitet, ob die Beteiligten den Konflikt noch allein lösen können.',
          ],
        },
        {
          kind: 'scenario',
          id: 'conflict-escalation-s2',
          situation:
            'Du berätst einen Kunden bei der Einführung einer Mendix-App für die Lagerlogistik. Im Lenkungsausschuss wirft der Logistikleiter dem IT-Leiter vor der Geschäftsführung vor, das Projekt absichtlich zu verschleppen. Der IT-Leiter kündigt an, sein Team abzuziehen, wenn solche Unterstellungen nicht aufhören. Nach der Sitzung rufen dich beide einzeln an und wollen wissen, auf wessen Seite du stehst.',
          choices: [
            {
              text: 'Du lädst beide zu einem Klärungsgespräch ein, das du selbst moderierst, und bereitest dafür eine Agenda mit den strittigen Punkten vor.',
              quality: 'ok',
              feedback:
                'Der Impuls ist richtig, die Rolle passt nicht. In Phase 1 wäre deine Moderation eine gute Lösung gewesen. Auf Stufe 5 bis 6 brauchen die beiden jemanden, der im Projekt nichts zu gewinnen hat – und das bist du nicht, denn dein Auftrag hängt am Ausgang. Scheitert das Gespräch, giltst du danach für eine Seite als parteiisch.',
            },
            {
              text: 'Du hörst beide an, ohne dich festzulegen, und empfiehlst dem Auftraggeber eine neutrale Moderation von außerhalb des Projekts.',
              quality: 'best',
              feedback:
                'Bloßstellung vor der Geschäftsführung und eine offene Drohung: Das sind die Stufen 5 und 6, also die Win-lose-Phase. Dort kommen die Beteiligten allein nicht mehr heraus, und du bist als Dienstleister selbst nicht neutral. Zuhören ohne Parteinahme erhält dir die Arbeitsbeziehung zu beiden; die Moderation gehört zu jemandem, den beide anerkennen.',
            },
            {
              text: 'Du sagst dem Logistikleiter deine Unterstützung zu, weil er in der Sache recht hat und sein Fachbereich dein Auftraggeber ist.',
              quality: 'bad',
              feedback:
                'Damit nimmst du das Koalitionsangebot an und wirst Partei. Der IT-Leiter erfährt davon, und von da an arbeitet sein Team gegen dich statt mit dir. Auch wenn der Logistikleiter in der Sache recht hat: Auf dieser Stufe wird der Konflikt nicht mehr über Sachargumente entschieden.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'conflict-escalation-f2',
          task: 'Transfer auf deinen Alltag: Denk an einen Konflikt, den du in den letzten Wochen im Projekt erlebt oder beobachtet hast – zwischen dir und jemand anderem oder zwischen anderen, etwa Fachbereich und IT. Geh ihn mit den fünf Schritten aus der Lektion durch: Beobachtungen, Konfliktart, Stufe, Weg und deine eigene Rolle. Schreib dazu den ersten Satz auf, mit dem du in den nächsten Tagen handelst.',
          placeholder:
            'Der Konflikt: …\nBeobachtungen: …\nKonfliktart (vordergründig / darunter): …\nStufe nach Glasl: …\nWeg: …\nMeine Rolle: …\nMein erster Satz: „…"',
          sampleSolution:
            'Für deinen eigenen Konflikt gibt es keine einzig richtige Lösung. So kann eine vollständige Analyse aussehen:\n\nDer Konflikt: Key-User Herr Petrovic und die Projektleiterin des Kunden streiten über die Priorität der Exportfunktion.\nBeobachtungen: Im Jour fixe hat er zweimal gesagt: „Das entscheidet hier ja sowieso jemand anderes." Seit zwei Wochen schreibt er Tickets nur noch mit ihrem Vorgesetzten in CC. Im letzten Sprint-Review hatte er die Kamera aus und hat nichts gesagt.\nKonfliktart: Vordergründig ein Zielkonflikt über die Reihenfolge im Backlog. Darunter ein Rollenkonflikt: Er fühlt sich bei Prioritäten übergangen.\nStufe nach Glasl: Stufe 2, Debatte und Polemik: spitze Bemerkungen und Rückzug. Die CC an den Vorgesetzten sind ein Frühwarnzeichen, dass er Rückendeckung sucht. Noch keine Fakten ohne Absprache, keine Bloßstellung.\nWeg: Noch in Phase 1, die beiden können es selbst klären. Ich schlage der Projektleiterin ein Gespräch zu dritt vor, in dem wir klären, wer über Prioritäten entscheidet und wie die Key-User gehört werden.\nMeine Rolle: Beobachter mit Nähe zu beiden. Ich darf keine Seite übernehmen.\nMein erster Satz (an die Projektleiterin): „Mir fällt auf, dass Herr Petrovic seit zwei Wochen nur noch mit CC schreibt. Ich glaube, es geht um mehr als den Export. Sollen wir zu dritt klären, wie bei uns Prioritäten entstehen?"',
          checklist: [
            'Ich habe beobachtetes Verhalten notiert, nicht meine Deutung davon.',
            'Ich habe zwischen dem vordergründigen Streitpunkt und dem Konflikt darunter unterschieden.',
            'Ich habe die Stufe nach Glasl mit mindestens einem beobachteten Verhalten belegt.',
            'Mein Weg passt zur Phase: selbst klären, dritte Partei oder Führung.',
            'Ich habe meine eigene Rolle geprüft und werde nicht zur Partei.',
          ],
        },
      ],
    },
    {
      id: 'conflict-deescalation',
      title: 'Deeskalationstechniken',
      theory: [
        {
          kind: 'text',
          heading: 'Doppelte Rechnungen am Tag nach dem Go-live',
          body: 'Dienstag, 8:40 Uhr, einen Tag nach dem Go-live. Frau Hartmann, Leiterin der Buchhaltung beim Kunden, ruft an: „Ihre App hat heute Nacht 300 Rechnungen doppelt verschickt! Haben Sie das überhaupt getestet?" Du antwortest: „Selbstverständlich haben wir getestet. Das liegt an den Stammdaten, die Ihr Team geliefert hat." Zehn Minuten später verlangt sie deinen Geschäftsführer.\n\nDeine Antwort war vermutlich sogar richtig. Aber Frau Hartmann hatte seit sieben Uhr verärgerte Kunden am Telefon und musste um neun ihrer Geschäftsführung Rede und Antwort stehen. Sie brauchte keine Ursachenanalyse, sondern jemanden, der das Problem ernst nimmt und sagt, was jetzt passiert. Diese Lektion zeigt dir, wie du in solchen Sekunden reagierst, damit aus Ärger kein Konflikt wird.',
        },
        {
          kind: 'text',
          heading: 'Deeskalation ist Handwerk, kein Nachgeben',
          body: 'Wenn ein Gespräch zu kippen droht – lauter wird, persönlicher, verletzender –, entscheidet dein Verhalten in den nächsten Sekunden, ob es eskaliert oder sich beruhigt. Deeskalation ist kein Nachgeben und kein Harmoniezwang: Es geht darum, das Gespräch wieder auf ein Niveau zu bringen, auf dem eine Lösung überhaupt möglich ist.\n\nDeeskalation ist Handwerk. Es gibt erprobte Techniken, die du vorbereiten und üben kannst, damit du sie parat hast, wenn der Puls steigt. Die Grundbewegung ist immer dieselbe:',
        },
        {
          kind: 'flow',
          title: 'Deeskalieren in vier Schritten',
          steps: [
            { label: 'Stoppen', text: 'Ausatmen und nicht zurückschießen.' },
            { label: 'Anerkennen', text: 'Den Ärger benennen, ohne in der Sache zuzustimmen.' },
            { label: 'Trennen', text: 'Erst die Beziehung beruhigen, dann die Sache klären.' },
            { label: 'Weiterführen', text: 'Gemeinsames Ziel und nächsten Schritt nennen.' },
          ],
          caption:
            'Die Reihenfolge zählt: Sachargumente wirken erst, wenn der andere wieder zuhört.',
        },
        {
          kind: 'example',
          title: 'Am Telefon mit Frau Hartmann',
          bad: '„Selbstverständlich haben wir getestet. Das liegt an den Stammdaten, die Ihr Team geliefert hat."',
          good: '„Doppelte Rechnungen an Ihre Kunden, einen Tag nach dem Start – ich verstehe, dass Sie verärgert sind. Wir kümmern uns sofort darum. Ich stoppe als Erstes den Versand. Bis elf Uhr melde ich mich mit der Ursache und einem Vorschlag, wie wir die betroffenen Kunden informieren."',
          note: 'Den Ärger anzuerkennen ist kein Schuldeingeständnis: Die zweite Antwort sagt nichts darüber, wer den Fehler verursacht hat. Sie gibt Frau Hartmann, was sie für ihre Geschäftsführung braucht – jemand kümmert sich, und es gibt eine Uhrzeit.',
        },
        {
          kind: 'text',
          heading: 'Sachebene und Beziehungsebene trennen',
          body: 'Eskalierende Gespräche vermischen fast immer zwei Ebenen: den Streitpunkt in der Sache und die Verletzungen auf der Beziehungsebene. Solange beides durcheinanderläuft, dreht sich das Gespräch im Kreis – jedes Sachargument wird als persönlicher Angriff gehört und umgekehrt.\n\nDeeskalierend wirkt, wer die Ebenen aktiv auseinanderzieht: „In der Sache sehen wir das unterschiedlich – das ist okay. Aber mir ist wichtig, dass wir respektvoll miteinander reden." Oder: „Ich merke, da ist gerade mehr im Raum als die Terminfrage. Lass uns zuerst klären, was dich eigentlich ärgert." Damit signalisierst du: Die Person ist nicht das Problem, das Problem ist das Problem.\n\nHilfreich ist auch die Metakommunikation – das Sprechen über das Gespräch selbst: „Mir fällt auf, dass wir uns gerade gegenseitig unterbrechen. Können wir vereinbaren, dass jeder ausreden darf?" Das holt beide aus dem Schlagabtausch heraus auf eine Beobachterposition.',
        },
        {
          kind: 'example',
          title: 'Ein Meeting kippt',
          good: '„Stopp, kurz – ich glaube, wir reden gerade auf zwei Ebenen. In der Sache sind wir uns näher, als es klingt: Wir wollen beide die Deadline halten. Mir scheint aber, du bist sauer, weil die Umplanung ohne dich entschieden wurde. Stimmt das? Dann lass uns das zuerst klären."',
          bad: '„Jetzt beruhig dich erst mal! Du bist ja völlig emotional – so kann man mit dir nicht vernünftig reden. Können wir jetzt bitte sachlich bleiben?"',
          note: 'Die erste Version schreibt dem anderen vor, wie er sich zu fühlen hat, und wertet ihn als „emotional" ab. Die zweite unterbricht den Schlagabtausch, nennt das gemeinsame Ziel und spricht die Kränkung als Vermutung an.',
        },
        {
          kind: 'text',
          heading: 'Aktives Zuhören und Gemeinsamkeiten betonen',
          body: 'Im Konflikt hört kaum jemand richtig zu – jeder nutzt die Redezeit des anderen, um das nächste Gegenargument vorzubereiten. Aktives Zuhören durchbricht dieses Muster: Du gibst mit eigenen Worten wieder, was du verstanden hast („Wenn ich dich richtig verstehe, ärgert dich vor allem, dass du erst aus der Mail davon erfahren hast?"), und benennst auch das Gefühl dahinter. Wichtig: Verstehen heißt nicht zustimmen. Du kannst die Wut eines Kollegen nachvollziehen und trotzdem in der Sache anderer Meinung bleiben. Aber erst wer sich verstanden fühlt, ist bereit, selbst wieder zuzuhören.\n\nEbenso wirksam: Gemeinsamkeiten betonen. In fast jedem Konflikt gibt es geteilte Interessen – beide wollen das Projekt zum Erfolg führen, beide wollen keine Nachtschichten, beide wollen den Kunden halten. Wer das ausspricht („Uns beiden geht es doch darum, dass die Abnahme klappt"), verschiebt das Bild von „ich gegen dich" zu „wir gegen das Problem".',
        },
        {
          kind: 'cycle',
          title: 'Warum es lauter wird: der Kreis aus Vorwurf und Gegenargument',
          steps: [
            {
              label: 'Vorwurf',
              text: 'Einer greift an, laut oder spitz.',
            },
            {
              label: 'Gegenargument vorbereiten',
              text: 'Der andere hört nicht zu, sondern legt sich seine Erwiderung zurecht.',
            },
            {
              label: 'Rechtfertigung',
              text: 'Sie kommt als nächster Angriff an.',
            },
            {
              label: 'Sich ungehört fühlen',
              text: 'Der Erste legt nach und wird lauter.',
            },
          ],
          center: 'Das Gespräch dreht sich im Kreis',
          caption:
            'Aktives Zuhören unterbricht den Kreis an der zweiten Station: Wer sich verstanden fühlt, hört selbst wieder zu.',
        },
        {
          kind: 'example',
          title:
            'Testerin Miriam im Daily: „Ihr werft mir die Builds immer erst Freitagnachmittag über den Zaun!"',
          bad: '„Das stimmt so nicht. Letzte Woche hattest du den Build schon am Donnerstag."',
          good: '„Du bekommst die Builds so spät, dass dir vor dem Review kaum Zeit zum Testen bleibt – und du hast den Eindruck, dass uns das egal ist. Habe ich das richtig verstanden?"',
          note: 'Die erste Antwort streitet über die Ausnahme und überhört das Anliegen. Die zweite gibt Inhalt und Gefühl wieder, ohne zuzustimmen. Erst wenn Miriam „Ja, genau" sagt, könnt ihr über eine Lösung reden, etwa einen festen Übergabetag.',
        },
        {
          kind: 'text',
          heading: 'Typische Fehler, wenn es laut wird',
          body: 'Die meisten Fehler in solchen Momenten sind gut gemeint. Prüfe, welcher davon deiner ist:',
        },
        {
          kind: 'table',
          headers: ['Gewohnheit', 'Daran erkennst du sie', 'Gegenmittel'],
          rows: [
            [
              'Sich rechtfertigen',
              'Deine Antwort beginnt mit „Das stimmt nicht" oder „Aber Sie haben doch …".',
              'Erst wiedergeben, was du gehört hast. Die Richtigstellung kann warten.',
            ],
            [
              'Beschwichtigen',
              'Du sagst „Beruhigen Sie sich" oder „Bleiben wir sachlich", und der andere wird lauter.',
              'Das Gefühl benennen statt es wegzureden: „Ich sehe, dass Sie das ärgert."',
            ],
            [
              'Mit Fakten löschen',
              'Du holst Protokoll, Ticket oder Zahlen hervor, während der andere noch aufgebracht ist.',
              'Fakten erst bringen, wenn der andere wieder zuhört.',
            ],
            [
              'Nachgeben, damit Ruhe ist',
              'Du sagst etwas zu, nur damit es aufhört, und ärgerst dich danach.',
              'Verständnis zeigen und die Zusage vertagen: „Das prüfe ich und melde mich bis morgen Mittag."',
            ],
            [
              'Schriftlich weiterstreiten',
              'Der Mail-Verlauf geht in die dritte Runde, und die CC-Zeile wächst.',
              'Den Kanal wechseln: anrufen oder einen Termin vorschlagen.',
            ],
          ],
        },
        {
          kind: 'spectrum',
          title: 'Zwischen Nachgeben und Zurückschießen',
          lowPole: 'nachgeben',
          highPole: 'zurückschießen',
          zones: [
            {
              label: 'Nachgeben, damit Ruhe ist',
              text: 'Du sagst etwas zu, nur damit es aufhört, und ärgerst dich danach.',
            },
            {
              label: 'Deeskalieren',
              text: 'Den Ärger anerkennen, in der Sache nichts zusagen, den nächsten Schritt nennen.',
              highlight: true,
            },
            {
              label: 'Sich rechtfertigen',
              text: '„Das stimmt nicht." Der andere fühlt sich nicht gehört und wird lauter.',
            },
          ],
          caption:
            'Deeskalieren heißt weder zustimmen noch kontern: Du nimmst den Ärger ernst und bleibst in der Sache frei.',
        },
        {
          kind: 'example',
          title:
            'Projektleiter Henrik im Teamkanal: „Warum ist das Deployment schon wieder nicht durch? Langsam reicht es mir."',
          bad: '„Weil die Pipeline seit gestern rot ist. Das habe ich übrigens zweimal gemeldet."',
          good: '„Ich verstehe, dass dich das ärgert, der Kunde wartet ja. Das klären wir besser am Telefon als hier im Kanal. Ich rufe dich in fünf Minuten an."',
          note: 'Schriftlich fehlt der Tonfall, und im Kanal lesen alle mit. Jede Rechtfertigung wird dort zum Auftritt vor Publikum. Die zweite Antwort erkennt den Ärger an und wechselt den Kanal, mit konkreter Uhrzeit.',
        },
        {
          kind: 'text',
          heading: 'Pausen, Vertagen und der Punkt für Dritte',
          body: 'Manchmal ist die beste Deeskalation eine Unterbrechung. Bei starker Erregung ist das rationale Denken physiologisch eingeschränkt – weiterzudiskutieren produziert dann nur Verletzungen, keine Lösungen. Eine Pause vorzuschlagen ist kein Rückzug, sondern Professionalität: „Ich merke, wir sind beide ziemlich geladen. Lass uns in einer halben Stunde weiterreden – ich will das wirklich klären, aber mit kühlem Kopf." Wichtig dabei: immer einen konkreten neuen Zeitpunkt nennen, sonst wirkt das Vertagen wie Ausweichen.\n\nUnd wann braucht es einen Dritten? Spätestens, wenn sich dieselben Streitmuster trotz mehrerer Klärungsversuche wiederholen, wenn das Vertrauen so beschädigt ist, dass jedes Wort negativ ausgelegt wird, oder wenn der Konflikt nach Glasl die Win-lose-Phase erreicht hat. Ein Dritter – die Führungskraft als Moderatorin, eine neutrale Kollegin oder eine ausgebildete Mediatorin – strukturiert das Gespräch, achtet auf Fairness und sorgt dafür, dass beide Seiten gehört werden. Einen Dritten hinzuzuziehen ist kein Scheitern, sondern oft die schnellste Lösung.',
        },
        {
          kind: 'text',
          heading: 'Was du im Moment tun kannst',
          body: 'So sehen die vier Schritte konkret aus, wenn dich jemand laut angeht:\n\n1. Ausatmen und zwei Sekunden warten. Sprich langsamer und leiser als dein Gegenüber.\n2. Wiedergeben, was du gehört hast, samt Gefühl: „Sie ärgern sich, weil …"\n3. Sagen, was du jetzt tust oder klärst, und bis wann.\n4. Rechtfertigung und Schuldfrage auf später verschieben.\n5. Wenn es nicht ruhiger wird: Pause vorschlagen, mit Uhrzeit für die Fortsetzung.',
        },
        {
          kind: 'phrases',
          title: 'Sätze zum Mitnehmen',
          items: [
            {
              situation: 'Jemand geht dich laut an',
              phrase: 'Ich sehe, dass Sie das ärgert. Erzählen Sie mir, was genau passiert ist.',
            },
            {
              situation: 'Du willst prüfen, ob du richtig verstanden hast',
              phrase: 'Wenn ich dich richtig verstehe, ärgert dich vor allem, dass …?',
            },
            {
              situation: 'Sache und Ärger laufen durcheinander',
              phrase:
                'Ich merke, da ist gerade mehr im Raum als die Terminfrage. Lass uns zuerst klären, was dich ärgert.',
            },
            {
              situation: 'Ihr fallt euch gegenseitig ins Wort',
              phrase:
                'Mir fällt auf, dass wir uns gerade unterbrechen. Können wir vereinbaren, dass jeder ausreden darf?',
            },
            {
              situation: 'Der Streit verdeckt das gemeinsame Ziel',
              phrase: 'Uns beiden geht es doch darum, dass die Abnahme klappt.',
            },
            {
              situation: 'Der Kunde verlangt mitten im Ärger eine Zusage',
              phrase:
                'Ich verstehe, dass Sie schnell Klarheit brauchen. Ich prüfe das und melde mich bis morgen Mittag.',
            },
            {
              situation: 'Ihr seid beide zu aufgebracht, um weiterzukommen',
              phrase:
                'Wir sind beide ziemlich geladen. Lass uns in einer halben Stunde weiterreden – ich will das wirklich klären.',
            },
            {
              situation: 'Ein Mail- oder Chat-Verlauf schaukelt sich hoch',
              phrase: 'Das klären wir besser im Gespräch. Hast du um zwei zehn Minuten?',
            },
          ],
        },
        {
          kind: 'keypoints',
          title: 'Das Wichtigste in Kürze',
          points: [
            'Ebenen trennen: erst die Beziehungsebene beruhigen, dann die Sache klären – nie beides vermischen.',
            'Aktiv zuhören und paraphrasieren: Verstehen heißt nicht zustimmen, aber es öffnet den anderen fürs Zuhören.',
            'Gemeinsamkeiten aussprechen: aus „ich gegen dich" wird „wir gegen das Problem".',
            'Bei starker Erregung Pause oder Vertagung vorschlagen – immer mit konkretem neuen Termin.',
            'Dritte hinzuziehen, wenn Klärungsversuche wiederholt scheitern oder der Konflikt die Win-lose-Phase erreicht.',
            'Schriftlich eskaliert es schneller: bei scharfem Ton den Kanal wechseln und anrufen.',
          ],
        },
      ],
      exercises: [
        {
          kind: 'quiz',
          id: 'conflict-deescalation-q1',
          question:
            'Warum ist aktives Zuhören im Konflikt deeskalierend, obwohl es den Streitpunkt nicht löst?',
          options: [
            {
              text: 'Wer sich verstanden fühlt, muss seinen Standpunkt nicht mehr mit steigender Lautstärke verteidigen – und wird selbst wieder aufnahmefähig für andere Sichtweisen.',
              correct: true,
              explanation:
                'Richtig. Eskalation lebt davon, dass sich beide ungehört fühlen und immer stärker senden. Paraphrasieren und Gefühle benennen unterbricht diese Spirale – ganz ohne inhaltliche Zugeständnisse.',
            },
            {
              text: 'Weil aktives Zuhören signalisiert, dass man dem anderen inhaltlich recht gibt, und der Streit sich damit erledigt.',
              correct: false,
              explanation:
                'Nein – das ist das häufigste Missverständnis. Verstehen heißt nicht zustimmen: Du kannst die Sicht des anderen korrekt wiedergeben und trotzdem in der Sache anderer Meinung bleiben.',
            },
            {
              text: 'Weil der andere sich dann ebenfalls verpflichtet fühlt zuzuhören und man schneller zur Abstimmung kommt.',
              correct: false,
              explanation:
                'Eine Verpflichtung entsteht nicht – und ums schnelle Abstimmen geht es bei Deeskalation gerade nicht. Der Effekt ist psychologisch: Gefühlte Anerkennung senkt die Erregung und macht Zuhören wieder möglich.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'conflict-deescalation-q2',
          question:
            'Wann ist es sinnvoll, einen Dritten (Moderation oder Mediation) in einen Konflikt zu holen?',
          options: [
            {
              text: 'Wenn wiederholte Klärungsversuche an denselben Mustern scheitern, das Vertrauen stark beschädigt ist oder der Konflikt die Win-lose-Phase erreicht hat.',
              correct: true,
              explanation:
                'Genau. Ab der Win-lose-Phase nach Glasl können die Beteiligten kaum noch allein herausfinden – ein neutraler Dritter strukturiert das Gespräch und sichert Fairness. Das ist Professionalität, kein Scheitern.',
            },
            {
              text: 'Erst als allerletztes Mittel, wenn bereits arbeitsrechtliche Schritte im Raum stehen – vorher wäre es ein Eingeständnis des Scheiterns.',
              correct: false,
              explanation:
                'Genau diese Haltung lässt Konflikte unnötig eskalieren. Je früher ein Dritter moderiert, desto höher die Erfolgschancen – und desto geringer der Schaden für alle Beteiligten.',
            },
            {
              text: 'Grundsätzlich bei jedem Konflikt sofort, damit kein Gespräch ohne neutrale Aufsicht stattfindet.',
              correct: false,
              explanation:
                'Das wäre überzogen: In der Win-win-Phase lösen die Beteiligten Konflikte am besten selbst – das stärkt auch die Beziehung. Ein Dritter ist das Mittel für festgefahrene oder weit eskalierte Konflikte.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'conflict-deescalation-q3',
          question:
            '„Mir fällt auf, dass wir uns gerade gegenseitig unterbrechen. Können wir vereinbaren, dass jeder ausreden darf?" – Welche Technik ist das, und warum wirkt sie?',
          options: [
            {
              text: 'Metakommunikation: das Sprechen über das Gespräch selbst – es holt beide aus dem Schlagabtausch auf eine gemeinsame Beobachterposition.',
              correct: true,
              explanation:
                'Richtig: Statt den nächsten inhaltlichen Treffer zu landen, machst du den Prozess zum Thema. Das unterbricht die Eskalationsspirale, ohne dass jemand inhaltlich nachgeben muss.',
            },
            {
              text: 'Eine Ich-Botschaft: Die Beobachtung ersetzt den Vorwurf und beschreibt nur das eigene Gefühl.',
              correct: false,
              explanation:
                'Verwandt, aber nicht dasselbe: Die Ich-Botschaft adressiert ein Verhalten des anderen aus eigener Sicht. Hier wird das Gespräch selbst zum Gegenstand gemacht – das ist Metakommunikation.',
            },
            {
              text: 'Ein rhetorischer Trick, um die Redezeit des Gegenübers zu verkürzen und selbst öfter dranzukommen.',
              correct: false,
              explanation:
                'Als Trick eingesetzt verliert die Technik ihre Wirkung sofort. Metakommunikation funktioniert, weil sie ein faires Angebot an beide Seiten ist – eine neue Gesprächsregel, die auch dich bindet.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'conflict-deescalation-q4',
          question:
            'Worauf kommt es an, wenn du in einem hitzigen Gespräch eine Pause vorschlägst?',
          options: [
            {
              text: 'Einen konkreten neuen Zeitpunkt nennen und das Klärungsinteresse bekräftigen – sonst wirkt das Vertagen wie Ausweichen.',
              correct: true,
              explanation:
                'Genau: „Lass uns in einer halben Stunde weiterreden – ich will das wirklich klären" ist Professionalität, kein Rückzug. Bei starker Erregung ist rationales Denken physiologisch eingeschränkt; die Pause macht Lösung erst wieder möglich.',
            },
            {
              text: 'Die Pause unauffällig herbeiführen, etwa durch einen vorgetäuschten Termin – ein offener Pausenwunsch wäre ein Eingeständnis von Schwäche.',
              correct: false,
              explanation:
                'Vorwände fliegen auf und beschädigen Vertrauen. Der offene Pausenvorschlag ist das Gegenteil von Schwäche: Er zeigt, dass du Verantwortung für die Gesprächsqualität übernimmst.',
            },
            {
              text: 'Die Pause nutzen, um in Ruhe die besten Gegenargumente für die nächste Runde zu sammeln.',
              correct: false,
              explanation:
                'Dann wäre die Pause nur eine Aufrüstungsphase – und die nächste Runde eskaliert weiter. Sinn der Pause ist das Abkühlen auf beiden Seiten, damit wieder Zuhören und Lösungsdenken möglich werden.',
            },
          ],
        },
        {
          kind: 'scenario',
          id: 'conflict-deescalation-s1',
          situation:
            'In der Budgetrunde wirft dir der Kollege aus dem Marketing plötzlich laut vor: „Ihr aus dem Produktteam blockiert doch sowieso alles, was von uns kommt! Letztes Jahr genauso!" Die anderen Teilnehmenden schauen betreten auf den Tisch. Du spürst, wie dein Ärger hochkocht.',
          choices: [
            {
              text: 'Du atmest durch und sagst: „Ich höre, dass da ein großer Frust aus dem letzten Jahr mitschwingt – das will ich ernst nehmen. Lass uns dazu heute Nachmittag zu zweit sprechen. Jetzt würde ich gern erst die Budgetfrage zu Ende bringen."',
              quality: 'best',
              feedback:
                'Stark: Du nimmst das Gefühl ernst, ohne dich zum Schlagabtausch provozieren zu lassen, trennst Beziehungsthema (Vier-Augen-Gespräch) von Sachthema (Budgetrunde) und nennst einen konkreten Zeitpunkt. So deeskalierst du vor Publikum, ohne das Thema wegzudrücken.',
            },
            {
              text: 'Du bleibst betont sachlich: „Das stimmt so nicht. Hier sind die Zahlen: Wir haben drei von vier Marketing-Anfragen im letzten Jahr unterstützt." – und legst die Auswertung auf den Tisch.',
              quality: 'ok',
              feedback:
                'Sachlich bleiben ist besser als zurückschießen – aber du antwortest auf der falschen Ebene. Der Vorwurf kam von der Beziehungsebene (sich blockiert fühlen), und Zahlen widerlegen kein Gefühl. Wahrscheinlich folgt die Antwort: „Typisch, ihr versteckt euch hinter Statistiken."',
            },
            {
              text: 'Du gibst zurück: „Ach, und das sagt ausgerechnet der, dessen Kampagnen regelmäßig das Budget sprengen? Kehr du mal vor deiner eigenen Tür."',
              quality: 'bad',
              feedback:
                'Damit nimmst du die Eskalationsstufe dankend an und legst noch eine drauf – vor versammelter Runde. Nach Glasl wäre das der direkte Weg Richtung Gesichtsangriffe: Aus einer Budgetdiskussion wird ein persönlicher Dauerkonflikt mit Zuschauern.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'conflict-deescalation-f1',
          task: 'Ein Kollege schreibt dir in einem eskalierenden Mail-Verlauf: „Es ist ja wohl offensichtlich, dass dein Team den Fehler verursacht hat. Ich erwarte, dass ihr das endlich zugebt!" Formuliere eine deeskalierende Antwort, die das Gespräch auf einen besseren Kanal und eine gemeinsame Lösung lenkt.',
          placeholder: 'Deine deeskalierende Antwort …',
          sampleSolution:
            '„Hallo Jonas,\nich merke an deiner Mail, wie sehr dich das Thema ärgert – und ich verstehe das: Der Ausfall hat euch mitten im Kampagnenstart getroffen.\nWer den Fehler verursacht hat, sehe ich nach aktuellem Stand noch nicht eindeutig – und ehrlich gesagt bringt uns die Schuldfrage per Mail gerade nicht weiter. Uns beiden geht es doch darum, dass so etwas nicht wieder passiert.\nMein Vorschlag: Lass uns morgen um 10 Uhr für 30 Minuten telefonieren und gemeinsam die Ursache durchgehen. Ich bringe unsere Logs mit, bring du gern eure Fehlermeldungen mit.\nViele Grüße"',
          checklist: [
            'Ich habe das Gefühl des anderen anerkannt, ohne mich zu rechtfertigen oder zurückzuschießen.',
            'Ich habe die Schuldfrage von der Lösungsfrage getrennt.',
            'Ich habe eine Gemeinsamkeit bzw. ein gemeinsames Interesse benannt.',
            'Ich habe einen Kanalwechsel (Telefon/Gespräch statt Mail) mit konkretem Termin vorgeschlagen.',
            'Ich habe auf Zuschreibungen wie „offensichtlich" oder „immer/nie" verzichtet.',
          ],
        },
        {
          kind: 'scenario',
          id: 'conflict-deescalation-s2',
          situation:
            'Dritter Anforderungs-Workshop beim Kunden, sieben Leute im Raum. Du fragst nach, wie Retouren heute gebucht werden. Der Key-User Herr Demir schlägt mit der flachen Hand auf den Tisch: „Seit drei Workshops erzählen wir Ihnen dasselbe, und Sie haben es immer noch nicht verstanden! So wird das nie etwas." Die anderen schweigen.',
          choices: [
            {
              text: 'Du sagst: „Das tut mir sehr leid. Wir setzen alle offenen Punkte so um, wie Sie es beschrieben haben, und zwar ohne Mehrkosten. Das sage ich Ihnen hiermit zu."',
              quality: 'bad',
              feedback:
                'Deeskalation ist kein Nachgeben. Du sagst etwas zu, das du weder geprüft noch kalkuliert hast, nur damit es ruhig wird – und bestätigst nebenbei, dass der Fehler allein bei euch liegt. Der Ärger ist für den Moment weg, das Problem kommt mit dem nächsten Angebot zurück.',
            },
            {
              text: 'Du sagst: „Sie haben den Eindruck, wir drehen uns im Kreis. Das will ich ernst nehmen. Welcher Punkt ist aus Ihrer Sicht bei uns noch nicht angekommen?"',
              quality: 'best',
              feedback:
                'Du gibst wieder, was bei dir angekommen ist, ohne dem Vorwurf zuzustimmen oder dich zu verteidigen. Die Frage lenkt den Ärger auf einen konkreten Punkt, an dem ihr arbeiten könnt. Herr Demir wird vor seinen Kollegen ernst genommen, und du erfährst, was wirklich fehlt.',
            },
            {
              text: 'Du sagst: „Ich schlage vor, wir machen zehn Minuten Pause. Danach gehen wir die restlichen Punkte der Agenda in Ruhe durch und schauen, wie weit wir kommen."',
              quality: 'ok',
              feedback:
                'Eine Pause nimmt Druck aus dem Raum, und das ist besser als ein Schlagabtausch. Aber du übergehst den Ärger und kehrst danach einfach zur Agenda zurück. Herr Demir hört: „Ihr Einwand stört den Ablauf." Sein Vorwurf steht nach der Pause unverändert im Raum. Besser: erst anerkennen, dann pausieren.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'conflict-deescalation-f2',
          task: 'Transfer auf deinen Alltag: Denk an ein Gespräch der letzten Wochen, das gekippt ist oder kurz davor war – mit einem Kunden, im Team oder schriftlich im Chat. Schreib den Satz auf, an dem es gekippt ist, und was du darauf geantwortet hast. Formuliere dann die Antwort, die du heute geben würdest: Ärger anerkennen, Ebenen trennen oder Gemeinsames nennen, nächster Schritt.',
          placeholder:
            'Die Situation: …\nDer Satz, an dem es kippte: „…"\nMeine Antwort damals: „…"\nWas beim anderen vermutlich los war: …\nMeine Antwort heute: „…"',
          sampleSolution:
            'Für deine eigene Situation gibt es keine einzig richtige Lösung. So kann eine vollständige Bearbeitung aussehen:\n\nDie Situation: Sprint-Review, der Product Owner des Kunden sieht die neue Auftragsübersicht zum ersten Mal.\nDer Satz, an dem es kippte: „Das ist ja wohl nicht Ihr Ernst. Dafür haben wir zwei Sprints bezahlt?"\nMeine Antwort damals: „Die Übersicht ist genau nach Ihrer User Story gebaut."\nWas beim anderen vermutlich los war: Er hatte seinem Bereichsleiter eine fertige Lösung für den Monatsanfang angekündigt und sah sich blamiert.\nMeine Antwort heute: „Sie haben mehr erwartet, und das ärgert Sie – das verstehe ich. Wir wollen beide, dass Ihr Team zum Monatsanfang damit arbeiten kann. Zeigen Sie mir, was Ihnen am meisten fehlt? Dann sage ich Ihnen bis morgen, was davon bis dahin machbar ist."',
          checklist: [
            'Ich habe den Satz wörtlich aufgeschrieben, an dem das Gespräch gekippt ist.',
            'Ich habe überlegt, was beim anderen in dem Moment los war.',
            'Meine neue Antwort erkennt den Ärger an, ohne mich zu rechtfertigen oder nachzugeben.',
            'Ich habe ein gemeinsames Ziel genannt oder Sache und Beziehung getrennt.',
            'Meine Antwort endet mit einem konkreten nächsten Schritt oder Zeitpunkt.',
          ],
        },
      ],
    },
    {
      id: 'conflict-talk',
      title: 'Das Konfliktgespräch',
      theory: [
        {
          kind: 'text',
          heading: 'Die Ansage im Daily',
          body: 'Daily, zwei Tage vor dem Sprint-Review. Zum dritten Mal in diesem Sprint hat Timo eine Änderung ohne Review in die Main Line committet, und gestern ist dadurch die Testumgebung ausgefallen. Vor dem ganzen Team sagst du: „Timo, schon wieder ohne Review. So geht das nicht." Timo wird rot und schießt zurück: „Wenn deine Stories erst donnerstags fertig sind, bleibt eben keine Zeit für Reviews." Danach redet ihr eine Woche lang nur das Nötigste.\n\nIn der Sache hattest du recht, und trotzdem ist nichts besser geworden. Du hast Timo vor Publikum angesprochen, unvorbereitet und mit einem Urteil, und nach seiner Sicht hast du nicht gefragt. Dabei steckte in seinem Gegenangriff die halbe Lösung: Die Stories kamen zu spät bei ihm an. Diese Lektion gibt dir einen Ablauf für klärende Gespräche, mit dem du in der Sache klar bleibst und eine Lösung bekommst, die hält.',
        },
        {
          kind: 'text',
          heading: 'Ein Gespräch mit festem Ablauf',
          body: 'Irgendwann hilft kein Ausweichen mehr: Der Konflikt muss auf den Tisch. Das Konfliktgespräch scheitert selten am guten Willen, sondern fast immer an fehlender Vorbereitung und ungeschickter Gesprächsführung in den ersten Minuten.\n\nEin gutes Konfliktgespräch folgt einem klaren Ablauf. Wer ihn kennt, muss nicht improvisieren und bleibt auch dann handlungsfähig, wenn es emotional wird.',
        },
        {
          kind: 'flow',
          title: 'Das Konfliktgespräch in sechs Schritten',
          steps: [
            {
              label: 'Vorbereiten',
              text: 'Verhalten, Ziel und die mögliche Sicht des anderen klären.',
            },
            { label: 'Rahmen schaffen', text: 'Unter vier Augen, angekündigt, mit genug Zeit.' },
            { label: 'Sicht schildern', text: 'Beobachtung, Wirkung, Wunsch – ohne Vorwurf.' },
            { label: 'Sicht erfragen', text: 'Interessen und Gründe des anderen verstehen.' },
            { label: 'Lösung entwickeln', text: 'Gemeinsam Optionen sammeln.' },
            { label: 'Vereinbaren', text: 'Wer macht was bis wann, und wann schaut ihr drauf?' },
          ],
          caption:
            'Die meisten Gespräche kippen früh: im falschen Rahmen oder mit einem Vorwurf als erstem Satz.',
        },
        {
          kind: 'text',
          heading: 'Vorbereitung und Rahmen',
          body: 'Vor dem Gespräch klärst du für dich drei Fragen: Was genau stört mich – an welchem konkreten Verhalten, in welchen Situationen? Was ist mein Ziel – was soll nach dem Gespräch anders sein? Und: Was könnte die Sicht der anderen Seite sein – welche Gründe könnte ihr Verhalten haben? Die dritte Frage ist die wichtigste: Sie verhindert, dass du mit einem fertigen Urteil ins Gespräch gehst.\n\nDann der Rahmen: Konfliktgespräche führst du unter vier Augen, nie zwischen Tür und Angel und nie vor Publikum. Plane ausreichend Zeit ohne Folgetermin ein und kündige das Thema fair an. Ein Überfall ohne Vorwarnung erzeugt sofort Abwehr. Zum Einstieg benennst du Anlass und Absicht positiv: „Mir ist unsere Zusammenarbeit wichtig, und deshalb will ich etwas ansprechen, das mich seit ein paar Wochen beschäftigt."',
        },
        {
          kind: 'example',
          title: 'Im Chat: das Gespräch ankündigen',
          bad: '„Wir müssen reden. Heute noch."',
          good: '„Hast du morgen um zehn eine halbe Stunde? Ich würde gern mit dir besprechen, wie wir Stories und Reviews im Sprint besser takten. Mir ist wichtig, dass wir das in Ruhe klären."',
          note: '„Wir müssen reden" kündigt einen Überfall an: Der andere weiß nicht, worum es geht, und geht mit Abwehr ins Gespräch. Die zweite Nachricht nennt Termin, Thema und Absicht, ohne den Vorwurf vorwegzunehmen.',
        },
        {
          kind: 'text',
          heading: 'Ich-Botschaften statt Vorwürfe',
          body: 'Der klassische Gesprächskiller ist die Du-Botschaft: „Du lieferst ständig zu spät zu!" Sie enthält ein Urteil über die Person, und gegen Urteile verteidigen sich Menschen, mit Gegenangriff oder Rechtfertigung. Die Ich-Botschaft beschreibt dieselbe Situation aus deiner Perspektive, in drei Schritten: konkrete Beobachtung (ohne Wertung), Wirkung auf dich, dein Bedürfnis oder Wunsch.\n\nAus „Du lieferst ständig zu spät zu!" wird: „Mir ist aufgefallen, dass die Zahlen in den letzten drei Sprints jeweils erst nach dem vereinbarten Termin kamen. Das bringt mich in Bedrängnis, weil ich den Bericht dann unter Zeitdruck fertigstellen muss. Mir wäre wichtig, dass wir einen Weg finden, wie der Termin verlässlich hält."\n\nBeobachtung heißt konkret und überprüfbar. „Ständig", „immer", „nie" sind keine Beobachtungen, sondern Verallgemeinerungen, und sie laden zum Widerspruch ein („Stimmt gar nicht, letzten Monat war ich pünktlich!"). Dann streitet ihr über die Ausnahme statt über das Problem. Nenne stattdessen Zeitpunkte und Beispiele.',
        },
        {
          kind: 'example',
          title: 'Der Einstieg mit Timo',
          bad: '„Du committest ständig ohne Review. Wegen dir ist gestern die Testumgebung ausgefallen."',
          good: '„Danke, dass du dir die Zeit nimmst. In diesem Sprint gingen drei Änderungen ohne Review in die Main Line, und gestern ist die Testumgebung ausgefallen. Das macht mir Sorgen, weil am Freitag der Kunde draufschaut. Mir ist wichtig, dass jede Änderung vorher ein zweites Paar Augen sieht. Wie siehst du das?"',
          note: 'Die Du-Botschaft enthält ein Urteil und eine Verallgemeinerung, gegen beides wird Timo sich wehren. Die Ich-Botschaft nennt überprüfbare Fakten, die Wirkung und den Wunsch und endet mit einer Frage. Timo muss sich nicht verteidigen, er kann antworten.',
        },
        {
          kind: 'text',
          heading: 'Interessen erfragen und Vereinbarungen treffen',
          body: 'Nach deiner Ich-Botschaft kommt der entscheidende Richtungswechsel: vom Senden zum Fragen. Hinter jeder Position („Ich kann nicht früher liefern") stehen Interessen und Gründe („Ich bekomme die Rohdaten selbst erst am Montag"). Die erfragst du offen und ohne Unterton: „Wie erlebst du das?", „Was macht den Termin für dich schwierig?", „Was bräuchtest du, damit es klappt?" Oft zeigt sich hier, dass das Problem ganz woanders liegt als vermutet, und damit auch die Lösung. Bei Timo waren es die Stories, die zu spät bei ihm ankamen.\n\nAm Ende steht die Vereinbarung, und zwar konkret: Wer macht was bis wann? „Wir gehen ab jetzt besser miteinander um" ist keine Vereinbarung, sondern ein frommer Wunsch. Besser: „Du gibst mir Bescheid, sobald absehbar ist, dass die Rohdaten später kommen – spätestens am Donnerstag. Ich verschiebe im Gegenzug meine Deadline für den Bericht auf Mittwoch." Tragfähig ist eine Vereinbarung, wenn beide etwas beitragen; ein Diktat hält selten lange. Vereinbart außerdem einen Termin zum Nachfassen: „Lass uns in vier Wochen kurz draufschauen, ob es für uns beide funktioniert." Das macht die Vereinbarung verbindlich und gibt euch einen legitimen Anlass, nachzusteuern.',
        },
        {
          kind: 'example',
          title: 'Zuarbeit kommt wiederholt zu spät',
          bad: '„Sag mal, merkst du eigentlich noch was? Ständig kommst du zu spät mit deinen Zahlen – wegen dir stehe ich jedes Mal blöd da. Das hört jetzt auf, klar?"',
          good: '„Danke, dass du dir Zeit nimmst. Mir ist aufgefallen, dass die Reportings in den letzten drei Monaten jeweils zwei, drei Tage nach dem vereinbarten Termin kamen. Mich stresst das, weil ich dann meine Präsentation für die Geschäftsführung in letzter Minute bauen muss. Wie sieht es aus deiner Sicht aus – was macht den Termin schwierig?"',
          note: 'Die erste Version greift die Person an, verallgemeinert und droht. Die zweite nennt Zeitraum und Wirkung und wechselt dann vom Senden zum Fragen.',
        },
        {
          kind: 'example',
          title: 'Zum Abschluss mit der Key-Userin des Kunden',
          bad: '„Gut, dann versuchen wir beide, künftig besser auf die Termine zu achten."',
          good: '„Halten wir fest: Sie schicken die Testfälle bis Mittwoch der ersten Sprintwoche. Wenn es knapp wird, melden Sie sich bis Montag, dann ziehe ich andere Stories vor. Im Jour fixe in vier Wochen schauen wir, ob das für uns beide funktioniert."',
          note: 'Der gute Vorsatz ist nicht überprüfbar, beim nächsten Verzug beginnt der Streit von vorn. Die Vereinbarung sagt, wer was bis wann tut, beide tragen etwas bei, und der Termin zum Nachfassen steht fest.',
        },
        {
          kind: 'table',
          headers: ['Gesprächsphase', 'Ziel', 'Typische Formulierung'],
          rows: [
            [
              'Einstieg & Rahmen',
              'Sicherheit und Gesprächsbereitschaft schaffen',
              '„Mir ist unsere Zusammenarbeit wichtig, deshalb möchte ich etwas ansprechen."',
            ],
            [
              'Sichtweise schildern',
              'Eigene Wahrnehmung ohne Vorwurf vermitteln',
              '„Mir ist aufgefallen, dass … Das löst bei mir … aus."',
            ],
            [
              'Sichtweise erfragen',
              'Interessen und Gründe der anderen Seite verstehen',
              '„Wie erlebst du die Situation? Was macht es für dich schwierig?"',
            ],
            [
              'Lösung entwickeln',
              'Gemeinsam Optionen sammeln statt Positionen verteidigen',
              '„Was müsste passieren, damit es für uns beide funktioniert?"',
            ],
            [
              'Vereinbarung & Nachfassen',
              'Verbindlichkeit herstellen',
              '„Halten wir fest: Du machst … bis …, ich … In vier Wochen schauen wir drauf."',
            ],
          ],
        },
        {
          kind: 'text',
          heading: 'Woran du die typischen Fehler bei dir erkennst',
          body: 'Geh die Tabelle mit dem letzten Gespräch im Kopf durch, das nicht so lief wie geplant.',
        },
        {
          kind: 'table',
          headers: ['Gewohnheit', 'Daran erkennst du sie', 'Gegenmittel'],
          rows: [
            [
              'Im Affekt ansprechen',
              'Du sprichst das Thema an, solange du noch wütend bist, oft zwischen Tür und Angel.',
              'Kurz ankündigen, Termin setzen, bis dahin Beispiele sammeln.',
            ],
            [
              'Mit dem Urteil beginnen',
              'Dein erster Satz enthält „immer", „nie" oder „schon wieder".',
              'Mit einer datierten Beobachtung beginnen.',
            ],
            [
              'Nur senden',
              'Nach zehn Minuten hast du noch keine Frage gestellt.',
              'Nach der Ich-Botschaft fragen und zuhören.',
            ],
            [
              'Mit gutem Vorsatz enden',
              'Am Ende steht „Wir achten beide besser darauf".',
              'Wer, was, bis wann – und ein Termin zum Nachfassen.',
            ],
          ],
        },
        {
          kind: 'text',
          heading: 'Im Gespräch selbst',
          body: '1. Danken und die Absicht nennen.\n2. Deine Ich-Botschaft sagen: Beobachtung, Wirkung, Wunsch. Dann schweigen.\n3. Fragen und zuhören, bis du die Gründe des anderen in eigenen Worten wiedergeben kannst.\n4. Mindestens zwei Lösungen sammeln, bevor ihr euch festlegt.\n5. Die Vereinbarung laut zusammenfassen und den Termin zum Nachfassen setzen.\n\nWird es hitzig, kehrst du zur Beobachtung zurück. Hilft das nicht, vertagt ihr.',
        },
        {
          kind: 'phrases',
          title: 'Sätze zum Mitnehmen',
          items: [
            {
              situation: 'Du kündigst das Gespräch an',
              phrase:
                'Hast du morgen eine halbe Stunde? Ich möchte mit dir über unsere Zusammenarbeit im Projekt sprechen.',
            },
            {
              situation: 'Du eröffnest das Gespräch',
              phrase:
                'Mir ist unsere Zusammenarbeit wichtig. Deshalb will ich etwas ansprechen, das mich seit ein paar Wochen beschäftigt.',
            },
            {
              situation: 'Du schilderst deine Sicht',
              phrase: 'Mir ist aufgefallen, dass … Das bringt mich in Bedrängnis, weil …',
            },
            {
              situation: 'Du wechselst vom Senden zum Fragen',
              phrase: 'Wie erlebst du das? Was macht es für dich schwierig?',
            },
            {
              situation: 'Der andere sagt, es geht nicht',
              phrase: 'Was bräuchtest du, damit es klappt?',
            },
            {
              situation: 'Ihr sucht eine Lösung',
              phrase: 'Was müsste passieren, damit es für uns beide funktioniert?',
            },
            {
              situation: 'Du hältst das Ergebnis fest',
              phrase: 'Halten wir fest: Du machst … bis …, ich … In vier Wochen schauen wir drauf.',
            },
          ],
        },
        {
          kind: 'keypoints',
          title: 'Das Wichtigste in Kürze',
          points: [
            'Vorbereitung: konkretes Verhalten, eigenes Ziel und die mögliche Sicht der Gegenseite vorab klären.',
            'Rahmen: unter vier Augen, mit genug Zeit, fair angekündigt – nie zwischen Tür und Angel.',
            'Ich-Botschaften in drei Schritten: Beobachtung ohne Wertung, Wirkung auf mich, Wunsch.',
            '„Immer", „nie" und „ständig" streichen – konkrete Beispiele nennen.',
            'Interessen hinter Positionen erfragen: „Was macht es für dich schwierig? Was bräuchtest du?"',
            'Vereinbarungen konkret machen (wer, was, bis wann) und einen Termin zum Nachfassen setzen.',
          ],
        },
      ],
      exercises: [
        {
          kind: 'quiz',
          id: 'conflict-talk-q1',
          question: 'Aus welchen drei Bausteinen besteht eine vollständige Ich-Botschaft?',
          options: [
            {
              text: 'Konkrete Beobachtung ohne Wertung, Wirkung auf mich, Bedürfnis oder Wunsch.',
              correct: true,
              explanation:
                'Richtig. Dieser Dreischritt beschreibt die Situation, ohne die Person anzugreifen – und senkt damit die Wahrscheinlichkeit, dass der andere in Verteidigung oder Gegenangriff geht.',
            },
            {
              text: 'Lob zum Einstieg, Kritik in der Mitte, Lob zum Abschluss.',
              correct: false,
              explanation:
                'Das beschreibt die sogenannte Sandwich-Technik – eine umstrittene Feedback-Methode, kein Baustein der Ich-Botschaft. Sie verwässert zudem oft die eigentliche Botschaft.',
            },
            {
              text: 'Vorwurf, Begründung und Lösungsvorschlag.',
              correct: false,
              explanation:
                'Ein Vorwurf ist das genaue Gegenteil der Ich-Botschaft: Er bewertet die Person und provoziert Abwehr. Die Ich-Botschaft beschreibt stattdessen Beobachtung, Wirkung und Wunsch.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'conflict-talk-q2',
          question:
            'Warum solltest du im Konfliktgespräch nach den Interessen hinter der Position des anderen fragen?',
          options: [
            {
              text: 'Weil Positionen oft unvereinbar wirken, während die dahinterliegenden Interessen häufig Spielraum für Lösungen eröffnen, die beiden gerecht werden.',
              correct: true,
              explanation:
                'Genau. „Ich kann nicht früher liefern" klingt wie eine Wand – das Interesse dahinter („Ich bekomme die Rohdaten selbst erst montags") öffnet sofort Lösungswege, etwa die Rohdaten früher zu beschaffen oder den Berichtstermin zu verschieben.',
            },
            {
              text: 'Weil man mit dem Wissen über die Interessen des anderen dessen Schwachstellen kennt und die eigene Position besser durchsetzen kann.',
              correct: false,
              explanation:
                'Mit dieser Haltung wird aus dem Klärungsgespräch ein Machtspiel – und der andere merkt das schnell. Ziel ist eine Lösung, die für beide trägt, nicht ein Sieg.',
            },
            {
              text: 'Weil das Gespräch dadurch länger dauert und der andere sich ernster genommen fühlt.',
              correct: false,
              explanation:
                'Ernst genommen fühlen ist ein netter Nebeneffekt, aber nicht der Kern – und Gesprächslänge ist kein Wert an sich. Der eigentliche Nutzen: Interessen eröffnen Lösungsräume, die auf Positionsebene unsichtbar bleiben.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'conflict-talk-q3',
          question:
            'Warum solltest du Wörter wie „immer", „nie" und „ständig" im Konfliktgespräch vermeiden?',
          options: [
            {
              text: 'Sie sind Verallgemeinerungen statt Beobachtungen – und laden zum Widerspruch über die Ausnahme ein, statt über das eigentliche Problem zu sprechen.',
              correct: true,
              explanation:
                'Richtig: Auf „Du kommst ständig zu spät" folgt fast reflexhaft „Stimmt nicht, letzten Montag war ich pünktlich!" – und das Gespräch streitet über die Statistik. Konkrete Beispiele mit Zeitpunkt sind unbestreitbar.',
            },
            {
              text: 'Sie sind grammatikalisch zu umgangssprachlich für ein professionelles Gespräch.',
              correct: false,
              explanation:
                'Mit Stilfragen hat das nichts zu tun: Das Problem ist inhaltlich – Verallgemeinerungen sind angreifbar und wirken wie Urteile über die Person statt wie Beschreibungen von Situationen.',
            },
            {
              text: 'Man darf sie verwenden, solange sie der Wahrheit entsprechen – bei echten Wiederholungstätern sind sie sogar nötig.',
              correct: false,
              explanation:
                'Auch bei häufigem Verhalten wirken drei konkrete, datierte Beispiele stärker als jedes „immer": Sie belegen das Muster, ohne die Tür für Ausnahme-Debatten zu öffnen.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'conflict-talk-q4',
          question:
            'Woran erkennst du eine tragfähige Vereinbarung am Ende eines Konfliktgesprächs?',
          options: [
            {
              text: 'Sie ist konkret (wer macht was bis wann), beide Seiten tragen etwas bei, und es gibt einen vereinbarten Termin zum Nachfassen.',
              correct: true,
              explanation:
                'Genau: „Du meldest Verzögerungen bis Donnerstag, ich verschiebe meine Deadline auf Mittwoch – in vier Wochen schauen wir drauf" ist überprüfbar und beidseitig. Der Nachfass-Termin macht das Nachsteuern legitim statt vorwurfsvoll.',
            },
            {
              text: 'Beide versichern sich, dass ab jetzt wieder alles gut ist und man besser miteinander umgehen will.',
              correct: false,
              explanation:
                '„Wir gehen besser miteinander um" ist ein frommer Wunsch, keine Vereinbarung: Nichts daran ist überprüfbar, und beim nächsten Vorfall beginnt der Streit von vorn – nur frustrierter.',
            },
            {
              text: 'Die unterlegene Seite akzeptiert schriftlich die Forderungen der anderen.',
              correct: false,
              explanation:
                'Ein Diktat ist keine Vereinbarung: Wer sich als Verlierer fühlt, hält Zusagen selten lange. Tragfähig wird es, wenn die Interessen beider Seiten eingeflossen sind und beide etwas beitragen.',
            },
          ],
        },
        {
          kind: 'scenario',
          id: 'conflict-talk-s1',
          situation:
            'Deine Kollegin Sara unterbricht dich in Meetings regelmäßig und präsentiert deine gemeinsamen Arbeitsergebnisse, als wären es ihre eigenen. Nach dem heutigen Meeting bist du richtig wütend und triffst sie zufällig an der Kaffeemaschine – drei andere Kollegen stehen daneben.',
          choices: [
            {
              text: 'Du sprichst sie kurz neutral an: „Sara, ich würde gern etwas mit dir besprechen – hast du morgen Vormittag eine halbe Stunde?" und bereitest dich am Abend mit konkreten Beispielen vor.',
              quality: 'best',
              feedback:
                'Genau richtig: Du wählst den passenden Rahmen (unter vier Augen, angekündigt, nicht im Affekt) und verschaffst dir Zeit, Beobachtungen zu sammeln und deine Wut abkühlen zu lassen. So startet das Gespräch mit Klarheit statt mit einer Explosion.',
            },
            {
              text: 'Du wartest, bis die Kollegen weg sind, und sprichst sie sofort an der Kaffeemaschine an – das Eisen schmieden, solange es heiß ist.',
              quality: 'ok',
              feedback:
                'Immerhin ohne Publikum – aber du gehst wütend und unvorbereitet ins Gespräch, zwischen Tür und Angel und ohne dass Sara sich darauf einstellen konnte. Die Gefahr ist groß, dass dir Du-Botschaften herausrutschen und sie überrumpelt in Abwehr geht.',
            },
            {
              text: 'Du sagst vor den Kollegen mit einem Lächeln: „Na, Sara, heute mal wieder fleißig fremde Ergebnisse präsentiert?"',
              quality: 'bad',
              feedback:
                'Ein sarkastischer Angriff vor Publikum ist ein Gesichtsangriff – das Gegenteil eines Konfliktgesprächs. Sara wird sich öffentlich verteidigen müssen, die Fronten verhärten sich, und dein berechtigtes Anliegen geht im Schlagabtausch unter.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'conflict-talk-f1',
          task: 'Formuliere den folgenden Vorwurf in eine vollständige Ich-Botschaft um (Beobachtung – Wirkung – Wunsch): „Du ziehst in unseren Meetings immer alles an dich und lässt andere nie ausreden!"',
          placeholder: 'Beobachtung: …\nWirkung: …\nWunsch: …',
          sampleSolution:
            'Beobachtung: „Mir ist in den letzten beiden Teammeetings aufgefallen, dass ich bei meinen Punkten zur Roadmap jeweils unterbrochen wurde, bevor ich fertig war – am Dienstag gleich zweimal."\nWirkung: „Mich frustriert das, weil ich meine Argumente dann nicht zu Ende bringen kann und danach das Gefühl habe, mein Punkt sei untergegangen."\nWunsch: „Mir wäre wichtig, dass wir uns gegenseitig ausreden lassen – gern auch mit einer kurzen Notiz, wenn dir währenddessen etwas einfällt. Wie siehst du das?"',
          checklist: [
            'Ich habe eine konkrete, überprüfbare Beobachtung formuliert (mit Situation/Zeitpunkt, ohne „immer" oder „nie").',
            'Ich habe die Wirkung auf mich beschrieben (Gefühl oder Konsequenz), ohne den anderen zu bewerten.',
            'Ich habe einen konkreten Wunsch für die Zukunft formuliert.',
            'Ich habe mit einer offenen Frage den Dialog geöffnet, statt mit einer Forderung zu schließen.',
          ],
        },
        {
          kind: 'scenario',
          id: 'conflict-talk-s2',
          situation:
            'Der Projektleiter des Kunden, Herr Albrecht, hat in zwei Statusberichten an den Lenkungsausschuss geschrieben, die Verzögerung liege „an der Entwicklung". Tatsächlich kamen die Testdaten seines Fachbereichs beide Male eine Woche zu spät. Du hast ihn um ein Gespräch unter vier Augen gebeten, er hat zugesagt. Jetzt sitzt ihr zusammen. Wie eröffnest du?',
          choices: [
            {
              text: '„Mir liegt an einer guten Zusammenarbeit. Ich habe den Eindruck, dass die Abstimmung zwischen uns zuletzt nicht rund lief, und würde gern besprechen, wie wir das verbessern können."',
              quality: 'ok',
              feedback:
                'Freundlich und ohne Vorwurf, aber wolkig. Herr Albrecht erfährt nicht, worum es dir geht, und kann nur allgemein zustimmen. Ohne konkrete Beobachtung fehlt dem Gespräch der Gegenstand – und du musst das eigentliche Thema später nachschieben, was dann wie ein Hinterhalt wirkt.',
            },
            {
              text: '„Sie stellen mich vor dem Lenkungsausschuss immer wieder als den Schuldigen hin, obwohl Ihr eigener Fachbereich nicht liefert. Das lasse ich mir so nicht länger gefallen."',
              quality: 'bad',
              feedback:
                'Eine Du-Botschaft mit Verallgemeinerung („immer wieder"), Schuldzuweisung und Drohung. Herr Albrecht wird sich verteidigen oder zurückschlagen, und über die Testdaten redet danach niemand mehr. In der Sache magst du recht haben; so bekommst du es nicht.',
            },
            {
              text: '„Danke für Ihre Zeit. In den letzten beiden Statusberichten steht, die Verzögerung liege an der Entwicklung. Das hat mich getroffen, denn die Testdaten kamen jeweils eine Woche später. Wie sehen Sie das?"',
              quality: 'best',
              feedback:
                'Beobachtung mit Beleg (zwei Berichte, eine Woche), Wirkung auf dich, dann die offene Frage. Herr Albrecht kann seine Sicht schildern, ohne sich gegen ein Urteil wehren zu müssen. Vielleicht wusste er von den verspäteten Testdaten gar nichts – dann liegt die Lösung in einer Abstimmung vor dem nächsten Bericht.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'conflict-talk-f2',
          task: 'Transfer auf deinen Alltag: Welches klärende Gespräch schiebst du gerade vor dir her, oder welches steht in den nächsten Tagen an – mit einem Kollegen, der Projektleitung oder einem Kunden? Bereite es schriftlich vor: die drei Vorbereitungsfragen, die Ankündigung, deine Ich-Botschaft zum Einstieg, deine erste offene Frage und die Vereinbarung, die du dir wünschst.',
          placeholder:
            'Was stört mich konkret: …\nMein Ziel: …\nMögliche Sicht des anderen: …\nAnkündigung: „…"\nIch-Botschaft: „…"\nMeine erste Frage: „…"\nGewünschte Vereinbarung: …',
          sampleSolution:
            'Für dein eigenes Gespräch gibt es keine einzig richtige Lösung. So kann eine vollständige Vorbereitung aussehen:\n\nWas stört mich konkret: Die Architektin des Kunden hat in den letzten zwei Wochen dreimal Änderungen am Datenmodell direkt bei unserem Junior-Entwickler beauftragt, ohne dass ich davon wusste.\nMein Ziel: Änderungen am Datenmodell laufen künftig über das Backlog.\nMögliche Sicht der anderen: Sie will schnell sein und hält den direkten Weg für unkompliziert. Vielleicht bin ich für sie schlecht erreichbar.\nAnkündigung: „Frau Sommer, ich würde gern mit Ihnen besprechen, wie Änderungen am Datenmodell zu uns kommen. Haben Sie am Donnerstag um zehn eine halbe Stunde?"\nIch-Botschaft: „In den letzten zwei Wochen gingen drei Änderungen am Datenmodell direkt an Herrn Yilmaz. Ich habe davon jeweils erst im Daily erfahren. Das macht mir Sorgen, weil zwei davon mit der Schnittstelle kollidiert sind und wir nacharbeiten mussten. Ich möchte, dass wir einen Weg finden, der für Sie schnell bleibt und bei dem ich den Überblick behalte."\nMeine erste Frage: „Was macht den direkten Weg für Sie einfacher?"\nGewünschte Vereinbarung: Änderungen kommen als Ticket ins Backlog, ich melde mich am selben Tag zurück. Nach zwei Sprints prüfen wir, ob das für beide funktioniert.',
          checklist: [
            'Ich habe ein konkretes Verhalten mit Zeitpunkten benannt, kein Urteil über die Person.',
            'Ich habe mir eine plausible Sicht der anderen Seite überlegt.',
            'Meine Ankündigung nennt Thema und Termin, ohne zu drohen.',
            'Meine Ich-Botschaft enthält Beobachtung, Wirkung und Wunsch – ohne „immer", „nie" oder „ständig".',
            'Meine gewünschte Vereinbarung sagt, wer was bis wann tut, und enthält einen Termin zum Nachfassen.',
          ],
        },
      ],
    },
  ],
}
