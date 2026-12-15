import type { Module } from '@/types/content'

export const meetingsModeration: Module = {
  id: 'meetings-moderation',
  title: 'Meetings & Moderation',
  description:
    'Weniger, kürzere, bessere Meetings: saubere Vorbereitung mit Agenda und Ziel, souveräne Moderation und Ergebnisse, die nicht im Sande verlaufen.',
  category: 'communication',
  lessons: [
    {
      id: 'meetings-prep',
      title: 'Meetings vorbereiten',
      theory: [
        {
          kind: 'text',
          heading: 'Zwei Stunden Workshop, kein Ergebnis',
          body: 'Dienstag, 10 Uhr, Anforderungs-Workshop beim Kunden. Du hast eingeladen mit dem Betreff „Workshop Reklamationsprozess", zwei Stunden, elf Personen aus Kundenservice, Lager und IT. Es wird lebhaft diskutiert, du füllst vier Seiten Notizen. Um 11:50 Uhr fragst du, welche Reklamationsarten ins erste Release sollen. Antwort aus der Runde: „Das muss Frau Albrecht entscheiden." Frau Albrecht leitet den Kundenservice und war nicht eingeladen.\n\nDer Workshop war nicht schlecht moderiert, er war schlecht vorbereitet. Die Einladung nannte ein Thema, aber kein Ziel. Niemand wusste, ob gesammelt oder entschieden werden soll, und die eine Person, die entscheiden darf, fehlte. Diese Lektion gibt dir die Fragen, die du vor jeder Einladung klärst: ob es den Termin braucht, was am Ende feststehen soll, wer dafür im Raum sein muss und was alle vorher wissen müssen.',
        },
        {
          kind: 'text',
          heading: 'Braucht es dieses Meeting überhaupt?',
          body: 'Meetings gehören zu den teuersten Kommunikationsformen im Unternehmen: Acht Personen, eine Stunde – das ist ein voller Arbeitstag an Kapazität. Trotzdem werden sie oft angesetzt wie Kaffeepausen: aus Gewohnheit, ohne Ziel, als Serientermin bis in alle Ewigkeit. Die wichtigste Vorbereitung passiert deshalb vor der Einladung, mit der Frage: Braucht es dieses Meeting überhaupt?\n\nEin Meeting lohnt sich, wenn echte Interaktion nötig ist: diskutieren, abwägen, gemeinsam entscheiden, Konflikte klären, kreativ arbeiten. Reine Informationsweitergabe braucht kein Meeting – dafür gibt es Mail, Kanal-Post oder ein kurzes Dokument. Die Faustregel: Wenn am Ende des Meetings nichts anderes herauskommen kann, als am Anfang schon feststand, war es eine Mail in Verkleidung. Das gilt auch für Regeltermine: Ein Jour fixe ohne gefüllte Agenda wird abgesagt oder verkürzt.',
        },
        {
          kind: 'flow',
          title: 'Vier Fragen vor jeder Einladung',
          steps: [
            { label: 'Anlass', text: 'Braucht es Interaktion, oder reicht eine Mail?' },
            { label: 'Ziel', text: 'Was soll am Ende feststehen?' },
            { label: 'Kreis', text: 'Wer entscheidet, wer trägt bei?' },
            { label: 'Agenda', text: 'Was müssen alle vorher wissen?' },
          ],
          caption: 'Erst wenn alle vier Fragen beantwortet sind, geht die Einladung raus.',
        },
        {
          kind: 'example',
          title: 'Im Chat: Ein Kollege möchte „kurz alle zusammenholen"',
          bad: '„Klar, ich stelle uns für morgen 30 Minuten ein. Wen soll ich alles einladen?"',
          good: '„Geht es um das Update zur neuen Deployment-Pipeline? Das ist reine Info: Schreib es als Post in den Teamkanal, Rückfragen im Thread. Wenn danach etwas zu entscheiden ist, holen wir die drei Betroffenen für 15 Minuten zusammen."',
          note: 'Die Rückfrage klärt zuerst, ob überhaupt Interaktion gebraucht wird. Der Kollege bekommt trotzdem, was er will: Alle erfahren es, und für offene Fragen gibt es einen Weg.',
        },
        {
          kind: 'text',
          heading: 'Zieltyp klären: Information, Diskussion oder Entscheidung?',
          body: 'Jeder Agendapunkt – und idealerweise das ganze Meeting – hat einen von drei Zieltypen. Der Zieltyp gehört sichtbar in die Agenda, denn er verändert alles: die Vorbereitung der Teilnehmenden, den Zeitbedarf und die Erwartung.',
        },
        {
          kind: 'table',
          headers: ['Zieltyp', 'Am Ende steht', 'Das brauchst du dafür'],
          rows: [
            [
              'Information',
              'Die Teilnehmenden haben etwas erfahren und konnten Rückfragen stellen.',
              'Sparsam einsetzen: Oft reicht die Schriftform. Im Meeting höchstens ein kurzer Block mit Rückfragen.',
            ],
            [
              'Diskussion',
              'Perspektiven und Argumente sind gesammelt. Eine Entscheidung fällt noch nicht.',
              'Eine klare Leitfrage und die Ansage, wer später entscheidet.',
            ],
            [
              'Entscheidung',
              'Ein Beschluss.',
              'Optionen und Entscheidungsgrundlagen liegen vorab vor, und die Entscheidungsbefugten sind anwesend.',
            ],
          ],
        },
        {
          kind: 'text',
          body: 'Nichts frustriert mehr als eine einstündige Diskussion, nach der es heißt: „Entschieden wird woanders." Umgekehrt scheitern Entscheidungsmeetings, wenn die Hälfte der Runde die Optionen zum ersten Mal sieht. Ein guter Agendapunkt ist deshalb als Frage mit Zieltyp formuliert: „Entscheidung: Verschieben wir den Release auf KW 46 – ja oder nein?" statt „Thema Release". Eine feste Reihenfolge schreibt der Zieltyp nicht vor. Oft ist es klug, mit dem wichtigsten Entscheidungspunkt zu starten, solange alle frisch sind.',
        },
        {
          kind: 'example',
          title: 'Agenda für den Anforderungs-Workshop beim Kunden',
          bad: '„TOP 1: Reklamationsprozess (120 Min)"',
          good: '„1. Diskussion: Wo verlieren Sie im heutigen Ablauf am meisten Zeit? (40 Min, alle)\n2. Entscheidung: Welche drei Reklamationsarten bilden wir im ersten Release ab? (30 Min, Grundlage: Auswertung im Anhang, es entscheidet Frau Albrecht)"',
          note: 'Aus dem Schlagwort werden zwei Fragen mit unterschiedlichem Zieltyp. Der Kunde sieht vorab, dass in Punkt 2 entschieden wird – und dass Frau Albrecht dafür im Raum sein muss.',
        },
        {
          kind: 'text',
          heading: 'Agenda, Teilnehmerkreis und Rollen',
          body: 'Die Agenda geht mit der Einladung raus – nicht fünf Minuten vorher. Sie enthält pro Punkt: die Leitfrage, den Zieltyp, die Zeit und wer den Punkt einbringt. Material, das gelesen sein muss, hängt an der Einladung, mit klarer Ansage („Bitte vorab lesen, wir setzen es voraus").\n\nBeim Teilnehmerkreis gilt: so klein wie möglich. Jede zusätzliche Person verlängert Diskussionen und verdünnt Verantwortung. Wer nur informiert werden muss, bekommt das Protokoll – nicht die Einladung. Für Entscheidungen hilft die Frage: Wer entscheidet, wer trägt bei, wer muss nur Bescheid wissen?\n\nKlare Rollen machen den Unterschied zwischen Gespräch und Arbeitssitzung: Die Moderation führt durch die Agenda, achtet auf Zeit und Beteiligung – und hält sich inhaltlich zurück. Das Protokoll hält Ergebnisse und Action Items fest, also die vereinbarten Aufgaben (vorher festlegen, nicht am Ende suchen). Der Timekeeper achtet auf die Uhr und kann die Moderation entlasten. Wichtig: Wer stark eigene inhaltliche Interessen hat, moderiert besser nicht selbst – oder macht transparent, wann er die Moderatorenrolle kurz verlässt („Jetzt spreche ich mal als Fachseite …").',
        },
        {
          kind: 'circles',
          title: 'Wer gehört in den Termin? Der Kreis in drei Ringen',
          rings: [
            {
              label: 'Entscheidet',
              items: ['im Raum', 'Termin richtet sich nach ihr'],
            },
            {
              label: 'Trägt bei',
              items: ['im Raum', 'etwa die Key-User'],
            },
            {
              label: 'Muss nur Bescheid wissen',
              items: ['keine Einladung', 'bekommt das Protokoll'],
            },
          ],
          caption:
            'Nur die beiden inneren Ringe sitzen im Termin. Der äußere erfährt das Ergebnis schriftlich.',
        },
        {
          kind: 'example',
          title: 'Meeting-Einladung an das Projektteam',
          good: 'Betreff: „Entscheidung Release-Termin – Mi 10:00–10:45, bitte Optionspapier vorab lesen"\n\nAgenda: 1. Entscheidung: Release am 15.11. halten oder auf KW 48 schieben? (30 Min, Grundlage: Optionspapier im Anhang, Entscheidung durch Produktleitung) – 2. Info: neuer Staging-Prozess (10 Min, Rückfragen) – Protokoll: Jana.',
          bad: 'Betreff: „Jour Fixe"\n\n„Hallo zusammen, lasst uns mal wieder zusammensetzen, es gibt einiges zu besprechen. Ich habe mal eine Stunde geblockt und das halbe Haus eingeladen, dann sind alle im Boot. Agenda machen wir dann im Termin."',
          note: 'Die erste Einladung verrät weder Ziel noch Vorbereitung und lädt vorsorglich alle ein. Die zweite sagt schon im Betreff, was entschieden wird und was gelesen sein muss. Wer sie bekommt, weiß, wofür er gebraucht wird.',
        },
        {
          kind: 'example',
          title: 'Der Kunde zum Sprint-Review: „Laden Sie am besten die ganze Abteilung ein."',
          bad: '„Gern, dann schicke ich den Termin an den Abteilungsverteiler."',
          good: '„Ich verstehe, dass alle den Stand kennen sollen. Mein Vorschlag: Im Review sitzen die drei Key-User, die Rückmeldung geben, und Sie als Entscheider. Die Abteilung bekommt am selben Tag eine Zusammenfassung mit Screenshots. Passt das für Sie?"',
          note: 'Hinter dem Wunsch steckt das Anliegen, niemanden zu übergehen. Der Vorschlag erfüllt es, ohne dass zwanzig Leute zuhören. Und du stimmst ihn ab, statt den Kreis eigenmächtig zu ändern.',
        },
        {
          kind: 'text',
          heading: 'Woran Vorbereitung scheitert',
          body: 'Schlechte Vorbereitung fühlt sich im Moment nicht wie ein Fehler an, sondern wie Zeitersparnis. Die Rechnung kommt im Termin. An diesen Gewohnheiten erkennst du sie bei dir selbst:',
        },
        {
          kind: 'table',
          headers: ['Gewohnheit', 'Daran erkennst du sie', 'Gegenmittel'],
          rows: [
            [
              'Thema statt Ziel',
              'Dein Betreff ist ein Schlagwort („Schnittstellen", „Jour fixe"). Du kannst nicht in einem Satz sagen, was danach feststehen soll.',
              'Zuerst den Ergebnissatz schreiben, daraus die Leitfragen ableiten.',
            ],
            [
              'Alle ins Boot',
              'Du lädst Leute ein, damit sich niemand übergangen fühlt. Im Termin schweigt die Hälfte oder arbeitet nebenher.',
              'Sortieren: entscheidet, trägt bei, muss nur Bescheid wissen. Die dritte Gruppe bekommt das Protokoll.',
            ],
            [
              'Agenda auf den letzten Drücker',
              'Die Agenda entsteht kurz vorher oder erst im Termin. Niemand hat das Material gelesen.',
              'Agenda und Material mit der Einladung verschicken und sagen, was vorausgesetzt wird.',
            ],
            [
              'Entscheiden ohne Entscheider',
              'Am Ende heißt es: „Das müssen wir noch mit Frau Albrecht abstimmen."',
              'Vorher klären, wer entscheiden darf, und den Termin nach dieser Person richten.',
            ],
            [
              'Rollen dem Zufall überlassen',
              'Du moderierst, schreibst mit und diskutierst mit. Danach fehlt die Hälfte der Ergebnisse.',
              'Das Protokoll vorher vergeben und die eigene Meinung als Fachbeitrag ansagen.',
            ],
          ],
        },
        {
          kind: 'text',
          heading: 'Zehn Minuten vor dem Versenden',
          body: 'Bevor du die Einladung abschickst, geh diese fünf Schritte durch:\n\n1. Schreib in einem Satz auf, was am Ende des Termins feststehen soll. Gelingt dir das nicht, ist der Termin noch nicht reif.\n2. Formuliere jeden Agendapunkt als Frage und setz Zieltyp, Zeit und einen Namen dazu.\n3. Geh die Teilnehmerliste Name für Name durch: entscheidet, trägt bei oder muss nur Bescheid wissen?\n4. Häng das Material an und sag, was gelesen sein muss.\n5. Lege fest, wer moderiert und wer protokolliert. Beim Kunden: Stimm die Agenda vorher mit deinem Ansprechpartner ab.',
        },
        {
          kind: 'phrases',
          title: 'Sätze zum Mitnehmen',
          items: [
            {
              situation: 'Jemand bittet dich, einen Termin einzustellen',
              phrase: 'Was soll am Ende des Termins feststehen?',
            },
            {
              situation: 'Der Kunde möchte den Kreis vergrößern',
              phrase: 'Wer von ihnen soll mitentscheiden, und wem reicht das Ergebnis?',
            },
            {
              situation: 'Du verschickst Material vorab',
              phrase: 'Bitte lesen Sie das Optionspapier vorher. Wir setzen es im Termin voraus.',
            },
            {
              situation: 'Es wird diskutiert, entschieden wird später',
              phrase: 'Heute sammeln wir Argumente. Entscheiden wird Frau Albrecht am Donnerstag.',
            },
            {
              situation: 'Ein Regeltermin hat keine Themen',
              phrase:
                'Für morgen liegt nichts zur Entscheidung vor. Ich sage den Termin ab und schicke den Stand schriftlich.',
            },
            {
              situation: 'Die Person, die entscheidet, kann nicht kommen',
              phrase: 'Ohne Sie können wir nicht entscheiden. Wann passt es Ihnen diese Woche?',
            },
            {
              situation: 'Du moderierst und hast selbst eine Meinung',
              phrase: 'Jetzt spreche ich kurz als Entwickler, nicht als Moderator.',
            },
          ],
        },
        {
          kind: 'keypoints',
          title: 'Das Wichtigste in Kürze',
          points: [
            'Erste Frage: Braucht es das Meeting? Reine Information ist eine Mail, kein Termin.',
            'Jeder Agendapunkt hat einen Zieltyp: Information, Diskussion oder Entscheidung – und der steht in der Agenda.',
            'Agendapunkte als Leitfragen formulieren, mit Zeitansatz und Verantwortlichem.',
            'Teilnehmerkreis so klein wie möglich: Wer nur informiert werden muss, bekommt das Protokoll.',
            'Rollen vor dem Meeting klären: Moderation, Protokoll, ggf. Timekeeper.',
            'Beim Kunden: Agenda vorher mit dem Ansprechpartner abstimmen und sicherstellen, dass die Person im Raum ist, die entscheiden darf.',
          ],
        },
      ],
      exercises: [
        {
          kind: 'quiz',
          id: 'meetings-prep-q1',
          question: 'Wann ist ein Meeting die richtige Kommunikationsform?',
          options: [
            {
              text: 'Wenn echte Interaktion nötig ist – diskutieren, gemeinsam entscheiden, Konflikte klären. Reine Informationsweitergabe geht besser schriftlich.',
              correct: true,
              explanation:
                'Genau: Der Mehrwert eines Meetings liegt im Austausch in Echtzeit. Steht das Ergebnis vorher fest oder fließt die Information nur in eine Richtung, ist ein Meeting Verschwendung von Team-Kapazität.',
            },
            {
              text: 'Immer wenn ein Thema wichtig ist – wichtige Themen verdienen einen Termin.',
              correct: false,
              explanation:
                'Wichtigkeit allein rechtfertigt kein Meeting: Auch eine wichtige Information kann als Dokument mit Rückfrage-Möglichkeit effizienter sein. Entscheidend ist, ob Interaktion gebraucht wird.',
            },
            {
              text: 'Regelmäßig im festen Rhythmus, damit das Team im Austausch bleibt – unabhängig davon, ob es konkrete Themen gibt.',
              correct: false,
              explanation:
                'Serientermine ohne Inhalt sind die größten Zeitfresser. Regeltermine sind nur sinnvoll, wenn sie verlässlich gefüllte Agenden haben – sonst: absagen oder verkürzen.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'meetings-prep-q2',
          question:
            'Warum sollte der Zieltyp (Information / Diskussion / Entscheidung) für jeden Agendapunkt ausgewiesen werden?',
          options: [
            {
              text: 'Er steuert Vorbereitung und Erwartung: Teilnehmende wissen, ob sie Input liefern, mitdiskutieren oder entscheiden sollen – und Frust über „scheinbare" Mitbestimmung wird vermieden.',
              correct: true,
              explanation:
                'Richtig: Eine Diskussion, nach der „woanders entschieden" wird, frustriert – ebenso eine Entscheidungsrunde, in der niemand die Optionen kennt. Der Zieltyp macht das Spielfeld vor dem Anpfiff klar.',
            },
            {
              text: 'Der Zieltyp ist eine Formalie für das Protokoll, damit es später einheitlich archiviert werden kann.',
              correct: false,
              explanation:
                'Es geht nicht um Archivierung: Der Zieltyp verändert, wie sich Teilnehmende vorbereiten, wie viel Zeit der Punkt braucht und ob Entscheidungsbefugte dabei sein müssen.',
            },
            {
              text: 'Damit Informations-Punkte immer an den Anfang des Meetings gelegt werden können.',
              correct: false,
              explanation:
                'Eine feste Reihenfolge schreibt der Zieltyp nicht vor – oft ist es sogar klug, mit dem wichtigsten Entscheidungspunkt zu starten, solange alle frisch sind.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'meetings-prep-q3',
          question: 'Nach welchem Prinzip stellst du den Teilnehmerkreis eines Meetings zusammen?',
          options: [
            {
              text: 'So klein wie möglich: Wer nur informiert werden muss, bekommt das Protokoll statt der Einladung – jede zusätzliche Person verlängert Diskussionen und verdünnt Verantwortung.',
              correct: true,
              explanation:
                'Richtig: Die Leitfragen sind „Wer entscheidet, wer trägt bei, wer muss nur Bescheid wissen?" Nur die ersten beiden Gruppen gehören in den Termin – die dritte wird mit dem Ergebnis versorgt.',
            },
            {
              text: 'Lieber großzügig einladen: Wer dabei war, fühlt sich einbezogen und kann sich später nicht beschweren.',
              correct: false,
              explanation:
                'Das „Alle-ins-Boot"-Prinzip ist teuer: Acht passive Zuhörer kosten einen Arbeitstag an Kapazität, und große Runden entscheiden schlechter. Einbezogen fühlt man sich auch durch ein gutes Ergebnis-Update.',
            },
            {
              text: 'Immer die komplette Hierarchiekette einladen, damit Entscheidungen sofort abgesegnet werden können.',
              correct: false,
              explanation:
                'Entscheidend ist, dass die tatsächlich Entscheidungsbefugten für die konkrete Frage anwesend sind – nicht die ganze Leiter. Unnötige Hierarchie im Raum verändert zudem die Diskussionskultur.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'meetings-prep-q4',
          question: 'Wann und in welcher Form sollte die Agenda bei den Teilnehmenden ankommen?',
          options: [
            {
              text: 'Mit der Einladung – pro Punkt mit Leitfrage, Zieltyp, Zeitansatz und Verantwortlichem; Lesematerial hängt mit klarer Ansage an.',
              correct: true,
              explanation:
                'Genau: Nur wer die Agenda vorab kennt, kann sich vorbereiten – und ein Punkt wie „Entscheidung: Release verschieben – ja oder nein?" sagt deutlich mehr als das Schlagwort „Thema Release".',
            },
            {
              text: 'Zu Beginn des Meetings gemeinsam erstellen – dann ist sie demokratisch legitimiert und aktuell.',
              correct: false,
              explanation:
                'Das kostet die wertvollsten Minuten des Termins und macht Vorbereitung unmöglich: Niemand konnte Material lesen oder Optionen durchdenken. Die Agenda ist Vorbereitung, kein Tagesordnungspunkt.',
            },
            {
              text: 'Eine Agenda ist bei eingespielten Teams verzichtbar – man kennt die Themen ja.',
              correct: false,
              explanation:
                'Gerade Regeltermine ohne Agenda verkommen zu Plauderrunden. Die Agenda mit Leitfragen und Zieltypen ist das Werkzeug, das aus einem Treffen eine Arbeitssitzung macht – auch im besten Team.',
            },
          ],
        },
        {
          kind: 'scenario',
          id: 'meetings-prep-s1',
          situation:
            'Dein Chef bittet dich, „ein Meeting mit allen Stakeholdern" zum neuen Intranet aufzusetzen. Du zählst durch: Das wären 14 Personen. Eigentlich geht es nur darum, dass drei Fachbereiche ihre Anforderungen priorisieren – der Rest soll informiert bleiben.',
          choices: [
            {
              text: 'Dem Chef einen Alternativvorschlag machen: ein 45-Minuten-Arbeitstermin mit den drei Fachbereichsvertretern zur Priorisierung (Zieltyp: Entscheidung), danach ein kurzes Ergebnis-Update an alle 14 per Mail.',
              quality: 'best',
              feedback:
                'Sehr gut: Du trennst Mitwirkende von Informierten – die Entscheidung fällt im kleinen, arbeitsfähigen Kreis, und niemand verliert eine Stunde fürs Zuhören. Dass du den Vorschlag mit dem Chef abstimmst, statt seine Bitte stillschweigend zu ändern, ist genau richtig.',
            },
            {
              text: 'Alle 14 Personen zu 90 Minuten einladen – der Chef hat es so gesagt, und so fühlt sich niemand übergangen.',
              quality: 'bad',
              feedback:
                '21 Personenstunden für ein Thema, das drei Personen betrifft: Elf Teilnehmende sitzen passiv dabei, die Diskussion zerfasert, und die Priorisierung wird in großer Runde eher schwieriger als leichter. „Niemand fühlt sich übergangen" lässt sich mit einem guten Ergebnis-Update günstiger haben.',
            },
            {
              text: 'Nur die drei Fachbereiche einladen und die übrigen elf stillschweigend weglassen – merkt schon keiner.',
              quality: 'ok',
              feedback:
                'Der Teilnehmerkreis stimmt – aber zwei Fehler: Du änderst den Auftrag deines Chefs ohne Rücksprache, und die übrigen Stakeholder bleiben ganz ohne Information. Wenn das auffliegt, wirkt es wie Ausgrenzung. Die saubere Variante: Rücksprache plus Info-Mail an den Rest.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'meetings-prep-f1',
          task: 'Erstelle eine Agenda für ein 45-Minuten-Meeting zum Thema „Kundenportal: Beschwerden über lange Ladezeiten". Teilnehmende: du (Produkt), zwei Entwickler, eine Support-Kollegin. Formuliere 3 Agendapunkte jeweils mit Leitfrage, Zieltyp (Information/Diskussion/Entscheidung) und Zeitansatz – und lege fest, wer moderiert und wer protokolliert.',
          placeholder:
            '1. … (Zieltyp, Zeit)\n2. … (Zieltyp, Zeit)\n3. … (Zieltyp, Zeit)\nModeration: …\nProtokoll: …',
          sampleSolution:
            '1. Was wissen wir? Beschwerdelage aus dem Support und Performance-Messwerte (Information, 10 Min, Input: Support + Entwicklung)\n2. Welche Ursachen und Lösungsoptionen sehen wir, und was kosten sie? (Diskussion, 20 Min)\n3. Welche Maßnahme setzen wir im nächsten Sprint um, und wer übernimmt sie? (Entscheidung, 10 Min)\nPuffer: 5 Min\nModeration: ich (Produkt) – bei Punkt 2 gebe ich meine inhaltliche Einschätzung explizit als Fachbeitrag ab.\nProtokoll: Support-Kollegin hält Beschlüsse und Action Items direkt im geteilten Dokument fest.',
          checklist: [
            'Ich habe jeden Agendapunkt als Leitfrage formuliert, nicht als Schlagwort.',
            'Jeder Punkt hat einen Zieltyp (Information / Diskussion / Entscheidung).',
            'Die Zeitansätze summieren sich realistisch auf die Meetingdauer (inkl. Puffer).',
            'Ich habe Moderation und Protokoll vorab festgelegt.',
            'Der Entscheidungspunkt macht klar, was am Ende konkret feststehen soll.',
          ],
        },
        {
          kind: 'scenario',
          id: 'meetings-prep-s2',
          situation:
            'Donnerstagnachmittag. Herr Brandt, Projektleiter beim Kunden, schreibt dir: „Bitte stellen Sie für Dienstag einen Workshop Schnittstellen ein, zwei Stunden. Teilnehmerliste anbei." Die Liste hat zwölf Namen aus vier Abteilungen. Was der Workshop ergeben soll, steht nicht in der Mail.',
          choices: [
            {
              text: 'Herrn Brandt kurz anrufen und fragen, was am Dienstagmittag feststehen soll. Danach Leitfragen mit Zieltyp vorschlagen und mit ihm den Kreis durchgehen.',
              quality: 'best',
              feedback:
                'Du klärst das Ziel, bevor du etwas verschickst – bei dem, der den Termin will. Erst mit dem Ziel lässt sich sagen, wer von den zwölf entscheidet oder beiträgt und wem das Protokoll reicht. Weil du den Kreis mit Herrn Brandt durchgehst, änderst du seinen Auftrag nicht hinter seinem Rücken.',
            },
            {
              text: 'Den Termin an alle zwölf verschicken und eine eigene Agenda mit Leitfragen und Zeiten anhängen, so wie du das Ziel des Workshops aus dem Projektverlauf vermutest.',
              quality: 'ok',
              feedback:
                'Eine Agenda mit Leitfragen ist besser als keine. Aber du hast das Ziel geraten. Liegst du daneben, bereiten sich zwölf Leute auf die falschen Fragen vor, und ob die richtigen Entscheider dabei sind, weißt du auch nicht. Ein Anruf von fünf Minuten hätte beides geklärt.',
            },
            {
              text: 'Den Termin wie gewünscht an alle zwölf verschicken, Betreff „Workshop Schnittstellen", und die Agenda zu Beginn gemeinsam mit der Runde festlegen.',
              quality: 'bad',
              feedback:
                'Ein Thema, kein Ziel, zwölf Personen: Die Agenda im Termin zu bauen kostet die ersten zwanzig Minuten, niemand konnte sich vorbereiten, und ob jemand im Raum entscheiden darf, zeigt sich erst am Ende. Dass der Kunde es so bestellt hat, macht den Workshop nicht besser – er erwartet von dir, dass du ihn zum Ergebnis führst.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'meetings-prep-f2',
          task: 'Transfer auf deinen Alltag: Nimm einen Termin, den du in den nächsten Tagen selbst ansetzt oder moderierst – einen Workshop, ein Sprint-Review, einen Jour fixe. Steht gerade keiner an, nimm einen aus den letzten Wochen, der zäh lief. Bereite ihn nach den vier Fragen vor: Braucht es den Termin? Was soll am Ende feststehen? Wer muss dabei sein, und wem reicht das Protokoll? Schreibe dann die Agenda mit Leitfragen, Zieltyp und Zeit und lege Moderation und Protokoll fest.',
          placeholder:
            'Termin: …\nBraucht es ihn? …\nAm Ende steht fest: …\nIm Raum: … / Nur Protokoll: …\nAgenda:\n1. … (Zieltyp, Zeit)\n2. … (Zieltyp, Zeit)\nVorab lesen: …\nModeration: … Protokoll: …',
          sampleSolution:
            'Für deinen eigenen Termin gibt es keine einzig richtige Lösung. So kann eine vollständige Vorbereitung aussehen:\n\nTermin: Sprint-Review zum Urlaubsantrag-Modul, Donnerstag, 60 Minuten.\nBraucht es ihn? Ja: Die Key-User sollen die Freigabe selbst durchklicken, und es ist zu entscheiden, was in den nächsten Sprint kommt. Den Stand der übrigen Tickets schicke ich vorab schriftlich.\nAm Ende steht fest: Ist die zweistufige Freigabe abgenommen, und welche zwei Punkte haben im nächsten Sprint Vorrang?\nIm Raum: zwei Key-User aus der Personalabteilung, Frau Demir als Product Ownerin, ich. Nur Protokoll: die Abteilungsleitung und der Betriebsrat.\nAgenda:\n1. Information: Was ist seit dem letzten Review fertig geworden? (10 Min, ich)\n2. Diskussion: Wo hakt die Freigabe beim Durchklicken? (25 Min, Key-User)\n3. Entscheidung: Nehmen wir die Freigabe ab, und was hat im nächsten Sprint Vorrang? (20 Min, es entscheidet Frau Demir)\nPuffer: 5 Min\nVorab lesen: die Liste der offenen Punkte, sie hängt an der Einladung.\nModeration: ich. Protokoll: mein Kollege Jonas, er schreibt im geteilten Dokument mit.',
          checklist: [
            'Ich habe ehrlich geprüft, ob es den Termin braucht oder ob ein Teil davon schriftlich geht.',
            'Ich kann in einem Satz sagen, was am Ende feststehen soll.',
            'Jeder Agendapunkt ist eine Frage mit Zieltyp und Zeit.',
            'Ich habe den Kreis sortiert: wer entscheidet, wer beiträgt, wem das Protokoll reicht.',
            'Moderation und Protokoll sind vor dem Termin vergeben.',
          ],
        },
      ],
    },
    {
      id: 'meetings-facilitation',
      title: 'Moderationstechniken',
      theory: [
        {
          kind: 'text',
          heading: 'Ein Sprint-Review läuft davon',
          body: 'Donnerstag, 14 Uhr, Sprint-Review beim Kunden. Du zeigst die neue Rechnungsfreigabe. Nach zehn Minuten hakt Herr Dorn ein, der Leiter der Buchhaltung, und spricht eine Viertelstunde über das Layout der Auswertungen. Du beantwortest jede seiner Fragen. Die beiden Key-Userinnen, die täglich mit der Freigabe arbeiten werden, sagen nichts. In Minute 50 fragt der IT-Leiter: „Brauchen wir die zweite Freigabestufe überhaupt?" Um 15 Uhr gehen alle auseinander. Abgenommen ist nichts, und was in den nächsten Sprint kommt, ist offen.\n\nDeine Agenda war in Ordnung. Gefehlt hat jemand, der sie durchsetzt: Du hast gezeigt, erklärt und geantwortet, aber niemand hat den Ablauf geführt. Diese Lektion gibt dir die Handgriffe dafür: stille Teilnehmende ins Gespräch holen, Vielredner bremsen, Abzweigungen parken und eine Diskussion in eine Entscheidung überführen.',
        },
        {
          kind: 'text',
          heading: 'Moderation führt den Prozess, nicht den Inhalt',
          body: 'Eine gute Agenda ist die halbe Miete – die andere Hälfte ist Moderation. Ohne sie passiert in Meetings das Übliche: Zwei Personen bestreiten den größten Teil der Redezeit, die Diskussion mäandert vom Hundertsten ins Tausendste, und um Minute 58 stellt jemand die Grundsatzfrage, die alles wieder aufmacht.\n\nModeration heißt: den Prozess führen, damit die Gruppe inhaltlich arbeiten kann. Die Moderatorin ist Dienstleisterin der Gruppe – nicht die Person mit der lautesten Meinung. Als Berater bist du oft Moderator und Fachmann zugleich. Das geht, solange du ansagst, wann du inhaltlich etwas beiträgst.',
        },
        {
          kind: 'text',
          heading: 'Aktivieren: Alle Stimmen in den Raum holen',
          body: 'Die besten Ideen sitzen oft bei denen, die nicht von selbst sprechen. Wirksame Aktivierungstechniken: direktes, wertschätzendes Ansprechen („Katrin, du hast das letzte Migrationsprojekt begleitet – wie siehst du das?"), Blitzlicht-Runden, in denen jede Person reihum 30 Sekunden ihre Sicht gibt, und stilles Sammeln vorab: Alle schreiben zwei Minuten ihre Punkte auf Karten oder ins geteilte Dokument, bevor gesprochen wird. Das stille Sammeln hat einen doppelten Effekt: Introvertierte kommen zu Wort, und die Gruppe entgeht dem Ankereffekt, bei dem der erste Redebeitrag alle weiteren prägt.\n\nIn Online-Meetings ist Aktivierung doppelt wichtig, weil Abtauchen leichter fällt: Kamera-Signale beachten, Chat als zweiten Kanal nutzen, gezielt und namentlich Fragen stellen.',
        },
        {
          kind: 'example',
          title: 'Remote-Workshop: Auf deine Frage in die Runde antwortet niemand',
          bad: '„Gibt es dazu noch Anmerkungen? … Nein? Gut, dann machen wir weiter."',
          good: 'Du schreibst in den Chat: „Bevor wir darüber sprechen: Bitte schreiben Sie alle zwei Minuten lang hier auf, wo der heutige Ablauf am meisten Zeit kostet. Ein Punkt pro Nachricht. Danach lese ich alles vor, und wir gehen die Punkte durch."',
          note: 'Schweigen ist keine Zustimmung. Die offene Frage in die Runde beantwortet meist nur, wer ohnehin redet. Das stille Sammeln im Chat holt in zwei Minuten alle Sichtweisen ab, bevor der erste Beitrag die Richtung vorgibt.',
        },
        {
          kind: 'text',
          heading: 'Vielredner bremsen und den Zeitrahmen halten',
          body: 'Vielredner bremst man am besten mit Struktur statt Konfrontation: zusammenfassen und weitergeben („Dein Kernpunkt ist also die Datenqualität – danke! Was sagen die anderen dazu?"), Redezeiten für Runden vereinbaren oder die Person produktiv einbinden („Magst du deine drei wichtigsten Punkte am Flipchart notieren?"). Hilft das nicht, ist die freundlich-klare Unterbrechung legitim – sie schützt die Gruppe: „Ich unterbreche dich kurz, weil ich die anderen Perspektiven noch hören möchte."\n\nFür den Zeitrahmen gilt: Zeitansätze pro Agendapunkt sichtbar machen und rechtzeitig ansagen („Noch fünf Minuten für diesen Punkt"). Themen, die wichtig sind, aber nicht hierher gehören, wandern sichtbar in den Themenspeicher (Parkplatz) – so fühlt sich niemand abgewürgt, und das Meeting bleibt auf Kurs. Der Themenspeicher ist ein Versprechen, kein Mülleimer: Nach dem Termin klärst du, wann und wo jedes geparkte Thema behandelt wird. Läuft ein Punkt über, entscheidet die Moderation transparent: verlängern (und was dafür streichen?), vertagen oder in kleiner Runde klären.',
        },
        {
          kind: 'flow',
          title: 'Ein Thema parken, ohne es abzuwürgen',
          steps: [
            {
              label: 'Anerkennen',
              text: 'Sagen, dass der Punkt wichtig ist und heute den Rahmen sprengt.',
            },
            {
              label: 'Sichtbar parken',
              text: 'In den Themenspeicher schreiben, mit Zusage, bis wann du klärst, wo er hingehört.',
            },
            {
              label: 'Zurückführen',
              text: 'Sofort die offene Frage des Agendapunkts wieder stellen.',
            },
          ],
          caption:
            'Die Zusage im zweiten Schritt macht den Unterschied: Ohne sie ist der Themenspeicher ein Mülleimer.',
        },
        {
          kind: 'example',
          title:
            'Sprint-Review: Der Abteilungsleiter spricht seit zehn Minuten über die Auswertungen',
          bad: '„Herr Dorn, das führt jetzt zu weit. Wir müssen wirklich weiterkommen."',
          good: '„Herr Dorn, ich fasse kurz zusammen, damit nichts verloren geht: Ihnen fehlt in der Auswertung die Summe je Kostenstelle. Das nehme ich als Anforderung auf. Frau Yilmaz, Sie geben die Rechnungen täglich frei – wie ging es Ihnen mit dem neuen Ablauf?"',
          note: 'Die erste Antwort stoppt ihn und sagt ihm zugleich, sein Punkt sei unwichtig. Die zweite zeigt, dass er gehört wurde, hält seinen Punkt fest und gibt das Wort namentlich weiter.',
        },
        {
          kind: 'example',
          title: 'Ein Teilnehmer öffnet in Minute 40 ein neues Grundsatzthema',
          good: '„Das ist ein wichtiger Punkt – und er sprengt unseren heutigen Rahmen. Ich nehme ihn in den Themenspeicher und kläre bis morgen mit dir, in welcher Runde er hingehört. Zurück zu unserer Entscheidungsfrage: A oder B?"',
          bad: '„Na gut, wenn du das ansprichst … dann lasst uns das auch noch kurz diskutieren." – 25 Minuten später ist weder das neue Thema geklärt noch die ursprüngliche Entscheidung gefallen, und drei Leute mussten in den Folgetermin.',
          note: 'Das Parken gelingt, weil drei Dinge zusammenkommen: Der Punkt wird als wichtig anerkannt, er bekommt eine Zusage mit Termin, und die Moderation führt sofort zur offenen Frage zurück. Ohne die Zusage wäre es Abwürgen.',
        },
        {
          kind: 'text',
          heading: 'Entscheidungen herbeiführen',
          body: 'Diskussionen enden selten von selbst in einer Entscheidung – die Moderation muss den Übergang aktiv setzen. Bewährter Dreischritt: Erstens den Diskussionsstand zusammenfassen („Ich höre zwei Optionen: A mit diesen Vorteilen, B mit jenen"). Zweitens die Entscheidungsfrage präzise stellen („Entscheiden müssen wir heute: Starten wir mit A im November?"). Drittens das Entscheidungsverfahren benennen – Konsens, Mehrheit, oder eine Person entscheidet nach Beratung (konsultativer Einzelentscheid). Unklare Verfahren sind ein häufiger Grund, warum Gruppen Entscheidungen vertagen.\n\nNützlich ist die Konsens-Abstufung: Statt „Sind alle dafür?" zu fragen, frage „Kann jemand mit Option A nicht leben?" – Zustimmung ist eine höhere Hürde als fehlender Widerstand. Dieses Konsent-Prinzip stammt aus der Soziokratie: Es gilt, wogegen niemand einen schwerwiegenden Einwand hat. Und jede Entscheidung wird sofort festgehalten und laut wiederholt, bevor der nächste Punkt beginnt: „Festgehalten: Wir starten mit A, Murat klärt die Lizenzfrage bis Freitag."',
        },
        {
          kind: 'flow',
          title: 'Von der Diskussion zum Beschluss',
          steps: [
            { label: 'Zusammenfassen', text: 'Welche Optionen liegen auf dem Tisch?' },
            { label: 'Frage stellen', text: 'Was genau entscheiden wir heute?' },
            { label: 'Verfahren nennen', text: 'Wer entscheidet, und auf welchem Weg?' },
            { label: 'Festhalten', text: 'Beschluss laut wiederholen und notieren.' },
          ],
          caption: 'Der Dreischritt und das Festhalten danach. Den Übergang setzt die Moderation.',
        },
        {
          kind: 'table',
          headers: ['Verfahren', 'So läuft es', 'Passt, wenn'],
          rows: [
            [
              'Konsens',
              'Alle stimmen aktiv zu.',
              'alle die Entscheidung mittragen müssen und Zeit dafür da ist.',
            ],
            [
              'Konsent',
              'Niemand hat einen schwerwiegenden Einwand.',
              'eine tragfähige Lösung reicht und es vorangehen soll.',
            ],
            [
              'Mehrheit',
              'Es wird abgestimmt, die Mehrheit gilt.',
              'die Optionen gleichwertig sind und die Unterlegenen damit leben können.',
            ],
            [
              'Konsultativer Einzelentscheid',
              'Eine Person entscheidet, nachdem sie die Runde gehört hat.',
              'eine Person die Verantwortung trägt, etwa die Product Ownerin oder der Auftraggeber.',
            ],
          ],
        },
        {
          kind: 'example',
          title: 'Workshop beim Kunden: Die Argumente wiederholen sich',
          bad: '„Das ist ein spannender Austausch. Ich schlage vor, wir nehmen das mit und schauen im nächsten Termin noch einmal drauf."',
          good: '„Ich fasse zusammen: Variante A ist die Freigabe in einer Stufe – schneller, aber ohne Vier-Augen-Prinzip. Variante B hat zwei Stufen – sicherer, aber langsamer. Neue Argumente höre ich nicht mehr. Entscheiden müssen wir heute, womit wir in den Sprint starten. Frau Petersen, das liegt als Product Ownerin bei Ihnen. Gibt es aus der Runde einen Einwand, den sie vorher hören sollte?"',
          note: 'Vertagen fühlt sich höflich an und kostet einen weiteren Termin mit denselben Argumenten. Die zweite Fassung macht den Dreischritt hörbar: Stand, Frage, Verfahren. Wer entscheidet, ist ausgesprochen, und Einwände haben trotzdem ihren Platz.',
        },
        {
          kind: 'text',
          heading: 'Typische Moderationsfehler',
          body: 'Die meisten Moderationsfehler entstehen aus Höflichkeit oder aus Fachwissen: Du willst niemanden unterbrechen, oder du kennst die Antwort und gibst sie. An diesen Mustern erkennst du es bei dir:',
        },
        {
          kind: 'table',
          headers: ['Gewohnheit', 'Daran erkennst du sie', 'Gegenmittel'],
          rows: [
            [
              'In den Inhalt rutschen',
              'Du redest am meisten. Jede Frage aus der Runde landet bei dir, und du beantwortest sie.',
              'Fragen an die Gruppe weitergeben. Eigene Beiträge ansagen: „Jetzt spreche ich als Entwickler."',
            ],
            [
              'Ausreden lassen aus Höflichkeit',
              'Du schaust auf die Uhr, während jemand denselben Punkt zum dritten Mal macht.',
              'Bei der ersten Wiederholung zusammenfassen und das Wort namentlich weitergeben.',
            ],
            [
              'Schweigen als Zustimmung werten',
              'Du fragst „Sind alle einverstanden?", niemand antwortet, du gehst weiter. Die Einwände kommen später per Mail.',
              'Namentlich fragen, Blitzlicht oder stilles Sammeln. Bei Entscheidungen die Konsent-Frage stellen.',
            ],
            [
              'Jede Abzweigung mitgehen',
              'Nach der Hälfte der Zeit seid ihr bei Punkt 1 von 4.',
              'Zeit pro Punkt ansagen. Was nicht hierher gehört, kommt in den Themenspeicher.',
            ],
            [
              'Ohne Beschluss enden',
              'Dein letzter Satz lautet: „Das nehmen wir mal mit."',
              'Zehn Minuten vor Schluss den Dreischritt setzen und das Ergebnis laut festhalten.',
            ],
          ],
        },
        {
          kind: 'text',
          heading: 'Wenn dir die Runde entgleitet',
          body: 'Du merkst es meist an dir selbst: Du schaust auf die Uhr und hoffst, dass es von allein besser wird. Dann hilft diese Reihenfolge:\n\n1. Sag, wo ihr steht: „Wir sind bei Punkt 2 von 4 und haben noch 20 Minuten."\n2. Fass den letzten Beitrag in einem Satz zusammen.\n3. Entscheide, ob das Thema hierher gehört. Wenn nicht: in den Themenspeicher, mit Zusage, wo es weitergeht.\n4. Gib das Wort namentlich an jemanden, der noch nichts gesagt hat.\n5. Stell spätestens zehn Minuten vor Schluss die Entscheidungsfrage und halte das Ergebnis laut fest.',
        },
        {
          kind: 'phrases',
          title: 'Sätze zum Mitnehmen',
          items: [
            {
              situation: 'Jemand wiederholt sich',
              phrase: 'Ich fasse Ihren Punkt kurz zusammen, damit er nicht verloren geht: …',
            },
            {
              situation: 'Eine stille Person weiß etwas, das die Runde braucht',
              phrase: 'Frau Yilmaz, Sie arbeiten täglich damit. Wie sehen Sie das?',
            },
            {
              situation: 'Ein wichtiges Thema gehört nicht in diesen Termin',
              phrase:
                'Das ist wichtig und sprengt heute den Rahmen. Ich nehme es in den Themenspeicher und kläre bis morgen, wo es hingehört.',
            },
            {
              situation: 'Die Argumente drehen sich im Kreis',
              phrase: 'Neue Argumente höre ich nicht mehr. Entscheiden müssen wir heute: …',
            },
            {
              situation: 'Du willst wissen, ob eine Lösung trägt',
              phrase: 'Kann jemand mit dieser Lösung nicht leben?',
            },
            {
              situation: 'Du wechselst von der Moderation in den Inhalt',
              phrase: 'Ich lege die Moderation kurz ab und sage etwas als Entwickler.',
            },
          ],
        },
        {
          kind: 'keypoints',
          title: 'Das Wichtigste in Kürze',
          points: [
            'Moderation führt den Prozess, nicht den Inhalt – sie ist Dienstleisterin der Gruppe.',
            'Aktivieren: direkt ansprechen, Blitzlicht-Runden, still sammeln vor dem Diskutieren.',
            'Vielredner mit Struktur bremsen: zusammenfassen, weitergeben, notfalls freundlich-klar unterbrechen.',
            'Zeitrahmen sichtbar managen; Off-Topic-Themen in den Themenspeicher statt sie auszudiskutieren.',
            'Entscheidungen aktiv herbeiführen: zusammenfassen, Entscheidungsfrage stellen, Verfahren klären – und das Ergebnis sofort festhalten.',
            'Schweigen ist keine Zustimmung: Wer nichts sagt, wird gefragt – namentlich oder schriftlich.',
          ],
        },
      ],
      exercises: [
        {
          kind: 'quiz',
          id: 'meetings-facilitation-q1',
          question:
            'Warum ist „stilles Sammeln" (alle notieren erst, dann wird gesprochen) eine starke Aktivierungstechnik?',
          options: [
            {
              text: 'Alle denken unabhängig nach, bevor der erste Beitrag die Richtung prägt – Introvertierte kommen zu Wort, und der Ankereffekt wird vermieden.',
              correct: true,
              explanation:
                'Genau: Ohne stilles Sammeln dominiert oft die erste (oder lauteste) Meinung die gesamte Diskussion. Zwei Minuten Schreiben liefern mehr und vielfältigere Ideen als zwanzig Minuten freies Reden.',
            },
            {
              text: 'Es spart Zeit, weil während des Schreibens nicht gesprochen werden darf.',
              correct: false,
              explanation:
                'Das Schweigen ist Mittel, nicht Zweck: Es geht um unabhängiges Denken und darum, alle Perspektiven zu heben – nicht um Ruhe im Raum.',
            },
            {
              text: 'Schriftliche Beiträge sind verbindlicher und können später gegen die Person verwendet werden.',
              correct: false,
              explanation:
                'Ein Klima, in dem Beiträge „gegen jemanden verwendet" werden, zerstört jede offene Diskussion. Stilles Sammeln soll Beteiligung sicherer machen, nicht riskanter.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'meetings-facilitation-q2',
          question:
            'Was ist der Unterschied zwischen der Frage „Sind alle dafür?" und „Kann jemand mit dieser Option nicht leben?"',
          options: [
            {
              text: 'Die erste verlangt aktive Zustimmung aller, die zweite fragt nach schwerwiegenden Einwänden (Konsent-Prinzip) – das macht Gruppen entscheidungsfähiger.',
              correct: true,
              explanation:
                'Richtig: Volle Begeisterung aller ist selten erreichbar, „kein schwerwiegender Einwand" dagegen oft. Das Konsent-Prinzip verhindert, dass Entscheidungen an Perfektionismus scheitern – Einwände, die kommen, werden ernsthaft behandelt.',
            },
            {
              text: 'Es gibt keinen praktischen Unterschied – beide Fragen führen zum selben Ergebnis.',
              correct: false,
              explanation:
                'Der Unterschied ist erheblich: Auf „Sind alle dafür?" schweigen Unentschlossene und blockieren damit faktisch. Die Konsent-Frage lädt nur echte, benennbare Einwände ein.',
            },
            {
              text: 'Die zweite Frage ist unhöflicher, weil sie Kritiker zwingt, sich zu outen.',
              correct: false,
              explanation:
                'Im Gegenteil: Sie macht transparent, dass Einwände erwünscht und ernst gemeint sind – das ist respektvoller als eine Zustimmungsfrage, bei der Schweigen als Ja gewertet wird.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'meetings-facilitation-q3',
          question: 'Wie bremst du einen Vielredner wirksam, ohne ihn bloßzustellen?',
          options: [
            {
              text: 'Zusammenfassen und weitergeben: den Kernpunkt würdigend verdichten („Dein Punkt ist also die Datenqualität – danke!") und gezielt andere Stimmen einladen.',
              correct: true,
              explanation:
                'Richtig: Struktur schlägt Konfrontation. Die Zusammenfassung signalisiert „gehört und verstanden", das Weitergeben schützt die Redezeit der anderen – ganz ohne Gesichtsverlust für den Vielredner.',
            },
            {
              text: 'Ihn konsequent ignorieren und nicht mehr drannehmen, bis er es von selbst merkt.',
              correct: false,
              explanation:
                'Ignorieren ist passiv-aggressiv und funktioniert selten – Vielredner nehmen sich das Wort auch ungefragt. Aktives, freundliches Strukturieren wirkt schneller und hält die Beziehung intakt.',
            },
            {
              text: 'Vor der Gruppe deutlich werden: „Du redest schon wieder viel zu lange – jetzt sind mal andere dran."',
              correct: false,
              explanation:
                'Die öffentliche Zurechtweisung erreicht das Ziel auf Kosten der Person – und oft ihrer Mitarbeit für den Rest des Termins. Erst zusammenfassen und weitergeben; die klare Unterbrechung gibt es auch in freundlich.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'meetings-facilitation-q4',
          question: 'Wozu dient der Themenspeicher (auch „Parkplatz" genannt) in der Moderation?',
          options: [
            {
              text: 'Wichtige, aber nicht hierher gehörende Themen sichtbar festzuhalten – so fühlt sich niemand abgewürgt, und das Meeting bleibt auf Kurs.',
              correct: true,
              explanation:
                'Genau: Der Themenspeicher ist ein Versprechen, kein Mülleimer – die Moderation klärt danach transparent, wann und wo das geparkte Thema behandelt wird. Nur dann funktioniert er dauerhaft.',
            },
            {
              text: 'Unbequeme Themen dauerhaft loszuwerden, ohne offen Nein sagen zu müssen.',
              correct: false,
              explanation:
                'Wird der Parkplatz zur Endlagerstätte, durchschaut das jede Gruppe nach zwei Terminen – und bringt Themen dann erst recht mitten im Meeting unter. Geparkte Themen brauchen einen echten Folgeort.',
            },
            {
              text: 'Die Diskussionsbeiträge aller Teilnehmenden wörtlich zu protokollieren.',
              correct: false,
              explanation:
                'Das wäre ein Verlaufsprotokoll. Der Themenspeicher sammelt nur Themen, die wichtig sind, aber nicht auf die heutige Agenda gehören – als sichtbare Liste für die spätere Klärung.',
            },
          ],
        },
        {
          kind: 'scenario',
          id: 'meetings-facilitation-s1',
          situation:
            'Du moderierst ein Priorisierungsmeeting. Kollege Richter redet seit sechs Minuten am Stück, wiederholt sich zunehmend – und du siehst, dass zwei Teammitglieder innerlich aussteigen. Auf der Agenda stehen noch drei Punkte, die Hälfte der Zeit ist um.',
          choices: [
            {
              text: 'Freundlich einsteigen, zusammenfassen und weitergeben: „Ich fasse deinen Kernpunkt mal zusammen – die Priorität liegt für dich klar auf der Datenmigration. Danke! Bevor wir vertiefen: Lisa, Ahmed, wie seht ihr das?"',
              quality: 'best',
              feedback:
                'Sehr gut: Du würdigst den Beitrag, verdichtest ihn auf den Kern und holst aktiv andere Stimmen hinein – das bremst den Vielredner, ohne ihn bloßzustellen, und bringt das Meeting zurück in die Spur. Genau das ist der Job der Moderation.',
            },
            {
              text: 'Ihn ausreden lassen, bis er von selbst fertig ist – unterbrechen wäre unhöflich, und als Moderator willst du neutral bleiben.',
              quality: 'bad',
              feedback:
                'Falsch verstandene Neutralität: Die Moderation schützt die Redezeit ALLER, und das erfordert manchmal Eingreifen. Wer Vielredner gewähren lässt, opfert die restliche Agenda und die Beteiligung der Stilleren – die Gruppe verliert, damit einer nicht unterbrochen wird.',
            },
            {
              text: 'Mit einem Scherz vor der Gruppe bremsen: „Richter, wir haben heute leider keine drei Stunden – kommst du mal zum Punkt?"',
              quality: 'ok',
              feedback:
                'Das Ziel stimmt, die Form ist riskant: Vor der Gruppe wirkt der Spruch schnell wie eine Bloßstellung – je nach Person und Teamkultur kostet dich das seine Mitarbeit für den Rest des Termins. Zusammenfassen und weitergeben erreicht dasselbe ohne Gesichtsverlust.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'meetings-facilitation-f1',
          task: 'Dein Team diskutiert seit 25 Minuten über zwei CRM-Anbieter (Option A: teurer, voll integriert; Option B: günstiger, mit Zusatzaufwand). Die Argumente wiederholen sich. Formuliere als Moderation den Dreischritt zur Entscheidung: Zusammenfassung des Diskussionsstands, präzise Entscheidungsfrage und Vorschlag für das Entscheidungsverfahren.',
          placeholder: 'Zusammenfassung: …\nEntscheidungsfrage: …\nVerfahren: …',
          sampleSolution:
            'Zusammenfassung: „Ich fasse zusammen: Für Option A sprechen die fertige Integration und der geringere Betriebsaufwand, dagegen die rund 30 % höheren Kosten. Für B sprechen der Preis und die Flexibilität, dagegen geschätzt 15 Personentage Zusatzaufwand und ein Wartungsrisiko. Neue Argumente sind in den letzten zehn Minuten nicht mehr dazugekommen."\nEntscheidungsfrage: „Zu entscheiden ist heute: Starten wir die Einführung im Januar mit Anbieter A oder mit Anbieter B?"\nVerfahren: „Mein Vorschlag: Wir machen eine Konsent-Runde – kann jemand mit Option A nicht leben? Wenn es schwerwiegende Einwände gibt, hören wir sie jetzt an; andernfalls halte ich A als Beschluss fest. Falls wir keinen Konsent finden, entscheidet Sarah als Budgetverantwortliche heute nach unserer Beratung."',
          checklist: [
            'Meine Zusammenfassung nennt beide Optionen mit ihren Kernargumenten neutral.',
            'Meine Entscheidungsfrage ist präzise und heute beantwortbar (keine neue Grundsatzdebatte).',
            'Ich habe ein klares Entscheidungsverfahren vorgeschlagen (Konsent, Mehrheit oder Einzelentscheid nach Beratung).',
            'Ich habe geregelt, was passiert, wenn das Verfahren keine Entscheidung liefert.',
          ],
        },
        {
          kind: 'scenario',
          id: 'meetings-facilitation-s2',
          situation:
            'Anforderungs-Workshop beim Kunden zum Bestellprozess. Abteilungsleiter Herr Wolff beantwortet jede deiner Fragen selbst, seine vier Sachbearbeiterinnen nicken. Aus einem Vorgespräch weißt du, dass der Ablauf im Alltag anders läuft, als er ihn beschreibt. Du brauchst die Sicht derer, die täglich damit arbeiten.',
          choices: [
            {
              text: 'Stilles Sammeln ansetzen: Alle schreiben drei Minuten auf Karten, wo der Ablauf im Alltag hakt. Danach liest jede Person reihum vor, Herr Wolff zuletzt.',
              quality: 'best',
              feedback:
                'Auf Karten schreibt jede für sich, bevor der Chef die Richtung vorgibt. So kommen die Abweichungen auf den Tisch, ohne dass jemand Herrn Wolff offen widersprechen muss. Dass er als Letzter vorliest, verhindert, dass sich die anderen an ihm ausrichten.',
            },
            {
              text: 'Eine Sachbearbeiterin direkt ansprechen: „Frau Kurz, Sie machen das jeden Tag. Läuft es bei Ihnen so, wie Herr Wolff es gerade beschrieben hat?"',
              quality: 'ok',
              feedback:
                'Direktes Ansprechen ist eine gute Technik, nur ist diese Frage eine Falle: Frau Kurz müsste ihrem Chef vor allen widersprechen. Wahrscheinlich sagt sie „Ja, im Großen und Ganzen". Besser ist eine offene Frage nach ihrer Erfahrung – oder gleich schriftlich sammeln.',
            },
            {
              text: 'Herrn Wolffs Beschreibung aufnehmen, den Workshop zügig zu Ende führen und die Sachbearbeiterinnen danach einzeln per Mail nach Abweichungen fragen.',
              quality: 'bad',
              feedback:
                'Du baust die Anforderungen auf einer Beschreibung auf, von der du weißt, dass sie nicht stimmt. Die Mails danach bringen Widersprüche, die niemand mehr gemeinsam klärt, und Herr Wolff erfährt hintenrum, dass du seine Darstellung prüfst. Der Workshop war die Gelegenheit, alle Sichtweisen offen nebeneinanderzulegen.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'meetings-facilitation-f2',
          task: 'Transfer auf deinen Alltag: Denk an ein Meeting der letzten Wochen, das du moderiert hast oder in dem du saßt und das an einer Stelle aus dem Ruder lief: Einer redete zu lange, die Runde schwieg, ein neues Thema kam auf, oder es gab am Ende keinen Beschluss. Beschreibe den Moment in zwei bis drei Sätzen, benenne, welcher Handgriff gefehlt hat, und schreibe wörtlich auf, was du beim nächsten Mal an dieser Stelle sagst.',
          placeholder:
            'Der Moment: …\nWas gefehlt hat: …\nDas sage ich beim nächsten Mal: „…"\nDaran merke ich, dass ich eingreifen muss: …',
          sampleSolution:
            'Für deine eigene Situation gibt es keine einzig richtige Lösung. So kann eine vollständige Antwort aussehen:\n\nDer Moment: Im Jour fixe mit dem Kunden haben der IT-Leiter und die Fachbereichsleiterin zwanzig Minuten darüber gestritten, ob Altdaten übernommen werden. Ich habe zugehört und gehofft, dass sie sich einigen. Am Ende war die Zeit um.\nWas gefehlt hat: der Übergang zur Entscheidung. Ich habe weder zusammengefasst noch gesagt, wer entscheidet.\nDas sage ich beim nächsten Mal: „Ich fasse zusammen: Für die Übernahme spricht, dass die Sachbearbeiter alte Vorgänge nachschlagen müssen. Dagegen sprechen vier Tage Aufwand für die Bereinigung. Entscheiden müssen wir heute, ob die Übernahme ins erste Release kommt. Herr Aksoy, als Auftraggeber liegt das bei Ihnen. Brauchen Sie dafür noch etwas aus der Runde?"\nDaran merke ich, dass ich eingreifen muss: Dasselbe Argument fällt zum zweiten Mal.',
          checklist: [
            'Ich habe einen konkreten Moment beschrieben, keine allgemeine Klage über Meetings.',
            'Ich habe benannt, welcher Handgriff gefehlt hat: aktivieren, bremsen, parken oder entscheiden.',
            'Meine Sätze sind wörtlich ausformuliert und klingen so, wie ich spreche.',
            'Mein Eingriff nimmt den bisherigen Beitrag auf, bevor er lenkt.',
            'Ich habe ein Signal benannt, an dem ich beim nächsten Mal früher eingreife.',
          ],
        },
      ],
    },
    {
      id: 'meetings-results',
      title: 'Ergebnisse sichern',
      theory: [
        {
          kind: 'text',
          heading: 'Alle haben genickt',
          body: 'Jour fixe mit dem Kunden, drei Wochen vor dem Abnahmetest. Jemand sagt: „Für den Test brauchen wir dann noch echte Bestelldaten." Alle nicken, der nächste Punkt beginnt. Zwei Wochen später fragst du nach den Daten. Herr Kaya vom Einkauf ist überrascht: „Ich dachte, Sie ziehen die aus dem Altsystem." Du dachtest, er liefert einen Export. Der Abnahmetest verschiebt sich um eine Woche.\n\nNiemand hat etwas versäumt, das ihm aufgetragen war, denn aufgetragen war niemandem etwas. Im Termin gab es Einigkeit über das Was, aber keinen Namen und kein Datum. „Ich dachte, DU machst das" ist der klassische Schlusssatz von Meetings ohne Ergebnissicherung. Diese Lektion zeigt dir, wie aus einem Nicken eine Zusage wird: mit einem knappen Protokoll, vollständigen Action Items und einem festen Weg, nachzufassen.',
        },
        {
          kind: 'text',
          heading: 'Ergebnisse entstehen im Termin, nicht danach',
          body: 'Das beste Meeting ist wertlos, wenn eine Woche später niemand mehr weiß, was beschlossen wurde – oder jeder etwas anderes erinnert. Die gute Nachricht: Ergebnisse zu sichern kostet pro Meeting fünf Minuten Disziplin – und spart Folgetermine, Doppelarbeit und Konflikte.\n\nErgebnissicherung beginnt nicht nach dem Meeting, sondern währenddessen: Beschlüsse und Aufgaben werden in dem Moment festgehalten, in dem sie entstehen – sichtbar für alle, etwa im geteilten Dokument am Beamer. Wer mitliest, kann sofort korrigieren.',
        },
        {
          kind: 'flow',
          title: 'Vom Beschluss zur erledigten Aufgabe',
          steps: [
            { label: 'Mitschreiben', text: 'Beschlüsse und Aufgaben sofort sichtbar notieren.' },
            { label: 'Check-out', text: 'Aufgaben vorlesen, jede Person bestätigt.' },
            { label: 'Protokoll', text: 'Binnen 24 Stunden, mit Einwandsfrist.' },
            { label: 'Nachfassen', text: 'Offene Punkte zuerst im Folgetermin.' },
          ],
          caption:
            'Fällt eine der vier Stationen aus, wird aus dem Beschluss wieder eine Erinnerung.',
        },
        {
          kind: 'text',
          heading: 'Das Ergebnisprotokoll',
          body: 'Im Business-Alltag braucht es fast nie ein Verlaufsprotokoll („Herr Meier sagte, dass … worauf Frau Klein entgegnete …"), sondern ein Ergebnisprotokoll: Was wurde beschlossen, was ist offen, wer macht was bis wann. Verlaufsprotokolle sind Gremien und formalen Anlässen vorbehalten. Eine halbe Seite reicht meistens – Hauptsache, sie ist präzise und kommt schnell. Das gilt auch für Diskussionsrunden ohne Beschluss: Zwischenstand, offene Fragen und nächste Schritte festhalten, sonst beginnt die nächste Runde bei null.\n\nDie Kernregel: Das Protokoll geht innerhalb von 24 Stunden an alle Teilnehmenden und die zu informierenden Personen. Je später es kommt, desto mehr weichen die Erinnerungen voneinander ab – und desto später starten die Aufgaben. Profis schreiben live mit und verschicken direkt nach dem Termin; mit geteiltem Dokument entfällt das Verschicken ganz. Wichtig ist auch der Einwand-Mechanismus: „Einwände gegen das Protokoll bitte bis morgen 12 Uhr – danach gilt es als bestätigt." So wird aus einer Mail ein verbindliches Dokument. Bei Beschlüssen mit dem Kunden, die Umfang, Termin oder Budget verändern, verlass dich nicht auf Schweigen: Bitte um eine ausdrückliche Bestätigung.',
        },
        {
          kind: 'example',
          title: 'Protokoll-Auszug nach dem Planungsmeeting',
          good: 'Beschluss: Release wird auf den 28.11. verschoben (einstimmig).\nAction Items:\n– Anna: Kunden Berger + Novak über neuen Termin informieren – bis Mi, 12.11.\n– Murat: Testplan an neuen Termin anpassen – bis Fr, 14.11.\n– Jana: Release-Notes-Entwurf ins Wiki stellen – bis Mo, 17.11.\nEinwände gegen dieses Protokoll bitte bis morgen 12 Uhr.',
          bad: '„Es wurde lange über den Releasetermin gesprochen und verschiedene Sichtweisen ausgetauscht. Man war sich einig, dass das Thema wichtig ist. Die Kundenkommunikation sollte zeitnah angegangen werden, außerdem will sich das Team um Testplan und Release Notes kümmern."',
          note: 'Die erste Fassung beschreibt, dass geredet wurde. Die zweite sagt, was gilt: ein Beschluss, drei Aufgaben mit Namen und Datum, eine Frist für Einwände. Wer nicht dabei war, kann danach arbeiten.',
        },
        {
          kind: 'text',
          heading: 'Action Items: Wer macht was bis wann?',
          body: 'Das Herzstück der Ergebnissicherung sind Action Items, also die vereinbarten Aufgaben – und jedes braucht drei Angaben: WER (genau eine verantwortliche Person, nie „das Team" oder „wir alle" – geteilte Verantwortung ist keine Verantwortung), WAS (so konkret, dass man später prüfen kann, ob es erledigt ist: „Angebotsentwurf an Berger senden" statt „Thema Berger vorantreiben") und BIS WANN (ein Datum, nicht „zeitnah" oder „asap").\n\nDer Verantwortliche muss die Aufgabe im Meeting aktiv angenommen haben – eine Aufgabe, die jemandem in Abwesenheit zugeteilt wurde, ist ein Wunsch, kein Action Item. Bewährt ist der Check-out am Meetingende: Die Moderation liest alle Action Items vor, jede verantwortliche Person bestätigt kurz. Das dauert zwei Minuten und beseitigt die häufigste Quelle von „Das war mir nicht klar."',
        },
        {
          kind: 'table',
          headers: ['Angabe', 'So bleibt es liegen', 'So wird es erledigt'],
          rows: [
            [
              'WER',
              '„das Team", „wir alle", „die IT"',
              'Genau eine Person mit Namen. Sie kann sich Hilfe holen, bleibt aber verantwortlich.',
            ],
            [
              'WAS',
              '„Thema Berger vorantreiben"',
              '„Angebotsentwurf an Berger senden" – prüfbar erledigt oder nicht.',
            ],
            ['BIS WANN', '„zeitnah", „asap", „demnächst"', 'Ein Datum: „bis Mi, 12.11."'],
          ],
        },
        {
          kind: 'example',
          title: 'Ende des Jour fixe mit dem Kunden',
          bad: '„Gut, dann sind wir uns ja einig. Vielen Dank, bis nächste Woche."',
          good: '„Bevor wir gehen, lese ich die Aufgaben vor. Herr Kaya, Sie liefern bis Freitag, 14.3., einen Export mit 50 echten Bestellungen. Passt das? … Ich lade die Daten bis Dienstag in die Testumgebung. Und Frau Lindner benennt bis Mittwoch die beiden Tester. Einverstanden?"',
          note: 'Zwei Minuten, in denen jede Aufgabe einen Namen und ein Datum bekommt und laut bestätigt wird. Dass du deine eigene Aufgabe mit vorliest, zeigt: Die Liste gilt für beide Seiten.',
        },
        {
          kind: 'example',
          title: 'Im Workshop: „Das übernimmt am besten Herr Weiß aus der IT."',
          bad: '„Gute Idee, ich trage Herrn Weiß ein."',
          good: '„Herr Weiß ist heute nicht dabei, deshalb kann ich es ihm nicht einfach eintragen. Wer von Ihnen spricht ihn an? … Dann notiere ich: Frau Sommer fragt Herrn Weiß bis morgen und meldet zurück, ob er die Berechtigungen bis zum 20. einrichten kann."',
          note: 'Der Zwischenschritt macht aus dem Wunsch ein echtes Action Item: Eine anwesende Person übernimmt die Anfrage, mit Datum. Die eigentliche Aufgabe steht erst, wenn Herr Weiß zugesagt hat.',
        },
        {
          kind: 'text',
          heading: 'Follow-up: Dranbleiben, bis es erledigt ist',
          body: 'Auch sauber dokumentierte Action Items erledigen sich nicht von selbst. Zum Follow-up gehört ein fester Mechanismus: Im nächsten Regeltermin ist der erste Agendapunkt der Blick auf die offenen Items aus dem letzten Protokoll – was ist erledigt, was hakt, was braucht Hilfe? Alternativ (oder zusätzlich) leben die Items in einem Board oder Taskmanagement-Tool, wo ihr Status für alle sichtbar ist.\n\nWichtig ist die Haltung dabei: Nachfassen ist keine Kontrolle, sondern Teil der Verlässlichkeitskultur – und es muss auch Konsequenzen haben dürfen. Wenn unerledigte Aufgaben folgenlos bleiben, lernt das Team schnell: Action Items sind unverbindliche Deko. Umgekehrt gilt für jeden Verantwortlichen: Wer merkt, dass eine Deadline wackelt, meldet sich VOR dem Termin – nicht erst, wenn jemand nachfragt.',
        },
        {
          kind: 'example',
          title: 'Per E-Mail: Die zugesagten Testdaten sind am Stichtag nicht da',
          bad: '„Hallo Herr Kaya, die Testdaten fehlen leider immer noch. Ohne sie können wir nicht weiterarbeiten."',
          good: '„Hallo Herr Kaya, laut Protokoll vom 10.3. kommt der Export mit den 50 Bestellungen heute. Ich brauche ihn bis Dienstag, damit der Abnahmetest am 24.3. halten kann. Wie ist der Stand? Wenn es am Export hakt, schicke ich Ihnen die Feldliste gern noch einmal."',
          note: 'Die zweite Mail bezieht sich auf die Vereinbarung statt auf ein Versäumnis, nennt die Folge für den gemeinsamen Termin und bietet Hilfe an. Herr Kaya kann antworten, ohne sich verteidigen zu müssen.',
        },
        {
          kind: 'example',
          title: 'Im Chat: Deine eigene Zusage wackelt',
          bad: 'Du meldest dich nicht. Im Jour fixe sagst du: „Zur Aufwandsschätzung bin ich leider noch nicht gekommen."',
          good: '„Kurze Vorwarnung: Die Aufwandsschätzung schaffe ich nicht bis morgen, mir fehlt noch die Schnittstellenbeschreibung. Realistisch ist Donnerstag. Reicht Ihnen das für Ihren Termin mit der Geschäftsführung, oder brauchen Sie vorab eine grobe Zahl?"',
          note: 'Wer vor dem Stichtag meldet, gibt dem anderen Zeit umzuplanen. Die Nachricht nennt Grund und neues Datum und fragt, was der Kunde bis dahin braucht.',
        },
        {
          kind: 'text',
          heading: 'Woran Ergebnisse verloren gehen',
          body: 'Dass Ergebnisse versanden, liegt selten an bösem Willen. Meist sind es kleine Bequemlichkeiten am Ende eines langen Termins. An diesen Gewohnheiten erkennst du sie bei dir:',
        },
        {
          kind: 'table',
          headers: ['Gewohnheit', 'Daran erkennst du sie', 'Gegenmittel'],
          rows: [
            [
              'Protokoll „später"',
              'Du schreibst es Tage danach aus dem Gedächtnis. Es kommen Rückfragen: „Was hatten wir beschlossen?"',
              'Live mitschreiben und direkt nach dem Termin verschicken.',
            ],
            [
              'Aufgaben mit „wir" und „man"',
              'In deinen Notizen stehen Sätze wie „Wir sollten die Berechtigungen klären".',
              'Noch im Termin fragen: „Wer von uns übernimmt das, und bis wann?"',
            ],
            [
              'Nicken als Zusage',
              'Du gehst mit einem guten Gefühl aus dem Termin, aber niemand hat seine Aufgabe ausgesprochen.',
              'Check-out: Aufgaben vorlesen, jede Person bestätigt.',
            ],
            [
              'Aufgaben für Abwesende',
              'Im Protokoll steht ein Name, dessen Träger nie gefragt wurde.',
              'Als Zwischenschritt notieren, wer die Person bis wann anfragt.',
            ],
            [
              'Nachfassen vermeiden',
              'Am Stichtag fehlt etwas, und du wartest ab, um nicht kleinlich zu wirken.',
              'Am Stichtag sachlich nachfragen, mit Bezug auf das Protokoll.',
            ],
          ],
        },
        {
          kind: 'text',
          heading: 'Die letzten fünf Minuten',
          body: 'Reservier die letzten fünf Minuten jedes Termins für den Abschluss – auch wenn die Diskussion noch läuft:\n\n1. Lies die Beschlüsse vor.\n2. Lies jede Aufgabe vor: wer, was, bis wann. Die Person bestätigt laut.\n3. Klär für Aufgaben an Abwesende, wer sie bis wann anfragt.\n4. Benenne, was offen geblieben ist und wo es weitergeht.\n5. Sag, wann das Protokoll kommt und bis wann Einwände möglich sind.',
        },
        {
          kind: 'phrases',
          title: 'Sätze zum Mitnehmen',
          items: [
            {
              situation: 'Eine Aufgabe hat noch keinen Namen',
              phrase: 'Wer von uns übernimmt das, und bis wann?',
            },
            {
              situation: 'Jemand sagt „zeitnah" oder „demnächst"',
              phrase: 'Welches Datum schreibe ich dazu?',
            },
            {
              situation: 'Am Ende des Termins',
              phrase:
                'Bevor wir gehen, lese ich die Aufgaben vor. Bitte sagen Sie kurz, ob es so passt.',
            },
            {
              situation: 'Eine Aufgabe soll an jemanden gehen, der nicht da ist',
              phrase: 'Er ist heute nicht dabei. Wer fragt ihn bis morgen und meldet zurück?',
            },
            {
              situation: 'Eine Zusage ist am Stichtag offen',
              phrase:
                'Laut Protokoll steht das für heute an. Wie ist der Stand, und brauchen Sie noch etwas von mir?',
            },
            {
              situation: 'Deine eigene Deadline wackelt',
              phrase:
                'Kurze Vorwarnung: Bis morgen schaffe ich es nicht. Realistisch ist Donnerstag. Reicht Ihnen das?',
            },
          ],
        },
        {
          kind: 'keypoints',
          title: 'Das Wichtigste in Kürze',
          points: [
            'Ergebnisprotokoll statt Verlaufsprotokoll: Beschlüsse, offene Punkte, Action Items – eine halbe Seite reicht.',
            'Protokoll binnen 24 Stunden verschicken, mit Einwandsfrist („gilt danach als bestätigt").',
            'Jedes Action Item hat WER (genau eine Person), WAS (prüfbar konkret) und BIS WANN (ein Datum).',
            'Check-out am Meetingende: Action Items vorlesen, Verantwortliche bestätigen aktiv.',
            'Follow-up fest verankern: Offene Items sind der erste Punkt des Folgetermins – und wackelnde Deadlines werden vorher gemeldet.',
            'Nicken ist keine Zusage: Eine Aufgabe gilt erst, wenn die Person sie ausdrücklich angenommen hat.',
          ],
        },
      ],
      exercises: [
        {
          kind: 'quiz',
          id: 'meetings-results-q1',
          question: 'Warum sollte ein Action Item genau EINE verantwortliche Person haben?',
          options: [
            {
              text: 'Geteilte Verantwortung ist keine Verantwortung: Bei „das Team kümmert sich" fühlt sich am Ende niemand zuständig – eine Person kann sich Unterstützung holen, bleibt aber verantwortlich.',
              correct: true,
              explanation:
                'Genau: Verantwortungsdiffusion ist der häufigste Grund für unerledigte Aufgaben. Ein Name am Item heißt nicht, dass die Person alles allein macht – aber sie sorgt dafür, dass es passiert.',
            },
            {
              text: 'Damit bei Nichterledigung klar ist, wen man vor dem Team zur Rechenschaft ziehen kann.',
              correct: false,
              explanation:
                'Es geht um Klarheit und Verlässlichkeit, nicht um öffentliche Schuldzuweisung – die würde nur dazu führen, dass niemand mehr freiwillig Aufgaben übernimmt.',
            },
            {
              text: 'Weil Taskmanagement-Tools technisch nur eine Person pro Aufgabe zulassen.',
              correct: false,
              explanation:
                'Viele Tools erlauben sogar mehrere Assignees – gerade deshalb braucht es die bewusste Regel: Das Prinzip ist kommunikativ begründet, nicht technisch.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'meetings-results-q2',
          question:
            'Was unterscheidet ein Ergebnisprotokoll von einem Verlaufsprotokoll – und welches braucht der Business-Alltag?',
          options: [
            {
              text: 'Das Ergebnisprotokoll hält Beschlüsse, offene Punkte und Action Items fest, das Verlaufsprotokoll den Gesprächsverlauf – im Alltag reicht fast immer das Ergebnisprotokoll.',
              correct: true,
              explanation:
                'Richtig: Wer später wissen will, was gilt und wer was tut, braucht Ergebnisse, nicht den Wortwechsel. Verlaufsprotokolle sind Gremien und formalen Anlässen vorbehalten.',
            },
            {
              text: 'Das Verlaufsprotokoll ist die ausführlichere und damit immer bessere Variante.',
              correct: false,
              explanation:
                'Ausführlicher heißt nicht besser: Verlaufsprotokolle kosten viel Schreibzeit, werden selten gelesen und verstecken die entscheidenden Punkte zwischen Wortbeiträgen.',
            },
            {
              text: 'Ergebnisprotokolle sind nur bei Entscheidungsmeetings nötig – Diskussionsrunden brauchen gar kein Protokoll.',
              correct: false,
              explanation:
                'Auch Diskussionsrunden produzieren Festhaltenswertes: Zwischenstände, offene Fragen, nächste Schritte. Ohne Notiz beginnt die nächste Runde wieder bei null.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'meetings-results-q3',
          question:
            'Warum soll das Protokoll binnen 24 Stunden verschickt werden – und mit Einwandsfrist?',
          options: [
            {
              text: 'Je später es kommt, desto weiter weichen die Erinnerungen voneinander ab – und die Einwandsfrist („gilt danach als bestätigt") macht aus der Mail ein verbindliches Dokument.',
              correct: true,
              explanation:
                'Richtig: Frische Erinnerung plus klare Frist ergeben Verbindlichkeit. Ohne Einwand-Mechanismus bleibt das Protokoll eine unverbindliche Gedächtnisstütze, die später jeder anders auslegen kann.',
            },
            {
              text: 'Aus Compliance-Gründen: Protokolle müssen gesetzlich innerhalb eines Werktags archiviert werden.',
              correct: false,
              explanation:
                'Eine solche allgemeine Vorschrift gibt es nicht. Die 24-Stunden-Regel ist eine Wirksamkeitsregel: schnelle Zustellung, solange die Erinnerung frisch ist und die Aufgaben starten können.',
            },
            {
              text: 'Damit die Protokollantin die Aufgabe schnell los ist und sich wieder ihrer eigentlichen Arbeit widmen kann.',
              correct: false,
              explanation:
                'Angenehmer Nebeneffekt, aber nicht der Grund: Es geht um übereinstimmende Erinnerung, frühen Aufgabenstart und die Verbindlichkeit durch die Einwandsfrist.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'meetings-results-q4',
          question:
            'Im Meeting wird beschlossen: „Das übernimmt dann am besten Frau Weber" – Frau Weber ist heute nicht dabei. Was gilt für dieses „Action Item"?',
          options: [
            {
              text: 'Es ist noch keines: Eine Aufgabe, die niemand aktiv angenommen hat, ist ein Wunsch – jemand muss sie Frau Weber antragen und ihre Zusage einholen.',
              correct: true,
              explanation:
                'Genau: Action Items brauchen die aktive Annahme durch die verantwortliche Person. Sauber ist ein Zwischenschritt im Protokoll: „Tom fragt Frau Weber bis morgen an und meldet die Übernahme zurück."',
            },
            {
              text: 'Es ist gültig, sobald es im Protokoll steht – das Protokoll ist schließlich verbindlich.',
              correct: false,
              explanation:
                'Das Protokoll bindet die Anwesenden an das Vereinbarte – es kann aber niemanden verpflichten, der nie zugesagt hat. Solche Zuweisungen in Abwesenheit sind die klassische Quelle von „Das war mir nicht klar".',
            },
            {
              text: 'Abwesende dürfen grundsätzlich keine Aufgaben aus Meetings erhalten.',
              correct: false,
              explanation:
                'Doch, natürlich – nur eben über den Umweg der Anfrage: Eine anwesende Person übernimmt es, die Aufgabe anzutragen. Erst mit der Zusage von Frau Weber wird daraus ein echtes Action Item.',
            },
          ],
        },
        {
          kind: 'scenario',
          id: 'meetings-results-s1',
          situation:
            'Im letzten Teammeeting hat Kollege Paul übernommen, bis heute die Preisliste zu aktualisieren – so steht es im Protokoll. Heute ist die Deadline, die Liste ist nicht da, und du brauchst sie morgen früh für ein Kundengespräch. Im Teamchat fragt gerade niemand nach.',
          choices: [
            {
              text: 'Paul direkt und sachlich ansprechen: „Im Protokoll steht die Preisliste für heute – ich brauche sie morgen 9 Uhr für Kunde Berger. Wie ist der Stand, und was brauchst du ggf. noch?"',
              quality: 'best',
              feedback:
                'Sehr gut: Du beziehst dich neutral auf die dokumentierte Vereinbarung, machst deine Abhängigkeit und Frist transparent und bietest Unterstützung an. Kein Vorwurf, kein öffentliches Anprangern – aber klares, zeitnahes Nachfassen. Genau so funktioniert Verlässlichkeitskultur.',
            },
            {
              text: 'Nichts sagen und abwarten – Paul kennt das Protokoll ja. Wenn die Liste morgen fehlt, kannst du im Kundengespräch wenigstens auf ihn verweisen.',
              quality: 'bad',
              feedback:
                'Du opferst dein Kundengespräch, um Recht zu behalten: Dem Kunden ist egal, wer intern geliefert hat. Ein Protokoll ersetzt das Nachfassen nicht – es macht es nur einfacher. Schweigen bis zum Schaden ist die teuerste Option.',
            },
            {
              text: 'Im Teamchat öffentlich posten: „@Paul, deine Deadline für die Preisliste ist HEUTE – siehe Protokoll."',
              quality: 'ok',
              feedback:
                'Nachfassen ist richtig, der öffentliche Pranger nicht: Vor dem ganzen Team wirkt die Nachricht wie eine Vorführung, und Paul geht in die Defensive. Die Direktnachricht oder der kurze Zuruf klären dasselbe schneller – öffentlich wird es erst, wenn das Team betroffen ist.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'meetings-results-f1',
          task: 'Aus eurem Marketingmeeting nimmst du diese losen Zusagen mit: „Wir sollten die Social-Media-Kampagne mal vorbereiten", „Jemand müsste das Budget mit der Geschäftsführung klären" und „Die Agentur-Angebote schauen wir uns demnächst an." Formuliere daraus drei vollständige Action Items (WER – WAS – BIS WANN) und einen Satz für das Protokoll, der die Bestätigungsregel festlegt.',
          placeholder: '1. WER: … WAS: … BIS WANN: …\n2. …\n3. …\nProtokollsatz: …',
          sampleSolution:
            '1. WER: Lisa – WAS: Konzeptentwurf für die Social-Media-Kampagne (Zielgruppe, Kanäle, Timing) im Wiki ablegen – BIS WANN: Fr, 24.10.\n2. WER: Tom – WAS: Budgetfreigabe über 15.000 Euro im Jour fixe mit der Geschäftsführung einholen und Ergebnis im Teamkanal posten – BIS WANN: Mi, 22.10.\n3. WER: ich – WAS: die drei vorliegenden Agentur-Angebote in einer Vergleichstabelle (Leistung, Preis, Referenzen) aufbereiten und ans Team senden – BIS WANN: Mo, 27.10.\nProtokollsatz: „Einwände gegen dieses Protokoll bitte bis morgen, 12 Uhr – danach gelten Beschlüsse und Action Items als bestätigt."',
          checklist: [
            'Jedes Action Item hat genau eine verantwortliche Person (kein „wir" oder „jemand").',
            'Jedes WAS ist so konkret, dass die Erledigung überprüfbar ist.',
            'Jedes Item hat ein konkretes Datum (kein „demnächst" oder „zeitnah").',
            'Ich habe eine Einwandsfrist formuliert, nach der das Protokoll verbindlich ist.',
          ],
        },
        {
          kind: 'scenario',
          id: 'meetings-results-s2',
          situation:
            'Anforderungs-Workshop beim Kunden, 12:02 Uhr, zwei Minuten über der Zeit. Die Abteilungsleiterin steht auf: „Wir sind ja durch. Das Protokoll schicken Sie uns dann." In deinen Notizen stehen drei Aufgaben ohne Namen, darunter die Musterdaten, ohne die der nächste Sprint nicht starten kann.',
          choices: [
            {
              text: 'Um zwei Minuten bitten, die drei Aufgaben vorlesen und für jede noch im Raum einen Namen und ein Datum festlegen lassen.',
              quality: 'best',
              feedback:
                'Die zwei Minuten sind die billigsten des ganzen Workshops. Nur im Raum kann jede Person ihre Aufgabe selbst annehmen, und nur dort fällt sofort auf, wenn ein Datum nicht zu halten ist. Das Protokoll hält danach fest, was zugesagt wurde, statt es zu erfinden.',
            },
            {
              text: 'Alle gehen lassen, im Protokoll selbst passende Namen und Termine eintragen und um Einwände bis zum nächsten Tag um 12 Uhr bitten.',
              quality: 'ok',
              feedback:
                'Ein schnelles Protokoll mit Einwandsfrist ist richtig. Aber die Namen hast du verteilt, nicht die Betroffenen: Niemand hat zugesagt. Wer die Mail überfliegt, widerspricht nicht und fühlt sich trotzdem nicht gebunden. Bei den Musterdaten merkst du das erst zum Sprint-Start.',
            },
            {
              text: 'Alle gehen lassen und bis zum Ende der Woche ein ausführliches Protokoll schreiben, das den Verlauf der Diskussion genau wiedergibt.',
              quality: 'bad',
              feedback:
                'Ein Verlaufsprotokoll nach mehreren Tagen kommt zu spät und beantwortet die falsche Frage: Wer was gesagt hat, bringt niemanden ins Handeln. Die drei Aufgaben haben weiterhin keinen Namen, und bis das Protokoll da ist, hat jeder seine eigene Erinnerung.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'meetings-results-f2',
          task: 'Transfer auf deinen Alltag: Nimm ein Meeting aus den letzten zwei Wochen, nach dem etwas liegen geblieben ist oder zu dem es kein Protokoll gab – ein Daily, einen Jour fixe, einen Workshop. Schreibe das Ergebnisprotokoll, das es hätte geben sollen: Beschlüsse, Action Items mit WER – WAS – BIS WANN, offene Punkte. Markiere jede Aufgabe, die niemand ausdrücklich angenommen hat, und formuliere die Nachricht, mit der du die Zusage jetzt einholst.',
          placeholder:
            'Meeting: …\nBeschluss: …\nAction Items:\n– WER: … WAS: … BIS WANN: …\n– …\nOffen: …\nNicht ausdrücklich angenommen: …\nMeine Nachricht: „…"',
          sampleSolution:
            'Für dein eigenes Meeting gibt es keine einzig richtige Lösung. So kann ein vollständiges Beispiel aussehen:\n\nMeeting: Sprint-Review zum Lagerportal, letzter Donnerstag.\nBeschluss: Die Bestandsübersicht ist abgenommen. Der Etikettendruck kommt in den nächsten Sprint.\nAction Items:\n– WER: ich – WAS: die drei Anmerkungen zur Bestandsübersicht als Tickets anlegen und den Link ins Projekt-Wiki stellen – BIS WANN: Mo, 9.6.\n– WER: Frau Hartmann – WAS: zwei Musteretiketten als PDF schicken – BIS WANN: Mi, 11.6.\n– WER: Herr Becker – WAS: Zugang zur Testdatenbank des Lagersystems freischalten – BIS WANN: Fr, 13.6.\nOffen: Ob die Inventur über das Portal laufen soll, entscheidet der Lenkungsausschuss am 18.6.\nNicht ausdrücklich angenommen: der Zugang zur Testdatenbank. Herr Becker war beim Review nicht dabei.\nMeine Nachricht: „Hallo Herr Becker, im Review am Donnerstag kam die Frage auf, wer den Zugang zur Testdatenbank freischalten kann. Ihr Name fiel, Sie waren aber nicht dabei. Können Sie das bis Freitag, 13.6., übernehmen? Wenn nicht: Wer wäre der Richtige?"',
          checklist: [
            'Mein Protokoll enthält Ergebnisse, keinen Gesprächsverlauf.',
            'Jedes Action Item hat genau eine Person, ein prüfbares WAS und ein Datum.',
            'Ich habe ehrlich markiert, welche Aufgaben niemand ausdrücklich angenommen hat.',
            'Meine Nachricht bittet um eine Zusage, statt die Aufgabe einfach zuzuteilen.',
            'Ich weiß, wann und wo die offenen Punkte wieder auf den Tisch kommen.',
          ],
        },
      ],
    },
  ],
}
