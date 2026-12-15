import type { Module } from '@/types/content'

export const salaryNegotiation: Module = {
  id: 'salary-negotiation',
  title: 'Gehaltsverhandlung im Unternehmen',
  description:
    'Mehr Gehalt beim eigenen Arbeitgeber: den richtigen Zeitpunkt wählen, das Gespräch per Mail anfragen, Marktwert und Leistungsbilanz vorbereiten, als Verhandlungspartner statt als Bittsteller ins Gespräch gehen, souverän fordern, Einwände der Führungskraft beantworten – und das Ergebnis sauber festhalten, auch wenn es zunächst ein Nein ist.',
  category: 'communication',
  lessons: [
    {
      id: 'salary-timing-request',
      title: 'Timing & die Mail um einen Termin',
      theory: [
        {
          kind: 'text',
          heading: 'Jahresgespräch im Januar: verdient, aber zu spät',
          body: 'Mitte Januar, Jahresgespräch. Seit dem Go-live des Kundenportals im Oktober wartest du auf diesen Termin. In den letzten fünf Minuten sprichst du dein Gehalt an. Deine Teamleiterin Carola nickt: „Verdient hättest du es. Aber mein Budget für dieses Jahr habe ich im November abgegeben. Lass uns im Herbst noch mal reden."\n\nCarola hat nicht Nein zu deiner Leistung gesagt, sondern zu deinem Zeitpunkt. Im Oktober, kurz nach dem Go-live und vor ihrer Planung, hätte sie dich noch einplanen können. Jetzt wartest du ein weiteres Jahr.',
        },
        {
          kind: 'text',
          body: 'Die meisten Gehaltsgespräche gehen nicht im Gespräch verloren, sondern davor: Sie finden zum falschen Zeitpunkt statt, werden zwischen Tür und Angel angestoßen oder kommen für die Führungskraft so überraschend, dass sie nur noch abwehren kann. Wer mehr Gehalt will, verhandelt nicht nur über eine Zahl – er gestaltet einen kleinen Prozess: Zeitpunkt wählen, Termin anfragen, vorbereiten, führen, nachfassen.\n\nDiese Lektion behandelt den ersten Schritt: Wann ist der richtige Moment, und wie bittest du so um einen Termin, dass deine Führungskraft vorbereitet und gesprächsbereit ins Meeting kommt – statt überrumpelt und in Verteidigungshaltung?',
        },
        {
          kind: 'text',
          heading: 'Der richtige Zeitpunkt: Budgetzyklus schlägt Bauchgefühl',
          body: 'Gehaltserhöhungen werden in den meisten Unternehmen nicht spontan entschieden, sondern in Budgetrunden geplant. Deine Führungskraft kann im Gespräch selten allein zusagen – sie muss deine Erhöhung in ihrem Personalbudget unterbringen oder bei der nächsten Ebene durchsetzen. Ist das Budget für das kommende Jahr bereits verteilt, kann sie oft schlicht nicht mehr. Frag deshalb vorher nach (oder beobachte), wann bei euch geplant wird – häufig im Herbst für das Folgejahr. Dein Gespräch sollte davor liegen, idealerweise zwei bis drei Monate.\n\nZusätzlich gibt es gute und schlechte Anlässe. Gut: kurz nach einem sichtbaren Erfolg (Projekt live, Kunde gewonnen, Audit bestanden), wenn du nachweislich mehr Verantwortung übernommen hast als bei deiner letzten Gehaltsanpassung, oder ein Jahr nach der letzten Erhöhung. Schlecht: mitten in einer Krise des Teams, direkt nach einem Fehler, am Freitagnachmittag vor dem Urlaub der Führungskraft – oder nach Bekanntgabe eines Sparprogramms.\n\nGibt es bei euch ein jährliches Mitarbeitergespräch, ist es oft nicht der beste Ort für die Gehaltsforderung: Dort geht es um Rückblick, Ziele und Entwicklung, die Zeit ist knapp, und das Budget ist häufig schon verplant. Besser: das Gehalt im Jahresgespräch ankündigen und einen eigenen Termin vereinbaren – oder es ein paar Wochen vorher separat ansprechen.',
        },
        {
          kind: 'flow',
          title: 'Dein Gespräch im Budgetjahr',
          steps: [
            { label: 'Anlass', text: 'Sichtbarer Erfolg oder mehr Verantwortung.' },
            { label: 'Termin-Mail', text: 'Anlass nennen, Termin vorschlagen, keine Zahl.' },
            { label: 'Gehaltsgespräch', text: 'Zwei bis drei Monate vor der Budgetplanung.' },
            { label: 'Budgetplanung', text: 'Die Führungskraft plant deine Erhöhung ein.' },
          ],
          caption:
            'Die Reihenfolge entscheidet: Wer erst nach der Budgetplanung fragt, wartet meist bis zur nächsten Runde.',
        },
        {
          kind: 'table',
          headers: ['Zeitpunkt', 'Bewertung', 'Warum'],
          rows: [
            [
              '2–3 Monate vor der Budgetplanung',
              'Sehr gut',
              'Die Führungskraft kann deine Erhöhung noch einplanen und intern vertreten.',
            ],
            [
              'Kurz nach einem sichtbaren Erfolg',
              'Sehr gut',
              'Dein Beitrag ist frisch im Gedächtnis – die Begründung liegt auf dem Tisch.',
            ],
            [
              'Nach deutlichem Verantwortungszuwachs',
              'Gut',
              'Neue Aufgaben, Führungsanteile oder Kundenverantwortung sind ein objektives Argument.',
            ],
            [
              'Im Jahresgespräch „nebenbei"',
              'Mittel',
              'Zu wenig Raum, Budget oft schon verteilt – besser ankündigen und separat vertiefen.',
            ],
            [
              'Mitten in Krise, Sparrunde oder direkt nach einem Fehler',
              'Schlecht',
              'Die Führungskraft kann jetzt nicht Ja sagen, selbst wenn sie wollte.',
            ],
            [
              'Spontan auf dem Flur oder per Chat',
              'Schlecht',
              'Überrumpelung erzeugt Abwehr – und ein schnelles „Schwierig" ist schwer wieder einzufangen.',
            ],
          ],
        },
        {
          kind: 'text',
          heading: 'Die Termin-Mail: klar im Anlass, offen in der Zahl',
          body: 'Bitte um einen eigenen Termin – nicht im Jour fixe zwischen zwei Projektpunkten. Am besten schriftlich, per Mail oder als Kalendereinladung mit kurzer Nachricht. Die Mail hat genau eine Aufgabe: Deine Führungskraft soll wissen, worum es geht, damit sie sich vorbereiten kann (zum Beispiel Budgetrahmen klären, mit HR sprechen). Wer den Anlass verschweigt („Hast du mal 30 Minuten?"), erzeugt Rätselraten oder Sorge – und die Führungskraft sitzt unvorbereitet im Gespräch und kann nur vertagen.\n\nVier Bausteine reichen: (1) Anlass klar benennen – „meine Gehaltsentwicklung" oder „meine Vergütung". (2) Einen kurzen positiven Rahmen setzen – du sprichst als jemand, der gern hier arbeitet und mehr Verantwortung übernommen hat. (3) Zeitrahmen und Form vorschlagen – 30 bis 45 Minuten, persönlich oder per Video, nicht zwischen zwei Terminen. (4) Kein konkreter Betrag, keine Argumente, keine Drohung. Die Zahl und die Begründung gehören ins Gespräch, wo du sie erläutern und auf Rückfragen reagieren kannst. In der Mail würde eine Zahl nur einen Anker setzen, gegen den sich die Führungskraft vorab innerlich positioniert.\n\nDer Betreff ist nüchtern und eindeutig: „Termin: Gespräch zu meiner Gehaltsentwicklung". Keine Floskeln wie „Kurze Frage" und kein Drama wie „Dringend – Zukunft im Unternehmen".',
        },
        {
          kind: 'spectrum',
          title: 'Wie viel gehört in die Termin-Mail?',
          lowPole: 'zu wenig',
          highPole: 'zu viel',
          zones: [
            {
              label: 'Anlass verschwiegen',
              text: '„Hast du mal 30 Minuten?" Die Führungskraft rätselt und kommt unvorbereitet.',
            },
            {
              label: 'Anlass, Rahmen, Terminvorschlag',
              text: 'Sie weiß, worum es geht, und kann Budget und HR vorab klären.',
              highlight: true,
            },
            {
              label: 'Zahl, Argumente, Drohung',
              text: 'Sie legt sich innerlich fest, bevor du etwas erläutern konntest.',
            },
          ],
          caption:
            'Die Mail soll das Gespräch ermöglichen, nicht vorwegnehmen: klar im Anlass, offen in der Zahl.',
        },
        {
          kind: 'example',
          title: 'Die Mail um einen Termin',
          bad: 'Betreff: Kurze Frage\n\nHi Markus,\n\nhast du die Tage mal ein paar Minuten? Muss was mit dir besprechen, ist mir echt wichtig. Ehrlich gesagt bin ich mit meinem Gehalt schon länger nicht mehr zufrieden, andere Firmen zahlen für meinen Job locker 10.000 € mehr. Ich hätte gern 72.000 €, sonst muss ich mir überlegen, wie es weitergeht.\n\nLG',
          good: 'Betreff: Termin: Gespräch zu meiner Gehaltsentwicklung\n\nHallo Markus,\n\nim letzten Jahr hat sich meine Rolle deutlich weiterentwickelt – unter anderem durch die technische Leitung im Portalprojekt und die Betreuung der beiden neuen Kolleginnen. Darüber und über meine Gehaltsentwicklung würde ich gern in Ruhe mit dir sprechen.\n\nPasst dir ein Termin von etwa 45 Minuten in den nächsten zwei Wochen, gern persönlich im Büro? Ich schicke dir gern eine Einladung, wenn du mir ein, zwei Slots nennst.\n\nViele Grüße\nJana',
          note: 'Die erste Mail verschweigt im Betreff den Anlass und liefert dann Zahl, Vergleich und Drohung auf einmal. Markus hat seine Antwort im Kopf, bevor das Gespräch begonnen hat. Die zweite nennt nur Anlass, Rahmen und Terminvorschlag; alles andere bleibt für das Gespräch.',
        },
        {
          kind: 'example',
          title: 'Das Thema ansprechen, wenn ihr euch ohnehin seht',
          bad: '(Auf dem Weg aus dem Teammeeting) „Ach, übrigens, wo ich dich gerade sehe – können wir mal über mein Gehalt reden? Ich finde, da müsste echt mal was passieren."',
          good: '(Am Ende des Jour fixe, wenn die Projektpunkte durch sind) „Ich habe noch ein Anliegen, für das ich gern einen eigenen Termin hätte: Ich möchte mit dir über meine Gehaltsentwicklung sprechen. Ich schicke dir heute eine Einladung für nächste Woche – ist das okay?"',
          note: 'Auf dem Flur kann Markus nur ausweichen. Die zweite Fassung verhandelt nichts, sie kündigt an: Thema benannt, eigener Termin, Einladung folgt. Markus weiß, was kommt, und kann sich vorbereiten.',
        },
        {
          kind: 'example',
          title: 'Markus antwortet auf deine Mail: „Gern. Geht es ums Gehalt?"',
          bad: '„Ach, nichts Besonderes, ich wollte nur mal reden. Wir können das auch kurz im Jour fixe machen."',
          good: '„Ja, es geht um meine Gehaltsentwicklung. Seit dem Go-live des Portals habe ich die technische Leitung übernommen, und das möchte ich in Ruhe mit dir besprechen. Zahl und Begründung bringe ich mit. Passt dir Dienstag oder Donnerstag?"',
          note: 'Wer aus Verlegenheit ausweicht, nimmt der Mail ihre Wirkung: Markus rätselt wieder, und das Thema landet im Jour fixe, wo keine Zeit dafür ist. Die zweite Antwort benennt den Anlass offen in einem Satz, hebt die Zahl für das Gespräch auf und macht mit zwei Terminvorschlägen die Zusage leicht.',
        },
        {
          kind: 'phrases',
          title: 'Sätze zum Mitnehmen',
          items: [
            {
              situation: 'Du willst wissen, wann bei euch geplant wird',
              phrase: 'Wann geht ihr eigentlich in die Budgetplanung fürs nächste Jahr?',
            },
            {
              situation: 'Du kündigst das Thema am Ende eines Jour fixe an',
              phrase:
                'Ein Punkt noch, der nicht in den Jour fixe gehört: Ich möchte mit dir über mein Gehalt sprechen und schicke dir dafür eine Einladung.',
            },
            {
              situation: 'Die Führungskraft will es sofort klären („Schieß los")',
              phrase:
                'Danke, aber dafür möchte ich mir mehr Zeit nehmen als zehn Minuten. Passt dir nächste Woche?',
            },
            {
              situation: 'Im Jahresgespräch: ankündigen statt nebenbei verhandeln',
              phrase:
                'Mein Gehalt möchte ich heute nicht nebenbei besprechen. Können wir dafür in den nächsten Wochen einen eigenen Termin machen?',
            },
            {
              situation: 'Die Führungskraft fragt vorab nach deiner Zahl',
              phrase:
                'Die Zahl bringe ich mit, zusammen mit der Begründung. Dann können wir direkt darüber sprechen.',
            },
            {
              situation: 'Die Führungskraft steckt gerade in einer Projektkrise',
              phrase:
                'Ich sehe, dass diese Woche das Projekt vorgeht. Deshalb schlage ich einen Termin in der Woche danach vor.',
            },
            {
              situation: 'Auf deine Mail kommt eine Woche lang keine Antwort',
              phrase:
                'Ich hatte dir letzte Woche wegen eines Termins zu meiner Gehaltsentwicklung geschrieben. Wann passt es dir?',
            },
          ],
        },
        {
          kind: 'keypoints',
          title: 'Das Wichtigste in Kürze',
          points: [
            'Gehalt wird im Budget entschieden: Verhandle zwei bis drei Monate vor der Budgetplanung, nicht danach.',
            'Gute Anlässe: nach sichtbarem Erfolg, nach Verantwortungszuwachs, ein Jahr nach der letzten Erhöhung. Schlechte: Krise, Sparrunde, direkt nach einem Fehler.',
            'Eigener Termin statt Flurgespräch oder Nebensatz im Jour fixe.',
            'Die Mail nennt den Anlass klar, schlägt Dauer und Form vor – und enthält weder Zahl noch Argumente noch Drohung.',
            'Ziel der Mail: Die Führungskraft kommt vorbereitet ins Gespräch und kann wirklich entscheiden.',
          ],
        },
      ],
      exercises: [
        {
          kind: 'quiz',
          id: 'salary-timing-request-q1',
          question:
            'Warum ist der Budgetzyklus für den Zeitpunkt einer Gehaltsverhandlung so wichtig?',
          options: [
            {
              text: 'Weil die Führungskraft Erhöhungen meist in ihrem Personalbudget einplanen muss – ist es für das Jahr schon verteilt, kann sie oft nicht mehr zusagen, selbst wenn sie will.',
              correct: true,
              explanation:
                'Richtig. Eine Gehaltserhöhung ist für die Führungskraft eine Budgetfrage. Wer zwei bis drei Monate vor der Planung verhandelt, gibt ihr die Chance, die Erhöhung einzuplanen und intern zu vertreten.',
            },
            {
              text: 'Weil Gehaltserhöhungen gesetzlich nur zum Beginn eines Geschäftsjahres erlaubt sind.',
              correct: false,
              explanation:
                'Eine solche Regel gibt es nicht – Gehälter können jederzeit angepasst werden. Praktisch hängt die Zusage aber davon ab, ob im Budget noch Spielraum ist.',
            },
            {
              text: 'Weil Führungskräfte am Ende des Budgetjahres großzügiger sind, um Restbudget aufzubrauchen.',
              correct: false,
              explanation:
                'Restbudgets werden selten für dauerhafte Gehaltserhöhungen genutzt – die wirken ja auch in den Folgejahren. Eher fließen sie in Einmalzahlungen oder Anschaffungen. Für die Erhöhung zählt die Planung des nächsten Jahres.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'salary-timing-request-q2',
          question: 'Was gehört NICHT in die Mail, mit der du um ein Gehaltsgespräch bittest?',
          options: [
            {
              text: 'Die konkrete Gehaltsforderung samt Begründung.',
              correct: true,
              explanation:
                'Richtig. Zahl und Argumente gehören ins Gespräch, wo du sie erläutern und auf Rückfragen eingehen kannst. In der Mail würde die Zahl nur einen Anker setzen, gegen den sich die Führungskraft vorab innerlich positioniert.',
            },
            {
              text: 'Der klar benannte Anlass „Gehaltsentwicklung".',
              correct: false,
              explanation:
                'Der Anlass gehört unbedingt hinein. Nur wenn die Führungskraft weiß, worum es geht, kann sie sich vorbereiten – Budget klären, mit HR sprechen – und im Gespräch wirklich entscheiden.',
            },
            {
              text: 'Ein Vorschlag zu Dauer und Form des Termins.',
              correct: false,
              explanation:
                'Doch, das hilft: 30 bis 45 Minuten, persönlich oder per Video. So signalisierst du, dass es ein eigenes, ernsthaftes Gespräch ist und nicht zwischen zwei Terminen geklärt wird.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'salary-timing-request-q3',
          question:
            'Warum ist „Hast du mal 30 Minuten? Ich muss was mit dir besprechen." eine schwache Termin-Anfrage?',
          options: [
            {
              text: 'Sie verschweigt den Anlass – die Führungskraft rätselt oder sorgt sich und kommt unvorbereitet ins Gespräch, sodass sie im Zweifel nur vertagen kann.',
              correct: true,
              explanation:
                'Genau. Unklare Anfragen lösen bei Führungskräften oft die Sorge „Kündigt jetzt jemand?" aus. Und ohne Vorbereitung fehlt ihr die Grundlage für eine Zusage – du verschenkst das erste Gespräch.',
            },
            {
              text: 'Sie ist zu kurz – eine Termin-Anfrage sollte mindestens eine halbe Seite umfassen.',
              correct: false,
              explanation:
                'Die Länge ist nicht das Problem. Eine gute Anfrage ist kurz – vier, fünf Sätze reichen. Entscheidend ist, dass der Anlass klar benannt ist.',
            },
            {
              text: 'Sie ist zu direkt – man sollte das Thema Gehalt erst im Gespräch selbst überraschend ansprechen.',
              correct: false,
              explanation:
                'Gerade die Überraschung schadet: Wer überrumpelt wird, wehrt ab. Eine Führungskraft, die weiß, worum es geht, kann sich vorbereiten und konstruktiv reagieren.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'salary-timing-request-q4',
          question:
            'Wie gehst du am besten mit dem jährlichen Mitarbeitergespräch um, wenn du mehr Gehalt willst?',
          options: [
            {
              text: 'Das Thema im Jahresgespräch ankündigen oder vorher ansprechen – und für die eigentliche Verhandlung einen eigenen Termin vereinbaren.',
              correct: true,
              explanation:
                'Richtig. Im Jahresgespräch geht es um Rückblick, Ziele und Entwicklung, die Zeit ist knapp und das Budget oft verplant. Ein eigener Termin gibt dem Thema den Raum, den es braucht.',
            },
            {
              text: 'Die Forderung ausschließlich im Jahresgespräch stellen – dafür ist es schließlich da.',
              correct: false,
              explanation:
                'Das kann funktionieren, ist aber riskant: Der Termin ist mit anderen Themen voll, und wenn das Gespräch erst nach der Budgetplanung liegt, ist der Spielraum schon weg.',
            },
            {
              text: 'Das Gehalt im Jahresgespräch gar nicht erwähnen, um die Stimmung nicht zu belasten.',
              correct: false,
              explanation:
                'Gehalt ist ein legitimes, normales Thema zwischen Arbeitnehmer und Führungskraft. Wer es aus Harmoniebedürfnis verschweigt, wartet oft Jahre auf eine Erhöhung, die von selbst nicht kommt.',
            },
          ],
        },
        {
          kind: 'scenario',
          id: 'salary-timing-request-s1',
          situation:
            'Du hast vor drei Wochen erfolgreich ein großes Kundenprojekt abgeschlossen und seither die Teamleitung kommissarisch übernommen. Bei einem Kaffee erwähnt deine Führungskraft beiläufig: „Nächsten Monat setzen wir uns übrigens an die Budgetplanung fürs kommende Jahr." Was machst du?',
          choices: [
            {
              text: 'Du sagst: „Gut zu wissen – dazu habe ich ein Anliegen. Ich würde gern vorher in einem eigenen Termin über meine Gehaltsentwicklung sprechen. Ich schicke dir heute eine Einladung." Noch am selben Tag folgt eine kurze Mail mit klarem Betreff.',
              quality: 'best',
              feedback:
                'Perfektes Timing: frischer Erfolg, neue Verantwortung, Gespräch vor der Budgetplanung. Du kündigst das Thema an, ohne es am Kaffeeautomaten zu verhandeln, und gibst der Führungskraft Zeit, sich vorzubereiten.',
            },
            {
              text: 'Du nutzt den Moment und sagst direkt: „Apropos Budget – ich finde, ich sollte nach dem Projekt 15 Prozent mehr bekommen."',
              quality: 'ok',
              feedback:
                'Der Zeitpunkt ist richtig erkannt, aber die Form ist ungünstig: Am Kaffeeautomaten fehlen Raum und Vorbereitung, und eine Zahl ohne Begründung lädt zu einem schnellen „Mal sehen" ein. Kündige an – verhandle im eigenen Termin.',
            },
            {
              text: 'Du wartest auf das Jahresgespräch im Januar – dort wird ja ohnehin über Entwicklung gesprochen.',
              quality: 'bad',
              feedback:
                'Im Januar ist das Budget verteilt. Dann heißt es wahrscheinlich „Gern, aber dieses Jahr ist leider nichts mehr drin" – und du wartest ein weiteres Jahr. Den Hinweis auf die Budgetplanung solltest du als Signal nutzen.',
            },
          ],
        },
        {
          kind: 'scenario',
          id: 'salary-timing-request-s2',
          situation:
            'Vor zwei Wochen ist das Wartungsportal bei deinem Kunden live gegangen; im Lenkungsausschuss hat dich die Projektleiterin des Kunden namentlich gelobt. Die Budgetplanung deiner Firma beginnt in zwei Monaten. Seit Montag eskaliert allerdings ein anderes Projekt deiner Teamleiterin, sie hängt bis Ende nächster Woche in Krisenrunden. Was machst du?',
          choices: [
            {
              text: 'Du wartest ab, bis das andere Projekt wieder ruhig läuft, und sprichst sie dann bei passender Gelegenheit auf dein Gehalt an.',
              quality: 'ok',
              feedback:
                'Rücksicht auf die Krise ist richtig. Aber „bei passender Gelegenheit" hat kein Datum: Der Erfolg verblasst, die Planung rückt näher, und nach der einen Krise kommt oft die nächste. Melde das Thema jetzt an und lege den Termin nach hinten.',
            },
            {
              text: 'Du schickst heute die Termin-Mail mit klarem Betreff und schlägst einen Termin in der Woche nach den Krisenrunden vor.',
              quality: 'best',
              feedback:
                'Anlass und Budgetzyklus sprechen für jetzt, die Krise spricht gegen diese Woche. Die Mail löst beides: Das Thema ist rechtzeitig angemeldet, und das Gespräch liegt in einer Woche, in der deine Teamleiterin den Kopf dafür frei hat.',
            },
            {
              text: 'Du schreibst ihr zwischen zwei Krisenrunden im Chat, ob sie heute noch kurz zehn Minuten für dein Gehalt übrig hat.',
              quality: 'bad',
              feedback:
                'Falscher Kanal, falscher Moment: Im Krisenmodus kann sie nur abwehren, und zehn Minuten reichen für das Thema ohnehin nicht. Ein schnelles „Gerade ganz schlecht" hängt deinem Anliegen danach an.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'salary-timing-request-f1',
          task: 'Schreibe die Mail, mit der du deine Führungskraft um ein Gehaltsgespräch bittest. Achte auf einen klaren Betreff, den benannten Anlass, einen kurzen positiven Rahmen und einen Vorschlag zu Dauer und Form – ohne konkrete Zahl.',
          placeholder: 'Betreff: …\n\nHallo …,\n\n…',
          sampleSolution:
            'Betreff: Termin: Gespräch zu meiner Gehaltsentwicklung\n\nHallo Frau Becker,\n\nseit dem Frühjahr betreue ich zusätzlich zur Entwicklung die Workshops mit unseren Fachbereichen und habe die Einarbeitung der zwei neuen Werkstudenten übernommen. Diese Entwicklung meiner Rolle und meine Gehaltsentwicklung würde ich gern in einem eigenen Termin mit Ihnen besprechen.\n\nHätten Sie in den nächsten zwei, drei Wochen Zeit für ein Gespräch von etwa 45 Minuten? Gern persönlich, alternativ per Video. Wenn Sie mir passende Zeiten nennen, schicke ich eine Einladung.\n\nViele Grüße\nTobias Neumann',
          checklist: [
            'Der Betreff benennt den Anlass eindeutig („Gehaltsentwicklung" oder „Vergütung").',
            'Die Mail enthält einen kurzen, sachlichen Hinweis auf meine gewachsene Rolle.',
            'Ich schlage Dauer und Form vor und mache es der Führungskraft leicht, zuzusagen.',
            'Die Mail enthält keinen Betrag, keine Vergleiche mit Kollegen und keine Drohung.',
            'Der Ton ist freundlich und klar – weder unterwürfig noch fordernd.',
          ],
        },
      ],
    },
    {
      id: 'salary-preparation',
      title: 'Vorbereitung: Marktwert, Leistungsbilanz & drei Zahlen',
      theory: [
        {
          kind: 'text',
          heading: 'Eine Gegenfrage, auf die du keine Antwort hast',
          body: 'Du sitzt im Gehaltsgespräch und sagst, dass du nach dem Jahr im Kundenprojekt mehr verdienen möchtest. Dein Bereichsleiter Henrik beugt sich vor: „Verstehe ich. Was stellst du dir vor, und womit soll ich das bei der Geschäftsführung begründen?" Du nennst „so zehn Prozent" und zählst auf, was alles los war: Workshops, Go-live, lange Abende. Henrik schreibt nichts mit. „Ich nehme es mal mit."\n\nHenrik war nicht gegen dich. Ihm fehlte das Material: eine Zahl, die sich aus dem Markt begründen lässt, und zwei, drei Ergebnisse, die er eine Ebene höher weitergeben kann. Beides entsteht nicht im Gespräch, sondern am Schreibtisch davor.',
        },
        {
          kind: 'text',
          body: 'Im Gehaltsgespräch gewinnt selten, wer am geschicktesten redet – sondern wer am besten vorbereitet ist. Deine Führungskraft muss deine Erhöhung oft gegenüber der nächsten Ebene oder HR begründen. Je besser deine Argumente, desto leichter machst du ihr diese Aufgabe: Du lieferst ihr die Munition, mit der sie für dich kämpfen kann.\n\nDie Vorbereitung hat vier Teile: deinen Marktwert kennen, deine Leistungsbilanz belegen, drei Zahlen festlegen – und dir überlegen, was du tust, wenn es kein Ja gibt.',
        },
        {
          kind: 'flow',
          title: 'Die Vorbereitung in vier Teilen',
          steps: [
            {
              marker: '1',
              label: 'Marktwert',
              text: 'Mehrere vergleichbare Quellen ergeben eine Spanne.',
            },
            {
              marker: '2',
              label: 'Leistungsbilanz',
              text: 'Drei bis fünf Belege mit Ergebnis, gegliedert nach SEAT.',
            },
            {
              marker: '3',
              label: 'Drei Zahlen',
              text: 'Forderung, Ziel und Untergrenze als Bruttojahresgehalt.',
            },
            {
              marker: '4',
              label: 'Plan B',
              text: 'Deine Alternative und ein priorisiertes Alternativpaket.',
            },
          ],
          caption:
            'Jeder Teil baut auf dem vorigen auf: Ohne Marktspanne und Belege lassen sich die drei Zahlen nicht begründen.',
        },
        {
          kind: 'text',
          heading: 'Teil 1: Marktwert recherchieren – objektive Kriterien statt Bauchgefühl',
          body: '„Ich finde, ich verdiene zu wenig" ist ein Gefühl. „Für meine Rolle mit fünf Jahren Erfahrung in unserer Region liegt das Marktgehalt laut drei Quellen zwischen 68.000 und 76.000 Euro" ist ein Argument. Das ist das Harvard-Prinzip der objektiven Kriterien angewandt auf dein Gehalt.\n\nGute Quellen sind Gehaltsreports und Gehaltsvergleichsportale (zum Beispiel von Jobbörsen und Bewertungsplattformen), der Entgeltatlas der Bundesagentur für Arbeit, Tarifverträge deiner Branche, Stellenanzeigen mit Gehaltsangabe für vergleichbare Rollen sowie Gespräche im Netzwerk oder mit Recruitern. Nutze mehrere Quellen und achte auf Vergleichbarkeit: gleiche Rolle, ähnliche Erfahrung, Region, Unternehmensgröße und Branche.\n\nIn Deutschland gibt es zudem einen gesetzlichen Hebel: Nach dem Entgelttransparenzgesetz können Beschäftigte in Betrieben mit mehr als 200 Mitarbeitenden Auskunft darüber verlangen, wie Kolleginnen und Kollegen des jeweils anderen Geschlechts in vergleichbarer Tätigkeit bezahlt werden (als Median). Die EU-Entgelttransparenzrichtlinie, die bis Juni 2026 in nationales Recht umzusetzen war, baut diese Rechte weiter aus. Prüfe, was in deinem Unternehmen aktuell gilt – oft hilft der Betriebsrat oder HR weiter.',
        },
        {
          kind: 'text',
          heading: 'Teil 2: Die Leistungsbilanz – Belege statt Adjektive',
          body: 'Die stärksten Argumente sind nicht „Ich bin engagiert" oder „Ich bin schon fünf Jahre hier", sondern konkrete, überprüfbare Beiträge: Was hast du seit der letzten Gehaltsanpassung erreicht, und welchen Wert hat das für das Unternehmen? Sammle drei bis fünf Belege, am besten mit Zahlen: Projekte, eingesparte Zeit oder Kosten, gewonnene oder gehaltene Kunden, übernommene Verantwortung (Mitarbeitende eingearbeitet, Workshops geleitet, Bereitschaft übernommen), neue Qualifikationen.\n\nFormuliere jeden Beleg kurz im STAR-Muster: Situation, Aufgabe, deine Handlung, Ergebnis. Und denk an die Zukunft: Was wirst du im nächsten Jahr übernehmen? Eine Gehaltserhöhung ist auch eine Investition in das, was kommt.\n\nTipp für die Zukunft: Führe einen Erfolgsordner. Eine einfache Notiz, in der du laufend Erfolge, Lob von Kunden und neue Aufgaben festhältst. Nach zwölf Monaten erinnert sich niemand mehr an Details – du schon.',
        },
        {
          kind: 'table',
          headers: ['Starkes Argument', 'Schwaches Argument', 'Warum schwach'],
          rows: [
            [
              'Messbare Ergebnisse („Durchlaufzeit um 30 % gesenkt")',
              'Private Gründe („Die Miete ist gestiegen", „Wir bauen")',
              'Dein Bedarf ist nicht der Maßstab für deinen Wert – und lädt zu einer Mitleidsdebatte ein.',
            ],
            [
              'Verantwortungszuwachs („Ich leite seit März die Workshops")',
              'Vergleich mit Kollegen („Thomas verdient mehr als ich")',
              'Wirkt missgünstig, verletzt oft Vertraulichkeit – und die Führungskraft muss Thomas verteidigen statt über dich zu reden.',
            ],
            [
              'Marktdaten aus mehreren Quellen',
              'Reine Betriebszugehörigkeit („Ich bin seit sechs Jahren hier")',
              'Treue ist schön, aber kein Leistungsnachweis.',
            ],
            [
              'Neue Qualifikationen, die im Job genutzt werden',
              'Drohung („Sonst gehe ich")',
              'Verwandelt eine Verhandlung in ein Ultimatum – und funktioniert nur, wenn du wirklich gehst.',
            ],
            [
              'Ausblick auf künftige Aufgaben',
              'Allgemeine Inflation als einziges Argument',
              'Kann einen Ausgleich begründen, aber keine Erhöhung über die allgemeine Anpassung hinaus.',
            ],
          ],
        },
        {
          kind: 'text',
          heading: 'SEAT nach Richard McMunn – übertragen auf deine Leistungsbilanz',
          body: 'Die SEAT-Methode begegnet dir später im Modul „Qualifizierungsgespräch: IT-Consultant" noch ausführlich: Der Interview-Coach Richard McMunn (How2Become) lehrt sie als Gerüst für „Erzählen Sie etwas über sich" – Skills, Experience, Achievements, Type of Person. McMunn hat sie für das Vorstellungsgespräch entwickelt, nicht für die Gehaltsrunde. Sie lässt sich aber eins zu eins übertragen, denn die Aufgabe ist dieselbe: In wenigen Minuten belegen, was du kannst, was du erreicht hast – und was das Gegenüber davon hat.\n\nDer Unterschied liegt im Zeitraum und im Adressaten. Im Vorstellungsgespräch erzählst du deine Laufbahn einem Fremden. Im Gehaltsgespräch zeigst du deiner Führungskraft, was sich seit der letzten Gehaltsanpassung verändert hat. Sie kennt dich schon – deshalb zählen nicht die Aufgaben, die in deiner Stellenbeschreibung stehen, sondern das, was dazugekommen ist.\n\nS – Skills: Welche Fähigkeiten hast du dazugewonnen oder vertieft, die das Unternehmen gerade braucht?\nE – Experience: Wo hast du sie eingesetzt – neue Aufgaben, mehr Verantwortung, Zertifizierungen, Weiterbildungen?\nA – Achievements: Welcher Erfolg kam messbar heraus? Ein bis zwei Ergebnisse mit Zahl, jedes im STAR-Muster vorbereitet.\nT – Type of Person: Wie arbeitest du – und was hat das Unternehmen künftig davon? Dieser Satz ist dein Schlusspunkt und leitet direkt zur Forderung über.\n\nAuch hier gilt McMunns Warnung: Am häufigsten fehlen das messbare Achievement und der T-Abschluss. Wer nach der Bilanz einfach aufhört, lässt die Führungskraft selbst die Brücke zum Gehalt schlagen – und das tut sie selten zu deinen Gunsten.',
        },
        {
          kind: 'table',
          headers: ['SEAT-Baustein', 'Leitfrage im Gehaltsgespräch', 'Beispiel'],
          rows: [
            [
              'Skills (Fähigkeiten)',
              'Was kann ich heute, das ich bei der letzten Gehaltsanpassung noch nicht konnte – und das wir gerade brauchen?',
              'Workshop-Moderation mit Fachbereichen, SAP-Integration, Einarbeitung neuer Kolleginnen',
            ],
            [
              'Experience (Erfahrung)',
              'Wo habe ich das eingesetzt, welche Verantwortung ist dazugekommen?',
              'Seit März technische Leitung im Portalprojekt; Mendix-Advanced-Zertifizierung abgelegt',
            ],
            [
              'Achievements (Erfolg)',
              'Welches Ergebnis kam messbar dabei heraus?',
              'Go-live pünktlich, Fehlermeldungen in den ersten drei Monaten rund 40 % unter dem letzten Release',
            ],
            [
              'Type of Person (Typ & Nutzen)',
              'Wie arbeite ich – und was hat das Unternehmen künftig von mir?',
              '„Ich übernehme Verantwortung, bevor man sie mir zuweist. Für das Folgeprojekt heißt das: Die technische Leitung ist schon besetzt."',
            ],
          ],
        },
        {
          kind: 'text',
          heading: 'Teil 3: Drei Zahlen festlegen – Forderung, Ziel, Untergrenze',
          body: 'Gehe nie mit nur einer Zahl ins Gespräch. Richard McMunn rät in seinem Tutorial zur Gehaltsfrage, vor dem Gespräch das Durchschnittsgehalt für die Position zu kennen und zwei Zahlen festzulegen: das Gehalt, das du anstrebst, und das Minimum, das du akzeptieren würdest. Für die Verhandlung mit dem eigenen Arbeitgeber kommt eine dritte Zahl dazu – die Forderung, mit der du einsteigst. Lege alle drei vorher schriftlich fest, immer als Bruttojahresgehalt, damit es keine Missverständnisse über Monatsgehälter, Urlaubs- und Weihnachtsgeld gibt.\n\nDie Forderung ist dein Anker: ambitioniert, aber mit deinen Marktdaten begründbar, typischerweise im oberen Bereich deiner Recherche. Das Ziel ist das Ergebnis, mit dem du zufrieden wärst. Die Untergrenze ist der Wert, unter dem du das Angebot als nicht ausreichend ansiehst – und dann über Alternativen sprichst oder vertagst.\n\nZur Orientierung: Ohne Rollenwechsel bewegen sich Erhöhungen häufig im einstelligen Prozentbereich; mit deutlich mehr Verantwortung oder einem klaren Marktrückstand kann auch mehr begründbar sein. Entscheidend ist nicht die Prozentzahl, sondern deine Begründung. Rechne außerdem grob aus, was netto ankommt – damit du im Gespräch nicht überrascht bist.',
        },
        {
          kind: 'zopa',
          title: 'Deine drei Zahlen und der Einigungsbereich',
          scale: { min: 62000, max: 76000, unit: '€' },
          parties: [
            { label: 'Du', goal: 70000, walkAway: 68000 },
            { label: 'Führungskraft', goal: 66000, walkAway: 71000 },
          ],
          caption:
            'Beispiel mit den Zahlen dieser Lektion: Untergrenze 68.000 €, Ziel 70.000 €, Forderung 73.500 €. Die Werte der Führungskraft sind angenommen, im echten Gespräch kennst du sie nicht. Der Einigungsbereich (ZOPA, Zone of Possible Agreement) liegt zwischen deiner Untergrenze und dem, was die Führungskraft höchstens geben kann. Deine Forderung liegt bewusst darüber: Von dort bewegst du dich auf dein Ziel zu, statt bei ihm anzufangen.',
        },
        {
          kind: 'text',
          heading: 'Teil 4: Plan B und Alternativpaket',
          body: 'Was tust du, wenn deine Führungskraft kein oder nur ein kleines Plus anbieten kann? Wer darauf keine Antwort hat, nimmt entweder enttäuscht alles an oder reagiert verletzt. Das Konzept dahinter kennst du aus dem Modul Verhandeln: die BATNA, deine beste Alternative. Intern kann das bedeuten: ein Termin in sechs Monaten mit klaren Kriterien. Extern: ein anderes Jobangebot – aber nur, wenn es real ist und du es auch annehmen würdest.\n\nLege dir außerdem ein Alternativpaket zurecht. Wenn das Grundgehalt gedeckelt ist, gibt es oft Spielraum bei anderen Bausteinen: Einmalzahlung oder Bonus, Weiterbildung oder Zertifizierung, betriebliche Altersvorsorge, Jobrad oder Jobticket, zusätzliche Urlaubstage, mobiles Arbeiten, ein neuer Titel oder eine neue Rolle – und ein fester Termin für die nächste Gehaltsüberprüfung. Priorisiere vorher: Was ist dir davon wirklich etwas wert?',
        },
        {
          kind: 'circles',
          title: 'Das Alternativpaket: Bausteine rund um das Grundgehalt',
          rings: [
            {
              label: 'Grundgehalt',
              items: ['oft gedeckelt'],
            },
            {
              label: 'Weitere Bausteine',
              items: [
                'Einmalzahlung oder Bonus',
                'Weiterbildung, Zertifizierung',
                'Altersvorsorge',
                'Jobrad oder Jobticket',
                'Urlaubstage',
                'mobiles Arbeiten',
                'Titel oder Rolle',
                'Überprüfungstermin',
              ],
            },
          ],
          caption:
            'Ist der Kern gedeckelt, bleibt oft Spielraum im äußeren Ring. Lege vorher fest, welche Bausteine dir wirklich etwas wert sind.',
        },
        {
          kind: 'example',
          title: 'Ein Leistungsbeleg für das Gespräch',
          bad: '„Ich habe mich im letzten Jahr wirklich reingehängt, war immer da, wenn es brannte, und habe auch viele Überstunden gemacht. Ich glaube, das hat jeder gemerkt."',
          good: '„Im Frühjahr drohte das Kundenportal den Go-live zu verfehlen. Ich habe die Testautomatisierung aufgesetzt und die Abstimmung mit der Fachseite übernommen. Ergebnis: Wir sind pünktlich live gegangen, die Fehlermeldungen in den ersten drei Monaten lagen rund 40 Prozent unter dem letzten Release."',
          note: 'Die erste Fassung beschreibt Einsatz, die zweite ein Ergebnis. „Reingehängt" kann die Führungskraft nicht weitergeben, „pünktlich live, 40 Prozent weniger Fehlermeldungen" schon. Der Aufbau folgt STAR: Lage, eigener Beitrag, Ergebnis.',
        },
        {
          kind: 'example',
          title: 'Die eigenen Zahlen vorbereiten',
          bad: '„Ich gehe einfach mal rein und schaue, was er anbietet. Irgendwas um die zehn Prozent wäre schön – oder halt so viel wie möglich."',
          good: 'Aktuell: 64.000 € brutto/Jahr. Marktspanne für meine Rolle (3 Quellen): 68.000–76.000 €.\nForderung: 73.500 € · Ziel: 70.000 € · Untergrenze: 68.000 €.\nWenn darunter: Einmalzahlung + Zertifizierung + Überprüfung in 6 Monaten mit klaren Kriterien.',
          note: 'Wer ohne Zahlen hineingeht, nimmt das erste Angebot als Maßstab. Mit Forderung, Ziel und Untergrenze weißt du bei jedem Gegenangebot sofort, wo du stehst, und was du ansprichst, wenn es darunter bleibt.',
        },
        {
          kind: 'example',
          title: 'Die Führungskraft fragt: „Warum gerade jetzt?"',
          bad: '„Bei uns ist es zu Hause gerade eng geworden, die Miete ist gestiegen, und es wird ja überall teurer."',
          good: '„Weil sich seit der letzten Anpassung meine Rolle verändert hat: Seit März leite ich die Workshops mit dem Fachbereich und die technische Führung im Portalprojekt. Das geht über die Stelle hinaus, für die ich eingestellt wurde, und das sollte sich im Gehalt abbilden."',
          note: 'Die erste Antwort begründet mit deinem Bedarf, und der ist kein Maßstab für deinen Wert. Die Führungskraft kann nur Mitgefühl zeigen, aber nichts nach oben weitergeben. Die zweite nennt einen objektiven Anlass, nämlich den Verantwortungszuwachs seit der letzten Anpassung.',
        },
        {
          kind: 'example',
          title: 'Du willst auf eine Ungleichbehandlung hinweisen',
          bad: '„Thomas macht dasselbe wie ich und bekommt deutlich mehr. Das ist doch ungerecht."',
          good: '„Mir geht es um meine Rolle, nicht um einzelne Kollegen. Ich liege bei 64.000 Euro, vergleichbare Rollen liegen laut meiner Recherche zwischen 68.000 und 76.000 Euro. Dazu kommt die technische Leitung, die es bei meiner letzten Anpassung noch nicht gab."',
          note: 'Der Einzelvergleich zwingt die Führungskraft, Thomas zu verteidigen, statt über dich zu reden, und berührt vertrauliche Informationen. Marktdaten und der eigene Verantwortungszuwachs tragen weiter, denn sie lassen sich nicht mit „Thomas hat andere Aufgaben" abtun.',
        },
        {
          kind: 'phrases',
          title: 'Sätze zum Mitnehmen',
          items: [
            {
              situation: 'Du fragst im Netzwerk oder bei einem Recruiter nach Marktdaten',
              phrase:
                'In welcher Spanne liegen Rollen wie meine bei euch gerade, mit fünf Jahren Erfahrung?',
            },
            {
              situation:
                'Nach dem Go-live: Du bittest den Kunden um einen Beleg für deinen Erfolgsordner',
              phrase:
                'Würden Sie mir in zwei, drei Sätzen schreiben, was sich durch das Portal bei Ihnen verändert hat? Das möchte ich gern für meine Unterlagen festhalten.',
            },
            {
              situation: 'Du fragst HR oder den Betriebsrat nach dem Auskunftsanspruch',
              phrase:
                'Wie läuft bei uns die Auskunft nach dem Entgelttransparenzgesetz, und an wen wende ich mich?',
            },
            {
              situation: 'Du nennst im Gespräch deinen Marktwert',
              phrase:
                'Für meine Rolle liegen die Gehälter laut drei Quellen zwischen 68.000 und 76.000 Euro.',
            },
            {
              situation: 'Du trägst einen Leistungsbeleg vor',
              phrase:
                'Seit ich die Workshops leite, gibt es rund ein Drittel weniger Nachbesserungen nach der Abnahme.',
            },
            {
              situation: 'Dein T-Satz als Brücke zur Forderung',
              phrase:
                'Ich übernehme Verantwortung, bevor sie verteilt wird. Diese Rolle möchte ich auch im Gehalt abgebildet sehen.',
            },
            {
              situation: 'Das Angebot liegt unter deiner Untergrenze',
              phrase:
                'Das liegt unter dem, was ich für angemessen halte. Lass uns schauen, welche anderen Bausteine möglich sind.',
            },
          ],
        },
        {
          kind: 'keypoints',
          title: 'Das Wichtigste in Kürze',
          points: [
            'Marktwert aus mehreren vergleichbaren Quellen ermitteln – das ist dein objektives Kriterium.',
            'Drei bis fünf Leistungsbelege mit Zahlen, im STAR-Muster, plus ein Ausblick auf künftige Aufgaben.',
            'Die Bilanz nach SEAT (Richard McMunn) gliedern: Skills, Experience, Achievements, Type of Person – bezogen auf die Zeit seit der letzten Gehaltsanpassung, mit dem T-Satz als Brücke zur Forderung.',
            'Keine privaten Gründe, keine Kollegenvergleiche, keine leeren Drohungen.',
            'Nach McMunn Durchschnittsgehalt, Wunschgehalt und Minimum kennen – intern ergänzt um die Forderung als Anker, immer als Bruttojahresgehalt.',
            'Plan B und Alternativpaket vorbereiten: Was tust du, wenn das Grundgehalt nicht steigt?',
          ],
        },
      ],
      exercises: [
        {
          kind: 'quiz',
          id: 'salary-preparation-q1',
          question: 'Welches Argument ist im Gehaltsgespräch am stärksten?',
          options: [
            {
              text: '„Seit ich die Workshops mit den Fachbereichen leite, ist die Zahl der Nachbesserungen nach Abnahme um ein Drittel gesunken."',
              correct: true,
              explanation:
                'Richtig. Ein konkreter, messbarer Beitrag mit Wert für das Unternehmen – genau das kann deine Führungskraft intern weitergeben, um deine Erhöhung zu begründen.',
            },
            {
              text: '„Ich bin jetzt seit sechs Jahren im Unternehmen und war immer loyal."',
              correct: false,
              explanation:
                'Betriebszugehörigkeit ist kein Leistungsnachweis. Treue wird geschätzt, begründet aber allein noch keine Erhöhung – entscheidend ist, was du in dieser Zeit bewirkt hast.',
            },
            {
              text: '„Meine Miete ist in diesem Jahr um 200 Euro gestiegen."',
              correct: false,
              explanation:
                'Private Gründe sind nachvollziehbar, aber kein Maßstab für deinen Wert. Sie lenken das Gespräch auf deinen Bedarf statt auf deine Leistung – und laden zu einer Mitleidsdebatte ein.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'salary-preparation-q2',
          question: 'Warum solltest du vor dem Gespräch drei Zahlen statt einer festlegen?',
          options: [
            {
              text: 'Damit du mit einem begründeten Anker einsteigst, dein Ziel kennst und eine klare Untergrenze hast, ab der du über Alternativen sprichst statt spontan einzuknicken.',
              correct: true,
              explanation:
                'Genau. Forderung, Ziel und Untergrenze geben dir Orientierung unter Druck. Ohne Untergrenze nimmt man im Gespräch oft aus Erleichterung das erste Angebot an.',
            },
            {
              text: 'Damit du der Führungskraft alle drei Zahlen nennen und sie wählen lassen kannst.',
              correct: false,
              explanation:
                'Bloß nicht – dann wählt sie die niedrigste. Die drei Zahlen sind für dich, genannt wird im Gespräch nur die Forderung.',
            },
            {
              text: 'Damit du flexibel bleibst und je nach Stimmung im Gespräch eine passende Zahl auswählst.',
              correct: false,
              explanation:
                'Die Zahlen sollen dich gerade unabhängig von der Stimmung machen. Wer sie erst im Gespräch festlegt, lässt sich von Einwänden und Schweigen leicht nach unten treiben.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'salary-preparation-q3',
          question:
            'Warum ist der Satz „Mein Kollege Thomas verdient mehr als ich" ein schwaches Argument?',
          options: [
            {
              text: 'Er wirkt missgünstig, berührt oft vertrauliche Informationen und zwingt die Führungskraft, über Thomas zu reden statt über deine Leistung.',
              correct: true,
              explanation:
                'Richtig. Das Gespräch kippt in eine Rechtfertigung („Thomas hat andere Aufgaben …"). Wenn du eine Ungleichbehandlung vermutest, sind Marktdaten oder ein formaler Auskunftsanspruch der bessere Weg.',
            },
            {
              text: 'Weil es in Deutschland verboten ist, über Gehälter von Kollegen zu sprechen.',
              correct: false,
              explanation:
                'Ein generelles Verbot gibt es nicht; Klauseln, die Beschäftigten das Gespräch über ihr eigenes Gehalt verbieten, gelten nach Arbeitsrechtsprechung oft als unwirksam. Schwach ist das Argument aus taktischen Gründen, nicht aus rechtlichen.',
            },
            {
              text: 'Es ist kein schwaches Argument – Gleichbehandlung ist das stärkste Argument überhaupt.',
              correct: false,
              explanation:
                'Gleichbehandlung ist wichtig, aber der Einzelvergleich mit einem Kollegen ist ein schlechtes Vehikel dafür: Er ist anfechtbar (andere Aufgaben, andere Historie) und belastet das Teamklima. Marktdaten tragen weiter.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'salary-preparation-q4',
          question: 'Warum lohnt es sich, ein Alternativpaket vorzubereiten?',
          options: [
            {
              text: 'Weil das Grundgehalt oft an Budgetgrenzen stößt, während bei anderen Bausteinen (Einmalzahlung, Weiterbildung, Altersvorsorge, Überprüfungstermin) noch Spielraum sein kann.',
              correct: true,
              explanation:
                'Genau. Wer nur über das Grundgehalt verhandelt, landet beim „Geht nicht" in einer Sackgasse. Mehr Variablen ermöglichen ein Paket, das für beide Seiten funktioniert – das Harvard-Prinzip „Optionen entwickeln".',
            },
            {
              text: 'Damit du direkt am Anfang auf das Gehalt verzichten und stattdessen Zusatzleistungen fordern kannst.',
              correct: false,
              explanation:
                'Das Alternativpaket ist Plan B, nicht Plan A. Steig mit deiner begründeten Gehaltsforderung ein und bring Alternativen erst ins Spiel, wenn das Grundgehalt klar gedeckelt ist.',
            },
            {
              text: 'Weil Zusatzleistungen für das Unternehmen grundsätzlich nichts kosten.',
              correct: false,
              explanation:
                'Auch Zusatzleistungen kosten Geld – aber oft aus anderen Budgets, mit steuerlichen Vorteilen oder ohne dauerhafte Wirkung auf die Gehaltsstruktur. Deshalb sind sie manchmal leichter zu bekommen.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'salary-preparation-q5',
          question:
            'Du bereitest deine Leistungsbilanz nach SEAT (Richard McMunn) vor. Was ist im Gehaltsgespräch anders als bei der Selbstvorstellung im Vorstellungsgespräch?',
          options: [
            {
              text: 'Es zählt nur, was sich seit der letzten Gehaltsanpassung verändert hat – die Führungskraft kennt deine Stellenbeschreibung bereits. Und der T-Satz leitet direkt zur Forderung über.',
              correct: true,
              explanation:
                'Richtig. Das Gerüst bleibt gleich, aber Zeitraum und Adressat ändern sich: keine Laufbahn für einen Fremden, sondern der Zuwachs an Fähigkeiten, Verantwortung und Ergebnissen – mit einem Schlusssatz, der zeigt, was das Unternehmen künftig von dir hat.',
            },
            {
              text: 'Im Gehaltsgespräch lässt man das Achievement weg, weil die Führungskraft die Ergebnisse ohnehin kennt.',
              correct: false,
              explanation:
                'Im Gegenteil: Das messbare Achievement ist dein stärkstes Argument. Führungskräfte sehen oft nur einen Ausschnitt deiner Arbeit und brauchen die Zahl, um deine Erhöhung intern zu begründen. McMunn warnt ausdrücklich davor, dass gerade dieser Baustein am häufigsten fehlt.',
            },
            {
              text: 'Beim T-Baustein zählst du im Gehaltsgespräch möglichst viele positive Eigenschaften auf, etwa „zuverlässig, engagiert, teamfähig".',
              correct: false,
              explanation:
                'Das gilt bei McMunn schon im Vorstellungsgespräch als Fehler: Unbelegte Adjektive bringen keine Punkte. Der T-Satz stützt sich auf das, was du bei S, E und A belegt hast, und benennt den Nutzen für das Unternehmen.',
            },
          ],
        },
        {
          kind: 'scenario',
          id: 'salary-preparation-s1',
          situation:
            'Dein Gehaltsgespräch ist in einer Woche. Du hast bisher nur eine grobe Vorstellung („so zehn Prozent mehr wären gut"). Am Abend hast du zwei Stunden Zeit für die Vorbereitung. Wie nutzt du sie?',
          choices: [
            {
              text: 'Du recherchierst in drei Quellen dein Marktgehalt, schreibst drei bis fünf Leistungsbelege mit Zahlen auf, legst Forderung, Ziel und Untergrenze als Bruttojahresgehalt fest und notierst ein Alternativpaket.',
              quality: 'best',
              feedback:
                'Genau so. Du gehst mit objektiven Kriterien, belegbarer Leistung und klaren Zahlen ins Gespräch – und weißt, was du tust, wenn das Grundgehalt nicht reicht. Damit hast du in jeder Phase Orientierung.',
            },
            {
              text: 'Du schreibst eine ausführliche Liste aller Aufgaben, die du im letzten Jahr erledigt hast – je mehr, desto überzeugender.',
              quality: 'ok',
              feedback:
                'Material zu sammeln ist ein guter Anfang. Aber eine lange Aufgabenliste beschreibt deinen Job, nicht deinen Mehrwert. Besser: die drei bis fünf stärksten Ergebnisse mit Zahlen – und dazu Marktdaten und deine drei Zahlen.',
            },
            {
              text: 'Du überlegst dir, wie du am meisten Druck aufbauen kannst – zum Beispiel, indem du andeutest, dass ein Headhunter angerufen hat.',
              quality: 'bad',
              feedback:
                'Druck ohne Substanz ist riskant: Fragt die Führungskraft nach oder sagt „Dann schau dir das doch an", stehst du ohne echte Alternative da. Deine Verhandlungsmacht kommt aus Leistung, Marktwert und einer realen BATNA.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'salary-preparation-f1',
          task: 'Erstelle deinen persönlichen Vorbereitungszettel: (1) aktuelles Gehalt und Marktspanne mit Quellen, (2) drei Leistungsbelege mit Ergebnis, (3) Forderung, Ziel und Untergrenze als Bruttojahresgehalt, (4) dein Alternativpaket in Prioritätsreihenfolge.',
          placeholder:
            'Aktuell / Marktspanne: …\n\nBelege:\n1. …\n2. …\n3. …\n\nForderung: … · Ziel: … · Untergrenze: …\n\nAlternativpaket: …',
          sampleSolution:
            'Aktuell / Marktspanne: 58.000 € brutto/Jahr. Marktspanne Mendix-Developer, 4 Jahre Erfahrung, Großraum Köln: 62.000–70.000 € (Gehaltsreport einer Jobbörse, Entgeltatlas, zwei Stellenanzeigen mit Gehaltsangabe).\n\nBelege:\n1. Lieferantenportal als Lead Developer live gebracht – heute rund 800 Nutzer, pünktlich zum Go-live.\n2. Seit März Moderation der Anforderungs-Workshops – Nachbesserungen nach Abnahme um etwa ein Drittel gesunken.\n3. Zwei neue Kolleginnen eingearbeitet, beide nach sechs Wochen eigenständig im Projekt.\nAusblick: Übernahme der technischen Leitung im Folgeprojekt.\n\nForderung: 67.500 € · Ziel: 64.000 € · Untergrenze: 62.000 €\n\nAlternativpaket: 1. Fester Überprüfungstermin in 6 Monaten mit messbaren Kriterien, 2. Mendix-Advanced-Zertifizierung bezahlt, 3. Einmalzahlung für das Portalprojekt, 4. zwei zusätzliche Urlaubstage.',
          checklist: [
            'Meine Marktspanne stützt sich auf mindestens zwei vergleichbare Quellen.',
            'Jeder Beleg enthält ein konkretes Ergebnis, möglichst mit Zahl – keine Adjektive.',
            'Alle drei Zahlen sind Bruttojahresgehälter, die Forderung ist mit den Marktdaten begründbar.',
            'Meine Untergrenze ist klar – ich weiß, ab wann ich über Alternativen spreche.',
            'Mein Alternativpaket ist priorisiert und enthält einen festen Überprüfungstermin.',
          ],
        },
        {
          kind: 'scenario',
          id: 'salary-preparation-s2',
          situation:
            'Du warst das ganze Jahr im Kundenprojekt, deine Führungskraft hat dich nur im monatlichen Jour fixe gesehen. Für die Leistungsbilanz hast du drei Dinge in der Hand: eine Dankes-Mail der Projektleiterin des Kunden, eine Zahl aus dem Statusbericht (die Bearbeitungszeit je Auftrag ist von neun auf vier Tage gesunken) und rund 80 Überstunden rund um den Go-live. Was stellst du in den Mittelpunkt?',
          choices: [
            {
              text: 'Die Überstunden rund um den Go-live. Sie zeigen am deutlichsten, wie viel Einsatz du für das Projekt gebracht hast.',
              quality: 'bad',
              feedback:
                'Überstunden belegen Aufwand, nicht Wert. Im ungünstigen Fall hört die Führungskraft daraus: schlecht geplant. Und du begründest die Forderung mit deiner Mühe statt mit einem Ergebnis, das sie weitergeben kann.',
            },
            {
              text: 'Die Dankes-Mail der Projektleiterin. Lob vom Kunden wiegt schwerer als alles, was du selbst über dich sagst.',
              quality: 'ok',
              feedback:
                'Kundenlob ist ein guter Beleg, gerade wenn deine Führungskraft dich selten sieht. Allein bleibt es aber ein Urteil ohne Ergebnis. Stärker wirkt die Mail als Stütze für eine Zahl.',
            },
            {
              text: 'Die Zahl aus dem Statusbericht, mit deinem Beitrag dazu. Die Mail der Projektleiterin legst du als Beleg bei.',
              quality: 'best',
              feedback:
                'Ein messbares Ergebnis beim Kunden kann deine Führungskraft eine Ebene höher weitergeben. Entscheidend ist dein Anteil daran: Was hast du getan, damit aus neun Tagen vier wurden? Die Kunden-Mail stützt die Zahl, ersetzt sie aber nicht.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'salary-preparation-f2',
          task: 'Schreibe deine Leistungsbilanz nach SEAT (Richard McMunn), bezogen auf die Zeit seit deiner letzten Gehaltsanpassung: je ein bis zwei Sätze zu Skills, Experience und Achievements – und einen T-Satz, der sagt, was das Unternehmen künftig von dir hat.',
          placeholder:
            'S – Skills: …\nE – Experience: …\nA – Achievements: …\nT – Type of Person: …',
          sampleSolution:
            'S – Skills: Seit letztem Jahr moderiere ich Anforderungs-Workshops mit den Fachbereichen und habe mich in die SAP-Integration eingearbeitet.\nE – Experience: Seit März habe ich die technische Leitung im Lieferantenportal übernommen, zwei neue Kolleginnen eingearbeitet und die Mendix-Advanced-Zertifizierung abgelegt.\nA – Achievements: Das Portal ging pünktlich live und hat heute rund 800 Nutzer; seit ich die Workshops leite, gibt es etwa ein Drittel weniger Nachbesserungen nach der Abnahme.\nT – Type of Person: Ich bin jemand, der Technik und Fachbereich zusammenbringt und Verantwortung übernimmt, bevor sie verteilt wird. Für das Folgeprojekt heißt das: Die technische Leitung ist bereits eingearbeitet – und genau diese Rolle möchte ich auch im Gehalt abgebildet sehen.',
          checklist: [
            'Alle vier Bausteine beziehen sich auf die Zeit seit der letzten Gehaltsanpassung, nicht auf meine ganze Laufbahn.',
            'Skills und Experience beschreiben Neues – nicht die Aufgaben aus meiner Stellenbeschreibung.',
            'Mein Achievement enthält mindestens ein messbares Ergebnis.',
            'Der T-Satz stützt sich auf S, E und A statt auf Adjektive und nennt den Nutzen für das Unternehmen.',
            'Der T-Satz leitet erkennbar zur Gehaltsforderung über.',
          ],
        },
      ],
    },
    {
      id: 'salary-mindset',
      title: 'Mindset: vom Bittsteller zum Verhandlungspartner',
      theory: [
        {
          kind: 'text',
          heading: 'Alles vorbereitet – und die Mail bleibt im Entwurf',
          body: 'Mitte September. Deine Leistungsbilanz steht, die Marktdaten liegen vor, auf dem Zettel stehen drei Zahlen: 73.500, 70.000, 68.000. Die Termin-Mail an deine Teamleiterin Kerstin liegt seit zwei Wochen im Entwurfsordner. Jeden Morgen findest du einen Grund, sie nicht abzuschicken: „Gerade ist die Stimmung schlecht wegen des verlorenen Kunden." „Eigentlich geht es mir doch gut." „Wenn sie Nein sagt, ist die Zusammenarbeit danach komisch."\n\nIm Oktober wird das Budget für das nächste Jahr verteilt, ohne deine Zahl. Im Januar bekommst du die pauschalen zwei Prozent, die alle bekommen.\n\nAn der Vorbereitung hat nichts gefehlt. Aufgehalten haben dich drei Sätze, die du dir selbst gesagt hast. Dieselben Sätze sorgen später im Gespräch dafür, dass du dich für dein Anliegen entschuldigst, eine Spanne nennst oder deine Zahl zurücknimmst, bevor jemand widersprochen hat. Diese Lektion behandelt die Haltung, mit der du in die Verhandlung gehst: vor dem Termin, im Gespräch und danach.',
        },
        {
          kind: 'text',
          heading: 'Was du über Geld und Fordern gelernt hast',
          body: 'Kaum ein Thema ist so stark mit ungeschriebenen Regeln belegt wie Geld. „Über Geld spricht man nicht." „Wer mehr will, ist undankbar." „Gute Arbeit wird von allein gesehen." Solche Sätze hast du nicht geprüft, du hast sie übernommen – aus der Familie, aus der Schule, aus dem ersten Job. Sie fühlen sich nicht wie Meinungen an, sondern wie Anstand.\n\nIn der Psychologie heißen solche Überzeugungen Glaubenssätze. Die Lektion „Der innere Kritiker" im Modul „Mindset im Berufsalltag" zeigt, wie sie entstehen und wie du sie prüfst. Für die Gehaltsverhandlung sind fünf besonders verbreitet. Jeder enthält einen wahren Kern und übersieht etwas Entscheidendes.',
        },
        {
          kind: 'table',
          headers: ['Der Gedanke', 'Was er übersieht', 'Nüchterner Satz stattdessen'],
          rows: [
            [
              '„Wer mehr fordert, ist undankbar."',
              'Dankbarkeit und Gehalt sind zwei Themen. Du kannst gern dort arbeiten und trotzdem marktgerecht bezahlt werden wollen.',
              '„Ich arbeite gern hier. Und mein Gehalt soll zu meiner heutigen Rolle passen."',
            ],
            [
              '„Gute Arbeit wird von allein gesehen."',
              'Deine Führungskraft führt zehn Leute und ein Budget. Wer nichts sagt, gilt als zufrieden.',
              '„Wenn ich es nicht anspreche, tut es niemand für mich."',
            ],
            [
              '„Wenn ich frage, belaste ich die Beziehung."',
              'Gehaltsgespräche gehören zur Arbeit einer Führungskraft. Belastend sind Vorwürfe und Drohungen, nicht ein sachliches Anliegen.',
              '„Ein begründetes Anliegen ist ein normaler Vorgang."',
            ],
            [
              '„Bin ich das überhaupt wert?"',
              'Verhandelt wird der Preis für eine Rolle am Markt, nicht dein Wert als Mensch.',
              '„Der Markt zahlt für diese Rolle 68.000 bis 76.000 Euro."',
            ],
            [
              '„Gerade ist kein guter Zeitpunkt."',
              'Einen Zeitpunkt ohne Gegenargument gibt es nie. Entscheidend ist, wann das Budget verteilt wird.',
              '„Das Budget wird im Oktober festgelegt. Also frage ich im September."',
            ],
          ],
        },
        {
          kind: 'cycle',
          title: 'Wie du gegen dich selbst verhandelst',
          steps: [
            {
              label: 'Gedanke',
              text: '„Eigentlich steht mir das nicht zu."',
            },
            {
              label: 'Gefühl',
              text: 'Scham und Unbehagen, sobald es um Geld geht.',
            },
            {
              label: 'Verhalten',
              text: 'Entschuldigen, eine Spanne nennen, die Zahl selbst zurücknehmen.',
            },
            {
              label: 'Ergebnis',
              text: 'Eine kleine Anpassung oder „Schauen wir nächstes Jahr".',
            },
          ],
          center: '„Siehst du – mehr war nicht drin."',
          caption:
            'Das Ergebnis sieht aus wie ein Beweis für den Gedanken. Entstanden ist es durch dein Verhalten: Die Führungskraft hat nur angenommen, was du ihr angeboten hast.',
        },
        {
          kind: 'text',
          heading: 'Marktwert ist nicht Selbstwert',
          body: 'Die wichtigste Trennung dieser Lektion: Dein Gehalt ist der Preis, den ein Markt für eine Rolle mit bestimmter Verantwortung zahlt. Es ist kein Maß für deinen Wert als Mensch, keine Belohnung für Fleiß und kein Gefallen deiner Führungskraft.\n\nWer beides vermischt, macht aus jeder Zahl eine Aussage über sich selbst. „73.500 Euro" wird zu „Bin ich so viel wert?", und der Einwand „Dafür ist kein Budget da" wird zu „Du bist es nicht wert". So entsteht die Scham vor der eigenen Forderung und die Kränkung beim ersten Widerspruch.\n\nWer trennt, kann über die Zahl sprechen wie über ein Projektbudget: mit Belegen, mit Spielraum, ohne dass es persönlich wird. Die Trennung gilt in beide Richtungen. Ein Nein macht dich nicht kleiner, und ein hohes Gehalt macht niemanden zu einem besseren Menschen.\n\nEin einfacher Test hilft, wenn sich deine Forderung unverschämt anfühlt: Stell dir eine Kollegin vor, mit deiner Rolle, deinen Ergebnissen und deinen Marktdaten. Wäre die Zahl für sie angemessen? Verhandlungsstudien zeigen, dass viele Menschen für andere deutlich entschlossener verhandeln als für sich selbst. Der Test nutzt das: Wenn die Zahl für sie in Ordnung ist, ist sie es auch für dich.',
        },
        {
          kind: 'example',
          title: 'Selbstgespräch vor dem Absenden der Termin-Mail',
          bad: '„Eigentlich geht es mir doch gut, andere verdienen weniger. Und gerade ist die Stimmung sowieso schlecht. Ich warte lieber bis zum Jahresgespräch."',
          good: '„Ich leite seit März das Portalprojekt, und der Markt zahlt für diese Rolle 68.000 bis 76.000 Euro. Das Budget wird im Oktober festgelegt. Ich schicke die Mail heute."',
          note: 'Der erste Gedanke klingt bescheiden und vernünftig, enthält aber kein einziges Argument zur Sache – nur Gründe, nicht zu fragen. Der zweite besteht aus drei Tatsachen aus deiner Vorbereitung und einer Entscheidung.',
        },
        {
          kind: 'text',
          heading: 'Geschäftstermin, kein Bittgang – und kein Tribunal',
          body: 'Aus der Trennung von Marktwert und Selbstwert ergibt sich die Haltung für das Gespräch. Du bist Verhandlungspartner: Du bringst ein Anliegen mit Belegen und einer Zahl, und ihr sucht gemeinsam, was möglich ist. Für deine Führungskraft ist das ein Geschäftstermin wie eine Budgetrunde oder eine Projektplanung.\n\nVon dieser Mitte kann man auf zwei Seiten abrutschen. Der Bittsteller macht sich klein und hofft auf Wohlwollen. Der Ankläger macht sich groß und verlangt Wiedergutmachung: für Überstunden, für ausgebliebene Anerkennung, für den Kollegen, der mehr verdient. Die Anklage entsteht meist aus langem Schweigen. Wer zwei Jahre lang nichts gesagt hat, kommt mit zwei Jahren Ärger ins Gespräch.\n\nBeide Haltungen machen das Gespräch persönlich und der Führungskraft die Zustimmung schwer. Dem Bittsteller kann sie bequem absagen. Vor dem Ankläger muss sie sich verteidigen – und wer sich verteidigt, sucht keine Lösung mehr.',
        },
        {
          kind: 'spectrum',
          title: 'Drei Haltungen im Gehaltsgespräch',
          lowPole: 'sich kleinmachen',
          highPole: 'anklagen',
          zones: [
            {
              label: 'Bittsteller',
              text: 'Du bittest um einen Gefallen und entschuldigst dich dafür. Ein Zögern der Führungskraft nimmst du als Nein.',
            },
            {
              label: 'Verhandlungspartner',
              text: 'Du bringst Belege und eine Zahl. Ein Einwand ist für dich der Anfang des Gesprächs, nicht sein Ende.',
              highlight: true,
            },
            {
              label: 'Ankläger',
              text: 'Du verlangst Ausgleich für erlittene Mühen und deutest an, sonst zu gehen.',
            },
          ],
          caption:
            'Bittsteller und Ankläger sind näher beieinander, als es aussieht: Beide machen aus dem Preis für eine Rolle eine Frage der persönlichen Wertschätzung.',
        },
        {
          kind: 'example',
          title: 'Nach zwei Jahren ohne Anpassung: Der Ärger spricht mit',
          bad: '„Ich mache seit zwei Jahren die Arbeit von zwei Leuten, und nie kommt etwas zurück. Ehrlich gesagt finde ich, jetzt bin ich einfach mal dran."',
          good: '„Seit der letzten Anpassung vor zwei Jahren habe ich die technische Leitung im Portalprojekt übernommen und zwei Kolleginnen eingearbeitet. Mein Gehalt bildet das noch nicht ab. Ich halte 73.500 Euro für angemessen."',
          note: 'Der Ärger ist verständlich, als Argument aber untauglich: Er zwingt die Führungskraft, sich zu rechtfertigen. Die zweite Fassung enthält dieselben zwei Jahre – als Belege statt als Vorwurf. Darauf kann sie eingehen, ohne ihr Gesicht zu verlieren.',
        },
        {
          kind: 'text',
          heading: 'Die Angst vor dem Nein, einmal durchgerechnet',
          body: 'Hinter dem Aufschieben steht fast immer die Angst vor dem Nein. Sie behandelt die Ablehnung wie eine Katastrophe mit Folgen für Ansehen und Zusammenarbeit. Es lohnt sich, die möglichen Ausgänge einmal nüchtern nebeneinanderzulegen.\n\nDas Risiko für die Beziehung liegt nicht im Fragen, sondern im Ton. Ein sachlich vorgetragenes Anliegen mit Belegen hinterlässt bei den meisten Führungskräften Respekt, auch wenn sie absagen müssen. Und ein Nein gilt einer Zahl zu einem Zeitpunkt, nicht dir als Person. Die Lektion „Abschluss, Follow-up-Mail & Umgang mit einem Nein" zeigt, wie du daraus ein „Noch nicht" mit Kriterien und Termin machst.',
        },
        {
          kind: 'table',
          headers: ['Ausgang', 'Was er bedeutet', 'Wo du danach stehst'],
          rows: [
            ['Zusage', 'Deine Zahl oder ein Wert in deinem Zielbereich.', 'Besser als vorher.'],
            [
              'Teilerfolg oder Alternativpaket',
              'Weniger als gefordert, dafür etwa Einmalzahlung, Weiterbildung oder ein fester Überprüfungstermin.',
              'Besser als vorher.',
            ],
            [
              '„Noch nicht" mit Kriterien',
              'Dieses Jahr geht es nicht. Ihr vereinbart, woran es hängt und wann ihr wieder sprecht.',
              'Du weißt, was du tun musst, und dein Wunsch ist bekannt.',
            ],
            [
              'Klares Nein ohne Perspektive',
              'Selten – und eine wichtige Auskunft über deine Aussichten in diesem Unternehmen.',
              'Du weißt, woran du bist, und kannst deinen Plan B prüfen.',
            ],
            [
              'Du fragst nicht',
              'Der einzige Weg mit sicherem Ausgang.',
              'Es bleibt, wie es ist, und du erfährst nichts.',
            ],
          ],
        },
        {
          kind: 'text',
          heading: 'Die Zahl gehört in den Mund, nicht nur auf den Zettel',
          body: 'Viele haben ihre Forderung nie laut ausgesprochen, bevor sie im Gespräch sitzen. Dann klingt „73.500 Euro" in den eigenen Ohren plötzlich riesig, die Stimme geht am Satzende nach oben, und aus einer Aussage wird eine Frage. Das liegt nicht an der Zahl, sondern daran, dass du über dein Gehalt sonst mit niemandem sprichst.\n\nDagegen hilft Gewöhnung. Sag den ganzen Satz zehnmal laut: „Ich halte ein Jahresgehalt von 73.500 Euro für angemessen." Erst allein, dann vor einer Person, der du vertraust, dann mit der Aufnahme im Trainingscenter. Beim ersten Mal klingt es fremd, beim zehnten wie eine Feststellung. Wie eine Aussage klingt, die die Stimme am Ende senkt, zeigt die Lektion „Tonfall & Stimmmelodie".\n\nÜbe die Stille gleich mit. Die Pause nach der Zahl ist deshalb so schwer auszuhalten, weil du sie deutest: „Sie findet das unverschämt." Das ist Gedankenlesen. Tatsächlich rechnet deine Führungskraft, oder sie überlegt, wie sie es eine Ebene höher begründet. Sag den Satz, atme aus, zähl innerlich bis fünf.',
        },
        {
          kind: 'example',
          title: 'Im Gespräch: Kerstin schweigt nach deiner Zahl',
          bad: 'Du denkst: „Das war zu viel, sie findet das unverschämt." Du sagst: „Also, 70.000 wären natürlich auch in Ordnung."',
          good: 'Du denkst: „Sie rechnet. Das ist jetzt ihr Teil." Du atmest aus, hältst den Blick und wartest, bis sie etwas sagt.',
          note: 'Das Verhalten kennst du aus der Lektion zur Durchführung. Hier geht es um den Gedanken davor: Wer die Stille als Urteil deutet, muss sie beenden. Wer sie als Rechenzeit deutet, kann sie aushalten. 3.500 Euro hängen an dieser einen Deutung.',
        },
        {
          kind: 'text',
          heading: 'Wenn ein Einwand dich trifft',
          body: 'Auch mit guter Haltung gibt es den Moment, in dem ein Satz sitzt. „Du weißt doch, wie angespannt die Lage ist." „Andere im Team warten schon länger." Du spürst einen Stich, und zwei Reflexe melden sich: zusammensacken („Schon gut, vergiss es") oder zurückschlagen („Dann weiß ich ja, was ich hier wert bin").\n\nBeide Reflexe behandeln den Einwand als Urteil über dich. Übersetze ihn im Kopf zurück: „Der Einwand gilt der Zahl, nicht mir." Dann verschaffst du dir Zeit mit einem neutralen Satz – „Lass mich das kurz sortieren" – und gehst in den Dreischritt aus der Lektion „Einwände der Führungskraft souverän beantworten": anerkennen, nachfragen, Lösung anbieten.\n\nDas Gefühl darf da sein. Enttäuschung und Ärger sind in einer Verhandlung über das eigene Gehalt normal. Nur entschieden wird in diesem Zustand nichts: Du nimmst im Ärger kein Angebot an, und du drohst nicht mit Kündigung. Wenn du merkst, dass du nicht mehr sachlich bist, bittest du um Bedenkzeit.',
        },
        {
          kind: 'flow',
          title: 'Wenn du merkst, dass du dich kleinmachst: vier Schritte',
          steps: [
            {
              label: 'Bemerken',
              text: 'Das Signal: Du setzt zu einer Entschuldigung an oder zu „es ginge auch weniger".',
            },
            {
              label: 'Stoppen',
              text: 'Ausatmen und den Satz nicht sagen. Stille ist erlaubt.',
            },
            {
              label: 'Übersetzen',
              text: 'Im Kopf: „Es geht um den Preis für eine Rolle, nicht um mich."',
            },
            {
              label: 'Zur Sache',
              text: 'Den vorbereiteten Satz sagen oder fragen: „Was steht dem im Weg?"',
            },
          ],
          caption:
            'Derselbe Ablauf gilt, wenn du in die Anklage rutschst. Das Signal ist dann ein Satz, der mit „Nach allem, was ich hier …" beginnt.',
        },
        {
          kind: 'example',
          title: 'Kerstin sagt: „Du weißt doch, wie angespannt die Lage gerade ist."',
          bad: '„Ja, natürlich, entschuldige. Dann vergiss es einfach, es war nur eine Frage."',
          good: '„Die Lage kenne ich, und ich will sie nicht kleinreden. Mein Anliegen bleibt: Meine Rolle hat sich verändert, mein Gehalt nicht. Was wäre unter diesen Bedingungen möglich – und was bräuchtest du dafür von mir?"',
          note: 'Die erste Antwort hört im Einwand ein Urteil und zieht das Anliegen zurück. Kerstin hatte nicht Nein gesagt, sondern eine Schwierigkeit benannt. Die zweite erkennt die Schwierigkeit an, bleibt beim Anliegen und macht aus dem Einwand eine gemeinsame Aufgabe.',
        },
        {
          kind: 'text',
          heading: 'Danach: Miss dich an dem, was in deiner Hand lag',
          body: 'Ob du am Ende 73.500 Euro bekommst, entscheidet nicht nur dein Auftritt. Es hängt auch am Budget, am Zeitpunkt, an HR und an der Ebene über deiner Führungskraft. Wer sich allein am Ergebnis misst, macht seine Zufriedenheit von Dingen abhängig, die er nicht steuert.\n\nIn deiner Hand liegen die Prozessziele: den Termin rechtzeitig angefragt, die Bilanz in zwei Minuten vorgetragen, die Zahl genannt, geschwiegen, beim Einwand nachgefragt, einen nächsten Schritt vereinbart. Hake diese Punkte nach dem Gespräch ab. Wenn du fünf von sechs erreicht hast, hast du gut verhandelt, unabhängig von der Antwort.\n\nUnd wenn es ein Nein war: Die Enttäuschung ist berechtigt, gib ihr einen Abend. Was nicht hilft, ist der stille Rückzug in den Dienst nach Vorschrift – die Anklage ohne Worte. Sie ändert nichts am Gehalt und nimmt dir die Grundlage für das nächste Gespräch. Entscheide lieber mit klarem Kopf: Kriterien und Termin vereinbaren oder den Plan B prüfen.',
        },
        {
          kind: 'example',
          title: 'Selbstgespräch am Abend nach einem „Noch nicht"',
          bad: '„Ich bin denen offenbar nichts wert. Dann mache ich ab jetzt eben nur noch das Nötigste."',
          good: '„Ich habe gefragt, meine Zahl genannt und nicht nachgegeben. Das Budget für dieses Jahr ist verteilt, im März sprechen wir mit zwei festen Kriterien wieder. Enttäuscht bin ich trotzdem, und das darf heute so sein."',
          note: 'Der erste Gedanke macht aus einer Budgetantwort ein Urteil über die Person und leitet daraus ein Verhalten ab, das dir selbst schadet. Der zweite trennt, was in deiner Hand lag, vom Ergebnis – und lässt die Enttäuschung zu, ohne aus ihr eine Entscheidung zu machen.',
        },
        {
          kind: 'text',
          heading: 'Typische Muster – und wie du sie bei dir findest',
          body: 'Die innere Haltung zeigt sich in Gewohnheiten, lange bevor das Gespräch beginnt. Prüfe ehrlich, welche davon du kennst.',
        },
        {
          kind: 'table',
          headers: ['Gewohnheit', 'Daran erkennst du sie', 'Gegenmittel'],
          rows: [
            [
              'Aufschieben mit guten Gründen',
              'Die Termin-Mail liegt seit Wochen im Entwurf, und jede Woche gibt es einen neuen Grund.',
              'Den Budgetzyklus entscheiden lassen: ein Datum festlegen und an diesem Tag senden.',
            ],
            [
              'Dankbarkeit als Bremse',
              'Deine Sätze beginnen mit „Ich bin ja wirklich dankbar, aber …".',
              'Dank und Anliegen trennen. Beides stimmt, und keines hebt das andere auf.',
            ],
            [
              'Die Zahl als Selbstaussage',
              'Deine Forderung fühlt sich unverschämt an, obwohl sie in deinen Marktdaten liegt.',
              'Der Kolleginnen-Test: Wäre die Zahl für sie mit deiner Rolle angemessen?',
            ],
            [
              'Kränkung beim Einwand',
              'Auf „kein Budget" wirst du still oder scharf.',
              '„Der Einwand gilt der Zahl, nicht mir." Dann nachfragen, was dahintersteckt.',
            ],
            [
              'Aufgestauter Ärger',
              'Du zählst im Kopf auf, was du alles geschluckt hast, und willst es „endlich einmal sagen".',
              'Vor dem Gespräch aufschreiben und weglegen. Ins Gespräch kommen nur Belege.',
            ],
            [
              'Stiller Rückzug',
              'Nach einem Nein arbeitest du wortlos nur noch das Nötigste.',
              'Kriterien und Termin vereinbaren, den Plan B prüfen und dann bewusst entscheiden.',
            ],
          ],
        },
        {
          kind: 'phrases',
          title: 'Sätze zum Mitnehmen',
          items: [
            {
              situation: 'Du zögerst, die Termin-Mail abzuschicken (Selbstgespräch)',
              phrase: 'Ein begründetes Anliegen ist ein normaler Vorgang. Ich schicke sie heute.',
            },
            {
              situation: 'Deine Zahl fühlt sich zu hoch an (Selbstgespräch)',
              phrase: 'Verhandelt wird der Preis für meine Rolle, nicht mein Wert als Mensch.',
            },
            {
              situation: 'Du bist dankbar und willst trotzdem fordern',
              phrase:
                'Ich arbeite gern hier. Und mein Gehalt soll zu meiner heutigen Rolle passen.',
            },
            {
              situation: 'Nach deiner Zahl entsteht Stille (Selbstgespräch)',
              phrase: 'Sie rechnet. Das ist jetzt ihr Teil. Ich warte.',
            },
            {
              situation: 'Ein Einwand trifft dich, und du brauchst einen Moment',
              phrase: 'Lass mich das kurz sortieren.',
            },
            {
              situation: 'Die Führungskraft verweist auf die angespannte Lage',
              phrase: 'Die Lage kenne ich. Was wäre unter diesen Bedingungen möglich?',
            },
            {
              situation: 'Du merkst, dass du nicht mehr sachlich bist',
              phrase:
                'Das möchte ich nicht aus dem Moment heraus beantworten. Ich melde mich morgen.',
            },
            {
              situation: 'Nach einem „Noch nicht" (Selbstgespräch)',
              phrase: 'Ich habe gefragt und meine Zahl vertreten. Das lag in meiner Hand.',
            },
          ],
        },
        {
          kind: 'keypoints',
          title: 'Das Wichtigste in Kürze',
          points: [
            'Was dich aufhält, sind selten fehlende Argumente, sondern gelernte Sätze über Geld: undankbar, unbescheiden, kein guter Zeitpunkt.',
            'Marktwert ist nicht Selbstwert. Verhandelt wird der Preis für eine Rolle – ein Nein macht dich nicht kleiner.',
            'Die Haltung der Mitte ist der Verhandlungspartner. Der Bittsteller macht sich klein, der Ankläger verlangt Wiedergutmachung, beide machen es persönlich.',
            'Rechne das Nein durch: In jedem Ausgang weißt du danach mehr. Nur wer nicht fragt, hat ein sicheres Ergebnis – es bleibt, wie es ist.',
            'Sprich deine Zahl vorher zehnmal laut aus, bis sie wie eine Feststellung klingt. Die Stille danach ist Rechenzeit, kein Urteil.',
            'Trifft dich ein Einwand: „Er gilt der Zahl, nicht mir." Zeit verschaffen, nachfragen, im Ärger nichts entscheiden.',
            'Miss dich an den Prozesszielen, die in deiner Hand lagen, nicht allein am Ergebnis.',
          ],
        },
      ],
      exercises: [
        {
          kind: 'quiz',
          id: 'salary-mindset-q1',
          question:
            'Deine Forderung von 73.500 Euro liegt mitten in den Marktdaten für deine Rolle. Trotzdem fühlt sie sich unverschämt an. Wie ordnet die Lektion das ein?',
          options: [
            {
              text: 'Du vermischst Marktwert und Selbstwert: Die Zahl beschreibt den Preis für eine Rolle, du hörst darin eine Aussage über dich.',
              correct: true,
              explanation:
                'Genau. Das Gefühl kommt aus gelernten Sätzen über Geld, nicht aus den Daten. Der Kolleginnen-Test hilft: Für jemand anderen mit derselben Rolle fändest du die Zahl angemessen.',
            },
            {
              text: 'Das Gefühl ist ein zuverlässiges Warnsignal – du solltest die Forderung senken.',
              correct: false,
              explanation:
                'Dann würdest du gegen dich selbst verhandeln, bevor das Gespräch begonnen hat. Die Zahl ist durch deine Recherche gedeckt, das Unbehagen nicht.',
            },
            {
              text: 'Die Marktdaten sind vermutlich zu hoch angesetzt.',
              correct: false,
              explanation:
                'Dafür gibt es keinen Hinweis. Die Daten stammen aus deiner Vorbereitung mit mehreren Quellen. Infrage steht nicht die Recherche, sondern deine Deutung der Zahl.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'salary-mindset-q2',
          question:
            'Eine Kollegin entschuldigt sich im Gehaltsgespräch für ihr Anliegen, nennt „vielleicht drei bis zehn Prozent" und bekommt drei. Danach sagt sie: „Siehst du, mehr war nicht drin." Was stimmt daran nicht?',
          options: [
            {
              text: 'Das Ergebnis ist durch ihr eigenes Verhalten entstanden. Die Führungskraft hat nur angenommen, was sie selbst angeboten hat.',
              correct: true,
              explanation:
                'Richtig. Das ist der Kreislauf: Der Gedanke „Das steht mir nicht zu" führt zu einem Verhalten, dessen Ergebnis wie ein Beweis für den Gedanken aussieht. Ob mehr möglich gewesen wäre, hat sie nie geprüft.',
            },
            {
              text: 'Nichts – drei Prozent zeigen, wo die Grenze des Unternehmens liegt.',
              correct: false,
              explanation:
                'Drei Prozent waren der untere Wert ihrer eigenen Spanne. Über die Grenze des Unternehmens sagt das nichts aus.',
            },
            {
              text: 'Sie hätte mit Kündigung drohen müssen, um mehr zu bekommen.',
              correct: false,
              explanation:
                'Das wäre der Wechsel vom Bittsteller zum Ankläger. Gefehlt hat keine Drohung, sondern eine klare Zahl mit Begründung und die Bereitschaft, die Pause auszuhalten.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'salary-mindset-q3',
          question: 'Welcher Satz entspricht der Haltung des Verhandlungspartners?',
          options: [
            {
              text: '„Meine Rolle hat sich seit der letzten Anpassung deutlich erweitert. Auf dieser Basis halte ich 73.500 Euro für angemessen."',
              correct: true,
              explanation:
                'Ein Anliegen mit Begründung und Zahl, ohne Entschuldigung und ohne Vorwurf. Darauf kann die Führungskraft sachlich antworten.',
            },
            {
              text: '„Ich weiß, es ist ein schlechter Zeitpunkt, und ich will wirklich nicht unverschämt sein, aber vielleicht ginge irgendwann ein bisschen mehr?"',
              correct: false,
              explanation:
                'Das ist der Bittsteller: Entschuldigung, keine Zahl, kein Zeitpunkt. Die Gründe für eine Absage liefert der Satz gleich mit.',
            },
            {
              text: '„Nach allem, was ich hier in zwei Jahren weggetragen habe, bin ich jetzt einfach mal dran."',
              correct: false,
              explanation:
                'Das ist der Ankläger: Die Forderung wird zum Ausgleich für erlittene Mühen. Die Führungskraft muss sich verteidigen, statt eine Lösung zu suchen.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'salary-mindset-q4',
          question:
            'Du überlegst, ob du das Gespräch aus Angst vor einem Nein lieber lässt. Was ergibt die nüchterne Betrachtung der möglichen Ausgänge?',
          options: [
            {
              text: 'Nicht zu fragen ist der einzige Weg mit sicherem Ausgang: Es bleibt, wie es ist, und du erfährst nichts über deine Aussichten.',
              correct: true,
              explanation:
                'Genau. Selbst ein klares Nein liefert dir eine Auskunft, mit der du entscheiden kannst. Zusage, Teilerfolg und „Noch nicht" bringen dich ohnehin weiter.',
            },
            {
              text: 'Ein Nein beschädigt die Beziehung zur Führungskraft dauerhaft, deshalb ist Schweigen sicherer.',
              correct: false,
              explanation:
                'Das Risiko für die Beziehung liegt im Ton, nicht im Fragen. Ein sachliches Anliegen mit Belegen gehört zum normalen Geschäft einer Führungskraft.',
            },
            {
              text: 'Wer gut genug vorbereitet ist, bekommt immer eine Zusage.',
              correct: false,
              explanation:
                'Das Ergebnis hängt auch an Budget, Zeitpunkt und der nächsten Ebene. Deshalb misst du dich an den Prozesszielen, die in deiner Hand liegen.',
            },
          ],
        },
        {
          kind: 'scenario',
          id: 'salary-mindset-s1',
          situation:
            'Du sitzt im Termin, den du vor zwei Wochen angefragt hast. Als du das Thema Gehalt nennst, seufzt deine Teamleiterin: „Ach, jetzt kommst du auch noch damit. Ich habe diese Woche wirklich schon genug auf dem Tisch." Du spürst, wie du rot wirst.',
          choices: [
            {
              text: '„Ich sehe, dass bei dir gerade viel zusammenkommt. Das Thema ist mir wichtig, deshalb habe ich einen eigenen Termin dafür angefragt. Darf ich dir in zwei Minuten zeigen, worum es geht?"',
              quality: 'best',
              feedback:
                'Du nimmst ihre Belastung wahr, ohne dein Anliegen zurückzuziehen. Der Seufzer galt ihrer Woche, nicht dir. Mit „zwei Minuten" machst du den Einstieg klein und bleibst Verhandlungspartner.',
            },
            {
              text: '„Wenn heute nicht passt: Sollen wir den Termin auf Donnerstag verschieben? Dann haben wir beide den Kopf frei."',
              quality: 'ok',
              feedback:
                'Ein konkreter neuer Termin ist kein Rückzug, und dein Anliegen bleibt auf dem Tisch. Aber du gibst einen Termin her, den du rechtzeitig angefragt hast – und es gibt keine Woche, in der eine Führungskraft nichts auf dem Tisch hat.',
            },
            {
              text: '„Oh, entschuldige, das wusste ich nicht. Dann vergiss es, so dringend ist es wirklich nicht."',
              quality: 'bad',
              feedback:
                'Du hörst im Seufzer ein Urteil über dein Anliegen und ziehst es zurück. Damit bestätigst du ihr, dass es nicht wichtig war – und das Budget wird ohne deine Zahl verteilt.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'salary-mindset-f1',
          task: 'Prüfe drei Gedanken. Schreibe zu jedem auf, was er übersieht, und formuliere einen nüchternen Satz, den du dir stattdessen sagen kannst.\n\n1. „Die anderen im Team fragen auch nicht. Wer bin ich, eine Extrawurst zu verlangen?"\n2. „Wenn sie Nein sagt, weiß ich, dass ich hier nichts wert bin."\n3. „Nach allem, was ich hier geschluckt habe, sind die mir das einfach schuldig."',
          placeholder:
            '1. Übersieht: …\n   Stattdessen: „…"\n2. Übersieht: …\n   Stattdessen: „…"\n3. Übersieht: …\n   Stattdessen: „…"',
          sampleSolution:
            '1. Übersieht: Ob andere fragen, weiß ich nicht – Gehaltsgespräche finden unter vier Augen statt. Und mein Anliegen stützt sich auf meine Rolle, nicht auf einen Vergleich.\n   Stattdessen: „Ich frage für meine Rolle und mit meinen Belegen. Was andere tun, ist ihre Sache."\n2. Übersieht: Ein Nein gilt einer Zahl zu einem Zeitpunkt. Es hängt an Budget und Zyklus, nicht an meinem Wert als Mensch.\n   Stattdessen: „Wenn sie Nein sagt, frage ich, woran es hängt und wann wir wieder sprechen."\n3. Übersieht: Ein Gehalt ist kein Ausgleich für Mühen. Mit einem Vorwurf zwinge ich sie in die Verteidigung.\n   Stattdessen: „Ich habe in zwei Jahren die technische Leitung übernommen. Das ist mein Beleg – den Ärger lasse ich draußen."',
          checklist: [
            'Ich habe zu jedem Gedanken benannt, was er übersieht.',
            'Meine neuen Sätze enthalten Tatsachen oder einen nächsten Schritt, keine Jubel-Parolen.',
            'Beim zweiten Gedanken trenne ich die Antwort auf die Zahl von meinem Wert als Person.',
            'Beim dritten Gedanken wird aus dem Vorwurf ein Beleg.',
          ],
        },
        {
          kind: 'scenario',
          id: 'salary-mindset-s2',
          situation:
            'Du arbeitest seit vierzehn Monaten als Consultant im selben Kundenprojekt. Vor drei Monaten hat dein Arbeitgeber deinen Tagessatz beim Kunden um fünfzehn Prozent erhöht, weil der Kunde ausdrücklich dich für die nächste Phase wollte. Dein Gehalt ist gleich geblieben. Im Gehaltsgespräch sagt dein Bereichsleiter: „Der Tagessatz hat mit deinem Gehalt nichts zu tun, das sind zwei verschiedene Töpfe." Du spürst Ärger aufsteigen.',
          choices: [
            {
              text: '„Dass es zwei Töpfe sind, verstehe ich. Der höhere Tagessatz zeigt aber, was meine Arbeit dem Kunden wert ist – er ist einer meiner drei Belege. Auf dieser Basis halte ich 73.500 Euro für angemessen. Was steht dem aus deiner Sicht im Weg?"',
              quality: 'best',
              feedback:
                'Du erkennst seinen Punkt an, ohne deinen Beleg aufzugeben, bleibst bei deiner Zahl und fragst nach. Den Ärger hast du bemerkt und nicht sprechen lassen. So bleibt das Gespräch bei der Sache: beim Preis für deine Rolle.',
            },
            {
              text: 'Du lässt den Tagessatz fallen und trägst deine beiden anderen Belege vor. Die Zahl nennst du erst einmal nicht, um die Stimmung nicht weiter zu belasten.',
              quality: 'ok',
              feedback:
                'Du bleibst sachlich und im Gespräch. Aber du gibst deinen stärksten Beleg nach einem einzigen Satz auf und hältst deine Zahl zurück, weil dir der Moment unangenehm ist. Das ist ein Schritt in Richtung Bittsteller.',
            },
            {
              text: '„Ihr verdient also seit drei Monaten fünfzehn Prozent mehr an mir, und ich sehe davon nichts? Dann weiß ich ja, woran ich bin. Der Kunde hätte mich übrigens auch gern direkt."',
              quality: 'bad',
              feedback:
                'Der Ärger ist nachvollziehbar – und er hat gerade das Gespräch übernommen. Mit Vorwurf und angedeuteter Drohung zwingst du den Bereichsleiter in die Verteidigung. Selbst wenn er Spielraum hätte, kann er jetzt kaum nachgeben, ohne erpressbar zu wirken.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'salary-mindset-f2',
          task: 'Transfer auf deinen Alltag: Bereite deine eigene Haltung für das nächste Gehaltsgespräch vor. Schreibe den Gedanken auf, der dich am stärksten bremst, und prüfe ihn. Lege fest, wie du deine Zahl übst, woran du merkst, dass du in die Bittsteller- oder die Ankläger-Haltung rutschst, und an welchen Prozesszielen du dich nach dem Gespräch misst.',
          placeholder:
            'Der Gedanke, der mich am stärksten bremst: „…"\nWas er übersieht: …\nMein nüchterner Satz: „…"\nMein Satz mit der Zahl: „…"\nWie und wann ich ihn laut übe: …\nMein Warnsignal für Bittsteller oder Ankläger: …\nMeine Prozessziele für das Gespräch: …\nWas ich nach einem Nein tue: …',
          sampleSolution:
            'Für deine eigene Situation gibt es keine einzig richtige Lösung. So kann eine vollständige Vorbereitung aussehen:\n\nDer Gedanke, der mich am stärksten bremst: „Wenn ich frage, hält mein Chef mich für undankbar – er hat mich damals eingestellt."\nWas er übersieht: Er hat mich für eine Junior-Rolle eingestellt. Heute leite ich ein Teilprojekt. Dass ich gern für ihn arbeite, ändert daran nichts.\nMein nüchterner Satz: „Ich bin ihm dankbar, und meine Rolle ist eine andere als vor drei Jahren. Beides stimmt."\nMein Satz mit der Zahl: „Auf dieser Basis halte ich ein Jahresgehalt von 71.000 Euro brutto für angemessen."\nWie und wann ich ihn laut übe: Zehnmal am Sonntagabend, einmal vor meiner Partnerin, einmal mit Aufnahme im Trainingscenter.\nMein Warnsignal für Bittsteller oder Ankläger: Bittsteller – ich beginne einen Satz mit „Ich will ja nicht unverschämt sein".\nMeine Prozessziele für das Gespräch: Bilanz in zwei Minuten, die Zahl ohne Spanne, danach bis fünf zählen, bei einem Einwand erst nachfragen, einen nächsten Schritt mit Datum vereinbaren.\nWas ich nach einem Nein tue: Fragen, woran es hängt, einen Termin in sechs Monaten vereinbaren, am Abend enttäuscht sein dürfen und am nächsten Tag meinen Plan B ansehen.',
          checklist: [
            'Mein Gedanke steht wörtlich da, und ich habe benannt, was er übersieht.',
            'Mein nüchterner Satz trennt Dankbarkeit oder Selbstwert vom Preis für meine Rolle.',
            'Mein Satz mit der Zahl enthält eine konkrete Zahl ohne Spanne und ohne Weichmacher.',
            'Ich habe festgelegt, wie oft und vor wem ich den Satz laut übe.',
            'Ich kenne mein persönliches Warnsignal.',
            'Meine Prozessziele liegen vollständig in meiner Hand.',
          ],
        },
      ],
    },
    {
      id: 'salary-conversation',
      title: 'Durchführung: das Gespräch in fünf Phasen',
      theory: [
        {
          kind: 'text',
          heading: 'Die Zahl ist raus, und du redest weiter',
          body: 'Dein Termin mit Teamleiterin Miriam, 45 Minuten. Die ersten zwanzig erzählst du der Reihe nach vom Projektjahr beim Kunden, Sprint für Sprint. Dann nennst du endlich die Zahl: 73.500 Euro. Miriam schaut auf ihren Block und schweigt. Nach drei Sekunden hältst du es nicht mehr aus: „Also, 70.000 wären auch in Ordnung. Oder wir schauen einfach, was geht."\n\nMiriam hatte noch kein Wort gesagt, und du hast 3.500 Euro hergegeben. Deine Vorbereitung war gut. Gefehlt hat der Ablauf: eine kurze Bilanz, eine Zahl, eine Pause.',
        },
        {
          kind: 'text',
          body: 'Du hast den Termin, du hast deine Zahlen – jetzt kommt das Gespräch selbst. Die gute Nachricht: Ein Gehaltsgespräch folgt einer klaren Dramaturgie. Wer sie kennt, muss nicht improvisieren und behält auch dann die Orientierung, wenn die Führungskraft zögert oder Einwände bringt.\n\nDas Gespräch hat fünf Phasen: Einstieg, Leistungsbilanz, Forderung, Verhandlung und Abschluss. Plane für ein 45-Minuten-Gespräch grob: fünf Minuten Einstieg, zehn Minuten Bilanz, die Forderung in einem Satz – und dann den Großteil der Zeit für das Gespräch darüber.',
        },
        {
          kind: 'flow',
          title: 'Das Gehaltsgespräch in fünf Phasen',
          steps: [
            { label: 'Einstieg', text: 'Danken, Ziel nennen, keine Entschuldigung.' },
            {
              label: 'Leistungsbilanz',
              text: 'Drei Belege nach SEAT, dann die Sicht der Führungskraft einholen.',
            },
            { label: 'Forderung', text: 'Eine Zahl mit Begründung. Danach schweigen.' },
            {
              label: 'Verhandlung',
              text: 'Nachfragen, Optionen entwickeln, nichts ohne Gegenleistung hergeben.',
            },
            { label: 'Abschluss', text: 'Ergebnis und nächste Schritte zusammenfassen.' },
          ],
          caption:
            'Bilanz und Forderung sind kurz. Die meiste Zeit gehört dem Gespräch über die Zahl.',
        },
        {
          kind: 'text',
          heading: 'Phase 1 und 2: Einstieg und Leistungsbilanz',
          body: 'Der Einstieg ist kurz: Dank für den Termin, Ziel des Gesprächs nennen. Kein langer Smalltalk, keine Entschuldigung („Ich weiß, das Thema ist unangenehm …"). Wer sich für sein Anliegen entschuldigt, signalisiert, dass er es selbst nicht für berechtigt hält.\n\nDann folgt deine Leistungsbilanz – der wichtigste Teil, denn sie begründet alles, was danach kommt. Präsentiere drei Belege, nicht zehn: kurz, konkret, mit Ergebnis. Schließe mit einem Ausblick: Was wirst du künftig übernehmen? Sprich in Ich-Form und ohne Weichmacher. Nicht „Ich glaube, ich habe vielleicht ganz gut beigetragen", sondern „Ich habe die Testautomatisierung aufgesetzt – seitdem sind die Fehler nach Go-live um 40 Prozent gesunken."\n\nWichtig: Die Bilanz ist kein Monolog. Hol dir zwischendurch die Sicht deiner Führungskraft: „Wie hast du das Projekt erlebt?" Jede Zustimmung an dieser Stelle macht die spätere Forderung leichter – sie baut auf gemeinsam festgestellten Fakten auf.',
        },
        {
          kind: 'text',
          heading: 'Richards Regeln – übertragen auf die Leistungsbilanz im Gespräch',
          body: 'Gliedere deine Bilanz nach SEAT, so wie du sie in der Vorbereitung aufgeschrieben hast. Die Regeln, die Richard McMunn für die Selbstvorstellung im Vorstellungsgespräch mitgibt, passen fast unverändert auch hierher:\n\n1. Maßschneidern statt Standardtext: Richte Skills und Achievements an dem aus, was deiner Führungskraft und der Abteilung gerade wichtig ist – Teamziele, aktuelle Projekte, Engpässe. Ein Erfolg, der ihr Problem löst, wiegt schwerer als drei, die sie nicht interessieren.\n2. Kurz bleiben: Die Bilanz dauert rund zwei Minuten. Danach gibst du den Ball zurück („Wie hast du das erlebt?").\n3. Keine Stellenbeschreibung vortragen: „Ich kümmere mich ja um die Entwicklung, die Tickets und die Abstimmung" beschreibt deinen Job, nicht deinen Mehrwert. Und unbelegte Adjektive wie „zuverlässig" oder „engagiert" bringen – wie im Vorstellungsgespräch – keine Punkte.\n4. Keine Firmengeschichte: „Als ich vor sechs Jahren angefangen habe …" versteckt die relevanten Punkte in der Chronologie. Es zählt der Zeitraum seit der letzten Gehaltsanpassung.\n5. Privates bleibt draußen: Miete, Hausbau, Familie sind kein Teil der Bilanz.\n6. Mit dem Nutzen enden: Der T-Satz sagt, was das Unternehmen künftig von dir hat – und leitet direkt zu deiner Forderung über.\n7. Laut üben: Sprich Bilanz und Forderung mehrmals laut, am besten mit der Aufnahme-Funktion im Trainingscenter. Was du nie laut gesagt hast, klingt im Gespräch holprig – und gerade bei der Zahl hört man jedes Zögern.\n\nDazu kommt ein Grundsatz, den McMunn in seinem Tutorial zur Gehaltsfrage betont: Eine Gehaltsverhandlung muss für beide Seiten ein Gewinn sein – der Arbeitgeber rechnet genauso wie du. Übertragen heißt das: Stell deine Forderung nicht als Ausgleich für erlittene Mühen dar, sondern als Gegenwert für das, was das Unternehmen bekommt und künftig bekommen wird.',
        },
        {
          kind: 'text',
          heading: 'Phase 3: Die Forderung – konkret, begründet, und dann schweigen',
          body: 'Jetzt nennst du deine Forderung. Drei Regeln dafür. Erstens: eine konkrete Zahl, als Bruttojahresgehalt. Nicht „etwas mehr", nicht „zehn bis fünfzehn Prozent". Wer eine Spanne nennt, hört von der Gegenseite fast immer nur den unteren Wert. Eine Zahl wie 73.500 statt 75.000 Euro wirkt zudem durchdacht; Verhandlungsstudien deuten darauf hin, dass präzise Anker zu kleineren Gegenangeboten führen als runde.\n\nZweitens: Die Begründung kommt mit. Ein Satz verknüpft deine Zahl mit Leistung und Markt: „Auf Basis meiner neuen Aufgaben und der Marktdaten für vergleichbare Rollen halte ich 73.500 Euro für angemessen."\n\nDrittens – und das ist das Schwierigste: Nach der Zahl schweigst du. Die Pause fühlt sich lang an, ist aber ganz normal: Deine Führungskraft denkt nach. Wer jetzt weiterredet, verhandelt gegen sich selbst („… also, es könnten auch 70.000 sein, wenn das zu viel ist …") und gibt Spielraum her, ohne dass die Gegenseite überhaupt etwas gesagt hat. Atme, halte Blickkontakt, warte.',
        },
        {
          kind: 'spectrum',
          title: 'Wie konkret du deine Forderung nennst',
          lowPole: 'vage',
          highPole: 'konkret',
          zones: [
            {
              label: '„Etwas mehr"',
              text: 'Ohne eigene Zahl wird das erste Angebot der Führungskraft zum Maßstab.',
            },
            {
              label: 'Eine Spanne',
              text: '„Zehn bis fünfzehn Prozent": Die Gegenseite hört fast immer nur den unteren Wert.',
            },
            {
              label: 'Eine Zahl mit Begründung',
              text: '„73.500 Euro brutto im Jahr", verknüpft mit Leistung und Markt. Dann Pause.',
              highlight: true,
            },
          ],
          caption:
            'Je weiter links du bleibst, desto mehr Spielraum gibst du her, bevor die Führungskraft etwas gesagt hat.',
        },
        {
          kind: 'text',
          heading: 'Phase 4 und 5: Verhandeln und Abschluss',
          body: 'Selten kommt sofort ein Ja. Meist folgt eine Frage, ein Einwand oder ein Gegenangebot. Jetzt gilt: Nicht sofort nachgeben, sondern nachfragen. „Wie kommst du auf diese Zahl?" „Was genau steht dem im Weg?" Zugeständnisse machst du nur gegen eine Gegenleistung – nie, weil die Pause unangenehm wird. Und wenn das Grundgehalt klar gedeckelt ist, bringst du dein Alternativpaket ins Spiel.\n\nKein Ergebnis im ersten Gespräch ist kein Scheitern. Oft muss die Führungskraft Rücksprache mit HR oder der nächsten Ebene halten. Dann ist dein Ziel ein verbindlicher nächster Schritt: Wer klärt was bis wann?\n\nZum Abschluss fasst du das Ergebnis zusammen: „Lass mich kurz festhalten, was wir vereinbart haben …" So stellst du sicher, dass ihr beide dasselbe verstanden habt. Bedank dich – unabhängig vom Ergebnis. Die Beziehung zu deiner Führungskraft ist mehr wert als jede einzelne Gehaltsrunde.',
        },
        {
          kind: 'table',
          headers: ['Phase', 'Ziel', 'Typische Formulierung'],
          rows: [
            [
              '1 Einstieg',
              'Rahmen setzen, Ziel nennen',
              '„Danke, dass du dir Zeit nimmst. Ich möchte heute mit dir über meine Entwicklung im letzten Jahr und mein Gehalt sprechen."',
            ],
            [
              '2 Leistungsbilanz',
              'Wert belegen nach SEAT (McMunn), Zustimmung sammeln',
              '„Seit unserem letzten Gehaltsgespräch hat sich einiges verändert: … Wie hast du das erlebt?"',
            ],
            [
              '3 Forderung',
              'Konkrete Zahl mit Begründung – dann Pause',
              '„Auf dieser Basis halte ich ein Jahresgehalt von 73.500 Euro brutto für angemessen."',
            ],
            [
              '4 Verhandlung',
              'Einwände verstehen, Optionen entwickeln',
              '„Was genau steht dem im Weg?" – „Welcher Teil davon wäre denkbar?"',
            ],
            [
              '5 Abschluss',
              'Ergebnis und nächste Schritte festhalten',
              '„Lass mich kurz zusammenfassen: … Ich schicke dir das heute noch per Mail."',
            ],
          ],
        },
        {
          kind: 'text',
          heading: 'Typische Fehler im Gespräch und woran du sie bemerkst',
          body: 'Eine gute Vorbereitung schützt nicht vor Fehlern im Ablauf. Die folgenden fünf passieren im Gespräch selbst, und in dem Moment bemerkst du sie oft nicht. Deshalb lohnt es sich, die Anzeichen vorher zu kennen.',
        },
        {
          kind: 'table',
          headers: ['Typischer Fehler', 'Woran du ihn erkennst', 'Gegenmittel'],
          rows: [
            [
              'Sich für das Anliegen entschuldigen',
              'Dein erster Satz beginnt mit „Ich weiß, das ist unangenehm" oder „Es tut mir leid, dass"',
              'Dank, Ziel des Gesprächs, fertig. Den Einstiegssatz vorher laut üben.',
            ],
            [
              'Die Bilanz als Chronik erzählen',
              'Du bist nach fünf Minuten noch beim ersten Quartal und hast keine Rückfrage gestellt',
              'Drei Belege nach SEAT in rund zwei Minuten, dann: „Wie hast du das erlebt?"',
            ],
            [
              'Eine Spanne statt einer Zahl nennen',
              'Du hörst dich „so zwischen … und …" oder „etwas mehr" sagen',
              'Eine Zahl als Bruttojahresgehalt, mit einem Satz Begründung.',
            ],
            [
              'Nach der Zahl weiterreden',
              'Die Pause wird dir unangenehm, und du setzt zu einem Satz mit „also" oder „oder" an',
              'Ausatmen, Blickkontakt halten und warten, bis die Führungskraft etwas sagt.',
            ],
            [
              'Ohne Gegenleistung nachgeben',
              'Du senkst deine Zahl, bevor ein Gegenangebot auf dem Tisch liegt',
              'Erst nachfragen: „Was genau steht dem im Weg?" Zugeständnisse nur im Tausch.',
            ],
          ],
        },
        {
          kind: 'example',
          title: 'Der Einstieg ins Gespräch',
          bad: '„Ähm, also, erstmal sorry, dass ich dich mit dem Thema behellige, ich weiß ja, dass gerade viel los ist und das Budget knapp ist … Ich wollte nur mal fragen, ob man beim Gehalt vielleicht irgendwann was machen könnte?"',
          good: '„Danke, dass du dir die Zeit nimmst. Ich möchte heute mit dir über meine Entwicklung im letzten Jahr sprechen – und darüber, wie sich das in meinem Gehalt widerspiegeln kann. Ich würde dir kurz zeigen, was sich bei mir verändert hat, und dann meinen Vorschlag machen."',
          note: 'Die Entschuldigung liefert die Gründe für eine Absage gleich mit: viel los, Budget knapp, „irgendwann". Der zweite Einstieg nennt Thema und Ablauf in drei Sätzen und behandelt das Anliegen als normalen Gesprächspunkt.',
        },
        {
          kind: 'example',
          title: 'Die Leistungsbilanz im Gespräch – SEAT statt Stellenbeschreibung',
          bad: '„Also, du weißt ja, was ich hier so mache – Entwicklung, Tickets, Abstimmung mit dem Fachbereich, das Übliche halt. Ich bin jetzt seit sechs Jahren dabei, war immer zuverlässig und habe auch oft länger gemacht. Und ehrlich gesagt sind bei uns zu Hause die Kosten gerade ziemlich gestiegen. Ja … deshalb dachte ich, ich frag mal."',
          good: '„Seit unserem letzten Gehaltsgespräch hat sich meine Rolle deutlich verändert. [S] Ich moderiere inzwischen die Anforderungs-Workshops mit den Fachbereichen und habe mich in die SAP-Integration eingearbeitet. [E] Seit März habe ich die technische Leitung im Portalprojekt, dazu die Einarbeitung der beiden neuen Kolleginnen, und ich habe die Advanced-Zertifizierung abgelegt. [A] Das Portal ging pünktlich live, und seit ich die Workshops leite, gibt es rund ein Drittel weniger Nachbesserungen nach der Abnahme. [T] Ich übernehme Verantwortung, bevor sie verteilt wird – für das Folgeprojekt heißt das, die technische Leitung ist schon eingearbeitet. Wie hast du das letzte Jahr erlebt?"',
          note: 'Die erste Fassung bricht vier Regeln auf einmal: Stellenbeschreibung, Firmengeschichte, unbelegtes Adjektiv, Privates. Die zweite bringt nur, was seit dem letzten Gehaltsgespräch dazugekommen ist, endet mit dem Nutzen und gibt mit einer Frage den Ball zurück. Die Buchstaben in Klammern dienen nur der Orientierung, gesprochen werden sie nicht.',
        },
        {
          kind: 'example',
          title: 'Die Forderung nennen',
          bad: '„Ich dachte so an irgendwas zwischen fünf und fünfzehn Prozent … also, wenn das überhaupt drin ist. Wenn nicht, ist es auch okay, ich will da jetzt keinen Stress machen. Vielleicht ginge ja auch weniger?"',
          good: '„Mit der technischen Leitung im Portalprojekt und der Einarbeitung der neuen Kolleginnen hat sich meine Rolle deutlich erweitert. Vergleichbare Positionen liegen am Markt zwischen 68.000 und 76.000 Euro. Auf dieser Basis halte ich ein Jahresgehalt von 73.500 Euro brutto für angemessen."\n(Pause. Blickkontakt. Warten.)',
          note: 'Spanne, Weichmacher und das vorweggenommene „ist auch okay" nennen der Führungskraft die Untergrenze gleich mit. Die zweite Fassung verbindet Rolle, Markt und eine Zahl. Danach kommt die Pause, in der die Führungskraft als Erste reagiert.',
        },
        {
          kind: 'phrases',
          title: 'Sätze zum Mitnehmen',
          items: [
            {
              situation: 'Der Smalltalk zieht sich, und die Zeit läuft',
              phrase: 'Ich würde gern zu meinem Thema kommen, damit wir genug Zeit dafür haben.',
            },
            {
              situation: 'Nach deiner Bilanz: den Ball zurückgeben',
              phrase: 'Deckt sich das mit deinem Eindruck?',
            },
            {
              situation: 'Die Führungskraft fragt nach einer Spanne',
              phrase: 'Ich habe mich bewusst auf eine Zahl festgelegt: 73.500 Euro brutto im Jahr.',
            },
            {
              situation: 'Es kommt ein Gegenangebot',
              phrase: 'Danke für das Angebot. Wie kommst du auf diese Zahl?',
            },
            {
              situation: 'Du bewegst dich, aber nur gegen eine Gegenleistung',
              phrase:
                'Bei der Zahl kann ich mich bewegen, wenn wir dafür einen festen Überprüfungstermin in sechs Monaten vereinbaren.',
            },
            {
              situation: 'Die Führungskraft braucht Bedenkzeit',
              phrase:
                'Einverstanden. Bis wann hast du eine Rückmeldung, und wann setzen wir uns wieder zusammen?',
            },
            {
              situation: 'Du brauchst selbst Bedenkzeit für ein Angebot',
              phrase:
                'Das möchte ich nicht aus dem Stand entscheiden. Ich melde mich bis Freitag bei dir.',
            },
          ],
        },
        {
          kind: 'keypoints',
          title: 'Das Wichtigste in Kürze',
          points: [
            'Fünf Phasen: Einstieg, Leistungsbilanz, Forderung, Verhandlung, Abschluss.',
            'Kein Entschuldigen für das Anliegen – Gehalt ist ein normales Thema.',
            'Drei starke Belege statt zehn schwacher; zwischendurch die Sicht der Führungskraft einholen.',
            'Bilanz nach SEAT und Richards Regeln: maßgeschneidert, rund zwei Minuten, keine Stellenbeschreibung, mit dem Nutzen enden – und vorher laut üben.',
            'Win-win nach McMunn: Die Forderung ist Gegenwert für das, was das Unternehmen bekommt – kein Ausgleich für Mühen.',
            'Eine konkrete, begründete Zahl als Bruttojahresgehalt – keine Spanne. Danach schweigen.',
            'Zugeständnisse nur gegen Gegenleistung; zum Schluss Ergebnis und nächste Schritte zusammenfassen.',
          ],
        },
      ],
      exercises: [
        {
          kind: 'quiz',
          id: 'salary-conversation-q1',
          question:
            'Warum solltest du im Gehaltsgespräch keine Spanne wie „zwischen 68.000 und 75.000 Euro" nennen?',
          options: [
            {
              text: 'Weil die Gegenseite fast immer den unteren Wert hört – die Spanne verschenkt Verhandlungsspielraum, bevor überhaupt verhandelt wurde.',
              correct: true,
              explanation:
                'Richtig. Mit einer Spanne nennst du deine Untergrenze gleich mit. Eine konkrete, begründete Zahl setzt einen klaren Anker – den Spielraum nach unten behältst du für dich.',
            },
            {
              text: 'Weil Spannen in Gehaltsgesprächen unhöflich wirken.',
              correct: false,
              explanation:
                'Mit Höflichkeit hat das nichts zu tun. Das Problem ist taktisch: Die Gegenseite orientiert sich am unteren Ende, und du hast dein Zugeständnis schon gemacht.',
            },
            {
              text: 'Es ist kein Problem – eine Spanne zeigt Flexibilität und wird daher meist am oberen Ende erfüllt.',
              correct: false,
              explanation:
                'Leider ist eher das Gegenteil der Fall: Wer zahlen soll, hört den günstigsten Wert. Flexibilität zeigst du besser später im Gespräch – gezielt und gegen Gegenleistung.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'salary-conversation-q2',
          question:
            'Du hast deine Forderung genannt, und deine Führungskraft schweigt. Was tust du?',
          options: [
            {
              text: 'Du hältst die Pause aus – ruhig, mit Blickkontakt – und lässt sie nachdenken und als Erste reagieren.',
              correct: true,
              explanation:
                'Genau. Schweigen nach der Forderung ist normal: Deine Führungskraft denkt nach. Wer die Pause füllt, relativiert meist die eigene Zahl und verhandelt gegen sich selbst.',
            },
            {
              text: 'Du schiebst schnell nach, dass es auch etwas weniger sein darf, damit keine unangenehme Stimmung entsteht.',
              correct: false,
              explanation:
                'Damit machst du ein Zugeständnis, ohne dass die Gegenseite etwas gefordert hat – das nennt man „gegen sich selbst verhandeln". Die Stimmung ist nicht unangenehm, sie ist nur still.',
            },
            {
              text: 'Du wiederholst deine Argumente noch einmal ausführlich, um die Stille zu überbrücken.',
              correct: false,
              explanation:
                'Wiederholungen wirken unsicher, so als müsstest du dich rechtfertigen. Deine Argumente waren gut – gib ihnen Zeit, zu wirken.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'salary-conversation-q3',
          question:
            'Warum ist es klug, während der Leistungsbilanz die Sicht der Führungskraft einzuholen („Wie hast du das Projekt erlebt?")?',
          options: [
            {
              text: 'Weil jede Zustimmung zu deinen Beiträgen eine gemeinsame Faktenbasis schafft, auf der die spätere Forderung schlüssig aufbaut.',
              correct: true,
              explanation:
                'Richtig. Hat die Führungskraft eben selbst gesagt, dass das Projekt ohne dich nicht pünktlich live gegangen wäre, ist es für sie viel schwerer, deine Forderung danach als unbegründet abzutun.',
            },
            {
              text: 'Weil man so die Gesprächszeit verlängert und die Forderung möglichst weit nach hinten schiebt.',
              correct: false,
              explanation:
                'Es geht nicht um Zeitgewinn. Die Frage dient dem Dialog: Sie macht aus deinem Monolog ein gemeinsames Feststellen deiner Leistung.',
            },
            {
              text: 'Weil die Führungskraft ohnehin besser einschätzen kann, was du geleistet hast, als du selbst.',
              correct: false,
              explanation:
                'Deine Führungskraft sieht oft nur einen Ausschnitt deiner Arbeit – genau deshalb bringst du deine Belege mit. Die Frage soll ihre Zustimmung einholen, nicht deine Bilanz ersetzen.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'salary-conversation-q4',
          question:
            'Die Führungskraft sagt am Ende: „Ich muss das mit HR klären." Was ist jetzt dein Ziel?',
          options: [
            {
              text: 'Einen verbindlichen nächsten Schritt vereinbaren: Wer klärt was bis wann – und wann sprecht ihr wieder?',
              correct: true,
              explanation:
                'Genau. Rücksprache ist normal und kein Nein. Ohne konkreten Termin versandet das Thema aber leicht. „Bis wann, meinst du, hast du eine Rückmeldung? Dann setzen wir uns danach kurz zusammen."',
            },
            {
              text: 'Darauf bestehen, dass sie sofort entscheidet – sonst wirkt es, als würdest du dich vertrösten lassen.',
              correct: false,
              explanation:
                'Viele Führungskräfte dürfen Gehaltsänderungen gar nicht allein zusagen. Wer auf sofortige Entscheidung drängt, provoziert eher ein vorsichtiges Nein.',
            },
            {
              text: 'Dich bedanken und abwarten, bis sie sich von selbst meldet.',
              correct: false,
              explanation:
                'Freundlich, aber passiv: Im Tagesgeschäft rutscht dein Thema schnell nach hinten. Ein vereinbarter Termin und eine kurze Zusammenfassung per Mail halten es auf dem Tisch.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'salary-conversation-q5',
          question:
            'Richard McMunn betont, dass eine Gehaltsverhandlung für beide Seiten ein Gewinn sein muss. Was folgt daraus für deine Forderung beim eigenen Arbeitgeber?',
          options: [
            {
              text: 'Du begründest die Zahl als Gegenwert für das, was das Unternehmen von dir bekommt und künftig bekommen wird – nicht als Ausgleich für Überstunden oder gestiegene Kosten.',
              correct: true,
              explanation:
                'Richtig. Der Arbeitgeber rechnet genauso wie du: Was bekommt er für das zusätzliche Geld? Wer Nutzen, Ergebnisse und künftige Verantwortung zeigt, macht die Erhöhung zu einer guten Entscheidung für beide Seiten.',
            },
            {
              text: 'Du forderst bewusst weniger als deinen Marktwert, damit die Führungskraft sich ebenfalls als Gewinner fühlt.',
              correct: false,
              explanation:
                'Win-win heißt nicht, sich kleinzumachen. Deine Forderung bleibt begründet und ambitioniert – der Gewinn für den Arbeitgeber liegt im Wert, den du lieferst, nicht in einem Rabatt.',
            },
            {
              text: 'Du bietest im Gegenzug an, künftig unbezahlte Überstunden zu leisten.',
              correct: false,
              explanation:
                'Damit verkaufst du deine Zeit unter Wert und machst Überstunden zur Währung. Der Gegenwert, auf den es ankommt, sind Ergebnisse und Verantwortung – nicht zusätzliche Stunden.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'salary-conversation-q6',
          question:
            'Welche Regel von Richard McMunn verletzt der Satz: „Du weißt ja, was ich hier so mache – Entwicklung, Tickets, Abstimmung, das Übliche halt"?',
          options: [
            {
              text: 'Keinen Lebenslauf oder keine Stellenbeschreibung vortragen: Aufgaben beschreiben deinen Job, nicht deinen Mehrwert.',
              correct: true,
              explanation:
                'Genau. Im Vorstellungsgespräch ist es der Lebenslauf-Vortrag, im Gehaltsgespräch die Stellenbeschreibung. Beides sagt nichts darüber, was du seit der letzten Gehaltsanpassung bewirkt hast.',
            },
            {
              text: 'Laut üben: Der Satz klingt, als wäre er nicht geübt.',
              correct: false,
              explanation:
                'Üben schadet nie – aber auch perfekt geübt bliebe der Satz inhaltlich schwach. Das Problem ist der Inhalt: Er zählt Aufgaben auf statt Ergebnisse.',
            },
            {
              text: 'Privates nur am Rand: Der Satz enthält zu viele private Details.',
              correct: false,
              explanation:
                'In dem Satz kommt nichts Privates vor. Er beschreibt nur die Routineaufgaben – und genau das ist der Fehler.',
            },
          ],
        },
        {
          kind: 'scenario',
          id: 'salary-conversation-s1',
          situation:
            'Du hast deine Leistungsbilanz vorgestellt und 73.500 Euro gefordert (aktuell 64.000 Euro). Deine Führungskraft lehnt sich zurück: „Das ist eine ordentliche Summe. 67.000 könnte ich mir vorstellen." Dein Ziel sind 70.000, deine Untergrenze 68.000 Euro.',
          choices: [
            {
              text: '„Danke, dass du dich bewegst. 67.000 liegt allerdings unter dem Marktwert für meine Rolle. Was müsste passieren, damit wir näher an meinen Vorschlag kommen? Wenn das Grundgehalt die Grenze ist – könnten wir zum Beispiel über eine Einmalzahlung für das Portalprojekt und einen Überprüfungstermin in sechs Monaten sprechen?"',
              quality: 'best',
              feedback:
                'Stark: Du würdigst die Bewegung, bleibst aber bei deinem objektiven Kriterium (Marktwert), fragst nach dem Spielraum und öffnest weitere Variablen. So bleibt die Verhandlung im Gang, ohne dass du unter deine Untergrenze rutschst.',
            },
            {
              text: '„Dann treffen wir uns doch einfach in der Mitte – 70.000?"',
              quality: 'ok',
              feedback:
                'Das könnte funktionieren und träfe dein Ziel. Aber du gibst sofort die Hälfte deines Spielraums ab, ohne zu fragen, woran die 67.000 hängen oder ob andere Bausteine möglich sind. Erst verstehen, dann bewegen.',
            },
            {
              text: '„67.000? Ehrlich gesagt bin ich enttäuscht. Dann weiß ich ja, was meine Arbeit hier wert ist."',
              quality: 'bad',
              feedback:
                'Damit machst du aus einem Angebot einen Beziehungskonflikt. Die Führungskraft hat sich bewegt – deine Reaktion bestraft das. Enttäuschung darfst du zeigen, aber sachlich und mit einem Weg nach vorn.',
            },
          ],
        },
        {
          kind: 'scenario',
          id: 'salary-conversation-s2',
          situation:
            'Du arbeitest seit einem Jahr fast nur beim Kunden vor Ort. In deiner Leistungsbilanz nennst du den pünktlichen Go-live des Portals. Deine Führungskraft unterbricht: „Von dem Projekt habe ich ehrlich gesagt wenig mitbekommen. Du warst ja die ganze Zeit beim Kunden."',
          choices: [
            {
              text: '„Dann in Kürze: Ich hatte die technische Leitung, wir sind pünktlich live gegangen. Das Protokoll des Lenkungsausschusses schicke ich dir. Was davon ist für dich neu?"',
              quality: 'best',
              feedback:
                'Du nimmst den Satz als das, was er ist: eine Informationslücke, kein Zweifel an dir. Zwei Fakten, ein Beleg zum Nachlesen und eine Frage, die ihre Sicht einholt. So entsteht die gemeinsame Faktenbasis, auf der deine Forderung aufbaut.',
            },
            {
              text: '„Genau das ist ja das Problem. Ich reiße mich seit einem Jahr beim Kunden auf, und hier im Haus bekommt es offenbar überhaupt niemand mit. Das frustriert mich."',
              quality: 'bad',
              feedback:
                'Aus einer Lücke machst du einen Vorwurf. Die Führungskraft muss sich verteidigen, statt dir zuzuhören. Und deine Forderung steht danach als Ausgleich für Mühe da, nicht als Gegenwert für ein Ergebnis.',
            },
            {
              text: '„Das verstehe ich. Frag am besten bei der Projektleiterin des Kunden nach, die kann dir alles bestätigen. Danach sprechen wir einfach noch einmal über mein Gehalt."',
              quality: 'ok',
              feedback:
                'Der Kunde als Zeuge ist eine gute Idee. Aber du gibst die Arbeit an deine Führungskraft ab und vertagst dein eigenes Gespräch. Liefere den Beleg selbst und bleib im Termin.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'salary-conversation-f1',
          task: 'Schreibe die beiden Kernpassagen deines Gesprächs aus: (1) deinen Einstieg in zwei bis drei Sätzen und (2) deine Forderung – mit kurzer Zusammenfassung deiner Leistung, Marktbezug und einer konkreten Zahl als Bruttojahresgehalt.',
          placeholder: 'Einstieg: …\n\nForderung: …',
          sampleSolution:
            'Einstieg: „Danke, dass Sie sich die Zeit nehmen, Frau Becker. Ich möchte heute mit Ihnen darüber sprechen, wie sich meine Rolle im letzten Jahr entwickelt hat und wie sich das in meinem Gehalt widerspiegeln kann. Ich würde Ihnen zuerst kurz meine wichtigsten Ergebnisse zeigen und dann einen Vorschlag machen."\n\nForderung: „Zusammengefasst: Ich habe das Lieferantenportal pünktlich live gebracht, moderiere seit März die Anforderungs-Workshops – seitdem gibt es rund ein Drittel weniger Nachbesserungen – und habe zwei neue Kolleginnen eingearbeitet. Für vergleichbare Rollen liegt das Marktgehalt in unserer Region zwischen 62.000 und 70.000 Euro. Auf dieser Basis halte ich ein Jahresgehalt von 67.500 Euro brutto für angemessen."',
          checklist: [
            'Mein Einstieg ist kurz, nennt das Ziel und enthält keine Entschuldigung.',
            'Die Forderung fasst zwei bis drei konkrete Ergebnisse zusammen und baut auf meiner SEAT-Bilanz auf.',
            'Ich beziehe mich auf Marktdaten als objektives Kriterium.',
            'Ich nenne genau eine Zahl als Bruttojahresgehalt – keine Spanne, keine Prozentangabe.',
            'Ich verwende keine Weichmacher wie „vielleicht", „eigentlich" oder „wenn es geht".',
          ],
        },
      ],
    },
    {
      id: 'salary-objections',
      title: 'Einwände der Führungskraft souverän beantworten',
      theory: [
        {
          kind: 'text',
          heading: 'Ein Satz, und du gibst auf',
          body: 'Du hast deine Bilanz vorgetragen und deine Zahl genannt. Dein Abteilungsleiter Stefan atmet aus: „Ich sehe, was du leistest. Aber ich kann das nicht allein entscheiden." Du hörst: abgelehnt. „Schon klar", sagst du, bedankst dich und bist nach zwölf Minuten wieder draußen.\n\nStefan hatte gerade gesagt, dass er auf deiner Seite steht und Hilfe braucht: Argumente für die Geschäftsführung. Mit einer einzigen Rückfrage, „Was brauchst du von mir, um das zu vertreten?", wäre aus dem Satz ein nächster Schritt geworden.',
        },
        {
          kind: 'text',
          body: '„Dafür ist kein Budget da." – „Andere bekommen auch nicht mehr." – „Erst mal müssten Sie …" Fast jedes Gehaltsgespräch hat einen Moment, in dem die Führungskraft bremst. Viele hören darin ein Nein und geben auf. Dabei ist ein Einwand meist etwas anderes: eine Frage, ein Bedenken, eine Grenze, die sie selbst hat – oder schlicht ein Test, wie überzeugt du von deiner Forderung bist.\n\nDeine Aufgabe ist nicht, den Einwand wegzuargumentieren, sondern ihn zu verstehen – und dann einen Weg zu finden, der für beide funktioniert.',
        },
        {
          kind: 'iceberg',
          title: 'Der Einwand und was dahinterstecken kann',
          above: {
            label: 'Was du hörst',
            items: [
              '„Dafür ist kein Budget da."',
              '„Andere bekommen auch nicht mehr."',
              '„Erst mal müssten Sie …"',
            ],
          },
          below: {
            label: 'Was es meist ist',
            items: [
              'eine Frage',
              'ein Bedenken',
              'eine Grenze, die die Führungskraft selbst hat',
              'ein Test, wie überzeugt du bist',
            ],
          },
          caption:
            'Über der Wasserlinie klingt jeder Einwand wie ein Nein. Was darunter liegt, erfährst du nur durch Nachfragen.',
        },
        {
          kind: 'text',
          heading: 'Das Grundmuster: anerkennen, nachfragen, Lösung anbieten',
          body: 'Für fast alle Einwände funktioniert derselbe Dreischritt. Erstens anerkennen: Zeig, dass du den Einwand gehört hast und ernst nimmst – ohne ihm zuzustimmen. „Ich verstehe, dass das Budget dieses Jahr eng ist." Zweitens nachfragen: Finde heraus, was hinter dem Einwand steckt. Ist das Budget wirklich ausgeschöpft oder nur für das Grundgehalt? Fehlt der Führungskraft ein Argument für die nächste Ebene? Zweifelt sie an deiner Leistung? „Heißt das, grundsätzlich siehst du meine Entwicklung genauso, und es geht nur um den Rahmen?" Drittens Lösung anbieten: Je nachdem, was dahintersteckt – andere Bausteine, ein späterer Zeitpunkt, Argumentationshilfe für die nächste Ebene, messbare Kriterien.\n\nWas du vermeiden solltest: sofort widersprechen („Das stimmt doch gar nicht"), dich rechtfertigen (lange Verteidigungsreden) oder einknicken („Okay, dann halt nicht"). Und: Drohe nicht mit Kündigung, wenn du nicht wirklich bereit bist zu gehen. Ein Bluff, der auffliegt, kostet dich Verhandlungsmacht für Jahre.',
        },
        {
          kind: 'flow',
          title: 'Der Dreischritt bei jedem Einwand',
          steps: [
            {
              label: 'Anerkennen',
              text: 'Zeigen, dass du den Einwand gehört hast, ohne ihm zuzustimmen.',
            },
            {
              label: 'Nachfragen',
              text: 'Klären, was dahintersteckt: Rahmen, Zweifel oder Test?',
            },
            {
              label: 'Lösung anbieten',
              text: 'Andere Bausteine, späterer Termin oder messbare Kriterien.',
            },
          ],
          caption:
            'Die Reihenfolge zählt: Wer eine Lösung anbietet, bevor er nachgefragt hat, löst oft das falsche Problem.',
        },
        {
          kind: 'table',
          headers: ['Einwand', 'Was oft dahintersteckt', 'Mögliche Antwort'],
          rows: [
            [
              '„Dafür ist kein Budget da."',
              'Grundgehalt gedeckelt, Budget verteilt – oder fehlende Priorität',
              '„Verstehe. Ist das Budget für das Grundgehalt gemeint oder generell? Wann wird für das nächste Jahr geplant – und was bräuchtest du von mir, um mich dort einzuplanen?"',
            ],
            [
              '„Andere im Team bekommen auch nicht mehr."',
              'Sorge vor Präzedenzfall und Unruhe im Team',
              '„Ich möchte gar nicht über andere sprechen – nur über meine Rolle und meine Ergebnisse. Und die haben sich im letzten Jahr deutlich verändert."',
            ],
            [
              '„Sie haben doch erst letztes Jahr eine Erhöhung bekommen."',
              'Verständnis von Gehalt als jährlichem Ritual',
              '„Stimmt – und seitdem habe ich die Workshops und die Einarbeitung übernommen. Meine Rolle heute ist eine andere als vor einem Jahr."',
            ],
            [
              '„Wenn Sie erst mal X erreichen, dann reden wir."',
              'Wunsch nach Leistungsbeweis – oder Vertröstung',
              '„Einverstanden, wenn wir das konkret machen: Woran genau messen wir X, bis wann – und welches Gehalt gilt dann? Lass uns das schriftlich festhalten."',
            ],
            [
              '„Was stellen Sie sich denn vor?"',
              'Echtes Interesse – oder Test, ob du vorbereitet bist',
              'Deine vorbereitete Forderung nennen, mit Begründung – keine Gegenfrage, kein Herumdrucksen.',
            ],
            [
              '„Das kann ich nicht allein entscheiden."',
              'Formale Grenze – sie braucht Argumente für oben',
              '„Was brauchst du von mir, um das intern zu vertreten? Ich schicke dir gern meine Punkte zusammengefasst. Bis wann meinst du, hast du eine Rückmeldung?"',
            ],
          ],
        },
        {
          kind: 'text',
          heading: 'Vier Reflexe, die dich den Einwand kosten',
          body: 'Ein Einwand trifft dich in dem Moment, in dem du dich gerade am meisten gezeigt hast. Deshalb antwortet zuerst der Reflex. Welcher es bei dir ist, erkennst du an deinem ersten Satz.',
        },
        {
          kind: 'table',
          headers: ['Reflex', 'Woran du ihn erkennst', 'Gegenmittel'],
          rows: [
            [
              'Einknicken',
              'Du sagst „Schon klar" oder „Okay, dann halt nicht" und bedankst dich',
              'Eine Rückfrage stellen, bevor du etwas aufgibst: „Was genau steht dem im Weg?"',
            ],
            [
              'Widersprechen',
              'Dein Satz beginnt mit „Aber" oder „Das stimmt so nicht"',
              'Erst anerkennen, was du gehört hast. Dein Argument kommt nach der Rückfrage.',
            ],
            [
              'Rechtfertigen',
              'Du redest länger als eine halbe Minute und zählst deine Leistungen noch einmal auf',
              'Einen Punkt setzen und fragen, welches Argument deiner Führungskraft für die nächste Ebene fehlt.',
            ],
            [
              'Drohen',
              'Du deutest andere Angebote oder „Konsequenzen" an, ohne ein Angebot zu haben',
              'Nur sagen, was du auch tun würdest. Ein echtes Angebot nennst du sachlich und ohne Ultimatum.',
            ],
          ],
        },
        {
          kind: 'text',
          heading: 'Sonderfall: Du hast ein externes Angebot',
          body: 'Ein echtes Angebot eines anderen Arbeitgebers ist eine starke BATNA. Trotzdem gehört es nicht als Drohung an den Anfang. Besser: Verhandle zuerst mit deinen Argumenten. Bringst du das Angebot ins Spiel, dann sachlich und ohne Ultimatum: „Ich will offen sein: Ich habe ein Angebot vorliegen, das bei 76.000 Euro liegt. Ich arbeite gern hier und würde lieber bleiben – deshalb spreche ich zuerst mit dir."\n\nZwei Warnungen. Erstens: Nutze das nur, wenn das Angebot real ist und du es auch annehmen würdest. Sagt die Führungskraft „Dann nimm es an", musst du handeln können. Zweitens: Ein Gegenangebot zu bekommen heißt nicht, dass alles gut ist. Frag dich ehrlich, ob das Geld der eigentliche Grund für deine Wechselgedanken war – oder ob Themen wie Entwicklung, Führung oder Aufgaben ungelöst bleiben.',
        },
        {
          kind: 'example',
          title: 'Die Führungskraft sagt: „Dafür ist dieses Jahr kein Budget da."',
          bad: '„Ach so … okay, verstehe ich. Dann versuchen wir es halt nächstes Jahr wieder."',
          good: '„Danke für die Offenheit. Gilt das für das Grundgehalt oder generell? Ich frage, weil es mir um eine Anerkennung meiner neuen Rolle geht. Wenn das Grundgehalt in diesem Jahr nicht geht – wäre eine Einmalzahlung für das Portalprojekt möglich? Und wann plant ihr das Budget für das nächste Jahr? Dann würde ich gern vorher konkret mit dir festlegen, wie es weitergeht."',
          note: 'Die erste Antwort nimmt den Einwand als Endergebnis. Die zweite folgt dem Dreischritt: anerkennen („Danke für die Offenheit"), nachfragen (Grundgehalt oder generell?), Lösung anbieten (Einmalzahlung, Platz im nächsten Budget).',
        },
        {
          kind: 'example',
          title:
            'Die Führungskraft sagt: „Wenn Sie die Teamleitung erst mal ein Jahr gut machen, reden wir."',
          bad: '„Ein ganzes Jahr? Ich mache den Job doch schon seit drei Monaten. Das ist doch nur eine Ausrede, um nichts zahlen zu müssen."',
          good: '„Das ist ein fairer Gedanke – ich will mich gern beweisen. Lass uns das konkret machen: Welche zwei, drei Ziele müsste ich erreichen, damit du sagst ‚Das passt‘? Wenn ich die erreiche – könnten wir dann jetzt schon festhalten, dass mein Gehalt zum 1. Juli auf 70.000 Euro steigt? Und nach sechs Monaten setzen wir uns zu einer Zwischenbilanz zusammen."',
          note: 'Der Vorwurf „Ausrede" zwingt die Führungskraft, ihre Bedingung zu verteidigen. Die zweite Antwort nimmt die Bedingung an und macht sie verbindlich: Ziele, Datum, Betrag. Aus „dann reden wir" wird eine Vereinbarung, auf die du dich später berufen kannst.',
        },
        {
          kind: 'example',
          title: 'Die Führungskraft sagt: „Andere im Team bekommen auch nicht mehr."',
          bad: '„Thomas hat letztes Jahr aber mehr bekommen, und der macht weniger als ich."',
          good: '„Ich verstehe, dass du das ganze Team im Blick haben musst. Ich möchte gar nicht über andere sprechen, sondern über meine Rolle: Seit März leite ich die Workshops und die technische Führung im Portalprojekt. Was würde dir helfen, das vor dem Team zu vertreten? Dann können wir gemeinsam überlegen, wie das für dich tragbar ist."',
          note: 'Hinter dem Einwand steckt meist die Sorge vor einem Präzedenzfall und Unruhe im Team. Der Kollegenvergleich bestätigt diese Sorge und macht aus der Verhandlung eine Gerechtigkeitsdebatte. Die bessere Antwort erkennt die Sorge an, bleibt bei deiner Rolle und fragt, was die Führungskraft braucht.',
        },
        {
          kind: 'phrases',
          title: 'Sätze zum Mitnehmen',
          items: [
            {
              situation: 'Du erkennst den Einwand an, ohne ihm zuzustimmen',
              phrase: 'Ich verstehe, dass du dabei das ganze Team im Blick haben musst.',
            },
            {
              situation: 'Der Einwand bleibt vage („Das ist schwierig")',
              phrase: 'Was genau macht es schwierig?',
            },
            {
              situation: 'Du willst wissen, ob es am Rahmen liegt oder an deiner Leistung',
              phrase:
                'Angenommen, das Budget wäre kein Thema: Würdest du meinem Vorschlag dann zustimmen?',
            },
            {
              situation: 'Die Führungskraft zweifelt an deiner Entwicklung',
              phrase: 'Woran machst du das fest? Ich möchte verstehen, was dir noch fehlt.',
            },
            {
              situation: 'Die Führungskraft braucht Argumente für die nächste Ebene',
              phrase:
                'Ich schreibe dir meine Ergebnisse und die Marktdaten auf eine Seite. Reicht dir das bis Freitag?',
            },
            {
              situation: 'Du machst aus einer Vertröstung eine Vereinbarung',
              phrase: 'Woran messen wir das, bis wann, und welches Gehalt gilt dann?',
            },
            {
              situation: 'Ein Einwand überrascht dich, und du brauchst einen Moment',
              phrase: 'Den Punkt will ich ernst nehmen. Lass mich kurz darüber nachdenken.',
            },
          ],
        },
        {
          kind: 'keypoints',
          title: 'Das Wichtigste in Kürze',
          points: [
            'Ein Einwand ist meist kein Nein, sondern eine Frage, eine Grenze oder ein Test.',
            'Dreischritt: anerkennen – nachfragen, was dahintersteckt – Lösung anbieten.',
            'Nicht über Kollegen reden, sondern bei deiner Rolle und deinen Ergebnissen bleiben.',
            'Bei „Wenn Sie erst X erreichen": Kriterien, Termin und Gehalt konkret und schriftlich vereinbaren.',
            'Externe Angebote nur einsetzen, wenn sie echt sind und du bereit bist zu gehen – nie als Bluff.',
          ],
        },
      ],
      exercises: [
        {
          kind: 'quiz',
          id: 'salary-objections-q1',
          question:
            'Welche Reaktion auf den Einwand „Dafür ist kein Budget da" ist am wirkungsvollsten?',
          options: [
            {
              text: 'Anerkennen, nachfragen, ob das für das Grundgehalt oder generell gilt und wann das nächste Budget geplant wird – dann Alternativen und einen konkreten nächsten Schritt anbieten.',
              correct: true,
              explanation:
                'Richtig. So findest du heraus, wo der Spielraum wirklich liegt, und bringst das Gespräch auf einen Weg nach vorn, statt es mit dem Einwand enden zu lassen.',
            },
            {
              text: 'Widersprechen: „Für die neue Software war doch auch Geld da."',
              correct: false,
              explanation:
                'Das wirkt vorwurfsvoll und verlagert die Diskussion auf Budgetentscheidungen, die deine Führungskraft oft gar nicht allein trifft. Sie geht in die Verteidigung – und du bist deinem Ziel kein Stück näher.',
            },
            {
              text: 'Akzeptieren und das Thema für dieses Jahr abhaken.',
              correct: false,
              explanation:
                'Damit nimmst du den ersten Einwand als endgültiges Nein. Oft gibt es aber Spielraum bei anderen Bausteinen oder die Möglichkeit, im nächsten Budget fest eingeplant zu werden.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'salary-objections-q2',
          question:
            'Die Führungskraft sagt: „Wenn Sie das Projekt erfolgreich abschließen, reden wir noch mal." Wie reagierst du am besten?',
          options: [
            {
              text: 'Du nimmst das an, machst es aber verbindlich: messbare Kriterien für „erfolgreich", ein Termin und das Gehalt, das dann gilt – schriftlich festgehalten.',
              correct: true,
              explanation:
                'Genau. „Dann reden wir" ist ohne Konkretisierung eine Vertröstung. Mit klaren Kriterien, Termin und Zahl wird daraus eine echte Vereinbarung, auf die du dich später berufen kannst.',
            },
            {
              text: 'Du lehnst ab: Du hast dich bereits genug bewiesen.',
              correct: false,
              explanation:
                'Damit verschenkst du einen möglichen Weg zum Ziel. Der Wunsch nach einem Leistungsbeweis kann berechtigt sein – entscheidend ist, dass er konkret und verbindlich wird.',
            },
            {
              text: 'Du sagst „Gut, dann warte ich ab" und sprichst das Thema nach Projektende wieder an.',
              correct: false,
              explanation:
                'Ohne vereinbarte Kriterien beginnt die Diskussion nach Projektende von vorn – inklusive der Frage, ob das Projekt überhaupt „erfolgreich" war. Mach es jetzt konkret.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'salary-objections-q3',
          question: 'Wann ist es sinnvoll, im Gehaltsgespräch ein externes Jobangebot zu erwähnen?',
          options: [
            {
              text: 'Nur wenn das Angebot real ist, du es auch annehmen würdest – und dann sachlich, ohne Ultimatum, nachdem du deine eigenen Argumente vorgebracht hast.',
              correct: true,
              explanation:
                'Richtig. Ein echtes Angebot ist eine starke BATNA. Als Bluff oder Drohung eingesetzt, kann es aber nach hinten losgehen – im schlimmsten Fall heißt es: „Dann nimm es doch an."',
            },
            {
              text: 'Immer gleich zu Beginn, damit die Führungskraft den Ernst der Lage erkennt.',
              correct: false,
              explanation:
                'Zu Beginn wirkt es wie ein Ultimatum und überlagert deine Leistungsargumente. Die Führungskraft fühlt sich erpresst statt überzeugt.',
            },
            {
              text: 'Auch wenn es kein konkretes Angebot gibt – eine Andeutung reicht, um Druck aufzubauen.',
              correct: false,
              explanation:
                'Bluffs fliegen oft auf, etwa durch eine Nachfrage oder ein „Dann geh doch". Danach ist deine Glaubwürdigkeit beschädigt – in dieser und allen künftigen Verhandlungen.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'salary-objections-q4',
          question:
            'Die Führungskraft sagt: „Andere im Team bekommen auch nicht mehr." Was ist die beste Antwort?',
          options: [
            {
              text: '„Ich möchte gar nicht über andere sprechen, sondern über meine Rolle und meine Ergebnisse – und die haben sich im letzten Jahr deutlich verändert."',
              correct: true,
              explanation:
                'Genau. Du gehst nicht auf den Vergleich ein, sondern führst das Gespräch zurück auf deine individuelle Leistung. Das nimmt auch die Sorge vor einem Präzedenzfall: Es geht um deine veränderte Rolle, nicht um eine pauschale Erhöhung.',
            },
            {
              text: '„Das ist doch nicht mein Problem."',
              correct: false,
              explanation:
                'Inhaltlich hast du einen Punkt, im Ton aber nicht: Die Antwort wirkt unsolidarisch und konfrontativ. Die Führungskraft muss das Team im Blick behalten – nimm das ernst und lenke freundlich zurück auf dich.',
            },
            {
              text: '„Das stimmt nicht – ich weiß, dass Lisa letztes Jahr eine Erhöhung bekommen hat."',
              correct: false,
              explanation:
                'Damit führst du eine Debatte über eine Kollegin, die nicht im Raum ist – inklusive vertraulicher Informationen. Die Führungskraft muss Lisas Erhöhung rechtfertigen, und über dich spricht niemand mehr.',
            },
          ],
        },
        {
          kind: 'scenario',
          id: 'salary-objections-s1',
          situation:
            'Mitten im Gespräch sagt deine Führungskraft: „Ehrlich gesagt sehe ich die Entwicklung, die Sie beschreiben, noch nicht ganz so deutlich. Die Workshops laufen gut, ja – aber bei der Dokumentation hapert es noch."',
          choices: [
            {
              text: '„Danke für die offene Rückmeldung. Was genau fehlt dir bei der Dokumentation? … Verstehe. Wenn ich das bis Ende des Quartals aufhole – könnten wir dann festhalten, dass wir uns Anfang April noch einmal zum Gehalt zusammensetzen, mit dem Ziel 70.000 Euro?"',
              quality: 'best',
              feedback:
                'Sehr souverän. Du nimmst die Kritik ernst, machst sie konkret und verwandelst sie in eine messbare Bedingung mit Termin und Zahl. So wird aus einem Einwand ein Weg zum Ziel.',
            },
            {
              text: '„Die Dokumentation ist doch Nebensache – entscheidend ist, dass die Projekte laufen."',
              quality: 'bad',
              feedback:
                'Damit wischst du die Kritik der Führungskraft weg, statt sie zu verstehen. Sie fühlt sich nicht ernst genommen und wird ihren Standpunkt eher verteidigen. Erst nachfragen, dann einordnen.',
            },
            {
              text: '„Okay, das stimmt. Dann lasse ich das Thema Gehalt erst mal ruhen, bis die Doku besser ist."',
              quality: 'ok',
              feedback:
                'Selbstkritisch und fair – aber du gibst die Verhandlung komplett auf, ohne Kriterien oder Termin. Die Kritik betrifft einen Teilaspekt; deine anderen Ergebnisse bleiben bestehen. Vereinbare, was bis wann passieren muss.',
            },
          ],
        },
        {
          kind: 'scenario',
          id: 'salary-objections-s2',
          situation:
            'Du bist seit einem Jahr als Berater bei einem Kunden im Einsatz. Im Gehaltsgespräch sagt dein Bereichsleiter: „Solange der Kunde das Folgeprojekt nicht beauftragt hat, kann ich nichts zusagen. Wenn der Auftrag ausbleibt, habe ich ein Auslastungsproblem."',
          choices: [
            {
              text: '„Übrigens hat der Kunde schon angedeutet, dass er mich auch direkt einstellen würde. Vielleicht solltest du das bei deiner Entscheidung berücksichtigen."',
              quality: 'bad',
              feedback:
                'Das ist eine Drohung mit einer Alternative, die du nicht in der Hand hast: Eine Andeutung ist kein Angebot. Fragt er nach, stehst du ohne Substanz da, und das Vertrauen ist beschädigt.',
            },
            {
              text: '„Das Risiko sehe ich. Hängt es nur am Auftrag? Dann lass uns festhalten: Kommt er bis Ende März, steigt mein Gehalt zum 1. Mai auf 70.000 Euro."',
              quality: 'best',
              feedback:
                'Der Dreischritt in drei Sätzen: anerkennen, nachfragen, ob der Auftrag das einzige Hindernis ist, und eine Lösung mit Bedingung, Datum und Betrag. Halte sie danach schriftlich fest.',
            },
            {
              text: '„Das kann ich nachvollziehen. Dann warten wir die Entscheidung des Kunden ab, und ich melde mich wieder bei dir, sobald der Auftrag unterschrieben ist."',
              quality: 'ok',
              feedback:
                'Verständnis zeigen ist richtig, aber du gehst ohne Vereinbarung aus dem Raum. Ist der Auftrag da, beginnt die Verhandlung von vorn. Mach jetzt aus der Bedingung eine Zusage mit Datum und Betrag.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'salary-objections-f1',
          task: 'Notiere die drei Einwände, die du von deiner Führungskraft am ehesten erwartest, und formuliere zu jedem eine Antwort nach dem Dreischritt: anerkennen – nachfragen – Lösung anbieten.',
          placeholder:
            'Einwand 1: …\nMeine Antwort: …\n\nEinwand 2: …\nMeine Antwort: …\n\nEinwand 3: …\nMeine Antwort: …',
          sampleSolution:
            'Einwand 1: „Das Budget ist dieses Jahr schon verteilt."\nMeine Antwort: „Das verstehe ich. Gilt das nur für das Grundgehalt? Falls ja: Wäre eine Einmalzahlung für das Portalprojekt möglich – und können wir festhalten, dass ich im Budget fürs nächste Jahr mit 70.000 Euro eingeplant werde?"\n\nEinwand 2: „Sie sind doch erst seit zwei Jahren dabei."\nMeine Antwort: „Stimmt. In diesen zwei Jahren hat sich meine Rolle aber stark verändert – ich leite inzwischen die Workshops und arbeite neue Kollegen ein. Siehst du das ähnlich? Mir geht es darum, dass das Gehalt zur heutigen Rolle passt."\n\nEinwand 3: „Ich kann das nicht allein entscheiden."\nMeine Antwort: „Klar. Was brauchst du von mir, um das intern zu vertreten? Ich fasse dir meine Punkte und die Marktdaten gern auf einer Seite zusammen. Bis wann, denkst du, hast du eine Rückmeldung?"',
          checklist: [
            'Ich habe drei realistische Einwände gewählt, die zu meiner Situation passen.',
            'Jede Antwort beginnt damit, den Einwand anzuerkennen – ohne ihm einfach zuzustimmen.',
            'Jede Antwort enthält eine echte Rückfrage, die klärt, was hinter dem Einwand steckt.',
            'Jede Antwort endet mit einem konkreten Lösungsvorschlag oder nächsten Schritt.',
            'Keine Antwort enthält Kollegenvergleiche, Vorwürfe oder Drohungen.',
          ],
        },
      ],
    },
    {
      id: 'salary-follow-up',
      title: 'Abschluss, Follow-up-Mail & Umgang mit einem Nein',
      theory: [
        {
          kind: 'text',
          heading: 'Zugesagt im November, vergessen im Februar',
          body: 'Im November sagt dir deine Teamleiterin Aylin zu: Wenn der Kunde das Folgeprojekt beauftragt, steigt dein Gehalt zum April. Ihr gebt euch die Hand, aufgeschrieben wird nichts. Im Februar wechselt Aylin in einen anderen Bereich. Ihr Nachfolger hört dir freundlich zu und sagt: „Davon steht in der Übergabe nichts. Lass uns das Thema im Herbst neu aufmachen."\n\nNiemand hat gelogen. Die Zusage hing allein an Aylins Gedächtnis. Eine Mail mit vier Zeilen am selben Abend hätte gereicht, damit sie den Wechsel übersteht.',
        },
        {
          kind: 'text',
          body: 'Wenn du aus dem Gespräch kommst, ist die Verhandlung noch nicht vorbei. Mündliche Zusagen sind schnell vergessen, falsch erinnert oder gehen unter, wenn die Führungskraft wechselt. Und wenn das Ergebnis enttäuschend war, entscheidet dein Verhalten in den nächsten Tagen darüber, ob die nächste Runde besser läuft.\n\nDiese Lektion behandelt die letzte Phase: das Ergebnis sichern, nachfassen und mit einem Nein so umgehen, dass es zu einem „Noch nicht" wird.',
        },
        {
          kind: 'text',
          heading: 'Das Ergebnis sichern: zusammenfassen, Mail schicken, Umsetzung prüfen',
          body: 'Schon im Gespräch fasst du am Ende zusammen, was vereinbart ist: Betrag, Zeitpunkt, Bedingungen, nächste Schritte. Innerhalb von 24 Stunden folgt eine kurze Follow-up-Mail. Sie ist kein Misstrauensvotum, sondern professionell – und sie hilft auch deiner Führungskraft, die das Ergebnis vielleicht an HR weitergeben muss.\n\nDie Mail enthält: Dank für das Gespräch, die Vereinbarungen in Stichpunkten (Betrag als Bruttojahresgehalt, ab wann, ggf. Kriterien und Termine), offene Punkte mit Zuständigkeit und Frist – und die Bitte um kurze Bestätigung oder Korrektur. Sie enthält keine neuen Forderungen und keine Nachverhandlung.\n\nAnschließend prüfst du die Umsetzung: Eine Gehaltsänderung wird üblicherweise schriftlich bestätigt, etwa durch einen Nachtrag zum Arbeitsvertrag oder ein Schreiben von HR. Kontrolliere die erste Gehaltsabrechnung mit dem neuen Betrag. Und trag dir vereinbarte Folgetermine in den Kalender – lädst du selbst ein, geraten sie nicht in Vergessenheit.',
        },
        {
          kind: 'flow',
          title: 'Vom Gespräch bis zur Abrechnung',
          steps: [
            {
              label: 'Zusammenfassen',
              text: 'Noch im Gespräch: Betrag, Zeitpunkt, Bedingungen, nächste Schritte.',
            },
            {
              label: 'Follow-up-Mail',
              text: 'Innerhalb von 24 Stunden, mit der Bitte um Bestätigung.',
            },
            {
              label: 'Schriftliche Bestätigung',
              text: 'Nachtrag zum Arbeitsvertrag oder Schreiben von HR.',
            },
            {
              label: 'Abrechnung prüfen',
              text: 'Steht der neue Betrag darauf? Sind die Folgetermine im Kalender?',
            },
          ],
          caption:
            'Abgeschlossen ist die Verhandlung erst, wenn der neue Betrag auf der Abrechnung steht.',
        },
        {
          kind: 'text',
          heading: 'Wenn die Antwort Nein ist: aus „Nein" ein „Noch nicht" machen',
          body: 'Ein Nein tut weh, auch wenn man es sachlich nimmt. Du darfst Enttäuschung zeigen – ehrlich und ruhig: „Das enttäuscht mich, ehrlich gesagt." Was du vermeiden solltest: beleidigt das Gespräch beenden, Vorwürfe machen oder in den Wochen danach demonstrativ Dienst nach Vorschrift machen. Das bestätigt im Nachhinein jede Entscheidung gegen dich.\n\nStattdessen nutzt du das Nein als Information. Die wichtigste Frage: „Was müsste passieren, damit du meinem Vorschlag zustimmen kannst?" Daraus entsteht im besten Fall ein Plan: zwei, drei messbare Kriterien, ein fester Termin für die nächste Überprüfung (zum Beispiel in sechs Monaten) und, wenn möglich, die Zahl, die dann gilt. Halte auch das in einer Follow-up-Mail fest. Prüfe außerdem dein Alternativpaket: Vielleicht geht beim Grundgehalt nichts, aber bei Weiterbildung, Einmalzahlung oder Arbeitszeit.\n\nUnd dann die ehrliche Bilanz für dich selbst: Gibt es eine realistische Perspektive? Wenn auch nach erfüllten Kriterien und mehreren Anläufen nichts passiert und dein Gehalt deutlich unter dem Markt liegt, ist das eine wichtige Information. Dann ist es Zeit, deine BATNA ernsthaft zu prüfen – ohne Groll, aber mit Konsequenz.',
        },
        {
          kind: 'flow',
          title: 'Vom Nein zum „Noch nicht"',
          steps: [
            {
              label: 'Enttäuschung benennen',
              text: 'Ehrlich und ruhig, in einem Satz.',
            },
            {
              label: 'Bedingung erfragen',
              text: '„Was müsste passieren, damit du zustimmen kannst?"',
            },
            {
              label: 'Plan vereinbaren',
              text: 'Zwei, drei messbare Kriterien, ein fester Termin, wenn möglich die Zahl.',
            },
            {
              label: 'Schriftlich festhalten',
              text: 'Auch dieser Plan gehört in eine Follow-up-Mail.',
            },
          ],
          caption:
            'Bleibt es trotz erfüllter Kriterien und mehrerer Anläufe beim Nein, ist das eine Information: Dann prüfst du deine BATNA.',
        },
        {
          kind: 'table',
          headers: ['Ergebnis', 'Was du jetzt tust', 'Was du vermeidest'],
          rows: [
            [
              'Zusage',
              'Danken, zusammenfassen, Follow-up-Mail, schriftliche Bestätigung und erste Abrechnung prüfen',
              'Nachverhandeln („Und eigentlich hätte ich noch …"), sofort im Team herumerzählen',
            ],
            [
              'Teilzusage oder Paket',
              'Bestandteile genau festhalten, Termin für die nächste Überprüfung vereinbaren',
              'Enttäuscht wirken, obwohl du über deiner Untergrenze liegst',
            ],
            [
              'Vertagung („Ich kläre das")',
              'Zuständigkeit und Frist festhalten, Folgetermin einladen',
              'Passiv abwarten, ohne Datum',
            ],
            [
              'Nein',
              'Enttäuschung ruhig benennen, Kriterien und Termin erfragen, Alternativpaket ansprechen, schriftlich festhalten',
              'Beleidigt gehen, Vorwürfe, Drohungen, Dienst nach Vorschrift',
            ],
          ],
        },
        {
          kind: 'example',
          title: 'Die Follow-up-Mail nach dem Gespräch',
          bad: 'Betreff: Gespräch\n\nHi Markus,\n\ndanke nochmal für vorhin! Ich gehe dann davon aus, dass das mit der Erhöhung klargeht, wie besprochen. Ach so, und wegen dem Homeoffice-Tag und der Zertifizierung hatten wir ja auch gesprochen, das wäre auch super.\n\nLG Jana',
          good: 'Betreff: Zusammenfassung unseres Gesprächs vom 12.11.\n\nHallo Markus,\n\nvielen Dank für das offene Gespräch heute. Ich fasse kurz zusammen, was wir vereinbart haben:\n\n• Mein Jahresgehalt steigt zum 1. Januar auf 70.000 € brutto.\n• Die Kosten für die Mendix-Advanced-Zertifizierung im ersten Quartal übernimmt das Unternehmen.\n• Du stimmst die Erhöhung bis Ende November mit HR ab.\n• Im Juni setzen wir uns zu einer Zwischenbilanz zur Teamleitung zusammen – ich schicke dir dafür eine Einladung.\n\nGib mir gern kurz Bescheid, ob das so passt oder ich etwas anders verstanden habe.\n\nViele Grüße\nJana',
          note: 'In der ersten Mail steht weder Betrag noch Datum, dafür zwei Wünsche, bei denen offenbleibt, ob sie vereinbart sind. Die zweite kann Markus mit einem Wort bestätigen oder an HR weiterleiten: Jeder Punkt hat einen Betrag, einen Termin oder eine Zuständigkeit.',
        },
        {
          kind: 'example',
          title: 'Reaktion auf ein klares Nein',
          bad: '„Okay. Dann weiß ich ja Bescheid, was meine Arbeit hier wert ist. Ich denke, dann muss ich mir mal überlegen, ob ich hier noch richtig bin."',
          good: '„Das enttäuscht mich, ehrlich gesagt – ich hatte mir mehr erhofft. Mir ist aber wichtig, dass wir eine Perspektive haben: Was müsste aus deiner Sicht passieren, damit du meinem Vorschlag zustimmen kannst? … Gut. Dann lass uns diese zwei Ziele festhalten und uns im Mai noch einmal zusammensetzen. Ich schicke dir eine kurze Zusammenfassung."',
          note: 'Die erste Reaktion ist eine verdeckte Drohung und beendet das Gespräch. Die zweite benennt die Enttäuschung in einem Satz und fragt dann nach den Bedingungen für ein Ja. Am Ende stehen zwei Ziele und ein Termin: ein „Noch nicht" statt eines Neins.',
        },
        {
          kind: 'example',
          title: 'Die Führungskraft sagt zum Schluss: „Ich kläre das mit HR und melde mich."',
          bad: '„Okay, dann warte ich mal ab. Meld dich einfach, wenn du etwas weißt."',
          good: '„Danke. Damit wir beide dasselbe mitnehmen: Du klärst die Erhöhung auf 70.000 Euro mit HR. Bis wann hast du eine Rückmeldung? Dann trage ich uns für diesen Tag einen kurzen Termin ein und schicke dir heute noch eine Zusammenfassung."',
          note: 'Eine Vertagung ohne Frist verschwindet im Tagesgeschäft, und du bist auf das Gedächtnis deiner Führungskraft angewiesen. Die zweite Antwort hält Zuständigkeit, Frist und Folgetermin fest, ohne zu drängeln: Sie fragt nur, bis wann.',
        },
        {
          kind: 'phrases',
          title: 'Sätze zum Mitnehmen',
          items: [
            {
              situation: 'Am Ende des Gesprächs, bevor ihr aufsteht',
              phrase:
                'Ich wiederhole kurz Betrag, Datum und wer was klärt, damit wir beide dasselbe mitnehmen.',
            },
            {
              situation: 'Auf deine Zusammenfassung kommt keine Antwort',
              phrase: 'Passt meine Zusammenfassung von letzter Woche so für dich?',
            },
            {
              situation: 'Die Frist für die Rücksprache mit HR ist verstrichen',
              phrase: 'Du wolltest bis Ende November mit HR sprechen. Wie ist der Stand?',
            },
            {
              situation: 'Nach der Zusage ist noch nichts Schriftliches gekommen',
              phrase: 'Bekomme ich dazu noch ein Schreiben von HR oder einen Nachtrag zum Vertrag?',
            },
            {
              situation: 'Nach einem Nein: Du willst eine Perspektive',
              phrase:
                'Welche zwei, drei Punkte müsste ich erfüllen, und wann schauen wir wieder darauf?',
            },
            {
              situation: 'Die vereinbarten Kriterien sind erfüllt, der Termin steht an',
              phrase:
                'Wir hatten im Februar zwei Kriterien vereinbart. Beide sind erfüllt, die Belege habe ich dabei.',
            },
            {
              situation: 'Nach einer Teilzusage',
              phrase:
                'Danke, dass du dich dafür eingesetzt hast. Den zweiten Schritt halten wir für Oktober fest.',
            },
            {
              situation: 'Kollegen fragen, wie dein Gespräch gelaufen ist',
              phrase: 'Wir haben einen guten Weg gefunden. Die Einzelheiten behalte ich für mich.',
            },
          ],
        },
        {
          kind: 'keypoints',
          title: 'Das Wichtigste in Kürze',
          points: [
            'Am Ende des Gesprächs zusammenfassen: Betrag, Zeitpunkt, Bedingungen, nächste Schritte.',
            'Follow-up-Mail innerhalb von 24 Stunden – sachlich, in Stichpunkten, mit Bitte um Bestätigung.',
            'Umsetzung prüfen: schriftliche Bestätigung, erste Gehaltsabrechnung, Folgetermine im Kalender.',
            'Bei einem Nein: Enttäuschung ruhig benennen, dann fragen „Was müsste passieren?" – Kriterien, Termin, Zahl.',
            'Wiederholtes Nein trotz erfüllter Kriterien ist eine Information: dann die eigene BATNA ernsthaft prüfen.',
          ],
        },
      ],
      exercises: [
        {
          kind: 'quiz',
          id: 'salary-follow-up-q1',
          question:
            'Warum solltest du nach einem Gehaltsgespräch eine Follow-up-Mail schreiben, obwohl alles mündlich besprochen wurde?',
          options: [
            {
              text: 'Weil mündliche Vereinbarungen leicht vergessen oder unterschiedlich erinnert werden – die Mail schafft Klarheit und hilft auch der Führungskraft bei der Weitergabe an HR.',
              correct: true,
              explanation:
                'Richtig. Die Follow-up-Mail ist professionell, nicht misstrauisch. Sie hält Betrag, Zeitpunkt, Bedingungen und nächste Schritte fest – besonders wichtig, wenn die Führungskraft wechselt oder Monate vergehen.',
            },
            {
              text: 'Weil man in der Mail noch einmal nachverhandeln kann, was im Gespräch nicht geklappt hat.',
              correct: false,
              explanation:
                'Genau das gehört nicht hinein. Neue Forderungen in der Zusammenfassung wirken unfair und können das Vereinbarte gefährden. Die Mail dokumentiert, sie verhandelt nicht.',
            },
            {
              text: 'Weil eine Gehaltserhöhung erst durch eine Mail des Mitarbeitenden rechtlich wirksam wird.',
              correct: false,
              explanation:
                'Rechtlich wirksam wird die Änderung durch die Vereinbarung mit dem Arbeitgeber – üblicherweise schriftlich bestätigt, etwa durch einen Vertragsnachtrag. Die Follow-up-Mail ist ein Beleg und eine Gedächtnisstütze.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'salary-follow-up-q2',
          question:
            'Deine Führungskraft lehnt deine Forderung ab. Welche Frage hilft dir am meisten weiter?',
          options: [
            {
              text: '„Was müsste passieren, damit du meinem Vorschlag zustimmen kannst?"',
              correct: true,
              explanation:
                'Genau. Die Frage verwandelt das Nein in ein „Noch nicht" und liefert dir konkrete Kriterien. Daraus machst du mit Termin und Zahl einen verbindlichen Plan.',
            },
            {
              text: '„Warum wird meine Arbeit hier eigentlich so wenig geschätzt?"',
              correct: false,
              explanation:
                'Die Frage ist ein Vorwurf in Frageform. Die Führungskraft geht in die Verteidigung, und ihr redet über Gefühle statt über einen Weg nach vorn.',
            },
            {
              text: '„Ist das Ihr letztes Wort?"',
              correct: false,
              explanation:
                'Klingt nach Ultimatum und provoziert ein trotziges „Ja". Selbst wenn die Antwort für jetzt feststeht, willst du eine Perspektive – nicht eine Bestätigung des Neins.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'salary-follow-up-q3',
          question: 'Was gehört in eine gute Follow-up-Mail nach dem Gehaltsgespräch?',
          options: [
            {
              text: 'Dank, die Vereinbarungen in Stichpunkten (Betrag brutto/Jahr, ab wann, Bedingungen), offene Punkte mit Zuständigkeit und Frist sowie die Bitte um kurze Bestätigung.',
              correct: true,
              explanation:
                'Richtig. Kurz, konkret und überprüfbar – so kann die Führungskraft mit einem Satz bestätigen oder korrigieren, und beide haben eine gemeinsame Grundlage.',
            },
            {
              text: 'Eine ausführliche Wiederholung aller Argumente aus dem Gespräch, damit sie nicht in Vergessenheit geraten.',
              correct: false,
              explanation:
                'Die Argumente haben ihren Zweck im Gespräch erfüllt. In der Mail lenken sie nur von den Vereinbarungen ab. Ausnahme: Die Führungskraft bittet ausdrücklich um eine Zusammenfassung für HR.',
            },
            {
              text: 'Ein allgemeines „Danke für das Gespräch, ich freue mich auf die Umsetzung" ohne Details.',
              correct: false,
              explanation:
                'Freundlich, aber nutzlos als Dokumentation. Ohne Betrag, Datum und Bedingungen hält die Mail nichts fest, worauf du dich später berufen könntest.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'salary-follow-up-q4',
          question:
            'Du hast vor einem Jahr Kriterien für eine Erhöhung vereinbart, sie nachweislich erfüllt – und bekommst wieder ein Nein ohne neue Begründung. Was ist eine sinnvolle Schlussfolgerung?',
          options: [
            {
              text: 'Das ist eine wichtige Information: Du forderst das Vereinbarte sachlich ein und prüfst parallel deine BATNA ernsthaft – etwa den externen Markt.',
              correct: true,
              explanation:
                'Richtig. Wer erfüllte Zusagen wiederholt nicht einlöst, zeigt dir, wie realistisch deine Perspektive ist. Das ist kein Grund für Groll, aber für Konsequenz.',
            },
            {
              text: 'Du gibst dir noch mehr Mühe – irgendwann wird es schon jemand bemerken.',
              correct: false,
              explanation:
                'Mehr Mühe hilft wenig, wenn die Kriterien bereits erfüllt sind. Ohne Einfordern und ohne Alternative fehlt dir jede Verhandlungsmacht.',
            },
            {
              text: 'Du arbeitest ab sofort nur noch nach Vorschrift, damit die Führungskraft merkt, was ihr fehlt.',
              correct: false,
              explanation:
                'Dienst nach Vorschrift schadet vor allem dir: Er liefert im Nachhinein die Begründung für das Nein und verschlechtert deine Referenzen. Besser: klar einfordern und Alternativen prüfen.',
            },
          ],
        },
        {
          kind: 'scenario',
          id: 'salary-follow-up-s1',
          situation:
            'Vor sechs Wochen hat dir deine Führungskraft im Gespräch eine Erhöhung auf 70.000 Euro „ab dem neuen Jahr" zugesagt. Eine Follow-up-Mail hast du nicht geschrieben. Jetzt ist Januar, und auf deiner Gehaltsabrechnung steht der alte Betrag. Was tust du?',
          choices: [
            {
              text: 'Du sprichst sie freundlich und konkret an: „Wir hatten im November die Erhöhung auf 70.000 Euro ab Januar vereinbart – auf meiner Abrechnung steht noch der alte Betrag. Kannst du kurz bei HR nachhaken?" Danach fasst du das Gespräch per Mail zusammen.',
              quality: 'best',
              feedback:
                'Genau richtig: sachlich, ohne Vorwurf, mit konkretem Bezug auf die Vereinbarung. Die Mail danach holt die fehlende Dokumentation nach – und nächstes Mal schreibst du sie direkt nach dem Gespräch.',
            },
            {
              text: 'Du wartest noch einen Monat – vielleicht wird die Erhöhung ja rückwirkend gezahlt.',
              quality: 'ok',
              feedback:
                'Möglich, aber riskant. Je länger du wartest, desto unschärfer wird die Erinnerung an die mündliche Zusage – und desto schwerer ist eine Klärung. Sprich es zeitnah an.',
            },
            {
              text: 'Du schreibst eine Mail an HR und die Bereichsleitung in Kopie: „Mir wurde eine Erhöhung zugesagt, die nicht umgesetzt wurde. Ich bitte um sofortige Klärung."',
              quality: 'bad',
              feedback:
                'Damit eskalierst du über den Kopf deiner Führungskraft hinweg, bevor du sie selbst gefragt hast. Vermutlich ist es ein Versäumnis, kein böser Wille – und jetzt steht sie vor der Bereichsleitung schlecht da. Erst direkt klären, dann eskalieren.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'salary-follow-up-f1',
          task: 'Dein Gespräch ist mit einem Teilergebnis zu Ende gegangen: Das Gehalt steigt ab April von 64.000 auf 67.000 Euro, über weitere 3.000 Euro wird im Oktober gesprochen, wenn du die Teamleitung erfolgreich übernommen hast (Kriterien: Team-Onboarding abgeschlossen, zwei Releases termingerecht). Die Führungskraft stimmt die Erhöhung mit HR ab. Schreibe die Follow-up-Mail.',
          placeholder: 'Betreff: …\n\nHallo …,\n\n…',
          sampleSolution:
            'Betreff: Zusammenfassung unseres Gesprächs vom 5. Februar\n\nHallo Frau Becker,\n\nvielen Dank für das offene und konstruktive Gespräch heute. Ich fasse kurz zusammen, was wir vereinbart haben:\n\n• Mein Jahresgehalt steigt zum 1. April von 64.000 € auf 67.000 € brutto.\n• Sie stimmen die Erhöhung mit HR ab.\n• Im Oktober sprechen wir über eine weitere Anpassung auf 70.000 € brutto, wenn ich die Teamleitung erfolgreich übernommen habe.\n• Kriterien dafür: Onboarding des Teams abgeschlossen, zwei Releases termingerecht ausgeliefert.\n• Für den Oktobertermin schicke ich Ihnen eine Einladung.\n\nGeben Sie mir gern kurz Bescheid, ob das so passt oder ob ich etwas anders verstanden habe.\n\nViele Grüße\nTobias Neumann',
          checklist: [
            'Der Betreff verweist eindeutig auf das Gespräch und sein Datum.',
            'Beträge sind als Bruttojahresgehalt mit Datum genannt.',
            'Die Kriterien für die zweite Stufe sind konkret und messbar festgehalten.',
            'Zuständigkeiten und nächste Schritte (HR-Abstimmung, Einladung für Oktober) sind klar.',
            'Die Mail endet mit der Bitte um Bestätigung und enthält keine neuen Forderungen.',
          ],
        },
        {
          kind: 'scenario',
          id: 'salary-follow-up-s2',
          situation:
            'Dein Gespräch endete mit einem Nein und einem Plan: Wenn der Kunde das Folgeprojekt beauftragt und du bis März die Zertifizierung hast, sprecht ihr im April über 70.000 Euro. Du hast das am selben Abend per Mail zusammengefasst und um Bestätigung gebeten. Nach zehn Tagen hat deine Führungskraft nicht geantwortet.',
          choices: [
            {
              text: 'Du lässt es dabei. Die Mail ist verschickt, und den Termin im April trägst du dir vorsorglich selbst in den Kalender ein.',
              quality: 'ok',
              feedback:
                'Besser als nichts: Die Mail existiert, der Termin steht. Aber im April kann es heißen: „So hatte ich das nicht gemeint." Ob Kriterien und Zahl gelten, weißt du erst mit einer Bestätigung.',
            },
            {
              text: 'Du schickst die Mail noch einmal, diesmal mit HR in Kopie, damit die Vereinbarung auch offiziell dokumentiert ist.',
              quality: 'bad',
              feedback:
                'HR in Kopie zu setzen, bevor du nachgefragt hast, wirkt wie ein Misstrauensvotum. Wahrscheinlich ist die Mail nur im Tagesgeschäft untergegangen. Erst direkt klären.',
            },
            {
              text: 'Du fragst am Ende des nächsten Jour fixe nach, ob die Zusammenfassung passt, und hältst ihr Ja in einer Zeile fest.',
              quality: 'best',
              feedback:
                'Eine unbestätigte Zusammenfassung ist nur deine Sicht. Die Nachfrage kostet eine Minute und klärt, ob Kriterien und Zahl bei ihr genauso angekommen sind. Ihr „Passt so" hältst du mit einer kurzen Antwort auf deine eigene Mail fest.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'salary-follow-up-f2',
          task: 'Nimm ein Gespräch aus den letzten Wochen, in dem etwas nur mündlich vereinbart wurde: mit deiner Führungskraft, der Projektleitung oder einem Kunden, zum Beispiel eine Zusage im Jour fixe oder eine Absprache nach dem Sprint-Review. Schreibe die Zusammenfassungs-Mail, die du innerhalb von 24 Stunden hättest schicken können: Vereinbarungen in Stichpunkten, offene Punkte mit Zuständigkeit und Frist, Bitte um Bestätigung. Steht ein solches Gespräch erst in den nächsten Tagen an, schreibe das Gerüst der Mail schon jetzt.',
          placeholder: 'Gespräch: …\n\nBetreff: …\n\nHallo …,\n\n…',
          sampleSolution:
            'Hier gibt es keine einzig richtige Lösung. Entscheidend ist, dass jemand, der nicht dabei war, die Mail ohne Rückfrage versteht. Ein Beispiel:\n\nGespräch: Jour fixe mit der Projektleiterin des Kunden. Sie hat mündlich zugesagt, zwei Key-User für den Abnahmetest freizustellen.\n\nBetreff: Zusammenfassung Jour fixe vom 2. Dezember: Abnahmetest\n\nHallo Frau Demir,\n\nvielen Dank für das Gespräch heute. Ich fasse kurz zusammen, was wir zum Abnahmetest vereinbart haben:\n\n• Der Abnahmetest läuft vom 12. bis 16. Januar.\n• Sie stellen dafür zwei Key-User aus dem Einkauf an allen fünf Tagen frei und nennen mir die Namen bis zum 11. Dezember.\n• Ich schicke Ihnen die Testfälle bis zum 18. Dezember.\n• Offen ist noch der Raum für die Testwoche. Das klären Sie bis zum 11. Dezember mit dem Standort.\n\nGeben Sie mir gern kurz Bescheid, ob das so passt oder ob ich etwas anders verstanden habe.\n\nViele Grüße\nJonas Brandt',
          checklist: [
            'Ich habe ein echtes Gespräch aus den letzten Wochen oder den kommenden Tagen gewählt.',
            'Jede Vereinbarung steht als eigener Stichpunkt da, mit Datum, Betrag oder Menge.',
            'Offene Punkte haben eine Zuständigkeit und eine Frist.',
            'Die Mail enthält nichts, was im Gespräch nicht vereinbart wurde.',
            'Sie endet mit der Bitte um Bestätigung oder Korrektur.',
          ],
        },
      ],
    },
  ],
}
