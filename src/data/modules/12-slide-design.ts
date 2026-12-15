import type { Module } from '@/types/content'

export const slideDesign: Module = {
  id: 'slide-design',
  title: 'Foliendesign & Visualisierung',
  description:
    'Folien, die wirken statt erschlagen: eine Botschaft pro Folie, Daten klar visualisiert – und Publikumsfragen als Chance statt Bedrohung.',
  category: 'presentation',
  lessons: [
    {
      id: 'slides-less',
      title: 'Weniger ist mehr',
      theory: [
        {
          kind: 'text',
          heading: 'Neun Punkte, und keiner sieht den Preis',
          body: 'Angebotspräsentation bei einem Maschinenbauer, es geht um ein Serviceportal auf Mendix-Basis. Deine Folie „Unser Vorgehen" hat neun Aufzählungspunkte: Phasen, Rollen, Schnittstellen, Test, Schulung, Aufwand, Termin. Du gehst sie der Reihe nach durch. Der IT-Leiter liest voraus, die Einkaufsleiterin blättert im Ausdruck. Als du fertig bist, fragt sie: „Und was kostet uns das, und wann sind wir live?" Beides stand auf der Folie, in Punkt sieben und acht.\n\nDie Folie war vollständig, und gerade deshalb hat sie nicht gewirkt: Wer liest, hört nicht zu, und in neun Punkten erkennt niemand den einen, auf den es ankommt. In dieser Lektion lernst du, eine Folie auf eine Aussage zurückzubauen, diese Aussage in den Titel zu schreiben und für alles Übrige den richtigen Platz zu finden.',
        },
        {
          kind: 'text',
          heading: 'Wofür Folien da sind',
          body: 'Die meisten Business-Folien sind überladen: sieben Bullet-Points, drei Diagramme, eine Fußnote in Schriftgröße 10 – und vorne steht jemand, der genau diesen Text vorliest. Das Ergebnis kennt jeder: Das Publikum liest schneller, als der Redner spricht, hört auf zuzuhören und ist gedanklich schon bei der nächsten Folie.\n\nDahinter steckt ein Missverständnis darüber, wofür Folien da sind. Folien sind nicht dein Teleprompter und nicht dein Protokoll – sie sind visuelle Verstärker deiner Botschaft. Du bist die Präsentation; die Folien sind die Unterstützung. Sobald eine Folie ohne dich funktioniert, ist sie keine Folie, sondern ein Dokument.',
        },
        {
          kind: 'text',
          heading: 'Eine Botschaft pro Folie',
          body: 'Die wichtigste Design-Regel ist keine Design-Regel, sondern eine Denk-Regel: eine Botschaft pro Folie. Wenn du zwei Botschaften hast, mach zwei Folien – Folien kosten nichts. Der Test: Kannst du in einem Satz sagen, was das Publikum von dieser Folie mitnehmen soll? Wenn nicht, ist die Folie nicht fertig gedacht.\n\nBei der Angebotsfolie lautet dieser Satz: „In 16 Wochen sind Sie live, zum Festpreis." Die übrigen Punkte erklären, wie es dazu kommt. Die erzählst du, und sie stehen im Angebot.',
        },
        {
          kind: 'slides',
          title: 'Die Angebotsfolie: neun Punkte oder eine Aussage',
          bad: {
            title: 'Unser Vorgehen',
            bullets: [
              'Phase 1: drei Anforderungs-Workshops mit Fachbereich und IT',
              'Phase 2: Umsetzung in sechs Sprints mit Sprint-Review',
              'Rollen: Product Owner beim Kunden, zwei Entwickler, Architekt',
              'Schnittstellen: SAP (Aufträge), Active Directory (Anmeldung)',
              'Test: Key-User-Test ab Sprint 4, Abnahme vor dem Go-live',
              'Schulung: zwei Termine für Key-User, Unterlagen als PDF',
              'Aufwand: 86 Personentage, Festpreis 94.600 € zzgl. Lizenzen',
              'Go-live: 16 Wochen nach Beauftragung',
              'Nächste Schritte: Beauftragung, Kick-off, Workshop-Termine',
            ],
          },
          good: {
            title: 'In 16 Wochen live, zum Festpreis',
            bigNumber: {
              value: '16',
              label: 'Wochen vom Auftrag bis zum Go-live – Festpreis 94.600 €',
            },
            footer: 'Phasen, Rollen, Aufwand: Angebot, Seiten 4 bis 7',
          },
          note: 'Links steht alles, rechts steht, was die Einkaufsleiterin wissen wollte. Die anderen Punkte sprichst du aus, und die Fußzeile sagt, wo sie nachzulesen sind.',
        },
        {
          kind: 'text',
          heading: 'Aussage-Titel statt Themen-Titel',
          body: 'Der eine Satz gehört prominent auf die Folie – als Aussage-Titel. Statt des Themen-Titels „Umsatzentwicklung Q3" schreibst du die Erkenntnis in den Titel: „Umsatz wächst – aber nur noch im Online-Geschäft". Der Themen-Titel sagt, worüber die Folie redet; der Aussage-Titel sagt, was sie sagt. Er ist ein kurzer, vollständiger Satz und keine Zusammenfassung aller Details.\n\nWer nur die Titel deiner Präsentation liest, sollte deine komplette Argumentation verstehen – das ist zugleich der beste Qualitätscheck für deinen roten Faden.',
        },
        {
          kind: 'slides',
          title: 'Derselbe Test, zwei Titel',
          bad: {
            title: 'Ergebnisse Key-User-Test',
            bullets: [
              '12 Aufgaben, 6 Key-User',
              'Navigation',
              'Suche',
              'Formulare',
              'Offene Punkte',
            ],
          },
          good: {
            title: 'Key-User kommen zurecht – nur die Suche hakt',
            bigNumber: {
              value: '9 von 12',
              label: 'Aufgaben ohne Hilfe gelöst. Alle drei Fehlversuche betrafen die Suche.',
            },
          },
          note: 'Der linke Titel passt auf jede Testauswertung, und die Stichworte verraten kein Ergebnis. Der rechte gilt nur für diesen einen Test und nennt das Ergebnis sofort.',
        },
        {
          kind: 'example',
          title: 'Im Sprint-Review: was du zu dieser Folie sagst',
          bad: '„Wie Sie hier sehen, haben wir zwölf Aufgaben mit sechs Key-Usern getestet. Erstens die Navigation, da gab es keine Auffälligkeiten. Zweitens die Suche, da gab es drei Fehlversuche. Drittens …"',
          good: '„Auf der Folie steht eine Zahl: neun von zwölf. So viele Aufgaben haben Ihre Key-User ohne Hilfe gelöst. Die drei anderen hatten alle mit der Suche zu tun. Ich zeige Ihnen gleich am System, woran es lag."',
          note: 'Wer vorliest, ist langsamer als das Publikum und macht sich selbst überflüssig. In der zweiten Fassung zeigt die Folie die Zahl, und du lieferst, was nicht draufsteht: die Bedeutung und den nächsten Schritt.',
        },
        {
          kind: 'example',
          title: 'Folie zur Projektlage im Lenkungskreis',
          bad: 'Titel: „Projektstatus". Darunter acht Bullet-Points über Teilprojekte, eine Ampel-Tabelle mit zwölf Zeilen, zwei Balkendiagramme und eine Fußnote mit Abkürzungsverzeichnis. Der Projektleiter liest alles vor; der Lenkungskreis liest schneller und diskutiert am Ende über ein Detail aus Zeile elf statt über die Tester-Entscheidung.',
          good: 'Titel: „Go-live ist machbar – wenn wir jetzt zwei Tester nachbesetzen". Darunter eine einzige Grafik: der Zeitstrahl mit dem kritischen Pfad, die Testphase rot markiert. Mehr steht nicht auf der Folie – die Details erzählt der Projektleiter, und sie stehen im Handout.',
          note: 'Die erste Folie bietet dem Lenkungskreis zwanzig Themen an, also sucht sich jeder eines aus. Die zweite lässt nur eines zu: die Entscheidung, die das Projekt braucht.',
        },
        {
          kind: 'text',
          heading: 'Textmenge begrenzen',
          body: 'Für die Textmenge gibt es bewährte Faustregeln: maximal sechs Zeilen pro Folie, maximal sechs Wörter pro Zeile – und Schriftgröße nie unter 24 Punkt, damit auch die letzte Reihe lesen kann. Das sind keine Dogmen, aber harte Warnsignale: Wer sie reißt, baut gerade ein Dokument, keine Folie. Noch besser als wenig Text ist oft gar keiner: ein starkes Bild, eine einzige Zahl, ein Diagramm mit klarer Aussage.',
        },
        {
          kind: 'slides',
          title: 'Ganze Sätze oder sechs Wörter pro Zeile',
          bad: {
            title: 'Entscheidungsbedarf',
            bullets: [
              'Der Fachbereich Einkauf wünscht sich zusätzlich einen Excel-Export der Bestellübersicht, der im Angebot nicht enthalten war und etwa vier Personentage Mehraufwand bedeutet',
              'Wegen der verspäteten Bereitstellung der Testdaten verschiebt sich der Beginn des Key-User-Tests voraussichtlich um eine Woche, was sich auf den Go-live-Termin auswirken kann',
              'Für die Schulung der Anwender ist noch zu klären, ob sie vor Ort oder remote stattfinden soll und wer die Teilnehmer benennt',
            ],
          },
          good: {
            title: 'Drei Entscheidungen brauchen wir heute',
            bullets: [
              'Excel-Export: vier Tage mehr?',
              'Go-live: eine Woche später?',
              'Schulung: vor Ort oder remote?',
            ],
          },
          note: 'Aufzählungen sind erlaubt, wenn sie gemeinsam eine Aussage tragen und jede Zeile mit einem Blick erfasst ist. Die Begründungen von der linken Folie sprichst du aus.',
        },
        {
          kind: 'text',
          heading: 'Folien sind nicht das Handout',
          body: 'Der häufigste Einwand lautet: „Aber die Folien werden danach verschickt – da muss alles draufstehen!" Die Antwort: Folien sind nicht das Handout. Was im Vortrag wirkt (wenig Text, große Bilder), ist als Leseunterlage unbrauchbar – und was als Leseunterlage taugt (vollständige Sätze, alle Details), erschlägt im Vortrag. Profis trennen deshalb beides: schlanke Folien für den Auftritt, ein separates Handout oder eine Dokumentenversion mit allen Details für danach. Wer Zeit sparen muss, nutzt den Notizenbereich der Folien für die Details – aber niemals die Folienfläche selbst.',
        },
        {
          kind: 'example',
          title: 'E-Mail an die Kundin, die die Folien vorab haben möchte',
          bad: '„Anbei die Präsentation für Donnerstag. Ich habe alle Details auf die Folien gepackt, damit Sie vorab alles nachlesen können."',
          good: '„Anbei eine zweiseitige Zusammenfassung zum Lesen: Vorgehen, Termine, Aufwand und die offenen Entscheidungen. Die Folien zeige ich am Donnerstag. Sie bestehen fast nur aus Bildern und Zahlen und sind ohne Erklärung wenig wert. Nach dem Termin bekommen Sie beides."',
          note: 'Die Kundin will sich vorbereiten können. Dafür taugt ein Lesedokument besser als ein Foliensatz, und deine Folien bleiben schlank.',
        },
        {
          kind: 'text',
          heading: 'Woran du überladene Folien bei dir selbst erkennst',
          body: 'Überladene Folien entstehen selten aus Nachlässigkeit, sondern aus dem Wunsch, nichts zu vergessen und auf jede Frage vorbereitet zu sein. Vier Gewohnheiten und was diesen Wunsch besser erfüllt als eine volle Folie:',
        },
        {
          kind: 'table',
          headers: ['Gewohnheit', 'Daran erkennst du sie', 'Gegenmittel'],
          rows: [
            [
              'Folie als Spickzettel',
              'Du drehst dich beim Sprechen zur Leinwand und liest ab. Ohne die Folie wüsstest du nicht weiter.',
              'Stichworte in den Notizenbereich. Auf die Folie kommt nur, was das Publikum sehen soll.',
            ],
            [
              'Folie als Protokoll',
              'Du nimmst etwas auf, „damit es dokumentiert ist" oder „falls jemand fragt".',
              'Details ins Handout oder auf eine Backup-Folie im Anhang.',
            ],
            [
              'Themen-Titel aus Gewohnheit',
              'Deine Titel heißen „Status", „Ausgangslage", „Nächste Schritte" und würden in jedes Projekt passen.',
              'Den Ein-Satz-Test machen und das Ergebnis als Titel hinschreiben.',
            ],
            [
              'Schrift verkleinern, bis es passt',
              'Du stellst die Schrift auf 16 Punkt, damit der letzte Punkt noch draufgeht.',
              'Teilen oder streichen, nicht verkleinern.',
            ],
          ],
        },
        {
          kind: 'text',
          heading: 'So baust du eine volle Folie um',
          body: '1. Schreib in einem Satz auf, was das Publikum von der Folie mitnehmen soll. Brauchst du zwei Sätze, werden es zwei Folien.\n2. Mach diesen Satz zum Titel.\n3. Frag bei jedem Element: Stützt es den Titel? Wenn nicht, wandert es in deine Notizen, ins Handout oder auf eine eigene Folie.\n4. Prüf den Rest: höchstens sechs Zeilen mit je sechs Wörtern, Schrift ab 24 Punkt. Oft reicht ein Bild oder eine Zahl.\n5. Lies zum Schluss nur die Titel aller Folien hintereinander. Sie müssen deine Argumentation ergeben.',
        },
        {
          kind: 'phrases',
          title: 'Sätze zum Mitnehmen',
          items: [
            {
              situation: 'Du zeigst eine Folie mit nur einer Zahl',
              phrase: 'Auf dieser Folie steht nur eine Zahl. Ich sage Ihnen, was dahintersteckt.',
            },
            {
              situation: 'Jemand vermisst Details auf der Folie',
              phrase:
                'Die Details stehen im Handout, das Sie nach dem Termin bekommen. Hier zeige ich nur, worauf es heute ankommt.',
            },
            {
              situation: 'Der Kunde möchte die Folien vorab',
              phrase:
                'Ich schicke Ihnen vorab eine Zusammenfassung zum Lesen. Die Folien sind für den Termin gebaut und brauchen meine Erklärung.',
            },
            {
              situation: 'Deine Projektleitung will alles auf einer Folie',
              phrase:
                'Ich mache zwei Fassungen: schlanke Folien für den Termin und ein Dokument mit allen Details zum Verschicken.',
            },
            {
              situation: 'Ein Kollege bittet dich um Feedback zu seiner Folie',
              phrase: 'Was soll ich von dieser Folie mitnehmen, in einem Satz?',
            },
            {
              situation: 'Eine Detailfrage kommt, die nicht auf der Folie steht',
              phrase: 'Dazu habe ich eine Folie im Anhang. Einen Moment, ich blende sie ein.',
            },
          ],
        },
        {
          kind: 'keypoints',
          title: 'Das Wichtigste in Kürze',
          points: [
            'Folien sind visuelle Verstärker, kein Teleprompter und kein Protokoll – du bist die Präsentation.',
            'Eine Botschaft pro Folie: Lieber zwei klare Folien als eine überladene.',
            'Aussage-Titel statt Themen-Titel: „Umsatz wächst nur noch online" statt „Umsatzentwicklung Q3".',
            'Textmenge begrenzen: Richtwert max. 6 Zeilen à 6 Wörter, Schrift nie unter 24 Punkt.',
            'Folien sind nicht das Handout: schlanke Folien für den Vortrag, Details in ein separates Dokument.',
            'Was den Titel nicht stützt, wandert in die Notizen, ins Handout oder auf eine eigene Folie – nicht in kleinere Schrift.',
          ],
        },
      ],
      exercises: [
        {
          kind: 'quiz',
          id: 'slides-less-q1',
          question: 'Was unterscheidet einen Aussage-Titel von einem Themen-Titel?',
          options: [
            {
              text: 'Der Themen-Titel nennt nur das Thema („Umsatzentwicklung Q3"), der Aussage-Titel enthält die Kernbotschaft der Folie („Umsatz wächst nur noch online").',
              correct: true,
              explanation:
                'Richtig. Der Aussage-Titel transportiert die Erkenntnis sofort – und wer nur die Titel liest, versteht die gesamte Argumentation. Das ist zugleich der beste Check für den roten Faden.',
            },
            {
              text: 'Der Aussage-Titel ist länger und detaillierter, weil er möglichst viele Informationen der Folie zusammenfassen soll.',
              correct: false,
              explanation:
                'Länge ist nicht das Kriterium – ein guter Aussage-Titel ist ein prägnanter Satz. Entscheidend ist, dass er eine Botschaft formuliert statt nur ein Thema zu benennen.',
            },
            {
              text: 'Themen-Titel sind für interne Präsentationen, Aussage-Titel für Kundenpräsentationen.',
              correct: false,
              explanation:
                'Die Unterscheidung hat nichts mit dem Publikum zu tun: Aussage-Titel wirken intern wie extern besser, weil sie dem Publikum die Einordnung abnehmen.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'slides-less-q2',
          question: 'Warum sollten Vortragsfolien und Handout getrennt werden?',
          options: [
            {
              text: 'Weil sie verschiedene Aufgaben haben: Folien unterstützen den Live-Vortrag (wenig Text, visuell), ein Handout muss ohne Redner als Lesedokument funktionieren (vollständig, detailliert).',
              correct: true,
              explanation:
                'Genau. Eine Folie, die beides gleichzeitig sein will, scheitert an beidem: Im Vortrag erschlägt sie, als Leseunterlage fehlt ihr der Kontext des Gesprochenen.',
            },
            {
              text: 'Weil Handouts aus rechtlichen Gründen ein anderes Format haben müssen als Präsentationen.',
              correct: false,
              explanation:
                'Rechtliche Formatvorgaben gibt es dafür nicht. Der Grund ist funktional: Vortragsunterstützung und Lesedokument stellen entgegengesetzte Anforderungen an Textmenge und Aufbau.',
            },
            {
              text: 'Die Trennung ist nur bei externen Präsentationen nötig – intern darf alles auf die Folien.',
              correct: false,
              explanation:
                'Auch intern liest das Publikum schneller, als du sprichst, und hört auf zuzuhören. Überladene Folien kosten überall Wirkung – die Trennung lohnt sich bei jedem Vortrag, der wirken soll.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'slides-less-q3',
          question:
            'Mit welchem Test prüfst du, ob eine Folie die Regel „eine Botschaft pro Folie" erfüllt?',
          options: [
            {
              text: 'Du sagst in einem Satz, was das Publikum von dieser Folie mitnehmen soll – geht das nicht, ist die Folie nicht fertig gedacht und wird geteilt.',
              correct: true,
              explanation:
                'Richtig. Der Ein-Satz-Test entlarvt überladene Folien sofort: Wer zwei Sätze braucht, hat zwei Botschaften – und Folien kosten nichts, also lieber zwei klare als eine volle.',
            },
            {
              text: 'Du zählst die Bullet-Points: Bis zu sieben Punkte gelten als eine Botschaft.',
              correct: false,
              explanation:
                'Die Anzahl der Bullets ist kein Botschafts-Maß – sieben Punkte sind fast sicher mehrere Botschaften. Der Test ist inhaltlich: Was soll hängen bleiben, in einem Satz?',
            },
            {
              text: 'Du prüfst, ob die Folie auch ohne deinen Vortrag vollständig verständlich ist.',
              correct: false,
              explanation:
                'Vorsicht – das ist der Test für ein Dokument, nicht für eine Folie: Eine Folie, die ohne dich funktioniert, ist ein Handout. Die Vortragsfolie verstärkt dich, sie ersetzt dich nicht.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'slides-less-q4',
          question:
            'Wozu dienen Faustregeln wie „maximal 6 Zeilen à 6 Wörter, Schrift nie unter 24 Punkt"?',
          options: [
            {
              text: 'Als harte Warnsignale: Wer sie reißt, baut gerade ein Lesedokument statt einer Folie – auch wenn die Regeln keine Dogmen sind.',
              correct: true,
              explanation:
                'Richtig. Die Zahlen sind Richtwerte, keine Gesetze – aber ihr Überschreiten zeigt zuverlässig an, dass zu viel Text auf die Fläche will. Und unter 24 Punkt kann die letzte Reihe schlicht nicht mehr lesen.',
            },
            {
              text: 'Als verbindliche Norm, die in professionellen Präsentationen exakt eingehalten werden muss.',
              correct: false,
              explanation:
                'So starr ist es nicht gemeint – eine Folie mit sieben kurzen Wörtern in einer Zeile ist kein Regelverstoß. Die Faustregeln sind Alarmglocken für Textlawinen, keine Prüfnorm.',
            },
            {
              text: 'Als Gestaltungsempfehlung nur für Präsentationen in sehr großen Räumen.',
              correct: false,
              explanation:
                'Die Regeln gelten überall: Auch im kleinen Meetingraum liest das Publikum schneller, als du sprichst – und hört währenddessen nicht mehr zu. Textmenge ist ein Aufmerksamkeits-, kein Raumproblem.',
            },
          ],
        },
        {
          kind: 'scenario',
          id: 'slides-less-s1',
          situation:
            'Dein Bereichsleiter bittet dich, deine Präsentation für das Management-Meeting vorab zu schicken: „Pack bitte alles Wichtige auf die Folien, einige lesen das nur und kommen nicht ins Meeting." Du weißt: Überladene Folien ruinieren deinen Vortrag.',
          choices: [
            {
              text: 'Du erstellst zwei Versionen aus einem Guss: schlanke Vortragsfolien für das Meeting und eine Dokumentenversion mit allen Details (z.B. über ausformulierte Notizen-Seiten), die vorab verschickt wird. Dem Bereichsleiter erklärst du kurz das Vorgehen.',
              quality: 'best',
              feedback:
                'Sehr gut: Du erfüllst beide Anforderungen, ohne eine davon zu opfern – die Leser bekommen ein vollständiges Dokument, das Meeting bekommt einen wirksamen Vortrag. Der Mehraufwand ist überschaubar, wenn du von Anfang an beide Versionen mitdenkst.',
            },
            {
              text: 'Du machst, was der Bereichsleiter sagt: Alle Details kommen auf die Folien. Im Vortrag springst du dann eben schneller durch und sagst: „Die Details können Sie nachlesen."',
              quality: 'ok',
              feedback:
                'Verständlich – du erfüllst die Anweisung und die Leser sind versorgt. Aber dein Vortrag zahlt den Preis: Das anwesende Management liest statt zuzuhören, und deine Kernbotschaften gehen im Textmeer unter. Gerade bei wichtigen Entscheidungsvorlagen ist das ein teurer Kompromiss, den eine zweite Version vermieden hätte.',
            },
            {
              text: 'Du ignorierst die Bitte und schickst nur deine schlanken Vortragsfolien – wer nicht ins Meeting kommt, kann ja jemanden fragen, der dabei war.',
              quality: 'bad',
              feedback:
                'Damit verprellst du genau die Entscheider, die nicht teilnehmen können: Sie erhalten Folien mit drei Wörtern und einem Bild – ohne deinen Vortrag unverständlich. Schlimmer noch: Du hast eine klare Bitte deines Bereichsleiters übergangen, statt eine Lösung anzubieten, die beiden Bedürfnissen gerecht wird.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'slides-less-f1',
          task: 'Verwandle diese überladene Folie in eine wirksame Vortragsfolie: Titel „Kundenzufriedenheit" mit den Bullets „Umfrage unter 1.200 Kunden durchgeführt", „Rücklaufquote 34 %", „Zufriedenheit gesamt: 71 % (Vorjahr: 82 %)", „Hauptkritikpunkt: Erreichbarkeit des Supports (58 % der Nennungen)", „Zweitgrößter Punkt: Lieferzeiten (23 %)", „Maßnahmenplan folgt in Q1". Formuliere den neuen Aussage-Titel und beschreibe, was auf der Folie zu sehen ist und was du stattdessen mündlich oder im Handout bringst.',
          placeholder:
            'Neuer Aussage-Titel: …\nAuf der Folie zu sehen: …\nMündlich / ins Handout: …',
          sampleSolution:
            'Neuer Aussage-Titel: „Zufriedenheit fällt von 82 auf 71 % – Haupttreiber ist der Support".\nAuf der Folie zu sehen: Die Zahl „71 %" groß im Zentrum, daneben klein der Vorjahreswert 82 % mit einem Abwärtspfeil. Darunter ein einziger kurzer Hinweis: „58 % der Kritik: Erreichbarkeit des Supports".\nMündlich / ins Handout: Methodik (1.200 Befragte, 34 % Rücklauf) erwähne ich mündlich in einem Satz und lege sie ins Handout. Die Lieferzeiten-Kritik und der Ausblick auf den Maßnahmenplan bekommen je eine eigene Folie – das sind eigene Botschaften. Details und alle Zahlen stehen vollständig im Handout.',
          checklist: [
            'Ich habe einen Aussage-Titel formuliert, der die Kernbotschaft enthält.',
            'Ich habe genau eine Botschaft auf der Folie gelassen und den Rest verlagert.',
            'Ich habe entschieden, was mündlich kommt und was ins Handout gehört.',
            'Ich habe aus weiteren eigenständigen Botschaften eigene Folien gemacht statt sie zu stapeln.',
          ],
        },
        {
          kind: 'scenario',
          id: 'slides-less-s2',
          situation:
            'Du bereitest mit deiner Projektleiterin Miriam den Statusbericht für den Lenkungsausschuss vor. Dein Entwurf der Kernfolie hat einen Aussage-Titel und eine Zahl. Miriam schaut darauf und sagt: „Das ist mir zu dünn. Der Kunde zahlt viel Geld, da müssen wir zeigen, was wir alles geleistet haben. Pack die erledigten Arbeitspakete mit drauf."',
          choices: [
            {
              text: 'Du schlägst vor: „Die Arbeitspakete bekommen eine eigene Folie direkt danach und stehen vollständig im Handout. Auf dieser Folie bleibt die Entscheidung, die wir brauchen."',
              quality: 'best',
              feedback:
                'Miriams Anliegen ist berechtigt: Der Kunde soll sehen, was geleistet wurde. Das ist aber eine zweite Botschaft, und die bekommt eine zweite Folie. So erfüllst du ihren Wunsch, ohne die Entscheidung zu verdecken, die der Lenkungsausschuss treffen soll.',
            },
            {
              text: 'Du nimmst die fünf wichtigsten Arbeitspakete als kurze Stichpunkte unter die Zahl und lässt den Aussage-Titel stehen, damit die Entscheidung trotzdem noch erkennbar bleibt.',
              quality: 'ok',
              feedback:
                'Ein Kompromiss, der beiden Botschaften schadet: Fünf Stichpunkte zeigen die Leistung nur ausschnittweise und ziehen den Blick von der Zahl ab. Der Lenkungsausschuss liest erst die Liste und kommt dann zur Entscheidung, wenn überhaupt.',
            },
            {
              text: 'Du setzt die vollständige Liste der Arbeitspakete unter die Zahl und verkleinerst die Schrift auf 14 Punkt, damit alles auf eine Folie passt und nichts unter den Tisch fällt.',
              quality: 'bad',
              feedback:
                'Damit baust du die Folie, die im Termin niemand lesen kann: Schrift unter 24 Punkt, zwei Botschaften, eine Textwand. Die Leistung des Teams geht in der Liste unter, und über die Entscheidung spricht am Ende keiner.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'slides-less-f2',
          task: 'Transfer auf deinen Alltag: Nimm eine Folie, die du in den letzten Wochen gezeigt hast oder in den nächsten Tagen zeigen wirst – aus einem Statusbericht, einem Sprint-Review, einer Demo oder einem Angebot. Schreibe den bisherigen Titel und grob den Inhalt auf. Mach dann den Ein-Satz-Test, formuliere den Aussage-Titel und entscheide für jedes Element: Folie, mündlich, Handout oder eigene Folie.',
          placeholder:
            'Bisheriger Titel: …\nBisher auf der Folie: …\nMeine Botschaft in einem Satz: …\nNeuer Aussage-Titel: …\nBleibt auf der Folie: …\nSage ich mündlich: …\nHandout / eigene Folie: …',
          sampleSolution:
            'Für deine eigene Folie gibt es keine einzig richtige Lösung. So kann ein vollständiger Umbau aussehen:\n\nBisheriger Titel: „Status Datenmigration" (Jour fixe mit dem Kunden)\nBisher auf der Folie: sieben Punkte zu migrierten Tabellen, Fehlerquoten, offenen Tickets, Terminen und Zuständigkeiten.\nMeine Botschaft in einem Satz: Die Migration ist fertig bis auf den Kundenstamm, und dessen Dubletten muss der Vertrieb vor dem Go-live bereinigen.\nNeuer Aussage-Titel: „Migration steht – bis auf 1.840 Dubletten im Kundenstamm".\nBleibt auf der Folie: die Zahl 1.840 groß, darunter „vom Vertrieb zu bereinigen bis 15. Mai".\nSage ich mündlich: dass alle anderen Tabellen fehlerfrei übernommen sind und wie die Dubletten entstanden sind.\nHandout / eigene Folie: Die Liste der migrierten Tabellen mit Fehlerquoten und die offenen Tickets kommen ins Handout. Wer bis wann bereinigt, bekommt eine eigene Folie.',
          checklist: [
            'Ich habe eine echte eigene Folie genommen, keine ausgedachte.',
            'Ich kann die Botschaft der Folie in einem Satz sagen.',
            'Mein neuer Titel ist ein vollständiger Satz, der diese Botschaft enthält.',
            'Ich habe für jedes Element entschieden, ob es auf der Folie bleibt, mündlich kommt oder ins Handout geht.',
            'Aus einer zweiten eigenständigen Botschaft habe ich eine eigene Folie gemacht.',
          ],
        },
      ],
    },
    {
      id: 'slides-data',
      title: 'Daten visualisieren',
      theory: [
        {
          kind: 'text',
          heading: 'Vier Farben und eine ratlose Runde',
          body: 'Jour fixe mit dem Kunden, acht Wochen nach dem Go-live des Bestellportals. Du zeigst, wie viele Mitarbeiter je Abteilung das Portal inzwischen nutzen: ein Balkendiagramm direkt aus Excel, vier Balken in vier Farben, rechts die Legende, darüber der Titel „Nutzung nach Abteilung". Die Runde schaut. Dann fragt die Leiterin Einkauf: „Warum ist die Logistik grün – ist das gut?" Der Projektleiter des Kunden möchte wissen, ob das Prozent oder Personen sind.\n\nDabei hattest du eine klare Botschaft: Drei Abteilungen arbeiten mit dem Portal, der Vertrieb fast gar nicht, und dort braucht es eine Nachschulung. Das Diagramm hat die Zahlen gezeigt, aber die Botschaft nicht gesagt. In dieser Lektion lernst du, wie aus einem Zahlenbild eine Aussage wird.',
        },
        {
          kind: 'text',
          heading: 'Eine Frage, ein Blick',
          body: 'Ein gutes Diagramm beantwortet eine Frage auf einen Blick. Ein schlechtes Diagramm stellt neue Fragen: Was soll ich hier sehen? Welche der zwölf Linien ist wichtig? Warum ist das 3D? Datenvisualisierung im Vortrag hat nur ein Ziel: Deine Botschaft soll in Sekunden erfassbar sein – denn länger schaut das Publikum nicht hin, bevor es wieder dir zuhört (oder eben nicht).\n\nDer Weg dahin besteht aus drei Entscheidungen: das richtige Diagramm für die Botschaft wählen, alles Überflüssige entfernen und das Wichtige gezielt hervorheben. Vorher schreibst du die Botschaft als Satz auf. Er wird der Aussage-Titel der Folie: Der Titel nennt den Befund, nicht die Messgröße.',
        },
        {
          kind: 'slides',
          title: 'Das Diagramm aus dem Jour fixe, vorher und nachher',
          bad: {
            title: 'Nutzung nach Abteilung',
            rainbow: true,
            bars: [
              { label: 'Einkauf', value: 91 },
              { label: 'Vertrieb', value: 23 },
              { label: 'Logistik', value: 88 },
              { label: 'Service', value: 84 },
            ],
          },
          good: {
            title: 'Nur der Vertrieb nutzt das Portal kaum',
            bars: [
              { label: 'Einkauf', value: 91 },
              { label: 'Logistik', value: 88 },
              { label: 'Service', value: 84 },
              { label: 'Vertrieb', value: 23, highlight: true },
            ],
            footer: 'Aktive Nutzer in % der Mitarbeiter, KW 18',
          },
          note: 'Dieselben Zahlen, drei Änderungen: Der Titel nennt den Befund, die Balken sind sortiert, und Farbe trägt nur der Balken, über den du sprechen willst. Die Fußzeile klärt die Einheit, nach der links gefragt werden musste.',
        },
        {
          kind: 'example',
          title: 'Im Jour fixe: wie du das Diagramm ansagst',
          bad: '„Hier sehen Sie die Nutzung des Portals nach Abteilung. Wie man sieht, ist das Bild recht unterschiedlich. Der Einkauf liegt bei 91, der Vertrieb bei 23, die Logistik bei 88 …"',
          good: '„Drei Abteilungen arbeiten fast vollständig mit dem Portal. Der Vertrieb nicht: Dort nutzt es nicht einmal jeder Vierte. Das ist der hervorgehobene Balken ganz unten. Ich schlage deshalb eine Nachschulung im Vertrieb vor."',
          note: 'Sag zuerst die Botschaft und dann, wo man sie im Diagramm sieht. Wer Balken für Balken vorliest, überlässt dem Publikum die Auswertung.',
        },
        {
          kind: 'text',
          heading: 'Das richtige Diagramm für die Botschaft',
          body: 'Die Diagrammwahl folgt nicht dem Geschmack, sondern der Botschaft. Willst du Kategorien vergleichen („Region Süd verkauft doppelt so viel wie Nord"), nimm Balken – Längen an einer gemeinsamen Grundlinie vergleicht das Auge sehr genau. Willst du eine Entwicklung über Zeit zeigen („Die Kosten steigen seit sechs Quartalen"), nimm eine Linie. Willst du Anteile eines Ganzen zeigen („Ein Produkt macht die Hälfte des Umsatzes"), kann ein Kreisdiagramm passen – aber nur mit wenigen Segmenten, idealerweise zwei bis vier; ab fünf Anteilen sind Balken fast immer die bessere Wahl, weil das Auge Winkel schlecht vergleicht.\n\nUnd manchmal ist das beste Diagramm gar keins: Wenn deine Botschaft eine einzige Zahl ist („Wir haben 40 % gespart"), dann zeig diese Zahl groß – ein Diagramm mit zwei Balken drumherum macht sie nicht klarer.',
        },
        {
          kind: 'table',
          headers: ['Botschaft', 'Diagrammtyp', 'Typischer Fehler'],
          rows: [
            [
              'Kategorien vergleichen („Süd verkauft doppelt so viel")',
              'Balkendiagramm',
              'Kreisdiagramm mit acht Segmenten',
            ],
            [
              'Entwicklung über Zeit („Kosten steigen seit 6 Quartalen")',
              'Liniendiagramm',
              'Balkenreihe, bei der der Trend untergeht',
            ],
            [
              'Anteile eines Ganzen („Ein Produkt = halber Umsatz")',
              'Kreisdiagramm (max. 2-4 Segmente)',
              '3D-Torte mit Explosions-Effekt',
            ],
            [
              'Eine einzige Kernzahl („40 % gespart")',
              'Große Zahl, kein Diagramm',
              'Diagramm als Deko um eine Zahl herum',
            ],
          ],
        },
        {
          kind: 'slides',
          title: 'Eine Kernzahl braucht kein Diagramm',
          bad: {
            title: 'Lizenzkosten im Vergleich',
            rainbow: true,
            bars: [
              { label: 'Vorher', value: 210 },
              { label: 'Nachher', value: 126 },
            ],
            footer: 'Angaben in T€ pro Jahr',
          },
          good: {
            title: 'Die Ablösung spart 40 % Lizenzkosten',
            bigNumber: { value: '−40 %', label: 'Lizenzkosten pro Jahr: 126 statt 210 T€' },
          },
          note: 'Bei zwei Balken muss das Publikum die 40 % selbst ausrechnen. Die große Zahl sagt sie direkt.',
        },
        {
          kind: 'example',
          title: 'Umsatzvergleich der fünf Regionen',
          bad: 'Titel: „Umsätze nach Region". Eine 3D-Torte mit fünf Segmenten in fünf kräftigen Farben, dazu eine Legende am rechten Rand, Prozentwerte mit zwei Nachkommastellen in einer separaten Tabelle darunter. Das Publikum dreht gedanklich die Torte, vergleicht Winkel, springt zwischen Legende und Segmenten – und übersieht das Problem in Region Ost komplett.',
          good: 'Aussage-Titel: „Nur Region Ost verliert Umsatz". Ein schlichtes Balkendiagramm, vier Balken grau, der Ost-Balken rot. Die Werte stehen direkt an den Balken, keine Gitterlinien, keine Legende. Die Botschaft ist in zwei Sekunden erfasst.',
          note: 'Die Torte beantwortet die Frage, wer welchen Anteil hat. Danach hat niemand gefragt. Die Balken beantworten die Frage, um die es geht: Wo läuft es schlecht?',
        },
        {
          kind: 'text',
          heading: 'Entrümpeln',
          body: 'Alles, was nicht zur Botschaft beiträgt, lenkt von ihr ab – weg damit. Die üblichen Verdächtigen: Gitterlinien (weg oder auf hellgrau reduzieren), Rahmen und Hintergrundfüllungen (weg), Schatten und Verläufe (weg) und vor allem 3D-Effekte (immer weg – sie verzerren die Werte und machen Vergleiche unmöglich). Auch doppelte Information ist Müll: Wenn die Werte am Balken stehen, braucht es keine Y-Achse mit Gitternetz mehr. Dieses Prinzip ist als Reduktion des „Chart Junk" bekannt, ein Begriff des Statistikers Edward Tufte – im Zweifel fliegt alles raus, was keine Daten zeigt.',
        },
        {
          kind: 'text',
          heading: 'Hervorheben, sortieren, direkt beschriften',
          body: 'Nach dem Entrümpeln kommt das Hervorheben: Gib allen Elementen eine zurückhaltende Farbe (Grau ist dein Freund) und nur dem einen Element, um das es geht, eine Signalfarbe. Ein Balkendiagramm mit neun grauen und einem farbigen Balken lenkt den Blick in einer Sekunde auf die Botschaft. Der Regenbogen-Look – jeder Balken eine andere Farbe – signalisiert dagegen: Alles ist gleich wichtig, also ist nichts wichtig.\n\nSortiere Balken nach Größe, solange die Reihenfolge nicht vorgegeben ist wie bei Monaten oder Prozessschritten. Viele kleine Kategorien bündelst du zu „Sonstige". Und zuletzt die Beschriftung: direkt ans Element statt in die Legende. Jede Legende zwingt das Auge zum Hin- und Herspringen zwischen Farbe und Bedeutung – schreib den Namen der Linie einfach an die Linie.',
        },
        {
          kind: 'slides',
          title: 'Bündeln, sortieren, eines hervorheben',
          bad: {
            title: 'Fehler im Key-User-Test nach Bereich',
            bars: [
              { label: 'Login', value: 2 },
              { label: 'Suche', value: 14 },
              { label: 'Export', value: 3 },
              { label: 'Druck', value: 2 },
              { label: 'Formulare', value: 5 },
              { label: 'Berichte', value: 2 },
            ],
          },
          good: {
            title: 'Jeder zweite Fehler steckt in der Suche',
            bars: [
              { label: 'Suche', value: 14, highlight: true },
              { label: 'Formulare', value: 5 },
              { label: 'Export', value: 3 },
              { label: 'Sonstige', value: 6 },
            ],
            footer: '28 Fehler im Key-User-Test, Sprint 9',
          },
          note: 'Links fehlt der Regenbogen, und trotzdem sagt das Diagramm nichts: Alle Balken sind gleich grau, die Reihenfolge ist zufällig. Rechts sind drei kleine Bereiche gebündelt, der Rest ist sortiert, und der Titel nennt den Befund.',
        },
        {
          kind: 'table',
          headers: ['Gewohnheit', 'Daran erkennst du sie', 'Gegenmittel'],
          rows: [
            [
              'Standarddiagramm übernehmen',
              'Farben, Legende und Gitterlinien sind so, wie Excel sie vorgeschlagen hat. Entschieden hast du davon nichts.',
              'Jedes Element einmal prüfen: Zeigt es Daten? Wenn nicht, löschen.',
            ],
            [
              'Alles zeigen, was da ist',
              'Zwölf Linien oder neun Segmente, weil die Auswertung sie hergibt. Du brauchst den Mauszeiger, um die wichtige zu zeigen.',
              'Nur zeigen, was die Botschaft stützt. Den Rest bündeln oder in den Anhang.',
            ],
            [
              'Achse abschneiden',
              'Die Balken beginnen bei 80 statt bei 0, damit der Unterschied größer aussieht.',
              'Balken bei null beginnen lassen. Sonst stimmt das Längenverhältnis nicht mehr.',
            ],
            [
              'Scheingenauigkeit',
              'Werte mit zwei Nachkommastellen, obwohl es auf die Größenordnung ankommt.',
              'Runden. „Rund 40 %" bleibt hängen, „39,87 %" nicht.',
            ],
          ],
        },
        {
          kind: 'example',
          title: 'Im Statusbericht per E-Mail: ein Diagramm ohne Sprecher',
          bad: '„Anbei die Ticketzahlen seit dem Go-live als Diagramm. Bei Fragen gern melden."',
          good: '„Die Zahl der Support-Tickets ist seit dem Go-live von 41 auf 12 pro Woche gefallen. Das Diagramm unten zeigt den Verlauf. Der Knick in KW 14 kommt vom Update der Suche. Aus meiner Sicht reicht ab jetzt ein Abstimmungstermin pro Woche."',
          note: 'In der E-Mail steht niemand neben dem Diagramm und erklärt es. Der Satz davor übernimmt, was im Vortrag Titel und Sprecher leisten: Er sagt, was zu sehen ist und was daraus folgt.',
        },
        {
          kind: 'text',
          heading: 'Von der Tabelle zur Folie in fünf Schritten',
          body: '1. Schreib die Botschaft als Satz auf. Dieser Satz wird der Titel.\n2. Wähl den Diagrammtyp nach der Botschaft: Balken für den Vergleich, Linie für den Verlauf, Kreis für wenige Anteile, große Zahl für eine Kernzahl.\n3. Entrümple: Gitterlinien, Rahmen, Schatten, 3D und Legende raus, Werte direkt ans Element.\n4. Färb alles grau und danach genau ein Element in Signalfarbe.\n5. Zeig die Folie einem Kollegen fünf Sekunden lang und frag, was er gesehen hat. Nennt er deine Botschaft, ist die Folie fertig.',
        },
        {
          kind: 'phrases',
          title: 'Sätze zum Mitnehmen',
          items: [
            {
              situation: 'Du blendest ein Diagramm ein',
              phrase:
                'Schauen Sie auf den hervorgehobenen Balken: Das ist der Vertrieb, und um den geht es.',
            },
            {
              situation: 'Jemand möchte alle Einzelwerte sehen',
              phrase:
                'Die vollständige Tabelle steht im Anhang. Hier zeige ich den einen Wert, der eine Entscheidung braucht.',
            },
            {
              situation: 'Ein Kollege zeigt dir ein buntes Diagramm',
              phrase: 'Was soll ich hier als Erstes sehen? Dann färben wir nur das ein.',
            },
            {
              situation: 'Jemand findet dein Diagramm zu schlicht',
              phrase:
                'Ich habe alles weggelassen, was keine Daten zeigt. So sehen Sie den Unterschied sofort.',
            },
            {
              situation: 'Deine Botschaft ist eine einzige Zahl',
              phrase: 'Dafür brauche ich kein Diagramm. Die Zahl ist 40 Prozent.',
            },
            {
              situation: 'Jemand fragt nach Einheit oder Quelle',
              phrase:
                'Das sind aktive Nutzer in Prozent, Stand letzte Woche. Die Quelle steht unten auf der Folie.',
            },
            {
              situation: 'Der Kunde wünscht sich 3D, weil es moderner aussieht',
              phrase:
                'In 3D lassen sich die Werte schlechter vergleichen. Ich zeige Ihnen beide Fassungen nebeneinander, dann sehen Sie es.',
            },
          ],
        },
        {
          kind: 'keypoints',
          title: 'Das Wichtigste in Kürze',
          points: [
            'Erst die Botschaft, dann der Diagrammtyp: Balken für Vergleiche, Linie für Zeitverläufe, Kreis nur für wenige Anteile.',
            'Eine einzelne Kernzahl braucht kein Diagramm – zeig sie groß.',
            'Entrümpeln: Gitterlinien, Rahmen, Schatten und vor allem 3D-Effekte entfernen – alles, was keine Daten zeigt, fliegt raus.',
            'Hervorheben statt Regenbogen: alles grau, nur das eine wichtige Element in Signalfarbe.',
            'Beschriftung direkt ans Element statt in die Legende – das Auge soll nicht springen müssen.',
            'Der Titel nennt den Befund, nicht die Messgröße: „Nur der Vertrieb nutzt das Portal kaum" statt „Nutzung nach Abteilung".',
          ],
        },
      ],
      exercises: [
        {
          kind: 'quiz',
          id: 'slides-data-q1',
          question:
            'Du willst zeigen, dass die Supportkosten seit sechs Quartalen kontinuierlich steigen. Welcher Diagrammtyp passt am besten?',
          options: [
            {
              text: 'Ein Liniendiagramm – es macht die Entwicklung über Zeit als Verlauf sichtbar.',
              correct: true,
              explanation:
                'Richtig. Zeitverläufe sind der klassische Fall für Linien: Der Trend ist als aufsteigende Linie auf einen Blick erkennbar – genau das ist die Botschaft.',
            },
            {
              text: 'Ein Kreisdiagramm – es zeigt die Verteilung der Kosten übersichtlich.',
              correct: false,
              explanation:
                'Ein Kreis zeigt Anteile an einem Ganzen zu einem Zeitpunkt – für eine Entwicklung über sechs Quartale ist er ungeeignet, der Trend wäre unsichtbar.',
            },
            {
              text: 'Sechs einzelne Kreisdiagramme, eines pro Quartal – so sieht man jedes Quartal im Detail.',
              correct: false,
              explanation:
                'Das Publikum müsste sechs Kreise vergleichen und den Trend im Kopf rekonstruieren – genau die Arbeit, die dir eine einzige Linie abnimmt. Mehr Detail ist hier weniger Botschaft.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'slides-data-q2',
          question:
            'Warum ist die Kombination „alles grau, ein Element in Signalfarbe" dem Regenbogen-Diagramm überlegen?',
          options: [
            {
              text: 'Weil sie den Blick sofort auf die Botschaft lenkt – bei lauter verschiedenen Farben wirkt alles gleich wichtig, also nichts.',
              correct: true,
              explanation:
                'Genau. Farbe ist ein Hervorhebungsmittel, kein Dekor: Setzt du sie nur auf das eine relevante Element, hast du die Aufmerksamkeit des Publikums in einer Sekunde dort, wo du sie brauchst.',
            },
            {
              text: 'Weil graue Folien seriöser wirken und besser zum Corporate Design der meisten Firmen passen.',
              correct: false,
              explanation:
                'Es geht nicht um Seriosität oder CI, sondern um Aufmerksamkeitslenkung: Das Grau tritt zurück, damit die eine Signalfarbe die Botschaft markieren kann.',
            },
            {
              text: 'Weil viele Farben die Dateigröße der Präsentation unnötig erhöhen.',
              correct: false,
              explanation:
                'Die Dateigröße spielt hier keine Rolle. Das Problem des Regenbogens ist visuell: Er verteilt die Aufmerksamkeit gleichmäßig – und damit geht die Hierarchie der Botschaft verloren.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'slides-data-q3',
          question:
            'Deine gesamte Botschaft ist eine einzige Zahl: „Wir haben 40 % der Lizenzkosten gespart." Wie visualisierst du das am wirksamsten?',
          options: [
            {
              text: 'Die Zahl selbst groß auf die Folie – ein Diagramm drumherum macht sie nicht klarer.',
              correct: true,
              explanation:
                'Richtig. Manchmal ist das beste Diagramm gar keins: Eine große, prominente Zahl ist in einer Sekunde erfasst. Ein Zwei-Balken-Diagramm als Deko würde nur Blickzeit kosten.',
            },
            {
              text: 'Ein Balkendiagramm mit Vorher- und Nachher-Balken – Diagramme wirken immer professioneller als nackte Zahlen.',
              correct: false,
              explanation:
                'Professionell ist, was die Botschaft am schnellsten transportiert – und das ist hier die Zahl selbst. Das Diagramm fügt keine Information hinzu, sondern verpackt sie nur umständlicher.',
            },
            {
              text: 'Eine Tabelle mit allen Kostenpositionen, damit die 40 % nachvollziehbar belegt sind.',
              correct: false,
              explanation:
                'Der Beleg gehört ins Handout oder in den Backup-Teil – auf der Vortragsfolie begräbt die Tabelle deine Kernbotschaft unter Details, die mündlich oder auf Nachfrage besser aufgehoben sind.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'slides-data-q4',
          question: 'Warum gehören 3D-Effekte in Diagrammen ausnahmslos entfernt?',
          options: [
            {
              text: 'Die Perspektive verzerrt die dargestellten Werte – Längen und Winkel lassen sich nicht mehr ehrlich vergleichen, und genau der Vergleich ist der Zweck des Diagramms.',
              correct: true,
              explanation:
                'Richtig. 3D ist der schlimmste „Chart Junk": Es zeigt keine Daten, sondern verfälscht sie – vordere Segmente wirken größer, Höhen sind nicht mehr ablesbar. Flach gewinnt immer.',
            },
            {
              text: 'Sie sind technisch veraltet und werden von aktuellen Präsentationsprogrammen nicht mehr unterstützt.',
              correct: false,
              explanation:
                'Leider doch – die Programme bieten 3D nach wie vor prominent an. Das Problem ist nicht technisch, sondern visuell: Die Verzerrung macht Werte unvergleichbar.',
            },
            {
              text: 'Sie lenken nur bei Kreisdiagrammen ab – 3D-Balken sind unkritisch.',
              correct: false,
              explanation:
                'Auch 3D-Balken verzerren: Die Perspektive macht es unmöglich, Balkenhöhen exakt an der Achse abzulesen. Die Regel kennt keine Ausnahme – 3D fliegt immer raus.',
            },
          ],
        },
        {
          kind: 'scenario',
          id: 'slides-data-s1',
          situation:
            'Eine Kollegin bittet dich um Feedback zu ihrer wichtigsten Folie: ein 3D-Kreisdiagramm mit neun Segmenten in neun Farben plus Legende, Titel „Ticketverteilung nach Kategorie". Ihre eigentliche Botschaft, sagt sie, ist: „Fast die Hälfte aller Tickets betrifft Passwort-Resets – die könnten wir automatisieren."',
          choices: [
            {
              text: 'Du schlägst vor, von der Botschaft her neu zu bauen: Aussage-Titel („Fast jedes zweite Ticket ist ein Passwort-Reset"), ein flaches Balkendiagramm, der Passwort-Balken in Signalfarbe, die acht kleinen Kategorien grau oder zu „Sonstige" gebündelt, Werte direkt an den Balken.',
              quality: 'best',
              feedback:
                'Sehr gut: Du setzt die komplette Werkzeugkette ein – Botschaft in den Titel, passender Diagrammtyp (Balken statt 3D-Torte mit neun Winkeln), Hervorhebung statt Regenbogen, direkte Beschriftung. Die Automatisierungs-Chance ist jetzt in zwei Sekunden erfassbar.',
            },
            {
              text: 'Du empfiehlst, den 3D-Effekt zu entfernen und die Prozentwerte direkt an die Segmente zu schreiben – der Rest kann bleiben, die Daten stimmen ja.',
              quality: 'ok',
              feedback:
                'Beides sind echte Verbesserungen – 3D weg und direkte Beschriftung helfen. Aber das Grundproblem bleibt: Neun Kreissegmente in neun Farben verstecken die Kernbotschaft weiterhin, und der Themen-Titel verrät sie nicht. Die Folie wird besser, aber ihre Aufgabe – die Automatisierungs-Chance zeigen – erfüllt sie noch nicht.',
            },
            {
              text: 'Du sagst: „Sieht doch professionell aus – die 3D-Optik wirkt modern, und die vielen Farben zeigen, wie vielfältig die Ticketlandschaft ist."',
              quality: 'bad',
              feedback:
                'Damit bestätigst du genau die Fehler, die ihre Botschaft begraben: 3D verzerrt die Anteile, neun Farben nivellieren die Hierarchie, und „Vielfalt zeigen" war nie die Botschaft. Höfliches Feedback, das Probleme verschweigt, hilft deiner Kollegin nicht – ihre wichtigste Erkenntnis bleibt unsichtbar.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'slides-data-f1',
          task: 'Entwirf eine Visualisierung (als Textbeschreibung) für diese Daten und Botschaft: Monatliche Bearbeitungszeit pro Antrag in Minuten – Jan: 45, Feb: 44, Mär: 46, Apr: 45, Mai: 31, Jun: 29. Im Mai wurde das neue Workflow-Tool eingeführt. Deine Botschaft: Das Tool wirkt. Beschreibe Diagrammtyp, Titel, Hervorhebung und Beschriftung.',
          placeholder: 'Diagrammtyp: …\nAussage-Titel: …\nHervorhebung: …\nBeschriftung: …',
          sampleSolution:
            'Diagrammtyp: Liniendiagramm über die sechs Monate – es geht um eine Entwicklung über Zeit.\nAussage-Titel: „Seit dem neuen Workflow-Tool: ein Drittel weniger Bearbeitungszeit".\nHervorhebung: Die Linie bis April in Grau, ab Mai in Signalfarbe. Am Übergang eine dezente vertikale Markierung mit der Anmerkung „Einführung Workflow-Tool". Keine Gitterlinien, kein Rahmen, kein 3D.\nBeschriftung: Nur zwei Werte direkt an der Linie: „45 Min." am Plateau vor der Einführung und „29 Min." am Ende – die Monatsachse bleibt schlicht, eine Legende gibt es nicht. Wer mag, ergänzt groß daneben: „−35 %".',
          checklist: [
            'Ich habe den Diagrammtyp aus der Botschaft abgeleitet (Zeitverlauf → Linie).',
            'Ich habe einen Aussage-Titel formuliert, der die Erkenntnis enthält.',
            'Ich habe genau ein Element hervorgehoben und den Rest zurückgenommen.',
            'Ich habe die Beschriftung direkt ans Element gesetzt statt in eine Legende.',
            'Ich habe bewusst entrümpelt (keine Gitterlinien, kein 3D, keine Deko).',
          ],
        },
        {
          kind: 'scenario',
          id: 'slides-data-s2',
          situation:
            'Du bereitest den Statusbericht für den Lenkungsausschuss vor. Die Projektleiterin des Kunden, Frau Demir, bittet dich: „Zeigen Sie bitte die Velocity aller zwölf Sprints, den Burndown und die Ticketzahlen – am besten auf einer Folie, damit das Gremium den Überblick hat." Deine Botschaft für den Termin ist eine andere: Seit Sprint 8 liefert das Team ein Drittel weniger, weil zwei Entwickler abgezogen wurden.',
          choices: [
            {
              text: 'Du zeigst nur die Velocity als Linie, färbst den Abschnitt ab Sprint 8 ein und schreibst den Befund in den Titel. Burndown und Ticketzahlen legst du als Backup-Folien in den Anhang.',
              quality: 'best',
              feedback:
                'Du baust die Folie von der Botschaft her: Zeitverlauf als Linie, ein hervorgehobener Abschnitt, der Befund im Titel. Frau Demirs Wunsch nach Überblick geht nicht verloren, denn die anderen Kennzahlen liegen im Anhang bereit, falls das Gremium danach fragt.',
            },
            {
              text: 'Du setzt alle drei Diagramme nebeneinander auf eine Folie, entfernst überall Gitterlinien und Legenden und färbst in der Velocity-Kurve die Sprints ab 8 ein, damit der Abfall trotzdem auffällt.',
              quality: 'ok',
              feedback:
                'Entrümpelt und hervorgehoben hast du richtig. Trotzdem konkurrieren drei Diagramme um die wenigen Sekunden, die das Gremium auf die Folie schaut, und zwei davon haben mit deiner Botschaft nichts zu tun. Der Abfall ist zu sehen, aber nur für den, der schon weiß, wo er suchen muss.',
            },
            {
              text: 'Du übernimmst die drei Diagramme so, wie das Projekt-Tool sie exportiert, setzt sie unter den Titel „Projektkennzahlen im Überblick" und weist im Termin mündlich auf den Abfall der Velocity hin.',
              quality: 'bad',
              feedback:
                'Das Gremium bekommt drei Standarddiagramme mit einem Themen-Titel und muss selbst herausfinden, was wichtig ist. Dein mündlicher Hinweis kommt gegen die Folie nicht an: Während du sprichst, liest die Runde Ticketzahlen. Die Entscheidung über die zwei Entwickler fällt so nicht.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'slides-data-f2',
          task: 'Transfer auf deinen Alltag: Nimm ein Diagramm oder eine Zahlentabelle, die du in den letzten Wochen gezeigt oder verschickt hast oder in den nächsten Tagen zeigen wirst – aus einem Statusbericht, einem Sprint-Review oder einer Auswertung für den Kunden. Beschreibe kurz, wie die Darstellung bisher aussieht. Formuliere dann die Botschaft als Satz und baue die Darstellung um: Diagrammtyp, Aussage-Titel, was wegfällt, was hervorgehoben wird.',
          placeholder:
            'Bisher: …\nMeine Botschaft in einem Satz: …\nDiagrammtyp: …\nAussage-Titel: …\nFällt weg: …\nHervorgehoben und beschriftet: …',
          sampleSolution:
            'Für deine eigene Darstellung gibt es keine einzig richtige Lösung. So kann ein vollständiger Umbau aussehen:\n\nBisher: Tabelle im Statusbericht mit den offenen Fehlern je Modul und Priorität, sechs Zeilen mal vier Spalten in Ampelfarben, Titel „Fehlerübersicht".\nMeine Botschaft in einem Satz: Fast alle kritischen Fehler liegen in der Rechnungsfreigabe, die anderen Module sind bereit für den Go-live.\nDiagrammtyp: Balkendiagramm, weil ich Module vergleiche. Ich zeige nur die kritischen Fehler, ein Balken pro Modul, nach Größe sortiert.\nAussage-Titel: „9 von 11 kritischen Fehlern stecken in der Rechnungsfreigabe".\nFällt weg: die Prioritäten „mittel" und „niedrig" (kommen in den Anhang), Gitterlinien, Legende und die Ampelfarben.\nHervorgehoben und beschriftet: der Balken der Rechnungsfreigabe in Signalfarbe, alle anderen grau. Die Werte stehen direkt an den Balken.',
          checklist: [
            'Ich habe eine echte eigene Darstellung genommen, keine ausgedachte.',
            'Ich habe die Botschaft als einen Satz formuliert, bevor ich über das Diagramm nachgedacht habe.',
            'Ich habe den Diagrammtyp aus der Botschaft abgeleitet (oder mich bewusst für eine große Zahl entschieden).',
            'Mein Titel nennt den Befund, nicht die Messgröße.',
            'Ich habe genau ein Element hervorgehoben und benannt, was wegfällt.',
          ],
        },
      ],
    },
    {
      id: 'slides-questions',
      title: 'Publikumsfragen souverän meistern',
      theory: [
        {
          kind: 'text',
          heading: 'Die Frage nach den 5.000 Nutzern',
          body: 'Pre-Sales-Demo bei einem Logistikunternehmen. Die Demo lief gut, jetzt kommen die Fragen. Der Architekt des Kunden, Herr Brandt, will wissen: „Wie verhält sich die Anwendung bei 5.000 gleichzeitigen Nutzern?" Dazu hast du keine Zahlen. Du sagst: „Das ist kein Problem, die Plattform skaliert." Er hakt nach: „Haben Sie das gemessen?" Du redest eine Weile über Cloud-Architektur. Er nickt und schreibt etwas auf.\n\nHerr Brandt wollte dich nicht vorführen. Er muss seinem IT-Leiter erklären, ob die Lösung den Betrieb aushält, und brauchte dafür eine belastbare Aussage. Bekommen hat er eine Behauptung, und damit steht auch der Rest der Demo unter Vorbehalt. In dieser Lektion lernst du, wie du dich auf Fragen vorbereitest, mit welcher Routine du antwortest, was du sagst, wenn du etwas nicht weißt, und wie du Antworten zu deiner Kernbotschaft zurückführst.',
        },
        {
          kind: 'text',
          heading: 'Fragen sind Interesse, kein Angriff',
          body: 'Viele fürchten die Fragerunde mehr als den Vortrag selbst – dabei ist sie deine größte Chance: Hier zeigst du, dass du dein Thema wirklich beherrschst, hier erfährst du, was das Publikum tatsächlich bewegt, und hier werden Entscheidungen oft erst gemacht. Eine Präsentation überzeugt selten gegen offene Fragen – aber fast immer mit gut beantworteten.\n\nDer Schlüssel liegt in der Haltung: Fragen sind kein Angriff, sondern Interesse. Wer eine Frage stellt, hat zugehört und beschäftigt sich mit deinem Thema. Selbst die kritische Frage ist wertvoller als höfliches Schweigen – denn unausgesprochene Einwände entscheiden hinterher gegen dich, ohne dass du dich wehren konntest.',
        },
        {
          kind: 'text',
          heading: 'Vor dem Termin: Fragen vorwegnehmen',
          body: 'Souveränität in der Fragerunde beginnt vor dem Termin: Antizipiere Fragen. Schreibe die zehn wahrscheinlichsten Fragen auf – inklusive der drei unangenehmsten – und bereite Kernantworten vor. Für erwartbare Detailfragen lohnen Backup-Folien nach dem letzten Slide: „Gute Frage – dazu habe ich etwas vorbereitet" ist einer der stärksten Momente, die eine Fragerunde bieten kann. Sitzt ein Architekt im Raum, gehören Last, Sicherheit und Betrieb auf diese Liste.',
        },
        {
          kind: 'text',
          heading: 'Die Grundtechnik: Zuhören – Wertschätzen – Antworten',
          body: 'In der Situation selbst trägt dich eine einfache Dreier-Routine: Zuhören – die Frage komplett ausreden lassen, nicht innerlich schon die Antwort bauen. Wertschätzen – kurz und echt („Wichtiger Punkt", „Danke, das klärt eine Lücke") oder die Frage für alle wiederholen, was zwei weitere Vorteile hat: Der ganze Raum kennt die Frage, und du gewinnst Denkzeit. Vorsicht nur vor dem inflationären „Gute Frage!" vor jeder Antwort – es nutzt sich ab. Antworten – kurz und zur Sache, idealerweise erst die Kernaussage, dann ein Satz Begründung. Nicht dozieren: Eine Frage ist keine Einladung zum zweiten Vortrag.',
        },
        {
          kind: 'flow',
          title: 'Die Dreier-Routine für jede Frage',
          steps: [
            { label: 'Zuhören', text: 'Ausreden lassen, noch keine Antwort bauen.' },
            { label: 'Wertschätzen', text: 'Kurz würdigen oder die Frage für alle wiederholen.' },
            { label: 'Antworten', text: 'Erst die Kernaussage, dann ein Satz Begründung.' },
          ],
          caption:
            'Beim Wiederholen darfst du die Frage kürzen, aber nicht entschärfen: Die Zusammenfassung muss ihren Kern treffen, sonst verlierst du Vertrauen.',
        },
        {
          kind: 'example',
          title: 'Kritische Frage nach den Projektkosten',
          bad: 'Frage: „Ihre Kostenschätzung wirkt optimistisch – was, wenn das Doppelte draus wird?" Antwort: „Also unsere Zahlen sind definitiv belastbar, da bin ich ganz sicher, das wird nicht passieren. Wer hat sonst noch eine Frage?" – Der Einwand ist nicht entkräftet, der Fragende fühlt sich abgebügelt, und der ganze Raum hat es gesehen.',
          good: 'Frage: „Ihre Kostenschätzung wirkt optimistisch – was, wenn das Doppelte draus wird?" Antwort: „Wichtiger Punkt, das Risiko sehen wir auch. Deshalb enthält die Kalkulation einen Puffer von 20 %, und wir haben Ausstiegspunkte nach jeder Phase definiert – das Maximalrisiko pro Phase liegt bei 50.000 Euro. Genau dafür ist das schrittweise Vorgehen gedacht, das ich vorgeschlagen habe."',
          note: 'Die erste Antwort beteuert nur. Die zweite durchläuft die Routine: Sie würdigt den Einwand, nennt Zahlen statt Zuversicht und endet beim eigenen Vorschlag.',
        },
        {
          kind: 'text',
          heading: 'Wenn du die Antwort nicht kennst',
          body: 'Was tun, wenn du die Antwort nicht kennst? Niemals bluffen – ein einziger ertappter Bluff kostet mehr Glaubwürdigkeit als zehn ehrliche Wissenslücken. Die souveräne Formel: zugeben, zusichern, liefern. „Das kann ich Ihnen jetzt nicht seriös beantworten. Ich kläre es und melde mich bis Freitag bei Ihnen." Und dann: wirklich liefern – daran wirst du gemessen.',
        },
        {
          kind: 'flow',
          title: 'Wissenslücke: zugeben, zusichern, liefern',
          steps: [
            { label: 'Zugeben', text: 'Sagen, was du weißt und wo dein Wissen endet.' },
            { label: 'Zusichern', text: 'Klärung zusagen und einen Termin nennen.' },
            { label: 'Liefern', text: 'Zum Termin wirklich antworten.' },
          ],
          caption: 'Gemessen wirst du am dritten Schritt: ob die zugesagte Antwort kommt.',
        },
        {
          kind: 'example',
          title: 'Herr Brandt fragt nach 5.000 gleichzeitigen Nutzern',
          bad: '„Das ist kein Problem, die Plattform skaliert."',
          good: '„Das kann ich Ihnen heute nicht seriös beantworten. Aus unseren Projekten kenne ich Messwerte bis 800 Nutzer, nicht für 5.000. Ich kläre das mit unserem Plattform-Architekten und schicke Ihnen bis Freitag Zahlen. Reicht Ihnen das für Ihre Entscheidung?"',
          note: 'Die zweite Antwort sagt, was du weißt, wo dein Wissen endet und wann die Lücke geschlossen wird. Damit kann Herr Brandt intern weiterarbeiten. Mit „kein Problem" kann er das nicht.',
        },
        {
          kind: 'example',
          title: 'Am Freitag: die zugesagte Antwort per E-Mail',
          bad: '„Hallo Herr Brandt, wie besprochen anbei unser Dokument zur Skalierung. Viele Grüße"',
          good: '„Guten Tag Herr Brandt, Sie hatten am Dienstag gefragt, wie sich die Anwendung bei 5.000 gleichzeitigen Nutzern verhält. Kurz: Unser größtes Projekt läuft mit 3.200 gleichzeitigen Nutzern stabil. Für 5.000 empfehlen wir vor dem Go-live einen Lasttest, den wir mit zwei Tagen einplanen würden. Die Messwerte stehen im Anhang auf Seite 2."',
          note: 'Die E-Mail wiederholt die Frage, beantwortet sie in zwei Sätzen und sagt, wo der Beleg steht. Ein Anhang ohne Antwort schiebt die Arbeit zurück zum Fragenden.',
        },
        {
          kind: 'text',
          heading: 'Schwierige Frager',
          body: 'Für schwierige Frager gilt: Trenne die Person von der Frage. Beim aggressiv Fragenden beantwortest du den sachlichen Kern ruhig und ignorierst die Schärfe – meist entwaffnet genau das. Beim Vielredner, der ein Korreferat hält, hilft freundliches Unterbrechen mit Zusammenfassung: „Wenn ich Sie richtig verstehe, ist Ihre Frage, ob … – darauf antworte ich gern." Wiederholt sich jemand hartnäckig, verlagere das Gespräch: „Das Thema verdient mehr Zeit, als wir hier haben – lassen Sie uns das bilateral vertiefen." So bleibst du respektvoll und schützt zugleich die Zeit der anderen.',
        },
        {
          kind: 'iceberg',
          title: 'Die scharfe Frage aus dem Lenkungsausschuss',
          above: {
            label: 'Was du hörst: die Schärfe',
            items: [
              '„Das ist die dritte Verschiebung."',
              '„Haben Sie das Projekt überhaupt im Griff?"',
            ],
          },
          below: {
            label: 'Was gefragt ist: der Sachkern',
            items: ['Hält der neue Termin?', 'Woran hängt er?'],
          },
          caption:
            'Du antwortest auf das, was unter der Wasserlinie liegt. Die Schärfe darüber lässt du stehen.',
        },
        {
          kind: 'example',
          title:
            'Lenkungsausschuss: „Das ist die dritte Verschiebung. Haben Sie das Projekt überhaupt im Griff?"',
          bad: '„Das muss ich zurückweisen. Die Verschiebung liegt nicht an uns, die Testdaten kamen drei Wochen zu spät."',
          good: '„Drei Verschiebungen sind zu viel, da stimme ich Ihnen zu. Sie wollen wissen, ob der neue Termin hält. Er hängt an einer Sache: den Testdaten. Die sind seit Montag vollständig da. Deshalb halte ich den 1. Juni für belastbar."',
          note: 'Hinter der Schärfe steckt eine sachliche Frage: Hält der neue Termin? Die erste Antwort verteidigt sich und sucht einen Schuldigen. Die zweite beantwortet den Sachkern, und für die Schärfe bleibt kein Anlass mehr.',
        },
        {
          kind: 'table',
          headers: ['Gewohnheit', 'Daran erkennst du sie', 'Gegenmittel'],
          rows: [
            [
              'Zu früh antworten',
              'Du setzt an, bevor die Frage zu Ende ist, und beantwortest die Frage, die du erwartet hast.',
              'Ausreden lassen, einen Atemzug warten, die Frage in einem Satz wiederholen.',
            ],
            [
              'Rechtfertigen',
              'Dein erstes Wort ist „Aber" oder „Nein", und du sprichst schneller als sonst.',
              'Erst den Sachkern benennen: „Sie wollen wissen, ob …" Dann antworten.',
            ],
            [
              'Dozieren',
              'Deine Antwort dauert länger als eine Minute, und der Fragende schaut nicht mehr her.',
              'Kernaussage, ein Satz Begründung, dann: „Beantwortet das Ihre Frage?"',
            ],
            [
              'Bluffen',
              'Du sagst „müsste", „sollte eigentlich" oder „kein Problem" und hast keinen Beleg.',
              'Zugeben, zusichern, liefern.',
            ],
          ],
        },
        {
          kind: 'text',
          heading: 'Die Brücke zurück zur Kernbotschaft',
          body: 'Und zuletzt die Königstechnik: die Brücke zurück zur Kernbotschaft. Jede Antwort darf dort enden, wo du hinwillst: „… und genau deshalb schlagen wir die schrittweise Einführung vor." Die Brücke kommt nach der ehrlichen Antwort, nie an ihrer Stelle. Auch das Ende der gesamten Fragerunde gehört dir: Nicht mit einer zufälligen letzten Antwort schließen, sondern mit einem vorbereiteten Schlusssatz, der deine Kernbotschaft ein letztes Mal setzt.',
        },
        {
          kind: 'example',
          title: 'Das Ende der Fragerunde',
          bad: '„Gut, wenn es keine Fragen mehr gibt … dann war es das von meiner Seite. Vielen Dank."',
          good: '„Danke für Ihre Fragen. Mein Vorschlag bleibt: Wir starten mit dem Pilot im Einkauf und entscheiden nach sechs Wochen über den Rollout. Dafür brauche ich heute Ihre Freigabe."',
          note: 'Mit dem letzten Satz gehen alle aus dem Raum. Die erste Fassung überlässt ihn dem Zufall, die zweite setzt die Kernbotschaft und sagt, was jetzt entschieden werden soll.',
        },
        {
          kind: 'text',
          heading: 'In der Fragerunde: fünf Handgriffe',
          body: '1. Lass ausreden und warte einen Atemzug.\n2. Würdige die Frage kurz oder wiederhole sie für alle.\n3. Sag zuerst die Kernaussage, dann einen Satz Begründung. Weißt du es nicht: zugeben, Termin nennen, liefern.\n4. Lass die Antwort bei deiner Kernbotschaft enden, wo es passt.\n5. Sag nach der letzten Frage deinen vorbereiteten Schlusssatz.',
        },
        {
          kind: 'phrases',
          title: 'Sätze zum Mitnehmen',
          items: [
            {
              situation: 'Du brauchst einen Moment zum Nachdenken',
              phrase: 'Ich wiederhole die Frage kurz für alle: Sie möchten wissen, ob …',
            },
            {
              situation: 'Du kennst die Antwort nicht',
              phrase:
                'Das kann ich Ihnen jetzt nicht seriös beantworten. Ich kläre es und melde mich bis Freitag bei Ihnen.',
            },
            {
              situation: 'Die Frage ist scharf formuliert',
              phrase: 'Sie wollen wissen, ob der Termin diesmal hält. Meine Antwort: …',
            },
            {
              situation: 'Jemand hält einen Vortrag, statt zu fragen',
              phrase:
                'Wenn ich Sie richtig verstehe, ist Ihre Frage, ob … Darauf antworte ich gern.',
            },
            {
              situation: 'Jemand kommt immer wieder auf dasselbe Thema zurück',
              phrase:
                'Das Thema verdient mehr Zeit, als wir hier haben. Lassen Sie uns das im Anschluss zu zweit vertiefen.',
            },
            {
              situation: 'Die Frage gehört in ein anderes Fachgebiet',
              phrase:
                'Das ist eine Frage für unseren Vertrieb. Ich gebe sie heute weiter, und Sie hören bis Mittwoch von uns.',
            },
            {
              situation: 'Du willst wissen, ob deine Antwort gereicht hat',
              phrase: 'Beantwortet das Ihre Frage?',
            },
            {
              situation: 'Du schließt die Fragerunde',
              phrase: 'Danke für Ihre Fragen. Mein Vorschlag bleibt: …',
            },
          ],
        },
        {
          kind: 'keypoints',
          title: 'Das Wichtigste in Kürze',
          points: [
            'Fragen sind Interesse, kein Angriff – unausgesprochene Einwände sind gefährlicher als kritische Fragen.',
            'Vorbereitung: die zehn wahrscheinlichsten Fragen antizipieren, Backup-Folien für erwartbare Details.',
            'Dreier-Routine: Zuhören (ausreden lassen) – Wertschätzen/Wiederholen (gibt Denkzeit) – kurz Antworten.',
            'Bei Wissenslücken: zugeben, Klärung zusichern, wirklich liefern – niemals bluffen.',
            'Schwierige Frager: Sachkern beantworten, Vielredner freundlich zusammenfassend unterbrechen, Dauerthemen bilateral verlagern.',
            'Die Brücke nutzen: Antworten bei der Kernbotschaft enden lassen – und die Fragerunde mit einem vorbereiteten Schlusssatz.',
          ],
        },
      ],
      exercises: [
        {
          kind: 'quiz',
          id: 'slides-questions-q1',
          question:
            'Warum lohnt es sich, eine gestellte Frage kurz zu wiederholen oder zusammenzufassen, bevor du antwortest?',
          options: [
            {
              text: 'Der ganze Raum kennt dann die Frage, du zeigst dem Fragenden, dass du zugehört hast – und du gewinnst wertvolle Denkzeit.',
              correct: true,
              explanation:
                'Richtig – gleich drei Effekte auf einmal. Gerade in größeren Räumen hört oft die Hälfte die Frage nicht, und die Sekunden des Wiederholens strukturieren deine Antwort.',
            },
            {
              text: 'Weil es protokollarisch vorgeschrieben ist, Fragen vor der Antwort zu wiederholen.',
              correct: false,
              explanation:
                'Eine Vorschrift gibt es nicht – es ist eine Technik mit praktischem Nutzen: Verständnis sichern, Wertschätzung zeigen, Denkzeit gewinnen.',
            },
            {
              text: 'Damit du die Frage beim Wiederholen so umformulieren kannst, dass sie leichter zu beantworten ist.',
              correct: false,
              explanation:
                'Vorsicht – genau das darf nicht passieren: Wer Fragen beim Wiederholen entschärft oder verbiegt, verliert Vertrauen. Die Zusammenfassung muss den Kern der Frage ehrlich treffen.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'slides-questions-q2',
          question:
            'Du wirst nach einer Detailzahl gefragt, die du nicht kennst. Was ist die souveräne Reaktion?',
          options: [
            {
              text: 'Ehrlich zugeben, eine Klärung mit konkretem Termin zusichern – und dann tatsächlich liefern.',
              correct: true,
              explanation:
                'Genau: zugeben, zusichern, liefern. Eine ehrliche Wissenslücke mit verlässlichem Follow-up stärkt deine Glaubwürdigkeit sogar – gemessen wirst du daran, ob die Antwort wirklich kommt.',
            },
            {
              text: 'Eine plausible Schätzung als Fakt nennen – Hauptsache, du wirkst nicht unsicher.',
              correct: false,
              explanation:
                'Das ist Bluffen, und es ist Gift: Fliegt die geratene Zahl auf – und im Raum sitzt oft jemand, der es weiß –, ist deine gesamte Präsentation entwertet, nicht nur diese eine Antwort.',
            },
            {
              text: 'Die Frage überhören und schnell zur nächsten Wortmeldung übergehen.',
              correct: false,
              explanation:
                'Das Ausweichen sieht der ganze Raum – es wirkt unsicherer als jedes ehrliche „Das muss ich klären". Der Fragende fühlt sich zudem übergangen und wird zum Gegner deiner Vorlage.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'slides-questions-q3',
          question: 'Wie bereitest du dich am wirksamsten auf die Fragerunde vor?',
          options: [
            {
              text: 'Die zehn wahrscheinlichsten Fragen notieren – inklusive der drei unangenehmsten – Kernantworten vorbereiten und für erwartbare Detailfragen Backup-Folien hinter dem letzten Slide anlegen.',
              correct: true,
              explanation:
                'Richtig. Fragen lassen sich erstaunlich gut antizipieren. Und der Moment „Gute Frage – dazu habe ich etwas vorbereitet" mit einer Backup-Folie gehört zu den stärksten, die eine Fragerunde bieten kann.',
            },
            {
              text: 'Gar nicht – Fragerunden sind unvorhersehbar, Spontaneität wirkt authentischer als vorbereitete Antworten.',
              correct: false,
              explanation:
                'Ein teurer Irrtum: Die meisten Fragen sind absehbar, gerade die kritischen. Vorbereitung nimmt dir nicht die Spontaneität – sie gibt dir die Ruhe, auch auf Überraschungen souverän zu reagieren.',
            },
            {
              text: 'Alle denkbaren Detailinformationen vorsorglich in den Hauptfoliensatz aufnehmen, damit keine Frage offenbleibt.',
              correct: false,
              explanation:
                'Damit ruinierst du den Vortrag, um die Fragerunde zu vermeiden – und erstickst die Diskussion, die du eigentlich willst. Details gehören in Backup-Folien und Handout, nicht in den Hauptteil.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'slides-questions-q4',
          question: 'Was besagt die „Brücken-Technik" in der Fragerunde?',
          options: [
            {
              text: 'Antworten dürfen bei deiner Kernbotschaft enden („… und genau deshalb schlagen wir die schrittweise Einführung vor") – und die gesamte Fragerunde schließt mit einem vorbereiteten Schlusssatz.',
              correct: true,
              explanation:
                'Richtig. Jede Antwort ist eine Chance, deine Botschaft zu verankern – und der letzte Eindruck gehört dir: nicht die zufällige letzte Frage beschließt den Termin, sondern dein vorbereiteter Schlusssatz.',
            },
            {
              text: 'Bei unangenehmen Fragen elegant zu einem anderen Thema überleiten, ohne die Frage zu beantworten.',
              correct: false,
              explanation:
                'Das wäre Ausweichen, kein Brückenbau – und der Raum merkt es. Die Brücke kommt NACH einer ehrlichen Antwort: erst den Kern der Frage bedienen, dann zur Botschaft zurückführen.',
            },
            {
              text: 'Zwischen zwei Fragestellern eine Verbindung herstellen („Das knüpft an die Frage von eben an").',
              correct: false,
              explanation:
                'Das kann rhetorisch nett sein, ist aber nicht die Technik: Die Brücke führt von der Antwort zurück zu deiner Kernbotschaft – dorthin, wo du den Termin enden lassen willst.',
            },
          ],
        },
        {
          kind: 'scenario',
          id: 'slides-questions-s1',
          situation:
            'In deiner Fragerunde meldet sich ein Kollege und redet seit zwei Minuten ohne erkennbare Frage – er referiert über seine eigenen Erfahrungen mit einem ähnlichen Projekt. Die Zeit läuft, drei andere haben die Hand oben, und dein wichtigster Entscheider schaut bereits auf die Uhr.',
          choices: [
            {
              text: 'Du unterbrichst freundlich mit einer Zusammenfassung: „Danke für die Einblicke – wenn ich einen Kern herausgreifen darf: Ihre Sorge ist, dass die Einführung länger dauert als geplant, richtig? Dazu sage ich gern etwas." Nach kurzer Antwort nimmst du die nächste Wortmeldung dran.',
              quality: 'best',
              feedback:
                'Sehr gut: Freundliches Unterbrechen mit Zusammenfassung ist genau die Technik für Vielredner – du würdigst den Beitrag, destillierst eine beantwortbare Frage heraus und schützt die Zeit der drei Wartenden und deines Entscheiders. So behältst du die Moderation, ohne jemanden bloßzustellen.',
            },
            {
              text: 'Du lässt ihn vollständig ausreden – unterbrechen wäre unhöflich – und hoffst, dass am Ende doch noch eine Frage kommt.',
              quality: 'ok',
              feedback:
                'Höflich gedacht, aber du verwechselst Respekt vor der Person mit Verzicht auf Moderation: Während er redet, verlierst du drei Fragesteller und die Aufmerksamkeit deines Entscheiders – womöglich endet die Runde, bevor die wichtigste Frage gestellt wurde. Die Fragerunde zu führen ist dein Job, nicht Unhöflichkeit.',
            },
            {
              text: 'Du unterbrichst ihn spitz: „Entschuldigung, gibt es da auch eine Frage? Wir haben nicht ewig Zeit."',
              quality: 'bad',
              feedback:
                'Inhaltlich berechtigt, im Ton verheerend: Du stellst ihn vor allen bloß, und der Raum solidarisiert sich eher mit ihm als mit dir. Dieselbe Unterbrechung mit Wertschätzung und Zusammenfassung hätte dasselbe erreicht – ohne dir einen Gegner für den Rest des Termins zu schaffen.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'slides-questions-f1',
          task: 'Bereite dich auf die Fragerunde deiner nächsten Präsentation vor (z.B. ein Vorschlag zur Einführung eines neuen Tools): Notiere die drei unangenehmsten Fragen, die kommen könnten, je eine Kernantwort in 1-2 Sätzen – und formuliere für eine der Antworten die Brücke zurück zu deiner Kernbotschaft.',
          placeholder:
            'Frage 1: …\nAntwort 1: …\nFrage 2: …\nAntwort 2: …\nFrage 3: …\nAntwort 3: …\nBrücke zur Kernbotschaft: …',
          sampleSolution:
            'Frage 1: „Was kostet das wirklich – inklusive Schulung und Migration?"\nAntwort 1: „Gesamtkosten im ersten Jahr: 48.000 Euro inklusive Schulung und Migration – ab Jahr zwei stehen dem rund 60.000 Euro jährliche Einsparung gegenüber."\nFrage 2: „Warum jetzt? Das alte System funktioniert doch."\nAntwort 2: „Der Support für das Altsystem endet in 14 Monaten – wenn wir jetzt starten, wechseln wir geplant statt unter Zwang."\nFrage 3: „Was ist, wenn das Team das neue Tool nicht annimmt?"\nAntwort 3: „Das ist das größte Risiko, deshalb starten wir mit einem Pilotteam aus Freiwilligen und passen den Rollout an deren Feedback an."\nBrücke zur Kernbotschaft (zu Frage 3): „… und genau deshalb schlage ich den stufenweisen Rollout vor: Wir sammeln Akzeptanz, bevor wir skalieren – das ist der Kern meines Vorschlags."',
          checklist: [
            'Ich habe die drei wirklich unangenehmsten Fragen notiert, nicht die bequemsten.',
            'Ich habe zu jeder Frage eine Kernantwort in 1-2 Sätzen formuliert (keine Monologe).',
            'Ich habe mindestens eine Antwort mit einer Brücke zu meiner Kernbotschaft beendet.',
            'Ich habe geprüft, wo ich bei Wissenslücken ehrlich „Das kläre ich nach" sagen würde statt zu bluffen.',
          ],
        },
        {
          kind: 'scenario',
          id: 'slides-questions-s2',
          situation:
            'Sprint-Review beim Kunden, du hast gerade die neue Freigabestrecke gezeigt. Der Entwicklungsleiter des Kunden, der Low-Code von Anfang an skeptisch sah, lehnt sich zurück: „Hübsch. Aber sobald es kompliziert wird, programmieren Sie doch sowieso wieder alles von Hand, oder?" Die Fachbereichsleiterin, die über den weiteren Ausbau entscheidet, hört aufmerksam zu.',
          choices: [
            {
              text: 'Du nimmst den Sachkern auf: „Sie fragen, wo die Plattform an Grenzen stößt. Bei uns war das die Preisberechnung, die haben wir in Java ergänzt. Das war etwa ein Zehntel des Aufwands."',
              quality: 'best',
              feedback:
                'Du trennst die Person von der Frage: Die Spitze überhörst du, den sachlichen Kern beantwortest du kurz, ehrlich und mit einer Zahl. Dass du eine Grenze offen nennst, macht den Rest glaubwürdig – für den Entwicklungsleiter und für die Fachbereichsleiterin, die zuhört.',
            },
            {
              text: 'Du erklärst ausführlich, wie die Plattform aufgebaut ist, welche Erweiterungspunkte sie bietet, wie eigener Code eingebunden wird und warum das Modell auch komplexe Anwendungen trägt.',
              quality: 'ok',
              feedback:
                'Inhaltlich stimmt alles, aber du hältst einen zweiten Vortrag. Der Entwicklungsleiter wollte eine Einschätzung und bekommt eine Schulung, die Fachbereichsleiterin steigt nach dem zweiten Fachbegriff aus. Eine Kernaussage mit einem Beispiel hätte mehr überzeugt als fünf Minuten Architektur.',
            },
            {
              text: 'Du hältst dagegen: „Das ist ein verbreitetes Vorurteil. Wir haben mit der Plattform schon deutlich komplexere Anwendungen gebaut, und Sie haben eben selbst gesehen, dass es funktioniert."',
              quality: 'bad',
              feedback:
                'Du antwortest auf die Schärfe statt auf die Frage. „Vorurteil" stellt den Entwicklungsleiter vor seiner Kollegin bloß, und eine Behauptung ohne Beispiel entkräftet seinen Einwand nicht. Er wird beim nächsten Termin nachlegen, und die Fachbereichsleiterin hat gesehen, dass du bei Kritik in die Verteidigung gehst.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'slides-questions-f2',
          task: 'Transfer auf deinen Alltag: Denk an eine Frage aus den letzten Wochen, bei der du ins Schwimmen kamst – im Daily, im Sprint-Review, in einer Demo, im Lenkungsausschuss oder im Chat. Schreib die Frage und deine damalige Antwort auf, benenne die Gewohnheit aus der Tabelle, die dabei mitspielte, und formuliere die Antwort neu: mit der Dreier-Routine, bei einer Wissenslücke mit zugeben, zusichern, liefern, und mit einer Brücke zu deiner Kernbotschaft. Notiere zum Schluss, was du für deinen nächsten Termin vorbereitest.',
          placeholder:
            'Die Frage: „…" (wer, wo)\nMeine Antwort damals: „…"\nDie Gewohnheit dahinter: …\nMeine neue Antwort: „…"\nBrücke zur Kernbotschaft: „…"\nFür den nächsten Termin bereite ich vor: …',
          sampleSolution:
            'Für deine eigene Frage gibt es keine einzig richtige Lösung. So kann eine vollständige Ausarbeitung aussehen:\n\nDie Frage: „Warum braucht die ERP-Schnittstelle jetzt doch zwei Sprints? Geplant war einer." (Frau Hartmann, Projektleiterin beim Kunden, im Jour fixe)\nMeine Antwort damals: „Aber die Spezifikation kam ja auch erst zwei Wochen später, und dann waren die Feldnamen anders als abgesprochen …"\nDie Gewohnheit dahinter: Rechtfertigen. Mein erstes Wort war „Aber", und ich habe schneller gesprochen als sonst.\nMeine neue Antwort: „Sie fragen, warum es einen Sprint länger dauert. Kurz: Das ERP teilt Bestellungen anders auf als in der Spezifikation beschrieben, und das Umsetzen kostet einen zusätzlichen Sprint. Der neue Termin hält, wenn wir die Testdaten bis Montag haben. Ob sich das auf die Rechnungsprüfung auswirkt, kann ich heute nicht seriös sagen. Ich kläre es mit Ihrem ERP-Team und melde mich bis Donnerstag."\nBrücke zur Kernbotschaft: „Genau deshalb schlage ich vor, die Schnittstelle zuerst mit einem Lieferanten live zu nehmen und erst dann für alle."\nFür den nächsten Termin bereite ich vor: Die Frage nach Verzögerungen kommt auf meine Liste der unangenehmsten Fragen, mit einer Backup-Folie, die Plan und Ist pro Sprint zeigt.',
          checklist: [
            'Ich habe die Frage wörtlich aufgeschrieben und meine damalige Antwort ehrlich wiedergegeben.',
            'Ich habe die Gewohnheit aus der Tabelle benannt, die in meiner Antwort steckte.',
            'Meine neue Antwort beginnt mit der Kernaussage oder dem Sachkern der Frage, nicht mit einer Rechtfertigung.',
            'Wo ich etwas nicht wusste, sage ich es offen und nenne einen Termin für die Antwort.',
            'Ich habe eine konkrete Vorbereitung für den nächsten Termin festgelegt, etwa eine Frage für meine Liste oder eine Backup-Folie.',
          ],
        },
      ],
    },
  ],
}
