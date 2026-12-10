import type { Module } from '@/types/content'

export const workshopExperience: Module = {
  id: 'workshop-experience',
  title: 'Workshop-Erfahrung überzeugend zeigen',
  description:
    'Wie du im Bewerbungs- und Qualifizierungsgespräch so über deine Workshops sprichst, dass man dir die Senior-Rolle abnimmt: Entscheidungen statt Abläufe, drei vorbereitete Geschichten und sichere Antworten auf Nachfragen.',
  category: 'consulting',
  lessons: [
    {
      id: 'workshop-senior-signals',
      title: 'Woran man Seniorität hört: Entscheidungen statt Ablauf',
      theory: [
        {
          kind: 'text',
          heading: 'Ein Ablauf, aus dem Frau Krämer nichts erkennt',
          body: 'Qualifizierungsgespräch für eine Senior-Rolle mit Pre-Sales-Anteil. Dir gegenüber sitzt Frau Krämer, Leiterin Business Applications im Beratungshaus. Sie fragt: „Sie haben Workshops mit Fachbereichen gemacht. Erzählen Sie mal." Du antwortest: „Ja, einige. Beim Kunden hatten wir einen Workshop-Tag. Erst haben wir die Agenda vorgestellt, dann den Prozess aufgenommen, dann Anforderungen gesammelt, am Ende gab es eine Abschlussrunde. Das war sehr erfolgreich, die Stimmung war richtig gut."\n\nFrau Krämer nickt höflich und fragt: „Und was konnte der Kunde danach, was er vorher nicht konnte?" Du sagst: „Er hatte dann die Anforderungen." Sie notiert nichts.\n\nDu hast echte Workshop-Erfahrung, und sie ist bei Frau Krämer nicht angekommen. Sie hat einen Ablauf gehört, aber kein Ziel, keine Entscheidung, kein Ergebnis und nicht einmal deinen Anteil. So beschreibt man Erfahrung als Junior. Diese Lektion zeigt, wie Seniorität klingt, auf welche vier Marker du jede Workshop-Aussage baust und welches Vokabular dazugehört, ohne dass es zum Name-Dropping wird.',
        },
        {
          kind: 'text',
          heading: 'Junior erzählt den Ablauf, Senior erzählt die Entscheidungen',
          body: 'Wie man Workshops moderiert, steht im Modul „Meetings & Moderation". Hier geht es um etwas anderes: wie du im Gespräch über deine Workshops sprichst. Wer für eine Pre-Sales-Rolle einstellt, fragt sich vor allem eines: Kann ich diese Person allein zum Kunden schicken? Dafür ist der Ablauf eines Workshops wenig aussagekräftig, denn Abläufe ähneln sich. Aussagekräftig sind die Entscheidungen: Wen hast du eingeladen und wen nicht? Warum zwei Stunden statt eines Tages? Was hast du weggelassen?\n\nEin Junior beschreibt, was passiert ist. Ein Senior beschreibt, was der Workshop erreichen musste, was er entschieden hat und warum, was er bewusst ausgelassen hat, was vom Plan abwich und was danach geschah. Entscheidungen kann man nicht auswendig lernen: Wer sie begründen kann, hat den Workshop wirklich verantwortet. Das ist kein Trick, sondern deine echte Erfahrung mit anderer Gewichtung.',
        },
        {
          kind: 'iceberg',
          title: 'Was der Interviewer hört – und was ihn überzeugt',
          above: {
            label: 'Hörbar bei der Junior-Antwort',
            items: [
              'Agenda und Ablauf in Reihenfolge',
              'Methodennamen ohne Zweck',
              '„Wir haben Anforderungen aufgenommen"',
              '„Sehr erfolgreich"',
            ],
          },
          below: {
            label: 'Zusätzlich bei der Senior-Antwort',
            items: [
              'Ziel: welche Entscheidung der Workshop liefern musste',
              'Wahl von Teilnehmern, Format und Methode – und ihr Preis',
              'Bewusst Weggelassenes',
              'Störung und deine Reaktion darauf',
              'Wirkung: was der Kunde danach konnte',
            ],
          },
          caption:
            'Der Interviewer glaubt dir die Erfahrung nicht wegen der Methoden, sondern wegen dessen, was unter der Wasserlinie liegt.',
        },
        {
          kind: 'text',
          heading: 'Vier Marker für jede Workshop-Aussage',
          body: 'Baue jede Aussage über einen Workshop auf diese vier Marker. Fehlt einer, merkt der Interviewer es.\n\nZiel: Welche Entscheidung oder welches Ergebnis musste der Workshop liefern? „Wir mussten entscheiden, welche drei Freigabeschritte in den ersten Release kommen" ist ein Ziel. „Anforderungen aufnehmen" ist eine Tätigkeit.\nEntscheidung mit Begründung: Was hast du bei Teilnehmern, Format oder Methode entschieden, und warum? Nenne auch den Preis: „Nur sieben Personen eingeladen, dafür fehlte die Sicht der Buchhaltung."\nUmgang mit Störung: Was lief anders als geplant, und was hast du getan? Gab es nichts Nennenswertes, sag das. Erfundene Dramen fallen bei der ersten Nachfrage auseinander.\nWirkung: Was konnte der Kunde danach, etwa ein freigegebenes Backlog, eine getroffene Entscheidung oder gesparten Aufwand? Wirkung bleibt, wenn die Stimmung längst vergessen ist.\n\nDazu kommt ein fünfter Punkt, den du in einem Satz einflichtst: dein Anteil. Sag, ob du moderiert, mitmoderiert, vorbereitet oder teilgenommen hast. Die Formulierungen dafür übst du in der nächsten Lektion.',
        },
        {
          kind: 'text',
          heading: 'Das Vokabular, das Seniorität verrät',
          body: 'Diese Begriffe benutzt ein erfahrener Berater beiläufig und richtig. Jeder ist hier in einer Zeile erklärt, dazu steht die Nachfrage, die du beantworten können musst.',
        },
        {
          kind: 'table',
          headers: ['Begriff', 'Was er bedeutet', 'Die Nachfrage dazu'],
          rows: [
            [
              'Auftragsklärung',
              'Vorab mit dem Auftraggeber klären, was der Workshop liefern soll, wer entscheidet und was nicht dazugehört.',
              '„Was haben Sie vorher geklärt?"',
            ],
            [
              'Teilnehmerkreis / Entscheider im Raum',
              'Wer eingeladen wird und ob jemand dabei ist, der vor Ort verbindlich entscheiden darf.',
              '„Warum diese Personen, wer fehlte bewusst?"',
            ],
            [
              'Timeboxing',
              'Für jeden Agendapunkt eine feste Zeit festlegen und sie einhalten.',
              '„Was passierte, wenn die Zeit ablief?"',
            ],
            [
              'Themenspeicher',
              'Sichtbare Liste für Themen, die wichtig sind, aber nicht zum Ziel des Tages gehören.',
              '„Was wurde aus den geparkten Themen?"',
            ],
            [
              'Prozessaufnahme (Ist/Soll)',
              'Den heutigen Ablauf (Ist) und den gewünschten Ablauf (Soll) gemeinsam beschreiben.',
              '„Wer hat den Ist-Prozess bestätigt?"',
            ],
            [
              'User Story Mapping',
              'Tätigkeiten der Anwender entlang ihres Ablaufs anordnen, Storys darunter legen und in Releases schneiden.',
              '„Wie haben Sie den ersten Release geschnitten?"',
            ],
            [
              'Priorisierung nach MoSCoW',
              "Anforderungen sortieren in Must, Should, Could und Won't (diesmal nicht).",
              '„Wer hat entschieden, was ein Must ist?"',
            ],
            [
              'Prototyp im Workshop',
              'In Mendix live eine Maske oder einen Ablauf modellieren, damit der Fachbereich am Sichtbaren reagiert.',
              '„Was haben Sie live gebaut, was bewusst nicht?"',
            ],
            [
              'Ergebnisprotokoll mit Maßnahmenliste',
              'Beschlüsse und Aufgaben festhalten: wer – was – bis wann.',
              '„Wer bekam es wann, und was wurde daraus?"',
            ],
            [
              'User Storys mit Akzeptanzkriterien',
              'Anforderung aus Sicht des Anwenders plus prüfbare Bedingungen, wann sie erfüllt ist.',
              '„Zeigen Sie mir ein Beispiel."',
            ],
          ],
        },
        {
          kind: 'text',
          heading: 'Nenne nur Begriffe, die du erklären kannst',
          body: 'Ein Begriff im Gespräch ist ein Versprechen: Der Interviewer glaubt, du hast damit gearbeitet, und fragt nach. Name-Dropping ist deshalb riskanter als Weglassen. Nutze einen Begriff nur, wenn du die Nachfrage aus der rechten Spalte in zwei Sätzen beantworten kannst.\n\nHast du eine Methode nie in Reinform angewendet, sag, was du tatsächlich getan hast: „Ich habe das nicht als User Story Mapping aufgezogen. Wir haben die Schritte der Einkäufer an die Wand gehängt und Storys darunter gesetzt." Das ist ehrlich und wirkt nicht schwächer, denn die Beschreibung zeigt, dass du das Prinzip verstanden hast.',
        },
        {
          kind: 'text',
          heading: 'Typische Fehler: Junior-Signale bei dir erkennen',
          body: 'Diese vier Muster hörst du, wenn du dich beim lauten Üben aufnimmst:',
        },
        {
          kind: 'table',
          headers: ['Typischer Fehler', 'Woran du ihn erkennst', 'Gegenmittel'],
          rows: [
            [
              '„Wir" ohne eigenen Teil',
              'Du sagst „Wir haben die Prozesse aufgenommen", und auf „Und was haben Sie gemacht?" fällt dir die Antwort schwer.',
              'In jede Geschichte einen Satz mit „Ich" einbauen: „Mein Teil war …"',
            ],
            [
              'Methodenname ohne Zweck',
              'Du sagst „Wir haben MoSCoW gemacht", aber nicht, wozu und mit welchem Ergebnis.',
              'Nach jedem Methodennamen „um zu …" ergänzen.',
            ],
            [
              'Kein Ergebnis',
              'Deine Geschichte endet mit „… und dann war der Workshop zu Ende".',
              'Den letzten Satz vorab festlegen: Was konnte der Kunde danach?',
            ],
            [
              'Adjektive statt Belege',
              '„Sehr erfolgreich", „tolle Stimmung", „sehr produktiv".',
              'Jedes Adjektiv durch eine Tatsache ersetzen: Zahl, Entscheidung, Freigabe.',
            ],
          ],
        },
        {
          kind: 'example',
          title: 'Frau Krämer: „Erzählen Sie von einem Workshop, den Sie vorbereitet haben."',
          bad: '„Das war ein Workshop zum Bestellprozess. Wir haben erst die Agenda vorgestellt, dann den Prozess aufgenommen und Anforderungen gesammelt. Am Ende haben wir noch ein Protokoll geschrieben."',
          good: '„Ich habe für das Lieferantenportal eines Maschinenbauers einen Halbtags-Workshop moderiert. Ziel war eine Entscheidung: Welche Bestellfreigaben kommen in den ersten Release? In der Auftragsklärung habe ich mit der Einkaufsleiterin vereinbart, dass sie im Raum entscheidet, sonst hätten wir nur Wünsche gesammelt. Eingeladen habe ich sieben Personen aus Einkauf, Fertigung und IT. Am Ende standen drei Freigabeschritte für Release 1."',
          note: 'Die gute Antwort nennt Ziel, eine begründete Entscheidung (Entscheiderin im Raum) und das Ergebnis, dazu die eigene Rolle in einem Satz. Auf „Und was war Ihr Anteil?" kann sie ohne Mühe antworten: Auftragsklärung und Moderation.',
        },
        {
          kind: 'example',
          title: 'Frau Krämer: „Sie nennen MoSCoW. Wozu haben Sie das eingesetzt?"',
          bad: '„Das ist eine bekannte Priorisierungsmethode. Wir haben sie im Workshop angewendet, das ist bei Anforderungen eigentlich Standard."',
          good: '„Wir hatten 22 Anforderungen und Budget nur für den ersten Release. Ich habe nach MoSCoW sortieren lassen: Must, Should, Could und Won\'t für diesen Release. Neun Punkte wurden Must. Bei zweien wollte die Runde das Must streichen, der Einkaufsleiter hat es verteidigt und dann entschieden. Mir ging es darum, dass am Ende jemand verbindlich Nein sagen darf."',
          note: 'Die Methode kommt mit Zweck (zu viele Anforderungen für ein Budget), Ergebnis (neun Musts) und der Frage, wer entschieden hat. Das ist genau die Nachfrage aus der Tabelle.',
        },
        {
          kind: 'example',
          title: 'Frau Krämer: „Lief der Workshop nach Plan?"',
          bad: '„Ja, alles lief super. Es gab keine Probleme, die Teilnehmer waren sehr engagiert."',
          good: '„Nicht ganz. Nach zwanzig Minuten wollte die Fertigung über die Lagerlogistik sprechen. Das war wichtig, aber nicht das Ziel des Tages. Ich habe das Thema in den Themenspeicher geschrieben und dem Key-User einen eigenen Termin zugesagt. Der fand eine Woche später statt. So blieb der Workshop beim Ziel, und das Lager-Thema wurde nicht verschluckt."',
          note: 'Eine Abweichung vom Plan ist kein Makel, sondern deine beste Gelegenheit zu zeigen, wie du entscheidest. „Alles lief super" klingt naiv oder einstudiert, und beides macht misstrauisch.',
        },
        {
          kind: 'example',
          title: 'Frau Krämer: „Was ist am Ende dabei herausgekommen?"',
          bad: '„Es war ein voller Erfolg. Der Kunde war sehr zufrieden und hatte danach viele Anforderungen."',
          good: '„Zwei Tage später hat die Einkaufsleiterin das Backlog mit 14 User Storys freigegeben, jede mit Akzeptanzkriterien. Das Team konnte in der Woche darauf den ersten Sprint planen. Die Lager-Anbindung ist bewusst auf Release 2 gerückt, das stand im Ergebnisprotokoll mit Maßnahmenliste."',
          note: 'Zahl, Freigabe, nächster Schritt: Das ist Wirkung. Dass etwas bewusst verschoben wurde, zeigt Priorisierung und macht die Geschichte glaubwürdiger als eine Erfolgsmeldung ohne Preis.',
        },
        {
          kind: 'text',
          heading: 'Im Moment der Frage: vier Sätze statt eines Ablaufs',
          body: 'Wenn jemand nach einem Workshop fragt, hast du keine Zeit, eine Geschichte zu planen. Geh die vier Marker der Reihe nach durch, ein Satz pro Marker, und beginne nie mit dem Ablauf, sondern mit dem Ziel.',
        },
        {
          kind: 'flow',
          title: 'Eine Workshop-Aussage in vier Sätzen',
          steps: [
            { label: 'Ziel', text: 'Der Workshop sollte … entscheiden.' },
            { label: 'Entscheidung', text: 'Ich habe … gewählt, weil … Der Preis dafür war …' },
            {
              label: 'Störung',
              text: 'Dann kam … dazwischen. Ich habe … Oder: Es gab nichts Nennenswertes.',
            },
            { label: 'Wirkung', text: 'Danach konnte der Kunde …' },
          ],
          caption:
            'Ein Satz pro Marker ergibt rund 40 Sekunden. In der nächsten Lektion machst du daraus vollständige Geschichten.',
        },
        {
          kind: 'phrases',
          title: 'Sätze zum Mitnehmen',
          items: [
            {
              situation: 'Du beginnst eine Workshop-Geschichte',
              phrase: 'Der Workshop hatte ein Ziel: Wir mussten entscheiden, ob …',
            },
            {
              situation: 'Du begründest die Teilnehmerwahl',
              phrase:
                'Ich habe bewusst nur sieben Personen eingeladen, weil jeder etwas entscheiden oder liefern musste.',
            },
            {
              situation: 'Du sagst, was dein Anteil war',
              phrase: 'Mein Teil war die Auftragsklärung vorab und die Moderation am Tag selbst.',
            },
            {
              situation: 'Du erklärst, was du weggelassen hast',
              phrase:
                'Bewusst nicht Thema war die Lager-Anbindung, weil sie das Ziel des Tages gesprengt hätte.',
            },
            {
              situation: 'Du schilderst eine Abweichung vom Plan',
              phrase: 'Dann kam etwas dazwischen: … Ich habe daraufhin entschieden, …',
            },
            {
              situation: 'Du nennst die Wirkung',
              phrase: 'Danach konnte der Kunde das Backlog freigeben und den ersten Sprint planen.',
            },
          ],
        },
        {
          kind: 'keypoints',
          title: 'Das Wichtigste in Kürze',
          points: [
            'Ein Junior erzählt, was im Workshop passiert ist. Ein Senior erzählt, was der Workshop erreichen musste und was er dafür entschieden hat.',
            'Vier Marker tragen jede Aussage: Ziel, Entscheidung mit Begründung, Umgang mit Störung, Wirkung. Dazu ein Satz zu deinem Anteil.',
            'Nenne bei Entscheidungen auch den Preis: Wer Kosten und Alternativen kennt, hat verantwortet statt mitgemacht.',
            'Fachbegriffe sind Versprechen. Nutze sie nur, wenn du die Nachfrage dazu in zwei Sätzen beantworten kannst.',
            'Hast du eine Methode nicht in Reinform angewendet, beschreibe, was du getan hast. Das ist ehrlich und überzeugt.',
            'Typische Junior-Signale: „wir" ohne eigenen Teil, Methodennamen ohne Zweck, kein Ergebnis, Adjektive statt Belege.',
          ],
        },
      ],
      exercises: [
        {
          kind: 'quiz',
          id: 'workshop-senior-signals-q1',
          question: 'Welche Aussage über einen Workshop klingt nach Senior?',
          options: [
            {
              text: '„Wir haben einen ganzen Tag lang Anforderungen aufgenommen und viele gute Ideen gesammelt."',
              correct: false,
              explanation:
                'Das beschreibt Tätigkeit und Menge, aber kein Ziel und keine Entscheidung. Der Interviewer erfährt nicht, was danach anders war.',
            },
            {
              text: '„Der Workshop sollte klären, welche Freigaben in den ersten Release kommen. Dafür habe ich nur Leute eingeladen, die entscheiden oder liefern."',
              correct: true,
              explanation:
                'Richtig: Ziel und eine begründete Entscheidung zur Teilnehmerwahl in zwei Sätzen. Daran kann der Interviewer nachhaken, und du kannst antworten.',
            },
            {
              text: '„Der Workshop war sehr erfolgreich, alle Teilnehmer waren zufrieden."',
              correct: false,
              explanation:
                'Adjektive und Stimmung sind kein Beleg. Ohne Ergebnis kann der Interviewer weder Erfolg noch deine Leistung einschätzen.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'workshop-senior-signals-q2',
          question:
            'Welcher der vier Marker fehlt in dieser Antwort? „Ziel war die Entscheidung über den Zuschnitt des ersten Release. Ich habe die Zeit pro Agendapunkt festgelegt und nur Einkauf und Fertigung eingeladen. Als die Fertigung abschweifte, kam das Thema in den Themenspeicher."',
          options: [
            {
              text: 'Das Ziel',
              correct: false,
              explanation:
                'Das Ziel steht im ersten Satz: die Entscheidung über den Zuschnitt des ersten Release.',
            },
            {
              text: 'Der Umgang mit der Störung',
              correct: false,
              explanation:
                'Der steht im letzten Satz: Das Thema kam in den Themenspeicher. Die Entscheidung mit Begründung (nur zwei Bereiche, feste Zeiten) ist ebenfalls vorhanden.',
            },
            {
              text: 'Die Wirkung',
              correct: true,
              explanation:
                'Genau: Die Antwort endet beim Workshop. Was der Kunde danach konnte, etwa das freigegebene Backlog, fehlt und damit der Beleg, dass der Workshop etwas bewirkt hat.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'workshop-senior-signals-q3',
          question:
            'Frau Krämer fragt: „Sie nennen User Story Mapping. Was genau haben Sie damit gemacht?" Du hast die Schritte der Einkäufer an die Wand gehängt und Storys darunter gesetzt, die Methode aber nie so genannt. Was antwortest du?',
          options: [
            {
              text: '„Ich habe das nicht so benannt, aber im Kern: Wir haben die Schritte der Einkäufer entlang ihres Ablaufs angeordnet und Storys darunter gelegt."',
              correct: true,
              explanation:
                'Richtig: Du sagst ehrlich, was du getan hast, und zeigst, dass du das Prinzip verstanden hast. Das übersteht jede Nachfrage.',
            },
            {
              text: '„Ja, wir haben ein vollständiges User Story Mapping mit Release-Schnitten gemacht."',
              correct: false,
              explanation:
                'Das behauptet mehr, als du getan hast. Auf „Wie haben Sie die Releases geschnitten?" fehlt dir dann die Antwort.',
            },
            {
              text: '„Das ist eine bekannte Methode, die man in Workshops häufig einsetzt."',
              correct: false,
              explanation:
                'Das weicht aus und sagt nichts über deine Erfahrung. Der Interviewer hat nach deinem Tun gefragt, nicht nach der Methode im Allgemeinen.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'workshop-senior-signals-q4',
          question: 'Welche Wirkung eines Workshops ist belegbar und damit glaubwürdig?',
          options: [
            {
              text: '„Der Kunde war danach sehr zufrieden."',
              correct: false,
              explanation:
                'Zufriedenheit ist ein Adjektiv ohne Beleg. Der Interviewer kann nichts nachfragen und nichts prüfen.',
            },
            {
              text: '„Zwei Tage später war das Backlog mit 14 User Storys freigegeben. Die Lager-Anbindung ist bewusst auf Release 2 gerückt."',
              correct: true,
              explanation:
                'Richtig: Zahl, Freigabe und eine bewusste Verschiebung lassen sich nennen, erklären und nachprüfen. Du musst nur Zahlen nennen, die du erklären kannst.',
            },
            {
              text: '„Das war ein voller Erfolg und hat das Projekt entscheidend vorangebracht."',
              correct: false,
              explanation:
                'Große Worte ersetzen keinen Beleg. Je größer die Behauptung ohne Zahl, desto eher fragt der Interviewer nach.',
            },
          ],
        },
        {
          kind: 'scenario',
          id: 'workshop-senior-signals-s1',
          situation:
            'Du erzählst Frau Krämer von einem Workshop zum Bestellprozess und gehst gerade die Agenda durch. Sie unterbricht dich: „Warum haben Sie das Format so gewählt?" Du hast den Workshop auf zwei Stunden begrenzt und nur sieben Personen eingeladen, damit am Ende eine Entscheidung steht. Die Sicht der Buchhaltung blieb dabei draußen.',
          choices: [
            {
              text: '„Ich wollte am Ende eine Entscheidung statt einer Wunschliste. Dafür habe ich nur sieben Personen eingeladen und zwei Stunden gesetzt. Der Preis war, dass die Buchhaltung nicht dabei war; ihre Punkte habe ich vorher in Einzelgesprächen abgeholt."',
              quality: 'best',
              feedback:
                'Ziel, Entscheidung und Preis, dazu der Umgang mit dem Nachteil. Genau so klingt jemand, der das Format verantwortet hat.',
            },
            {
              text: '„Zwei Stunden reichen meistens, und kleine Gruppen arbeiten effizienter."',
              quality: 'ok',
              feedback:
                'Die Begründung stimmt grundsätzlich, bleibt aber allgemein. Es fehlen Ziel, Preis und der Bezug zu diesem Workshop. Die Antwort passt auf jeden Workshop und überzeugt deshalb bei keinem.',
            },
            {
              text: '„Das war so üblich bei uns im Team, da habe ich mich nach den Kollegen gerichtet."',
              quality: 'bad',
              feedback:
                'Du machst dich zum Mitläufer. Der Interviewer sucht jemanden, der entscheidet und das begründen kann. Wenn die Entscheidung tatsächlich nicht bei dir lag, sag ehrlich, was du selbst entschieden hast.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'workshop-senior-signals-f1',
          task: 'Schreibe diese Junior-Aussage so um, dass sie alle vier Marker enthält und deinen Anteil nennt: „Wir haben einen Workshop zum Bestellprozess gemacht, Anforderungen aufgenommen und ein Protokoll geschrieben. Es war sehr erfolgreich." Die Details darfst du dir als Modellbeispiel ausdenken, sie müssen in sich stimmig sein.',
          placeholder:
            'Ziel: Der Workshop sollte … entscheiden.\nMein Anteil: …\nEntscheidung und Begründung: …, weil … Der Preis dafür war …\nStörung: …\nWirkung: Danach konnte der Kunde …',
          sampleSolution:
            'Ziel: Der Workshop sollte klären, welche Schritte der Bestellfreigabe in den ersten Release des Lieferantenportals kommen.\nMein Anteil: Ich habe die Auftragsklärung geführt und den Workshop moderiert.\nEntscheidung und Begründung: Ich habe sieben Personen eingeladen und zwei Stunden angesetzt, weil am Ende jemand entscheiden sollte und der Einkaufsleiter im Raum war. Der Preis dafür war, dass die Buchhaltung nicht dabei war.\nStörung: Die Fertigung wollte über das Lager sprechen. Das kam in den Themenspeicher und wurde ein eigener Termin.\nWirkung: Zwei Tage später war das Backlog mit 14 User Storys freigegeben, und das Team konnte den ersten Sprint planen.',
          checklist: [
            'Mein Ziel nennt eine Entscheidung oder ein Ergebnis, keine Tätigkeit.',
            'Ich habe meinen eigenen Anteil in einem Satz mit „ich" benannt.',
            'Zu meiner Entscheidung gehören eine Begründung und ein Preis.',
            'Die Wirkung enthält eine Zahl oder eine Entscheidung statt eines Adjektivs.',
            'Ich könnte jede Angabe auf Nachfrage erklären.',
          ],
        },
        {
          kind: 'scenario',
          id: 'workshop-senior-signals-s2',
          situation:
            'Frau Krämer hat deinen Lebenslauf gelesen. Dort steht: „Priorisierung der Anforderungen im Workshop". Sie fragt: „Haben Sie dabei nach MoSCoW priorisiert?" Tatsächlich hat jeder Teilnehmer fünf Klebepunkte bekommen, und die Anforderungen mit den meisten Punkten kamen in den ersten Release. MoSCoW haben Sie nicht verwendet.',
          choices: [
            {
              text: '„Nicht nach MoSCoW, sondern mit einer Punktabfrage: Jeder hatte fünf Punkte, die meisten Punkte kamen in Release 1. Das Prinzip ist ähnlich, ein gemeinsames Kriterium vor der Reihenfolge. MoSCoW kenne ich als Methode, selbst eingesetzt habe ich sie hier nicht."',
              quality: 'best',
              feedback:
                'Ehrlich, konkret und ohne Selbstkleinmachen. Du beschreibst, was passiert ist, ordnest es ein und trennst Kenntnis der Methode von eigener Anwendung. Das übersteht jede Nachfrage.',
            },
            {
              text: '„Wir haben auf jeden Fall priorisiert, ich kann gern erzählen, wie das ablief."',
              quality: 'ok',
              feedback:
                'Nicht gelogen, aber ausweichend. Die direkte Frage bleibt unbeantwortet, und der Interviewer merkt, dass du ihr ausweichst. Beantworte erst die Frage, dann erzähle.',
            },
            {
              text: '„Ja, nach MoSCoW. Das ist bei uns Standard."',
              quality: 'bad',
              feedback:
                'Das ist falsch und bricht bei der ersten Nachfrage („Was war bei Ihnen ein Must?") zusammen. Ein ertappter Begriff kostet mehr als jeder ehrliche Satz, denn er stellt auch deine übrigen Angaben in Frage.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'workshop-senior-signals-f2',
          task: 'Transfer auf deinen Alltag: Wähle einen Workshop aus deiner eigenen Erfahrung und beschreibe ihn mit den vier Markern. Nimm nur Angaben, die du auf Nachfrage erklären kannst, und nenne deinen echten Anteil. Prüfe danach, welcher Marker dir am schwersten fiel.',
          placeholder:
            'Der Workshop (Kunde, Thema, Dauer, Teilnehmer): …\nMein Anteil: …\nZiel: …\nEntscheidung mit Begründung und Preis: …\nStörung oder „nichts Nennenswertes": …\nWirkung: …\nSchwerster Marker für mich: …',
          sampleSolution:
            'Für deine Workshops gibt es keine einzig richtige Lösung. So kann ein vollständiges Beispiel aussehen:\n\nDer Workshop: Prozessworkshop beim Maschinenbauer zur Wareneingangsprüfung, drei Stunden, acht Teilnehmer aus Lager, Qualität und IT.\nMein Anteil: Ich habe mit der Projektleiterin gemeinsam moderiert und den Prototyp vorbereitet.\nZiel: Entscheiden, welche Prüfschritte die App im ersten Release digital abbildet.\nEntscheidung: Ich habe den Prototyp der Prüfmaske vorab in Mendix gebaut, weil Lager und Qualität dann am Bild statt an Beschreibungen diskutieren. Der Preis: Zwei Stunden Vorbereitung, und die Runde hing anfangs an Details meiner Maske.\nStörung: Der Qualitätsleiter hat zunächst alles infrage gestellt. Ich habe ihn gebeten, die Maske für einen realen Prüfauftrag durchzuspielen.\nWirkung: Am Ende standen vier Prüfschritte fest, die der Qualitätsleiter freigab. Die Dokumentation der Reklamation ging in Release 2.\nSchwerster Marker für mich: die Wirkung, weil ich die Zahl erst nachfragen musste.',
          checklist: [
            'Ich habe nur Angaben gemacht, die ich auf Nachfrage erklären kann.',
            'Mein Anteil ist ehrlich benannt, auch wenn er klein war.',
            'Mein Ziel ist eine Entscheidung oder ein Ergebnis.',
            'Zu jedem Marker steht ein konkreter Satz, kein Adjektiv.',
            'Ich weiß, welchen Marker ich vor dem Gespräch noch nachrecherchieren muss.',
          ],
        },
      ],
    },
    {
      id: 'workshop-stories',
      title: 'Deine drei Workshop-Geschichten',
      theory: [
        {
          kind: 'text',
          heading: 'Drei Anfänge und kein Ende',
          body: 'Qualifizierungsgespräch für ein Mendix-Projekt, du bist als externer Consultant eingeladen. Herr Brandt, Leiter Digitalisierung beim Kunden, liest in deinem Profil „Workshops mit Fachbereichen" und fragt: „Erzählen Sie mir von einer schwierigen Situation in einem Ihrer Workshops." Du überlegst und fängst an: „Eigentlich lief das meistens gut. Einmal hatten wir einen Teilnehmer, der viel geredet hat, aber das war nicht so schlimm. Oder bei einem anderen Kunden, da hatten wir Zeitprobleme, und da war noch …"\n\nNach zwei Minuten hast du drei Geschichten angefangen und keine beendet. Herr Brandt fragt: „Und wie ging es aus?" Du sagst: „Das weiß ich gar nicht mehr genau."\n\nDu hast genug erlebt. Es fehlte die Auswahl. Wer erst im Gespräch sucht, nimmt die erstbeste Erinnerung und verliert den Faden. Diese Lektion zeigt dir, wie du drei Geschichten aus deinen eigenen Workshops vorbereitest, ehrlich zuschneidest und so erzählst, dass sie fast jede Workshop-Frage tragen.',
        },
        {
          kind: 'text',
          heading: 'Drei Geschichten tragen fast jede Frage',
          body: 'Fragen zu deinen Workshops gehen fast immer in eine von drei Richtungen: Wie gehst du vor? Was tust du, wenn etwas schiefgeht? Was kam dabei heraus? Bereite zu jeder Richtung genau eine Geschichte vor. „Erzählen Sie von einem Workshop" beantwortest du mit Geschichte 1, „Was war die größte Herausforderung?" mit Geschichte 2, „Was hat es dem Kunden gebracht?" mit Geschichte 3. Mit drei geübten Geschichten bist du im Stress nicht auf dein Gedächtnis angewiesen.',
        },
        {
          kind: 'pyramid',
          title: 'Drei Geschichten, eine Aussage',
          top: 'Ich plane Workshops so, führe sie so und sichere sie so, dass der Kunde danach handeln kann.',
          levels: ['Kernaussage', 'Deine drei Geschichten', 'Belege'],
          branches: [
            {
              label: '1 Planungsentscheidung',
              points: ['Warum diese Gruppe', 'Warum dieses Format', 'Warum dieser Umfang'],
            },
            {
              label: '2 Schwieriger Moment',
              points: ['Was im Raum geschah', 'Was du entschieden hast', 'Wie es weiterging'],
            },
            {
              label: '3 Messbares Ergebnis',
              points: [
                'Eine Zahl oder Entscheidung',
                'Woher du sie kennst',
                'Was danach gebaut wurde',
              ],
            },
          ],
          caption:
            'Die Aussage oben behauptest du nie selbst. Sie ergibt sich aus den drei Geschichten und ihren Belegen.',
        },
        {
          kind: 'text',
          heading: 'Jede Geschichte nach STAR, mit Gewicht auf Action und Result',
          body: 'STAR kennst du aus dem Modul zum Qualifizierungsgespräch. Für Workshops verteilst du das Gewicht anders: Situation und Task zusammen in zwei, drei Sätzen, also Kunde, Anlass, Ziel und deine Rolle. Die Action ist der Kern: zwei bis drei Entscheidungen, jede mit „weil". Das Result ist die Pointe: eine Entscheidung, eine Zahl, ein nächster Schritt.\n\nGesprochen sind 60 bis 90 Sekunden grob 130 bis 200 Wörter. Länger hört niemand zu, kürzer lässt zu viele Fragen offen. Wer länger braucht, hat meistens zu viel Situation erzählt.',
        },
        {
          kind: 'text',
          heading: 'So wählst du deine drei Geschichten aus',
          body: 'Geh deine Workshops der letzten Jahre durch und prüfe jede Kandidatin mit diesen Fragen:\n\n1. Warst du selbst beteiligt und kennst die Details, sodass du jede Nachfrage beantworten kannst?\n2. Hast du etwas entschieden und nicht nur ausgeführt?\n3. Darfst du darüber sprechen? Kundennamen darfst du weglassen: „ein Maschinenbauer" genügt.\n4. Deckt die Auswahl alle drei Richtungen ab?\n\nGeschichte 2 darf unvollkommen enden. Ein Workshop, der nur teilweise gelang, plus das, was du daraus gelernt hast, ist glaubwürdiger als ein Heldenepos. Hast du wenig Erfahrung, dürfen alle drei Geschichten aus demselben Projekt stammen, solange sie verschiedene Workshops zeigen. Wie du mit dünner Erfahrung umgehst, steht in der nächsten Lektion.',
        },
        {
          kind: 'text',
          heading: 'Deine Rolle ehrlich benennen',
          body: 'Nenne deine Rolle im ersten Satz jeder Geschichte. Der Test ist die Nachfrage „Und was war Ihr Anteil daran?". Eine kleinere Rolle, ehrlich benannt, ist stärker als eine große, die zerbricht. Auch aus „vorbereitet" oder „teilgenommen" kann eine gute Geschichte werden, wenn die Entscheidung deine war, etwa wie du den Prototyp zugeschnitten hast.',
        },
        {
          kind: 'table',
          headers: ['Rolle', 'Das darfst du sagen', 'Das darfst du nicht sagen'],
          rows: [
            [
              'moderiert',
              '„Ich habe den Workshop geführt: Agenda, Zeit, Ergebnissicherung."',
              '„Ich habe ihn geleitet", wenn die Projektleiterin die Runde führte.',
            ],
            [
              'co-moderiert',
              '„Wir haben die Moderation geteilt: Ich habe … übernommen, meine Kollegin …"',
              '„Ich habe moderiert", ohne den geteilten Teil zu nennen.',
            ],
            [
              'fachlich vorbereitet',
              '„Ich habe Prototyp und Fachinhalte vorbereitet und vorgeführt. Moderiert hat …"',
              'Die Geschichte erzählen, als hättest du die Gruppe geführt.',
            ],
            [
              'teilgenommen',
              '„Ich war als Mendix-Entwickler dabei und habe Fragen zur Machbarkeit beantwortet."',
              'Entscheidungen des Moderators als deine ausgeben.',
            ],
          ],
        },
        {
          kind: 'text',
          heading: 'Welche Zahlen du nennen darfst',
          body: 'Eine Zahl überzeugt nur, wenn du sie erklären kannst. Ehrlich sind Zahlen, die du in Protokoll, Backlog oder Projektplan nachsehen kannst: Teilnehmer, Dauer, Zahl der Workshops, Zahl der getroffenen Entscheidungen, Storys im freigegebenen Backlog, Tage bis zur Freigabe, Termin des Releases. Riskant sind Prozentwerte, die du dir nicht herleiten kannst („Aufwand um 30 Prozent gesenkt").\n\nPrüfe jede Zahl mit einer Frage: Woher weiß ich das? Weißt du es nicht genau, sag „rund" oder lass die Zahl weg. Schreibe dem Workshop außerdem nicht zu, was das Projekt geleistet hat: Der Workshop liefert die Entscheidung, die schnellere Durchlaufzeit liefert später die Anwendung.',
        },
        {
          kind: 'text',
          heading: 'Typische Fehler beim Erzählen deiner Geschichten',
          body: 'Diese Muster erkennst du, wenn du dich beim Erzählen aufnimmst:',
        },
        {
          kind: 'table',
          headers: ['Typischer Fehler', 'Woran du ihn erkennst', 'Gegenmittel'],
          rows: [
            [
              'Geschichte ohne Ende',
              'Du erzählst die Situation ausführlich und merkst nicht, dass kein Ergebnis kommt.',
              'Das Result vorab als Satz aufschreiben und die Geschichte darauf zulaufen lassen.',
            ],
            [
              'Zu viel Situation',
              'Mehr als ein Drittel der Zeit vergeht, bevor du etwas entschieden hast.',
              'Situation und Task auf zwei, drei Sätze kürzen.',
            ],
            [
              'Held ohne Preis',
              'Alles gelingt, nichts kostet etwas. Auf „Was würden Sie anders machen?" fällt dir nichts ein.',
              'Pro Geschichte einen Preis oder ein Learning vorbereiten.',
            ],
            [
              'Zahl ohne Herkunft',
              'Du nennst Prozentwerte oder Stückzahlen, die du nicht herleiten kannst.',
              'Nur Zahlen nennen, die du nachsehen kannst.',
            ],
            [
              'Verschwommene Rolle',
              'Du sagst „wir", und auf „Was war Ihr Anteil?" zögerst du.',
              'Rolle im ersten Satz nennen, eigene Entscheidungen mit „ich" erzählen.',
            ],
          ],
        },
        {
          kind: 'example',
          title: 'Planung: „Wie haben Sie diesen Workshop vorbereitet?"',
          bad: '„Ich habe eine Agenda gemacht, die Einladung verschickt und Material vorbereitet. Dann haben wir uns getroffen und alles besprochen."',
          good: '„Ich habe den Auftakt-Workshop für das Lieferantenportal eines Maschinenbauers moderiert. Danach sollte der Umfang von Release 1 feststehen. Deshalb habe ich vorab mit der Einkaufsleiterin geklärt, dass sie im Raum entscheidet, und nur sieben Personen eingeladen: vier aus dem Einkauf, einen Key-User aus der Fertigung, den IT-Leiter und die Projektleiterin. Die Bestellmaske hatte ich vorher in Mendix gebaut, damit wir über etwas Sichtbares reden. Ergebnis: drei Freigabeschritte für Release 1, der Rest kam in den Themenspeicher."',
          note: 'Rolle, Ziel und drei begründete Entscheidungen (Entscheiderin, Teilnehmerzahl, Prototyp) in einem Atemzug. Jede davon lädt zu einer Nachfrage ein, die du beantworten kannst.',
        },
        {
          kind: 'example',
          title: 'Schwieriger Moment: „Erzählen Sie von einer schwierigen Situation im Workshop."',
          bad: '„Einmal war ein Teilnehmer ziemlich kritisch. Das war schwierig, aber wir haben es dann irgendwie hinbekommen."',
          good: '„Im Workshop zum Wareneingang sagte der Lagerleiter nach 40 Minuten, das brauche doch keiner. Ich habe nicht versucht, ihn zu überzeugen, sondern gefragt, wie er einen Wareneingang heute bearbeitet. Das war Excel mit drei Listen. Diesen Ablauf habe ich live in Mendix als kleine Maske nachgebaut, 20 Minuten, und ihn bei seinem eigenen Beispiel mitklicken lassen. Danach hat er zwei Felder korrigiert und wurde Key-User. Nicht alles ging auf: Die Schnittstelle zum Lagerverwaltungssystem blieb offen, die habe ich im Ergebnisprotokoll mit Termin festgehalten."',
          note: 'Die Geschichte nennt die Störung, die eigene Entscheidung (fragen statt überzeugen) und ein Ergebnis mit ehrlichem Rest. Dass nicht alles aufging, macht sie glaubwürdiger.',
        },
        {
          kind: 'example',
          title: 'Wirkung: „Was hat der Workshop dem Kunden gebracht?"',
          bad: '„Der Kunde war sehr zufrieden, und wir haben viele Anforderungen gesammelt."',
          good: '„Der Workshop hat eine Entscheidung geliefert: Die Einkaufsleiterin hat zwei Tage später 14 User Storys mit Akzeptanzkriterien freigegeben, und das Team hat in der Woche darauf den ersten Sprint geplant. Release 1 ging nach vier Monaten live. Den Anteil des Workshops will ich nicht übertreiben: Er hat die Entscheidung geliefert, gebaut haben wir danach vier Monate."',
          note: 'Zahl und Quelle (das Backlog) sind nachprüfbar, und der Satz zum Anteil des Workshops verhindert Übertreibung. Das macht auch den Rest glaubwürdiger.',
        },
        {
          kind: 'example',
          title: 'Rolle: „War das Ihr Workshop?"',
          bad: '„Ja, den habe ich durchgeführt."',
          good: '„Ich habe ihn gemeinsam mit der Projektleiterin moderiert. Sie hat die Einkaufsrunde und die Auftragsklärung geführt, ich die Prozessaufnahme und den Prototyp."',
          note: 'Die genaue Aufteilung klingt nach weniger und ist doch die stärkere Antwort. Sie ist überprüfbar, und der Interviewer kann sie bei einer Referenz bestätigen lassen.',
        },
        {
          kind: 'flow',
          title: 'Eine Geschichte in 90 Sekunden',
          steps: [
            {
              marker: 'S',
              label: 'Situation',
              text: 'Kunde, Anlass, Beteiligte in ein, zwei Sätzen: rund 15 Sekunden.',
            },
            { marker: 'T', label: 'Task', text: 'Das Ziel und deine Rolle in einem Satz.' },
            {
              marker: 'A',
              label: 'Action',
              text: 'Zwei, drei Entscheidungen, jede mit „weil": rund 45 Sekunden.',
            },
            {
              marker: 'R',
              label: 'Result',
              text: 'Entscheidung, Zahl, nächster Schritt, bei Bedarf der Preis oder ein Learning.',
            },
          ],
          caption: 'Danach anbieten: „Soll ich an einer Stelle tiefer einsteigen?"',
        },
        {
          kind: 'text',
          heading: 'Wohin mit den Geschichten: Dossier und Trainingscenter',
          body: 'Trage die drei Geschichten im Dossier unter den STAR-Geschichten ein, jede mit Rolle, Ziel, Entscheidungen, Ergebnis und der Zahl samt Quelle. Sprich sie danach im Trainingscenter laut aus und nimm sie auf. Höre die Aufnahme als Interviewer: Kommt eine eigene Entscheidung vor? Klingt das Ergebnis nach Beleg? Was du nie laut gesagt hast, klingt im Gespräch holprig.',
        },
        {
          kind: 'phrases',
          title: 'Sätze zum Mitnehmen',
          items: [
            {
              situation: 'Du kündigst eine Geschichte an',
              phrase: 'Dazu habe ich ein Beispiel, das ich in anderthalb Minuten erzählen kann.',
            },
            {
              situation: 'Du nennst deine Rolle gleich zu Beginn',
              phrase:
                'Ich habe den Workshop moderiert. Die Auftragsklärung hatte die Projektleiterin geführt.',
            },
            {
              situation: 'Du beginnst bei der Planung',
              phrase:
                'Entscheidend war die Frage, wer im Raum sein muss, damit am Ende eine Entscheidung steht.',
            },
            {
              situation: 'Du beschreibst deine Reaktion auf eine Störung',
              phrase: 'In dem Moment habe ich entschieden, … weil …',
            },
            {
              situation: 'Du nennst ein Ergebnis mit Quelle',
              phrase: 'Messbar war danach: 14 freigegebene User Storys. Die Zahl steht im Backlog.',
            },
            {
              situation: 'Du bist bei einer Zahl unsicher',
              phrase: 'Das ist eine Schätzung. Belegen kann ich dir, dass …',
            },
          ],
        },
        {
          kind: 'keypoints',
          title: 'Das Wichtigste in Kürze',
          points: [
            'Drei vorbereitete Geschichten decken fast jede Workshop-Frage ab: eine Planungsentscheidung, ein schwieriger Moment, ein messbares Ergebnis.',
            'Erzähle jede Geschichte nach STAR in 60 bis 90 Sekunden und lege das Gewicht auf Action und Result.',
            'Wähle Geschichten, in denen du selbst entschieden hast und alle Details kennst. Geschichte 2 darf unvollkommen enden.',
            'Nenne deine Rolle im ersten Satz: moderiert, co-moderiert, fachlich vorbereitet oder teilgenommen. Eine kleine, ehrliche Rolle ist stärker als eine große, die zerbricht.',
            'Nenne nur Zahlen, die du nachsehen und herleiten kannst, und schreibe dem Workshop nicht zu, was das Projekt geleistet hat.',
            'Trage die Geschichten ins Dossier ein und übe sie laut im Trainingscenter.',
          ],
        },
      ],
      exercises: [
        {
          kind: 'quiz',
          id: 'workshop-stories-q1',
          question: 'Warum bereitest du genau drei Workshop-Geschichten vor?',
          options: [
            {
              text: 'Sie decken die drei häufigsten Fragerichtungen ab (Planung, schwieriger Moment, Wirkung), und du kannst sie unter Stress abrufen.',
              correct: true,
              explanation:
                'Richtig: Fast jede Workshop-Frage lässt sich auf eine dieser Richtungen zurückführen. Drei geübte Geschichten sind ein Gerüst, auf das du im Gespräch zurückgreifst.',
            },
            {
              text: 'Interviewer stellen immer genau drei Fragen zu Workshops.',
              correct: false,
              explanation:
                'Die Zahl der Fragen ist nicht festgelegt. Es geht um die Richtungen, in die Fragen gehen, nicht um ihre Anzahl.',
            },
            {
              text: 'Mehr Geschichten zählen nicht, deshalb verschweigst du den Rest deiner Erfahrung.',
              correct: false,
              explanation:
                'Du verschweigst nichts. Die drei sind dein Kern, und bei Nachfragen kannst du weitere Workshops nennen. Du musst nur nicht im Gespräch erst suchen.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'workshop-stories-q2',
          question: 'Wo liegt in einer Workshop-Geschichte nach STAR das Gewicht?',
          options: [
            {
              text: 'Auf der Situation, damit der Interviewer den Kontext versteht.',
              correct: false,
              explanation:
                'Kontext braucht er, aber in zwei, drei Sätzen. Wer mehr Zeit in die Situation steckt, kommt nie zu den Entscheidungen, um die es geht.',
            },
            {
              text: 'Auf Action und Result: deine Entscheidungen und was daraus wurde.',
              correct: true,
              explanation:
                'Genau: Hier zeigt sich Seniorität. Entscheidungen mit „weil" und ein nachprüfbares Ergebnis sind der Teil, den man nicht auswendig lernen kann.',
            },
            {
              text: 'Gleichmäßig auf allen vier Teilen.',
              correct: false,
              explanation:
                'Gleichmäßige Verteilung führt meistens zu zu viel Situation. STAR ist ein Gerüst, kein Zeitplan; die Pointe liegt hinten.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'workshop-stories-q3',
          question:
            'Du hast die Bestellmaske für einen Workshop in Mendix gebaut und vorgeführt. Moderiert hat die Projektleiterin. Welche Rollenangabe stimmt?',
          options: [
            {
              text: '„Ich habe den Workshop moderiert."',
              correct: false,
              explanation:
                'Das stimmt nicht und bricht bei „Wie haben Sie die Runde geführt?" zusammen. Moderiert hat die Projektleiterin.',
            },
            {
              text: '„Ich habe den Workshop geleitet und die Maske ergänzt."',
              correct: false,
              explanation:
                'Das dreht die Rollen um. Dein Anteil war der Prototyp, nicht die Leitung. Das Wort „ergänzt" macht daraus keine Moderation.',
            },
            {
              text: '„Ich habe den Workshop fachlich vorbereitet: Prototyp gebaut und vorgeführt. Moderiert hat die Projektleiterin."',
              correct: true,
              explanation:
                'Richtig: Die Rolle ist genau benannt und überprüfbar. Daraus lässt sich eine gute Geschichte machen, etwa über den Zuschnitt des Prototyps.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'workshop-stories-q4',
          question: 'Welche Zahl darfst du im Gespräch ehrlich nennen?',
          options: [
            {
              text: '„Sieben Teilnehmer, zwei Stunden, danach 14 freigegebene User Storys. Die Zahl steht im Backlog."',
              correct: true,
              explanation:
                'Richtig: Alle Zahlen lassen sich in Einladung, Protokoll und Backlog nachsehen und erklären. Die Quelle gleich zu nennen, macht sie noch glaubwürdiger.',
            },
            {
              text: '„Wir haben die Durchlaufzeit um etwa 40 Prozent verbessert."',
              correct: false,
              explanation:
                'Wenn du nicht erklären kannst, wie die 40 Prozent gemessen wurden, ist die Zahl ein Risiko. Und Durchlaufzeit senkt die Anwendung, nicht der Workshop.',
            },
            {
              text: '„Die Zufriedenheit der Teilnehmer lag bei 9 von 10."',
              correct: false,
              explanation:
                'Ohne Umfrage ist das erfunden. Selbst mit Umfrage sagt es weniger über den Workshop als eine getroffene Entscheidung.',
            },
          ],
        },
        {
          kind: 'scenario',
          id: 'workshop-stories-s1',
          situation:
            'Herr Brandt bittet dich: „Erzählen Sie von einer schwierigen Situation im Workshop." Du denkst an einen Workshop zum Lieferanten-Onboarding. Du hattest vier Freigabeschritte geplant, nach der Hälfte der Zeit waren erst zwei geschafft. Du hast nicht durchgehetzt, sondern die zwei Ergebnisse gesichert und für die anderen beiden einen 60-Minuten-Termin zwei Tage später angesetzt, diesmal mit Prototyp.',
          choices: [
            {
              text: '„Wir hatten vier Freigabeschritte geplant und nach der Hälfte der Zeit erst zwei geschafft. Ich habe entschieden, nicht durchzuhetzen, sondern die zwei zu sichern und die anderen in einem 60-Minuten-Termin mit Prototyp nachzuholen. Alle vier standen am Ende fest. Mein Learning: Ich plane seitdem Puffer in die Timeboxen ein."',
              quality: 'best',
              feedback:
                'Störung, eigene Entscheidung, Ergebnis und Learning, in unter 90 Sekunden erzählbar. Dass der Workshop nicht nach Plan lief, macht die Geschichte glaubwürdig.',
            },
            {
              text: '„Mal war der Beamer kaputt, das hat uns zehn Minuten gekostet. Das war nervig."',
              quality: 'ok',
              feedback:
                'Ehrlich und unbedenklich, aber die Panne zeigt nichts über deine Entscheidungen. Du verschenkst die Gelegenheit, mit einer echten Schwierigkeit Urteilsvermögen zu zeigen.',
            },
            {
              text: '„Schwierige Situationen hatte ich eigentlich nie, bei mir laufen die Workshops immer glatt."',
              quality: 'bad',
              feedback:
                'Das ist unglaubwürdig und zeigt keine Reflexion. Ein erfahrener Interviewer hört daraus, dass du entweder nichts bemerkst oder nichts erzählen willst.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'workshop-stories-f1',
          task: 'Schreibe aus diesen Stichworten Geschichte 1 (Planungsentscheidung) so, dass du sie in 60 bis 90 Sekunden sprechen kannst (rund 130 bis 200 Wörter). Stichworte: Workshop zum Lieferanten-Onboarding beim Maschinenbauer, du hast moderiert, Ziel war die Entscheidung über die Registrierung neuer Lieferanten im Portal, Entscheiderin war die Einkaufsleiterin, sechs Teilnehmer (drei Einkauf, Qualität, IT, Projektleiterin), 90 Minuten, Prototyp der Registrierungsmaske in Mendix, Ergebnis: fünf statt neun Pflichtfelder.',
          placeholder:
            'Situation und Task (Rolle nennen): …\nAction 1 (weil …): …\nAction 2 (weil …): …\nResult (Entscheidung, Zahl, nächster Schritt): …',
          sampleSolution:
            'Ich habe beim Lieferantenportal eines Maschinenbauers den Workshop zum Onboarding neuer Lieferanten moderiert. Ziel war eine Entscheidung: Welche Angaben müssen Lieferanten bei der Registrierung machen? Dafür habe ich vorab mit der Einkaufsleiterin geklärt, dass sie im Raum entscheidet, und nur sechs Personen eingeladen: drei aus dem Einkauf, einen aus der Qualität, den IT-Leiter und die Projektleiterin. Ich habe die Registrierungsmaske vorher in Mendix gebaut, weil neun Pflichtfelder auf Papier abstrakt bleiben, am Bildschirm aber sofort als zu viel auffallen. Die Zeit habe ich auf 90 Minuten begrenzt, damit am Ende keine Wunschliste, sondern eine Entscheidung steht. Ergebnis: Die Einkaufsleiterin hat die Registrierung auf fünf statt neun Pflichtfelder festgelegt, der Rest wird später abgefragt.',
          checklist: [
            'Meine Rolle steht im ersten Satz.',
            'Situation und Task brauchen nicht mehr als drei Sätze.',
            'Zu jeder Entscheidung nenne ich ein „weil".',
            'Das Ergebnis ist eine Entscheidung oder Zahl, die ich erklären kann.',
            'Gesprochen dauert die Geschichte 60 bis 90 Sekunden.',
          ],
        },
        {
          kind: 'scenario',
          id: 'workshop-stories-s2',
          situation:
            'Auf deinem Profil steht „Workshops durchgeführt". Herr Brandt fragt: „Was war Ihr Anteil?" Tatsächlich hast du zwei Workshops selbst moderiert, drei mit Kollegen gemeinsam moderiert und in zwei weiteren den Prototyp vorbereitet.',
          choices: [
            {
              text: '„Zwei habe ich selbst moderiert, drei gemeinsam mit Kollegen, jeweils mit klarer Aufteilung. In zwei weiteren habe ich den Prototyp vorbereitet und vorgeführt. Für welchen soll ich die Aufteilung genauer erklären?"',
              quality: 'best',
              feedback:
                'Zahlen, Rollen und ein Angebot zur Vertiefung. Die Antwort ist komplett, prüfbar und macht dich nicht kleiner, als du bist.',
            },
            {
              text: '„Ich war an allen aktiv beteiligt."',
              quality: 'ok',
              feedback:
                'Das stimmt, sagt aber nichts. „Aktiv beteiligt" ist ein Adjektiv-Ersatz für eine Rolle, und der Interviewer wird nachfragen müssen.',
            },
            {
              text: '„Ich habe sie alle geleitet."',
              quality: 'bad',
              feedback:
                'Das ist falsch und wird bei der Referenzauskunft oder der ersten Detailfrage sichtbar. Eine geliehene Rolle kostet mehr Vertrauen, als jeder ehrliche Anteil je bringen würde.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'workshop-stories-f2',
          task: 'Transfer auf deinen Alltag: Wähle aus deinen eigenen Workshops drei Geschichten (Planungsentscheidung, schwieriger Moment, messbares Ergebnis). Notiere zu jeder in Stichworten: den Workshop, deine echte Rolle, die zentrale Entscheidung mit „weil", das Ergebnis samt Quelle der Zahl.',
          placeholder:
            'Geschichte 1, Planung: Workshop … | Rolle … | Entscheidung … weil … | Ergebnis … (Quelle: …)\nGeschichte 2, schwieriger Moment: …\nGeschichte 3, Ergebnis: …',
          sampleSolution:
            'Für deine Workshops gibt es keine einzig richtige Lösung. So kann ein vollständiges Beispiel aussehen:\n\nGeschichte 1, Planung: Auftakt-Workshop Lieferantenportal | Rolle: moderiert | Entscheidung: Einkaufsleiterin als Entscheiderin im Raum, nur sieben Teilnehmer, weil am Ende eine Freigabe stehen sollte | Ergebnis: drei Freigabeschritte für Release 1 (Quelle: Ergebnisprotokoll).\nGeschichte 2, schwieriger Moment: Workshop Wareneingang | Rolle: co-moderiert, ich die Prozessaufnahme | Entscheidung: den kritischen Lagerleiter an seinem eigenen Ablauf im Prototyp mitklicken lassen, weil Überzeugen nicht funktionierte | Ergebnis: Lagerleiter wurde Key-User, Schnittstelle blieb offen (Quelle: Protokoll mit Maßnahmenliste).\nGeschichte 3, Ergebnis: Backlog nach dem Auftakt-Workshop | Rolle: Backlog mit der Projektleiterin geschrieben | Entscheidung: User Storys mit Akzeptanzkriterien direkt im Workshop-Ergebnis formuliert | Ergebnis: 14 freigegebene Storys zwei Tage später (Quelle: Backlog).',
          checklist: [
            'Jede Geschichte nennt meine echte Rolle.',
            'Jede Geschichte enthält eine Entscheidung von mir mit „weil".',
            'Zu jeder Zahl weiß ich, woher sie stammt.',
            'Die drei Geschichten decken Planung, schwierigen Moment und Wirkung ab.',
            'Ich habe sie im Dossier eingetragen oder will sie heute dort eintragen.',
          ],
        },
      ],
    },
    {
      id: 'workshop-deep-dive',
      title: 'Nachfragen bestehen: wenn der Interviewer tiefer bohrt',
      theory: [
        {
          kind: 'text',
          heading: 'Eine Frage, die niemand vorbereitet hat',
          body: 'Du hast im Qualifizierungsgespräch eine gute Workshop-Geschichte erzählt. Herr Özdemir, Projektleiter beim Kunden, nickt und fragt: „Angenommen, in einem Workshop redet ein Teilnehmer ständig dazwischen und blockiert die anderen. Was machen Sie?" Du sagst: „Kommt auf die Situation an. Ich würde einfach versuchen, gut zu moderieren." Er fragt nach: „Haben Sie das schon erlebt?" Du antwortest: „Nicht direkt." Es wird still.\n\nNichts davon war gelogen, und trotzdem ist die Antwort schwach. Du hast kein Prinzip genannt, kein Beispiel, keinen Plan und nicht gezeigt, dass du die Grenzen kennst. Hypothetische Fragen testen dein Urteilsvermögen, nicht dein Gedächtnis. Diese Lektion gibt dir ein Antwortmuster, zeigt es an fünf typischen Fragen und klärt, wie du ehrlich mit dünner Erfahrung umgehst.',
        },
        {
          kind: 'text',
          heading: 'Das Antwortmuster: einordnen, Beispiel, Vorgehen, Grenze',
          body: 'Nach einer guten Geschichte bohren Interviewer nach, oft mit „Angenommen, …". Sie wollen wissen, ob dein Erfolg Zufall war oder ob du ein Prinzip hast. Beantworte jede dieser Fragen in vier Schritten:\n\nEinordnen: Nenne das Prinzip in einem Satz.\nEchtes Beispiel: Stütze es mit einem kurzen realen Fall, zur Not mit dem nächstliegenden.\nVorgehen: Sag, was du tun würdest, in zwei, drei Schritten.\nGrenze: Nenne, wovon es abhängt und was du zuerst klären würdest.\n\nDie Grenze zeigt Seniorität am deutlichsten: Wer weiß, wo seine Methode endet, hat sie wirklich angewendet.',
        },
        {
          kind: 'flow',
          title: 'Antwortmuster für Nachfragen',
          steps: [
            { label: 'Einordnen', text: 'Das Prinzip in einem Satz nennen.' },
            { label: 'Echtes Beispiel', text: 'Ein kurzer realer Fall oder der nächstliegende.' },
            { label: 'Vorgehen', text: 'Was du tun würdest, in zwei, drei Schritten.' },
            { label: 'Grenze', text: 'Wovon es abhängt, was du zuerst klären würdest.' },
          ],
          caption:
            'Zusammen rund 60 Sekunden. Danach zurückgeben: „Soll ich an einem Punkt tiefer gehen?"',
        },
        {
          kind: 'text',
          heading: 'Im Moment der Frage: so gehst du vor',
          body: 'Drei Handgriffe, bevor du das Muster durchgehst:\n\n1. Zeit nehmen: „Gute Frage, ich ordne kurz, wie ich das angehen würde." Zwei Sekunden Pause wirken überlegt, nicht unsicher.\n2. Nur zurückfragen, wenn die Antwort davon abhängt: „Meinen Sie einen Workshop, in dem der Entscheider im Raum sitzt?" Eine Rückfrage aus Verlegenheit wirkt ausweichend.\n3. Dann das Muster durchgehen und aufhören. Wer nach der Grenze weiterredet, nimmt der Antwort die Wirkung.',
        },
        {
          kind: 'text',
          heading: 'Typische Fehler bei Nachfragen',
          body: 'Diese fünf Muster zeigen sich, wenn du Nachfragen laut übst:',
        },
        {
          kind: 'table',
          headers: ['Typischer Fehler', 'Woran du ihn erkennst', 'Gegenmittel'],
          rows: [
            [
              '„Kommt drauf an" und Schweigen',
              'Du nennst die Abhängigkeit, aber nicht, wovon.',
              'Nach „kommt drauf an" sofort sagen, wovon, und was du zuerst klärst.',
            ],
            [
              'Lehrbuch ohne Beispiel',
              'Du zählst Methoden auf, aber kein Fall kommt vor.',
              'Ein echtes Beispiel einbauen, zur Not das nächstliegende.',
            ],
            [
              'Hypothese als Erlebtes',
              'Du sagst „Das habe ich oft erlebt", obwohl du es nur für richtig hältst.',
              'Trennen: „Selbst erlebt habe ich …, so würde ich vorgehen …"',
            ],
            [
              'Sich kleinmachen',
              '„Ich war ja nur dabei", „Ich habe nur wenig gemacht".',
              'Erfahrung in Zahlen und Rollen nennen und den Beleg dazu.',
            ],
            [
              'Panik-Beispiel',
              'Du erfindest unter Druck einen Fall, damit du etwas erzählen kannst.',
              'Das nächstliegende echte Beispiel nehmen. Ein ehrlicher Satz kostet weniger als eine Nachfrage zu einem erfundenen Fall.',
            ],
          ],
        },
        {
          kind: 'example',
          title: 'Herr Özdemir: „Ein Teilnehmer redet ständig dazwischen. Was machen Sie?"',
          bad: '„Kommt auf die Situation an. Ich würde einfach versuchen, gut zu moderieren und ihn freundlich zu bremsen."',
          good: '„Mein Grundsatz: Ich schütze die Gruppe, ohne die Person bloßzustellen. Im Workshop zur Bestellfreigabe hat ein Abteilungsleiter jede Runde dominiert. Ich habe seinen Punkt zusammengefasst und gezielt die anderen gefragt. Dann habe ich Redezeiten pro Runde vereinbart und bei der nächsten Frage erst alle auf Karten sammeln lassen. Die Grenze: Ist er der Entscheider, kläre ich schon vorab mit dem Auftraggeber, wie viel Raum er bekommt."',
          note: 'Grundsatz, Beispiel, Schritte, Grenze: Jeder Teil lässt sich vertiefen. Das Beispiel nennt Anlass und Rolle, sodass „Und was war Ihr Anteil?" kein Problem ist.',
        },
        {
          kind: 'example',
          title: 'Herr Özdemir: „Zwei Fachbereiche wollen das Gegenteil. Wie gehen Sie damit um?"',
          bad: '„Da suche ich einen Kompromiss, mit dem beide Seiten zufrieden sind."',
          good: '„Mein Grundsatz: Hinter Forderungen stehen Ziele, und über die lässt sich reden. Beim Lieferantenportal wollte der Einkauf Freigaben in zwei Stufen, die Buchhaltung vier Augen bei jeder Rechnung. Ich habe beide gefragt, welches Risiko sie vermeiden wollen: Der Einkauf wollte keine Wartezeiten, die Buchhaltung keine Fehlbuchungen. Daraus wurde ein Vorschlag mit Betragsgrenze, den ich im Prototyp gezeigt habe. Die Grenze: Bei einem echten Zielkonflikt entscheide nicht ich, sondern der Auftraggeber. Dann bereite ich die Entscheidung vor."',
          note: 'Die Antwort zeigt Interessen statt Positionen, ein gemeinsames Kriterium und die ehrliche Grenze der eigenen Rolle. „Kompromiss" dagegen verspricht etwas, das du nicht in der Hand hast.',
        },
        {
          kind: 'example',
          title: 'Herr Özdemir: „Der Workshop endet ohne Ergebnis. Was jetzt?"',
          bad: '„Das sollte gar nicht passieren. Ich bereite so gut vor, dass es nicht dazu kommt."',
          good: '„Mein Grundsatz: Auch ein Workshop ohne Ergebnis liefert eines, wenn ich benenne, was fehlt. In einem Prozess-Workshop war mein Ziel zu groß: drei Prozesse an einem halben Tag. In den letzten 15 Minuten habe ich gesichert, was feststand, und offene Punkte als Maßnahmenliste festgehalten: wer – was – bis wann. Dazu kam ein Folgetermin. Dem Auftraggeber habe ich offen gesagt, dass mein Zuschnitt zu groß war. Die Grenze: Liegt es am Ziel oder an den Teilnehmern, ändere ich die Planung und nicht nur den Termin."',
          note: 'Die schlechte Antwort verspricht Fehlerlosigkeit, die niemand glaubt. Die gute zeigt, wie du mit einem Misserfolg umgehst: sichern, festhalten, offen benennen.',
        },
        {
          kind: 'example',
          title: 'Herr Özdemir: „Wie bereiten Sie einen Anforderungs-Workshop vor?"',
          bad: '„Ich erstelle eine Agenda, lade die Leute ein und bereite Material vor."',
          good: '„Mein Grundsatz: Ich bereite die Entscheidung vor, nicht die Agenda. Beim Lieferantenportal wurde so aus einer offenen Einladung ein Halbtags-Workshop mit sieben Personen. Mein Vorgehen: Erstens die Auftragsklärung: Was soll am Ende feststehen, wer entscheidet, was gehört nicht dazu? Zweitens der Teilnehmerkreis: wer entscheidet, wer liefert. Drittens Timeboxing pro Agendapunkt und ein Themenspeicher für alles andere. Viertens Material, bei mir meist ein kleiner Prototyp in Mendix. Die Grenze: Bei unklarem Auftrag oder fehlendem Entscheider verschiebe ich lieber, als zu starten."',
          note: 'Hier trägt das Vorgehen die Antwort. Der Interviewer hört eine Reihenfolge, die er nachvollziehen kann, und jeder Schritt hat einen Grund.',
        },
        {
          kind: 'example',
          title: 'Herr Özdemir: „Der Entscheider fehlt am Workshop-Tag. Was tun Sie?"',
          bad: '„Dann mache ich den Workshop trotzdem und frage ihn später."',
          good: '„Mein Grundsatz: Ohne Entscheider gibt es keinen Entscheidungsworkshop. Genau das hatte ich so nicht. Am nächsten kam ein Workshop, bei dem die Einkaufsleiterin nur die erste Stunde bleiben konnte; ich habe die Entscheidungspunkte nach vorn gezogen. Für den echten Fall würde ich so vorgehen: Das Ziel anpassen, also sammeln und Optionen vorbereiten statt beschließen, eine Entscheidungsvorlage schreiben und einen kurzen Termin mit dem Entscheider ansetzen. Die Grenze: Delegiert er mit Vollmacht, kann der Workshop laufen. Das kläre ich vorab."',
          note: 'Du sagst offen, dass du den Fall nicht erlebt hast, nennst den nächstliegenden echten Beleg und trägst die Antwort mit Vorgehen und Grenze. So wirkt Ehrlichkeit stark statt schwach.',
        },
        {
          kind: 'text',
          heading: 'Dünne Erfahrung: ehrlich einordnen, ohne dich kleinzumachen',
          body: 'Vielleicht hast du nicht zu jeder Frage ein eigenes Beispiel. Das ist normal. Entscheidend ist, wie du es sagst: mit Zahl und Rolle statt mit Adjektiven. „Zwei Workshops habe ich selbst moderiert, bei sechs weiteren co-moderiert" ist klar, überprüfbar und zeigt, wo du stehst. „Ich habe schon viel Erfahrung" behauptet nur. „Ich war ja nur dabei" macht dich kleiner, als du bist.\n\nFehlt dir ein Beispiel, frag dich zweierlei: Wie nah ist mein bester Beleg an der gefragten Situation? Und wie groß war mein Anteil? Die Antworten bestimmen, wie du erzählst.',
        },
        {
          kind: 'matrix',
          title: 'Wie du dünne Erfahrung einordnest',
          xAxis: {
            label: 'Nähe zur gefragten Situation',
            low: 'andere Situation',
            high: 'genau diese Situation',
          },
          yAxis: {
            label: 'Dein eigener Anteil',
            low: 'dabei gewesen',
            high: 'selbst verantwortet',
          },
          cells: {
            topLeft: {
              label: 'Prinzip übertragen',
              text: '„Genau das hatte ich nicht, aber in … habe ich dasselbe Prinzip angewendet."',
            },
            topRight: {
              label: 'Echtes Beispiel',
              text: 'Kurz und mit deiner Rolle erzählen.',
              highlight: true,
            },
            bottomLeft: {
              label: 'Nur das Vorgehen',
              text: '„Selbst erlebt habe ich das nicht. So würde ich vorgehen: …"',
            },
            bottomRight: {
              label: 'Beobachtung einordnen',
              text: '„Dabei war ich, verantwortet hat es …. Ich habe gelernt, dass …"',
            },
          },
          caption:
            'In jedem Feld sagst du offen, was dein Anteil war. Nur das Feld rechts oben ist ein eigenes Beispiel.',
        },
        {
          kind: 'text',
          heading: 'Die Linie, die du nie überschreitest',
          body: 'Nie erfinden: keinen Workshop, den es nicht gab. Nie leihen: keine Rolle, die ein anderer hatte, und keine Entscheidung, die ein Kollege getroffen hat. Nie schönen: Zahlen nicht aufrunden, Rollen nicht aufwerten.\n\nDas ist nicht nur eine Frage der Moral. Eine Referenzauskunft, eine Nachfrage zu einem Detail oder ein Kollege im Raum deckt Geliehenes auf, und dann steht alles andere, was du gesagt hast, ebenfalls in Frage. Eine ehrliche Lücke mit klarem Vorgehen kostet dich weniger als ein einziger Satz, der nicht stimmt.',
        },
        {
          kind: 'phrases',
          title: 'Sätze zum Mitnehmen',
          items: [
            {
              situation: 'Du brauchst Denkzeit',
              phrase: 'Gute Frage. Ich ordne kurz, wie ich das angehen würde.',
            },
            {
              situation: 'Du beginnst mit dem Prinzip',
              phrase: 'Mein Grundsatz dabei: …',
            },
            {
              situation: 'Du hast ein eigenes Beispiel',
              phrase: 'Das habe ich so erlebt: Im Workshop zur Bestellfreigabe …',
            },
            {
              situation: 'Du hast die Situation selbst nie erlebt',
              phrase: 'Genau das hatte ich nicht. Am nächsten kam …',
            },
            {
              situation: 'Du nennst die Grenze deiner Antwort',
              phrase: 'Ob das reicht, hängt davon ab, … Das würde ich vorab klären.',
            },
            {
              situation: 'Du ordnest deine Erfahrung ein',
              phrase:
                'Zwei Workshops habe ich selbst moderiert, bei sechs weiteren co-moderiert. Auf dieser Basis antworte ich.',
            },
          ],
        },
        {
          kind: 'keypoints',
          title: 'Das Wichtigste in Kürze',
          points: [
            'Hypothetische Fragen prüfen dein Urteilsvermögen: ob du ein Prinzip hast, es belegen kannst und seine Grenzen kennst.',
            'Antworte in vier Schritten: einordnen, echtes Beispiel, Vorgehen, Grenze. Die Grenze zeigt Seniorität am deutlichsten.',
            '„Kommt drauf an" ist nur die halbe Antwort. Sag sofort, wovon es abhängt und was du zuerst klären würdest.',
            'Trenne klar zwischen Erlebtem und Vorgehen: „Selbst erlebt habe ich …, so würde ich vorgehen …".',
            'Dünne Erfahrung sagst du mit Zahl und Rolle: „zwei selbst moderiert, sechs co-moderiert". Das ist ehrlich und stark.',
            'Nenne den nächstliegenden echten Beleg und sag offen, was dein Anteil war.',
            'Du erfindest keine Workshops und leihst dir keine Rollen. Geliehenes fliegt bei der ersten Detailfrage oder Referenzauskunft auf.',
          ],
        },
      ],
      exercises: [
        {
          kind: 'quiz',
          id: 'workshop-deep-dive-q1',
          question: 'Warum stellen Interviewer hypothetische Fragen („Angenommen, …")?',
          options: [
            {
              text: 'Sie suchen die eine richtige Lösung, die im Lehrbuch steht.',
              correct: false,
              explanation:
                'Meistens gibt es nicht die eine Lösung, sondern eine Abwägung. Wer nur das Lehrbuch aufsagt, zeigt nicht, dass er sie anwenden kann.',
            },
            {
              text: 'Sie wollen hören, ob du einen Workshop erfinden kannst.',
              correct: false,
              explanation:
                'Im Gegenteil: Ein erfundener Fall fliegt bei der Nachfrage auf. Die Frage prüft Urteilsvermögen, nicht Fantasie.',
            },
            {
              text: 'Sie prüfen, ob du ein Prinzip hast, es belegen kannst und seine Grenzen kennst.',
              correct: true,
              explanation:
                'Richtig: Deshalb besteht die Antwort aus Prinzip, Beispiel, Vorgehen und Grenze, nicht aus einem Ablauf.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'workshop-deep-dive-q2',
          question: 'Was gehört in den Schritt „Grenze" des Antwortmusters?',
          options: [
            {
              text: 'Wovon die Antwort abhängt und was du zuerst klären würdest.',
              correct: true,
              explanation:
                'Richtig: Wer weiß, wo seine Methode endet, hat sie angewendet. Die Grenze macht aus „Kommt drauf an" eine konkrete Aussage.',
            },
            {
              text: 'Eine Entschuldigung, falls du nicht alles weißt.',
              correct: false,
              explanation:
                'Die Grenze ist keine Entschuldigung, sondern eine fachliche Aussage über die Reichweite deines Vorgehens.',
            },
            {
              text: 'Eine Liste deiner Schwächen.',
              correct: false,
              explanation:
                'Schwächen gehören nicht in diese Antwort. Die Grenze beschreibt die Situation, nicht dich: etwa „Bei einem echten Zielkonflikt entscheidet der Auftraggeber".',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'workshop-deep-dive-q3',
          question:
            'Du hast zwei Workshops selbst moderiert und bei sechs weiteren co-moderiert. Wie sagst du das im Gespräch?',
          options: [
            {
              text: '„Ich habe schon viele Workshops geleitet."',
              correct: false,
              explanation:
                '„Viele" und „geleitet" behaupten mehr, als stimmt, und laden zur Nachfrage ein, die du nicht beantworten kannst.',
            },
            {
              text: '„Zwei Workshops habe ich selbst moderiert, bei sechs weiteren co-moderiert."',
              correct: true,
              explanation:
                'Genau: Zahl und Rolle sind klar, überprüfbar und machen dich nicht kleiner. Danach kannst du den stärksten Beleg nennen.',
            },
            {
              text: '„Ich habe nur ein paar Workshops mitgemacht."',
              correct: false,
              explanation:
                'Das verkleinert dich: „nur" und „mitgemacht" verschweigen, dass du zwei selbst moderiert hast. Ehrlich heißt nicht klein.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'workshop-deep-dive-q4',
          question:
            'Du hast die gefragte Situation nie selbst erlebt. Ein Kollege hat dir davon erzählt. Was sagst du?',
          options: [
            {
              text: 'Du erzählst den Fall als deinen eigenen, mit leicht veränderten Details.',
              correct: false,
              explanation:
                'Das ist eine geliehene Erfahrung. Bei der ersten Detailfrage („Was haben Sie gesagt?") oder in einer Referenz fliegt sie auf.',
            },
            {
              text: '„Das hatte ich noch nicht." Und du schweigst.',
              correct: false,
              explanation:
                'Ehrlich, aber unvollständig. Du lässt die Chance liegen zu zeigen, wie du vorgehen würdest und wo deine Grenzen liegen.',
            },
            {
              text: '„Selbst erlebt habe ich das nicht. Am nächsten kam … So würde ich vorgehen: …"',
              correct: true,
              explanation:
                'Richtig: Du trennst Erlebtes und Vorgehen, nennst den nächstliegenden echten Beleg und zeigst dein Urteilsvermögen.',
            },
          ],
        },
        {
          kind: 'scenario',
          id: 'workshop-deep-dive-s1',
          situation:
            'Herr Özdemir fragt: „Wie viele Workshops haben Sie selbst geleitet?" Tatsächlich hast du zwei Workshops selbst moderiert und bei sechs weiteren co-moderiert. Dein stärkster Beleg ist der Auftakt-Workshop zum Lieferantenportal.',
          choices: [
            {
              text: '„Zwei Workshops habe ich selbst moderiert, bei sechs weiteren co-moderiert. Den stärksten Beleg liefert der Auftakt-Workshop zum Lieferantenportal. Soll ich dazu etwas erzählen?"',
              quality: 'best',
              feedback:
                'Zahl, Rolle und der stärkste Beleg, dazu ein Angebot zur Vertiefung. Die Antwort ist ehrlich, überprüfbar und macht dich nicht kleiner.',
            },
            {
              text: '„Einige, in verschiedenen Projekten."',
              quality: 'ok',
              feedback:
                '„Einige" ist nicht falsch, aber nichtssagend. Der Interviewer muss nachfragen und merkt, dass du die Zahl scheust. Nenne die Zahl und die Rollen.',
            },
            {
              text: '„Eine ganze Reihe, ich würde sagen etwa zwanzig."',
              quality: 'bad',
              feedback:
                'Das ist aufgeblasen. Bei der ersten Bitte, drei davon zu beschreiben, oder in einer Referenz fliegt es auf, und danach glaubt dir der Interviewer auch die ehrlichen Teile nicht mehr.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'workshop-deep-dive-f1',
          task: 'Beantworte im Vierschritt (einordnen, echtes Beispiel, Vorgehen, Grenze): „Eine Teilnehmerin sagt den ganzen Workshop nichts, obwohl sie für den Prozess zentral ist. Was machen Sie?" Hast du den Fall nie erlebt, sag das offen und nimm den nächstliegenden echten Beleg.',
          placeholder:
            'Einordnen: Mein Grundsatz …\nEchtes Beispiel (oder: Genau das hatte ich nicht, am nächsten kam …): …\nVorgehen: Erstens …, zweitens …\nGrenze: Das hängt davon ab, … Das würde ich zuerst klären.',
          sampleSolution:
            'Einordnen: Mein Grundsatz: Schweigen heißt nicht Zustimmung. Wer zentral ist und schweigt, hat oft Einwände oder traut sich nicht.\nEchtes Beispiel: Eine ganz stille Teilnehmerin hatte ich so nicht. Am nächsten kam ein Key-User aus der Fertigung, der erst sprach, als ich ihn nach seinem heutigen Ablauf gefragt habe.\nVorgehen: Erstens eine Phase, in der alle zuerst still auf Karten schreiben. Zweitens eine konkrete Frage an sie, die an ihren Alltag anknüpft, statt „Haben Sie Einwände?". Drittens in der Pause ein kurzes Gespräch unter vier Augen.\nGrenze: Liegt der Grund in der Hierarchie im Raum, hilft ein anderer Teilnehmerkreis oder ein Vorgespräch mehr als Moderationstechnik. Das würde ich vorab mit dem Auftraggeber klären.',
          checklist: [
            'Ich habe das Prinzip in einem Satz genannt.',
            'Mein Beispiel ist echt, oder ich habe offen gesagt, dass ich den Fall nicht erlebt habe.',
            'Mein Vorgehen besteht aus zwei, drei nachvollziehbaren Schritten.',
            'Die Grenze nennt konkret, wovon es abhängt und was ich zuerst kläre.',
            'Ich habe nichts behauptet, was ich auf Nachfrage nicht erklären könnte.',
          ],
        },
        {
          kind: 'scenario',
          id: 'workshop-deep-dive-s2',
          situation:
            'Herr Özdemir fragt: „Mitten im Workshop will der Fachbereich zusätzlich ein Berichtswesen. Was tun Sie?" Im Auftakt-Workshop zum Lieferantenportal hattest du eine ähnliche Situation mit der Lager-Anbindung: Sie kam in den Themenspeicher und wurde ein eigener Termin.',
          choices: [
            {
              text: '„Mein Grundsatz: Ein Wunsch ist noch kein Auftrag. Im Lieferantenportal kam die Lager-Anbindung in den Themenspeicher und wurde ein eigener Termin. Ich würde nachfragen, ob das Berichtswesen zum Ziel des Tages gehört, es sichtbar parken und mit dem Auftraggeber klären, wann und wie es behandelt wird. Die Grenze: Hängt die Entscheidung des Tages davon ab, nehme ich es doch hinein und streiche dafür etwas."',
              quality: 'best',
              feedback:
                'Prinzip, echtes Beispiel, Vorgehen und Grenze. Du zeigst, dass der Themenspeicher ein Versprechen ist, und nennst, wann du davon abweichst.',
            },
            {
              text: '„Ich würde das in den Themenspeicher legen."',
              quality: 'ok',
              feedback:
                'Die Richtung stimmt, aber es fehlen Begründung, Beispiel und Grenze. Der Interviewer weiß danach nicht, ob du es verstanden oder nur das Stichwort gelernt hast.',
            },
            {
              text: '„Das nehme ich gern auf, das kriegen wir bestimmt noch hin."',
              quality: 'bad',
              feedback:
                'Du machst aus einem lauten Gedanken eine Zusage. Das gefährdet das Ziel des Tages und erzeugt Aufwand, den niemand beauftragt hat.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'workshop-deep-dive-f2',
          task: 'Transfer auf deinen Alltag: Formuliere deine eigene Workshop-Erfahrung in zwei, drei Sätzen mit Zahlen und Rollen (selbst moderiert, co-moderiert, vorbereitet, teilgenommen). Wähle dann eine der fünf Fragen aus dieser Lektion, zu der du kein perfektes eigenes Beispiel hast, und beantworte sie im Vierschritt mit dem nächstliegenden echten Beleg.',
          placeholder:
            'Meine Erfahrung in Zahlen und Rollen: …\nDie Frage: …\nEinordnen: …\nNächstliegender echter Beleg: …\nVorgehen: …\nGrenze: …',
          sampleSolution:
            'Für deine Workshops gibt es keine einzig richtige Lösung. So kann ein vollständiges Beispiel aussehen:\n\nMeine Erfahrung: Vier Workshops habe ich selbst moderiert, drei co-moderiert und bei zwei den Prototyp vorbereitet und vorgeführt.\nDie Frage: Zwei Fachbereiche wollen das Gegenteil.\nEinordnen: Hinter Forderungen stehen Ziele. Ich frage nach dem Risiko, das jede Seite vermeiden will.\nNächstliegender Beleg: Einen echten Zielkonflikt hatte ich so nicht. Am nächsten kam ein Workshop, in dem Einkauf und Fertigung unterschiedliche Reihenfolgen für die Freigabe wollten. Ich habe beide gefragt, was sie vermeiden wollen, und einen Vorschlag im Prototyp gezeigt.\nVorgehen: Erst die Ziele klären, dann ein gemeinsames Kriterium wählen, etwa Durchlaufzeit oder Risiko, und die Optionen daran messen.\nGrenze: Bleibt es ein echter Zielkonflikt, entscheidet der Auftraggeber. Ich bereite die Entscheidung vor.',
          checklist: [
            'Meine Erfahrung steht mit Zahlen und Rollen da, ohne Aufwertung und ohne Verkleinerung.',
            'Ich habe offen gesagt, wo mir ein eigenes Beispiel fehlt.',
            'Mein Beleg ist echt und passt am nächsten zur gefragten Situation.',
            'Vorgehen und Grenze sind konkret und nicht nur „kommt drauf an".',
            'Ich würde die Antwort auch bei Referenzauskunft oder Nachfrage vertreten.',
          ],
        },
      ],
    },
  ],
}
