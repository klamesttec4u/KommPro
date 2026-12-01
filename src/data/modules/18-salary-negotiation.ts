import type { Module } from '@/types/content'

export const salaryNegotiation: Module = {
  id: 'salary-negotiation',
  title: 'Gehaltsverhandlung im Unternehmen',
  description:
    'Mehr Gehalt beim eigenen Arbeitgeber: den richtigen Zeitpunkt wählen, das Gespräch per Mail anfragen, Marktwert und Leistungsbilanz vorbereiten, souverän fordern, Einwände der Führungskraft beantworten – und das Ergebnis sauber festhalten, auch wenn es zunächst ein Nein ist.',
  category: 'communication',
  lessons: [
    {
      id: 'salary-timing-request',
      title: 'Timing & die Mail um einen Termin',
      theory: [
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
        {
          kind: 'example',
          title: 'Die Mail um einen Termin',
          bad: 'Betreff: Kurze Frage\n\nHi Markus,\n\nhast du die Tage mal ein paar Minuten? Muss was mit dir besprechen, ist mir echt wichtig. Ehrlich gesagt bin ich mit meinem Gehalt schon länger nicht mehr zufrieden, andere Firmen zahlen für meinen Job locker 10.000 € mehr. Ich hätte gern 72.000 €, sonst muss ich mir überlegen, wie es weitergeht.\n\nLG',
          good: 'Betreff: Termin: Gespräch zu meiner Gehaltsentwicklung\n\nHallo Markus,\n\nim letzten Jahr hat sich meine Rolle deutlich weiterentwickelt – unter anderem durch die technische Leitung im Portalprojekt und die Betreuung der beiden neuen Kolleginnen. Darüber und über meine Gehaltsentwicklung würde ich gern in Ruhe mit dir sprechen.\n\nPasst dir ein Termin von etwa 45 Minuten in den nächsten zwei Wochen, gern persönlich im Büro? Ich schicke dir gern eine Einladung, wenn du mir ein, zwei Slots nennst.\n\nViele Grüße\nJana',
        },
        {
          kind: 'example',
          title: 'Das Thema ansprechen, wenn ihr euch ohnehin seht',
          bad: '(Auf dem Weg aus dem Teammeeting) „Ach, übrigens, wo ich dich gerade sehe – können wir mal über mein Gehalt reden? Ich finde, da müsste echt mal was passieren."',
          good: '(Am Ende des Jour fixe, wenn die Projektpunkte durch sind) „Ich habe noch ein Anliegen, für das ich gern einen eigenen Termin hätte: Ich möchte mit dir über meine Gehaltsentwicklung sprechen. Ich schicke dir heute eine Einladung für nächste Woche – ist das okay?"',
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
          body: 'Im Gehaltsgespräch gewinnt selten, wer am geschicktesten redet – sondern wer am besten vorbereitet ist. Deine Führungskraft muss deine Erhöhung oft gegenüber der nächsten Ebene oder HR begründen. Je besser deine Argumente, desto leichter machst du ihr diese Aufgabe: Du lieferst ihr die Munition, mit der sie für dich kämpfen kann.\n\nDie Vorbereitung hat vier Teile: deinen Marktwert kennen, deine Leistungsbilanz belegen, drei Zahlen festlegen – und dir überlegen, was du tust, wenn es kein Ja gibt.',
        },
        {
          kind: 'text',
          heading: 'Teil 1: Marktwert recherchieren – objektive Kriterien statt Bauchgefühl',
          body: '„Ich finde, ich verdiene zu wenig" ist ein Gefühl. „Für meine Rolle mit fünf Jahren Erfahrung in unserer Region liegt das Marktgehalt laut drei Quellen zwischen 68.000 und 76.000 Euro" ist ein Argument. Das ist das Harvard-Prinzip der objektiven Kriterien angewandt auf dein Gehalt.\n\nGute Quellen sind Gehaltsreports und Gehaltsvergleichsportale (zum Beispiel von Jobbörsen und Bewertungsplattformen), der Entgeltatlas der Bundesagentur für Arbeit, Tarifverträge deiner Branche, Stellenanzeigen mit Gehaltsangabe für vergleichbare Rollen sowie Gespräche im Netzwerk oder mit Recruitern. Nutze mehrere Quellen und achte auf Vergleichbarkeit: gleiche Rolle, ähnliche Erfahrung, Region, Unternehmensgröße und Branche.\n\nIn Deutschland gibt es zudem einen gesetzlichen Hebel: Nach dem Entgelttransparenzgesetz können Beschäftigte in Betrieben mit mehr als 200 Mitarbeitenden Auskunft darüber verlangen, wie Kolleginnen und Kollegen des jeweils anderen Geschlechts in vergleichbarer Tätigkeit bezahlt werden (als Median). Die EU-Entgelttransparenzrichtlinie, die in nationales Recht umgesetzt werden muss, baut diese Rechte weiter aus. Prüfe, was in deinem Unternehmen aktuell gilt – oft hilft der Betriebsrat oder HR weiter.',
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
          body: 'Die SEAT-Methode kennst du aus dem Modul zur Consultant-Qualifizierung: Der Interview-Coach Richard McMunn (How2Become) lehrt sie als Gerüst für „Erzählen Sie etwas über sich" – Skills, Experience, Achievements, Type of Person. McMunn hat sie für das Vorstellungsgespräch entwickelt, nicht für die Gehaltsrunde. Sie lässt sich aber eins zu eins übertragen, denn die Aufgabe ist dieselbe: In wenigen Minuten belegen, was du kannst, was du erreicht hast – und was das Gegenüber davon hat.\n\nDer Unterschied liegt im Zeitraum und im Adressaten. Im Vorstellungsgespräch erzählst du deine Laufbahn einem Fremden. Im Gehaltsgespräch zeigst du deiner Führungskraft, was sich seit der letzten Gehaltsanpassung verändert hat. Sie kennt dich schon – deshalb zählen nicht die Aufgaben, die in deiner Stellenbeschreibung stehen, sondern das, was dazugekommen ist.\n\nS – Skills: Welche Fähigkeiten hast du dazugewonnen oder vertieft, die das Unternehmen gerade braucht?\nE – Experience: Wo hast du sie eingesetzt – neue Aufgaben, mehr Verantwortung, Zertifizierungen, Weiterbildungen?\nA – Achievements: Welcher Erfolg kam messbar heraus? Ein bis zwei Ergebnisse mit Zahl, jedes im STAR-Muster vorbereitet.\nT – Type of Person: Wie arbeitest du – und was hat das Unternehmen künftig davon? Dieser Satz ist dein Schlusspunkt und leitet direkt zur Forderung über.\n\nAuch hier gilt McMunns Warnung: Am häufigsten fehlen das messbare Achievement und der T-Abschluss. Wer nach der Bilanz einfach aufhört, lässt die Führungskraft selbst die Brücke zum Gehalt schlagen – und das tut sie selten zu deinen Gunsten.',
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
          kind: 'text',
          heading: 'Teil 4: Plan B und Alternativpaket',
          body: 'Was tust du, wenn deine Führungskraft kein oder nur ein kleines Plus anbieten kann? Wer darauf keine Antwort hat, nimmt entweder enttäuscht alles an oder reagiert verletzt. Das Konzept dahinter kennst du aus dem Modul Verhandeln: die BATNA, deine beste Alternative. Intern kann das bedeuten: ein Termin in sechs Monaten mit klaren Kriterien. Extern: ein anderes Jobangebot – aber nur, wenn es real ist und du es auch annehmen würdest.\n\nLege dir außerdem ein Alternativpaket zurecht. Wenn das Grundgehalt gedeckelt ist, gibt es oft Spielraum bei anderen Bausteinen: Einmalzahlung oder Bonus, Weiterbildung oder Zertifizierung, betriebliche Altersvorsorge, Jobrad oder Jobticket, zusätzliche Urlaubstage, mobiles Arbeiten, ein neuer Titel oder eine neue Rolle – und ein fester Termin für die nächste Gehaltsüberprüfung. Priorisiere vorher: Was ist dir davon wirklich etwas wert?',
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
        {
          kind: 'example',
          title: 'Ein Leistungsbeleg für das Gespräch',
          bad: '„Ich habe mich im letzten Jahr wirklich reingehängt, war immer da, wenn es brannte, und habe auch viele Überstunden gemacht. Ich glaube, das hat jeder gemerkt."',
          good: '„Im Frühjahr drohte das Kundenportal den Go-live zu verfehlen. Ich habe die Testautomatisierung aufgesetzt und die Abstimmung mit der Fachseite übernommen. Ergebnis: Wir sind pünktlich live gegangen, die Fehlermeldungen in den ersten drei Monaten lagen rund 40 Prozent unter dem letzten Release."',
        },
        {
          kind: 'example',
          title: 'Die eigenen Zahlen vorbereiten',
          bad: '„Ich gehe einfach mal rein und schaue, was er anbietet. Irgendwas um die zehn Prozent wäre schön – oder halt so viel wie möglich."',
          good: 'Aktuell: 64.000 € brutto/Jahr. Marktspanne für meine Rolle (3 Quellen): 68.000–76.000 €.\nForderung: 73.500 € · Ziel: 70.000 € · Untergrenze: 68.000 €.\nWenn darunter: Einmalzahlung + Zertifizierung + Überprüfung in 6 Monaten mit klaren Kriterien.',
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
      id: 'salary-conversation',
      title: 'Durchführung: das Gespräch in fünf Phasen',
      theory: [
        {
          kind: 'text',
          body: 'Du hast den Termin, du hast deine Zahlen – jetzt kommt das Gespräch selbst. Die gute Nachricht: Ein Gehaltsgespräch folgt einer klaren Dramaturgie. Wer sie kennt, muss nicht improvisieren und behält auch dann die Orientierung, wenn die Führungskraft zögert oder Einwände bringt.\n\nDas Gespräch hat fünf Phasen: Einstieg, Leistungsbilanz, Forderung, Verhandlung und Abschluss. Plane für ein 45-Minuten-Gespräch grob: fünf Minuten Einstieg, zehn Minuten Bilanz, die Forderung in einem Satz – und dann den Großteil der Zeit für das Gespräch darüber.',
        },
        {
          kind: 'text',
          heading: 'Phase 1 und 2: Einstieg und Leistungsbilanz',
          body: 'Der Einstieg ist kurz: Dank für den Termin, Ziel des Gesprächs nennen. Kein langer Smalltalk, keine Entschuldigung („Ich weiß, das Thema ist unangenehm …"). Wer sich für sein Anliegen entschuldigt, signalisiert, dass er es selbst nicht für berechtigt hält.\n\nDann folgt deine Leistungsbilanz – der wichtigste Teil, denn sie begründet alles, was danach kommt. Präsentiere drei Belege, nicht zehn: kurz, konkret, mit Ergebnis. Schließe mit einem Ausblick: Was wirst du künftig übernehmen? Sprich in Ich-Form und ohne Weichmacher. Nicht „Ich glaube, ich habe vielleicht ganz gut beigetragen", sondern „Ich habe die Testautomatisierung aufgesetzt – seitdem sind die Fehler nach Go-live um 40 Prozent gesunken."\n\nWichtig: Die Bilanz ist kein Monolog. Hol dir zwischendurch die Sicht deiner Führungskraft: „Wie hast du das Projekt erlebt?" Jede Zustimmung an dieser Stelle macht die spätere Forderung leichter – sie baut auf gemeinsam festgestellten Fakten auf.',
        },
        {
          kind: 'text',
          heading: 'Richards Regeln – übertragen auf die Leistungsbilanz im Gespräch',
          body: 'Gliedere deine Bilanz nach SEAT, so wie du sie in der Vorbereitung aufgeschrieben hast. Die Regeln, die Richard McMunn für die Selbstvorstellung im Vorstellungsgespräch mitgibt, passen fast unverändert auch hierher:\n\n1. Maßschneidern statt Standardtext: Richte Skills und Achievements an dem aus, was deiner Führungskraft und der Abteilung gerade wichtig ist – Teamziele, aktuelle Projekte, Engpässe. Ein Erfolg, der ihr Problem löst, wiegt schwerer als drei, die sie nicht interessieren.\n2. Kurz bleiben: Die Bilanz dauert rund zwei Minuten. Danach gibst du den Ball zurück („Wie hast du das erlebt?").\n3. Keine Stellenbeschreibung vortragen: „Ich kümmere mich ja um die Entwicklung, die Tickets und die Abstimmung" beschreibt deinen Job, nicht deinen Mehrwert. Und unbelegte Adjektive wie „zuverlässig" oder „engagiert" bringen – wie im Vorstellungsgespräch – keine Punkte.\n4. Keine Firmengeschichte: „Als ich vor sechs Jahren angefangen habe …" versteckt die relevanten Punkte in der Chronologie. Es zählt der Zeitraum seit der letzten Gehaltsanpassung.\n5. Privates bleibt draußen: Miete, Hausbau, Familie sind kein Teil der Bilanz.\n6. Mit dem Nutzen enden: Der T-Satz sagt, was das Unternehmen künftig von dir hat – und leitet direkt zu deiner Forderung über.\n7. Laut üben: Sprich Bilanz und Forderung mehrmals laut, am besten mit der Aufnahme-Funktion im Trainingsbereich. Was du nie laut gesagt hast, klingt im Gespräch holprig – und gerade bei der Zahl hört man jedes Zögern.\n\nDazu kommt ein Grundsatz, den McMunn in seinem Tutorial zur Gehaltsfrage betont: Eine Gehaltsverhandlung muss für beide Seiten ein Gewinn sein – der Arbeitgeber rechnet genauso wie du. Übertragen heißt das: Stell deine Forderung nicht als Ausgleich für erlittene Mühen dar, sondern als Gegenwert für das, was das Unternehmen bekommt und künftig bekommen wird.',
        },
        {
          kind: 'text',
          heading: 'Phase 3: Die Forderung – konkret, begründet, und dann schweigen',
          body: 'Jetzt nennst du deine Forderung. Drei Regeln dafür. Erstens: eine konkrete Zahl, als Bruttojahresgehalt. Nicht „etwas mehr", nicht „zehn bis fünfzehn Prozent". Wer eine Spanne nennt, hört von der Gegenseite fast immer nur den unteren Wert. Eine Zahl wie 73.500 statt 75.000 Euro wirkt zudem durchdacht; Verhandlungsstudien deuten darauf hin, dass präzise Anker zu kleineren Gegenangeboten führen als runde.\n\nZweitens: Die Begründung kommt mit. Ein Satz verknüpft deine Zahl mit Leistung und Markt: „Auf Basis meiner neuen Aufgaben und der Marktdaten für vergleichbare Rollen halte ich 73.500 Euro für angemessen."\n\nDrittens – und das ist das Schwierigste: Nach der Zahl schweigst du. Die Pause fühlt sich lang an, ist aber ganz normal: Deine Führungskraft denkt nach. Wer jetzt weiterredet, verhandelt gegen sich selbst („… also, es könnten auch 70.000 sein, wenn das zu viel ist …") und gibt Spielraum her, ohne dass die Gegenseite überhaupt etwas gesagt hat. Atme, halte Blickkontakt, warte.',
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
        {
          kind: 'example',
          title: 'Der Einstieg ins Gespräch',
          bad: '„Ähm, also, erstmal sorry, dass ich dich mit dem Thema behellige, ich weiß ja, dass gerade viel los ist und das Budget knapp ist … Ich wollte nur mal fragen, ob man beim Gehalt vielleicht irgendwann was machen könnte?"',
          good: '„Danke, dass du dir die Zeit nimmst. Ich möchte heute mit dir über meine Entwicklung im letzten Jahr sprechen – und darüber, wie sich das in meinem Gehalt widerspiegeln kann. Ich würde dir kurz zeigen, was sich bei mir verändert hat, und dann meinen Vorschlag machen."',
        },
        {
          kind: 'example',
          title: 'Die Leistungsbilanz im Gespräch – SEAT statt Stellenbeschreibung',
          bad: '„Also, du weißt ja, was ich hier so mache – Entwicklung, Tickets, Abstimmung mit dem Fachbereich, das Übliche halt. Ich bin jetzt seit sechs Jahren dabei, war immer zuverlässig und habe auch oft länger gemacht. Und ehrlich gesagt sind bei uns zu Hause die Kosten gerade ziemlich gestiegen. Ja … deshalb dachte ich, ich frag mal."',
          good: '„Seit unserem letzten Gehaltsgespräch hat sich meine Rolle deutlich verändert. [S] Ich moderiere inzwischen die Anforderungs-Workshops mit den Fachbereichen und habe mich in die SAP-Integration eingearbeitet. [E] Seit März habe ich die technische Leitung im Portalprojekt, dazu die Einarbeitung der beiden neuen Kolleginnen, und ich habe die Advanced-Zertifizierung abgelegt. [A] Das Portal ging pünktlich live, und seit ich die Workshops leite, gibt es rund ein Drittel weniger Nachbesserungen nach der Abnahme. [T] Ich übernehme Verantwortung, bevor sie verteilt wird – für das Folgeprojekt heißt das, die technische Leitung ist schon eingearbeitet. Wie hast du das letzte Jahr erlebt?"',
        },
        {
          kind: 'example',
          title: 'Die Forderung nennen',
          bad: '„Ich dachte so an irgendwas zwischen fünf und fünfzehn Prozent … also, wenn das überhaupt drin ist. Wenn nicht, ist es auch okay, ich will da jetzt keinen Stress machen. Vielleicht ginge ja auch weniger?"',
          good: '„Mit der technischen Leitung im Portalprojekt und der Einarbeitung der neuen Kolleginnen hat sich meine Rolle deutlich erweitert. Vergleichbare Positionen liegen am Markt zwischen 68.000 und 76.000 Euro. Auf dieser Basis halte ich ein Jahresgehalt von 73.500 Euro brutto für angemessen."\n(Pause. Blickkontakt. Warten.)',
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
          body: '„Dafür ist kein Budget da." – „Andere bekommen auch nicht mehr." – „Erst mal müssten Sie …" Fast jedes Gehaltsgespräch hat einen Moment, in dem die Führungskraft bremst. Viele hören darin ein Nein und geben auf. Dabei ist ein Einwand meist etwas anderes: eine Frage, ein Bedenken, eine Grenze, die sie selbst hat – oder schlicht ein Test, wie überzeugt du von deiner Forderung bist.\n\nDeine Aufgabe ist nicht, den Einwand wegzuargumentieren, sondern ihn zu verstehen – und dann einen Weg zu finden, der für beide funktioniert.',
        },
        {
          kind: 'text',
          heading: 'Das Grundmuster: anerkennen, nachfragen, Lösung anbieten',
          body: 'Für fast alle Einwände funktioniert derselbe Dreischritt. Erstens anerkennen: Zeig, dass du den Einwand gehört hast und ernst nimmst – ohne ihm zuzustimmen. „Ich verstehe, dass das Budget dieses Jahr eng ist." Zweitens nachfragen: Finde heraus, was hinter dem Einwand steckt. Ist das Budget wirklich ausgeschöpft oder nur für das Grundgehalt? Fehlt der Führungskraft ein Argument für die nächste Ebene? Zweifelt sie an deiner Leistung? „Heißt das, grundsätzlich siehst du meine Entwicklung genauso, und es geht nur um den Rahmen?" Drittens Lösung anbieten: Je nachdem, was dahintersteckt – andere Bausteine, ein späterer Zeitpunkt, Argumentationshilfe für die nächste Ebene, messbare Kriterien.\n\nWas du vermeiden solltest: sofort widersprechen („Das stimmt doch gar nicht"), dich rechtfertigen (lange Verteidigungsreden) oder einknicken („Okay, dann halt nicht"). Und: Drohe nicht mit Kündigung, wenn du nicht wirklich bereit bist zu gehen. Ein Bluff, der auffliegt, kostet dich Verhandlungsmacht für Jahre.',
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
          heading: 'Sonderfall: Du hast ein externes Angebot',
          body: 'Ein echtes Angebot eines anderen Arbeitgebers ist eine starke BATNA. Trotzdem gehört es nicht als Drohung an den Anfang. Besser: Verhandle zuerst mit deinen Argumenten. Bringst du das Angebot ins Spiel, dann sachlich und ohne Ultimatum: „Ich will offen sein: Ich habe ein Angebot vorliegen, das bei 76.000 Euro liegt. Ich arbeite gern hier und würde lieber bleiben – deshalb spreche ich zuerst mit dir."\n\nZwei Warnungen. Erstens: Nutze das nur, wenn das Angebot real ist und du es auch annehmen würdest. Sagt die Führungskraft „Dann nimm es an", musst du handeln können. Zweitens: Ein Gegenangebot zu bekommen heißt nicht, dass alles gut ist. Frag dich ehrlich, ob das Geld der eigentliche Grund für deine Wechselgedanken war – oder ob Themen wie Entwicklung, Führung oder Aufgaben ungelöst bleiben.',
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
        {
          kind: 'example',
          title: 'Die Führungskraft sagt: „Dafür ist dieses Jahr kein Budget da."',
          bad: '„Ach so … okay, verstehe ich. Dann versuchen wir es halt nächstes Jahr wieder."',
          good: '„Danke für die Offenheit. Gilt das für das Grundgehalt oder generell? Ich frage, weil es mir um eine Anerkennung meiner neuen Rolle geht. Wenn das Grundgehalt in diesem Jahr nicht geht – wäre eine Einmalzahlung für das Portalprojekt möglich? Und wann plant ihr das Budget für das nächste Jahr? Dann würde ich gern vorher konkret mit dir festlegen, wie es weitergeht."',
        },
        {
          kind: 'example',
          title:
            'Die Führungskraft sagt: „Wenn Sie die Teamleitung erst mal ein Jahr gut machen, reden wir."',
          bad: '„Ein ganzes Jahr? Ich mache den Job doch schon seit drei Monaten. Das ist doch nur eine Ausrede, um nichts zahlen zu müssen."',
          good: '„Das ist ein fairer Gedanke – ich will mich gern beweisen. Lass uns das konkret machen: Welche zwei, drei Ziele müsste ich erreichen, damit du sagst ‚Das passt‘? Wenn ich die erreiche – könnten wir dann jetzt schon festhalten, dass mein Gehalt zum 1. Juli auf 70.000 Euro steigt? Und nach sechs Monaten setzen wir uns zu einer Zwischenbilanz zusammen."',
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
          body: 'Wenn du aus dem Gespräch kommst, ist die Verhandlung noch nicht vorbei. Mündliche Zusagen sind schnell vergessen, falsch erinnert oder gehen unter, wenn die Führungskraft wechselt. Und wenn das Ergebnis enttäuschend war, entscheidet dein Verhalten in den nächsten Tagen darüber, ob die nächste Runde besser läuft.\n\nDiese Lektion behandelt die letzte Phase: das Ergebnis sichern, nachfassen und mit einem Nein so umgehen, dass es zu einem „Noch nicht" wird.',
        },
        {
          kind: 'text',
          heading: 'Das Ergebnis sichern: zusammenfassen, Mail schicken, Umsetzung prüfen',
          body: 'Schon im Gespräch fasst du am Ende zusammen, was vereinbart ist: Betrag, Zeitpunkt, Bedingungen, nächste Schritte. Innerhalb von 24 Stunden folgt eine kurze Follow-up-Mail. Sie ist kein Misstrauensvotum, sondern professionell – und sie hilft auch deiner Führungskraft, die das Ergebnis vielleicht an HR weitergeben muss.\n\nDie Mail enthält: Dank für das Gespräch, die Vereinbarungen in Stichpunkten (Betrag als Bruttojahresgehalt, ab wann, ggf. Kriterien und Termine), offene Punkte mit Zuständigkeit und Frist – und die Bitte um kurze Bestätigung oder Korrektur. Sie enthält keine neuen Forderungen und keine Nachverhandlung.\n\nAnschließend prüfst du die Umsetzung: Eine Gehaltsänderung wird üblicherweise schriftlich bestätigt, etwa durch einen Nachtrag zum Arbeitsvertrag oder ein Schreiben von HR. Kontrolliere die erste Gehaltsabrechnung mit dem neuen Betrag. Und trag dir vereinbarte Folgetermine in den Kalender – lädst du selbst ein, geraten sie nicht in Vergessenheit.',
        },
        {
          kind: 'text',
          heading: 'Wenn die Antwort Nein ist: aus „Nein" ein „Noch nicht" machen',
          body: 'Ein Nein tut weh, auch wenn man es sachlich nimmt. Du darfst Enttäuschung zeigen – ehrlich und ruhig: „Das enttäuscht mich, ehrlich gesagt." Was du vermeiden solltest: beleidigt das Gespräch beenden, Vorwürfe machen oder in den Wochen danach demonstrativ Dienst nach Vorschrift machen. Das bestätigt im Nachhinein jede Entscheidung gegen dich.\n\nStattdessen nutzt du das Nein als Information. Die wichtigste Frage: „Was müsste passieren, damit du meinem Vorschlag zustimmen kannst?" Daraus entsteht im besten Fall ein Plan: zwei, drei messbare Kriterien, ein fester Termin für die nächste Überprüfung (zum Beispiel in sechs Monaten) und, wenn möglich, die Zahl, die dann gilt. Halte auch das in einer Follow-up-Mail fest. Prüfe außerdem dein Alternativpaket: Vielleicht geht beim Grundgehalt nichts, aber bei Weiterbildung, Einmalzahlung oder Arbeitszeit.\n\nUnd dann die ehrliche Bilanz für dich selbst: Gibt es eine realistische Perspektive? Wenn auch nach erfüllten Kriterien und mehreren Anläufen nichts passiert und dein Gehalt deutlich unter dem Markt liegt, ist das eine wichtige Information. Dann ist es Zeit, deine BATNA ernsthaft zu prüfen – ohne Groll, aber mit Konsequenz.',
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
        {
          kind: 'example',
          title: 'Die Follow-up-Mail nach dem Gespräch',
          bad: 'Betreff: Gespräch\n\nHi Markus,\n\ndanke nochmal für vorhin! Ich gehe dann davon aus, dass das mit der Erhöhung klargeht, wie besprochen. Ach so, und wegen dem Homeoffice-Tag und der Zertifizierung hatten wir ja auch gesprochen, das wäre auch super.\n\nLG Jana',
          good: 'Betreff: Zusammenfassung unseres Gesprächs vom 12.11.\n\nHallo Markus,\n\nvielen Dank für das offene Gespräch heute. Ich fasse kurz zusammen, was wir vereinbart haben:\n\n• Mein Jahresgehalt steigt zum 1. Januar auf 70.000 € brutto.\n• Die Kosten für die Mendix-Advanced-Zertifizierung im ersten Quartal übernimmt das Unternehmen.\n• Du stimmst die Erhöhung bis Ende November mit HR ab.\n• Im Juni setzen wir uns zu einer Zwischenbilanz zur Teamleitung zusammen – ich schicke dir dafür eine Einladung.\n\nGib mir gern kurz Bescheid, ob das so passt oder ich etwas anders verstanden habe.\n\nViele Grüße\nJana',
        },
        {
          kind: 'example',
          title: 'Reaktion auf ein klares Nein',
          bad: '„Okay. Dann weiß ich ja Bescheid, was meine Arbeit hier wert ist. Ich denke, dann muss ich mir mal überlegen, ob ich hier noch richtig bin."',
          good: '„Das enttäuscht mich, ehrlich gesagt – ich hatte mir mehr erhofft. Mir ist aber wichtig, dass wir eine Perspektive haben: Was müsste aus deiner Sicht passieren, damit du meinem Vorschlag zustimmen kannst? … Gut. Dann lass uns diese zwei Ziele festhalten und uns im Mai noch einmal zusammensetzen. Ich schicke dir eine kurze Zusammenfassung."',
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
      ],
    },
  ],
}
