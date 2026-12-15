import type { Module } from '@/types/content'

export const communicationBasics: Module = {
  id: 'communication-basics',
  title: 'Grundlagen der Kommunikation',
  description:
    'Wie Kommunikation wirklich funktioniert: Sender, Empfänger, die vier Seiten einer Nachricht und warum Missverständnisse normal sind.',
  category: 'communication',
  lessons: [
    {
      id: 'basics-communication-model',
      title: 'Wie Kommunikation funktioniert',
      theory: [
        {
          kind: 'text',
          heading: 'Ein klarer Auftrag im Jour fixe',
          body: 'Donnerstag, Jour fixe mit dem Kunden. Herr Brandt, Leiter Einkauf, sagt: „Die Freigabe von Bestellungen muss einfacher werden." Du nickst, schreibst „Freigabe vereinfachen" ins Backlog und baust in zwei Wochen einen schlanken Dialog: ein Klick statt drei. Im Sprint-Review schaut Herr Brandt auf den Bildschirm und sagt: „Hübsch. Aber meine Leute warten immer noch vier Tage auf die zweite Unterschrift."\n\nEr meinte die Zahl der Freigabestufen, du hast die Bedienung verstanden. Beide haben zugehört, beide waren sich einig, und trotzdem sind zwei Wochen Arbeit am Bedarf vorbeigegangen. So scheitert Kommunikation im Projekt ständig: Aufgaben werden doppelt erledigt, E-Mails falsch verstanden, Meetings enden ohne Ergebnis. Diese Lektion zeigt dir, an welchen Stellen eine Botschaft zwischen zwei Köpfen verloren geht und wie du jede dieser Stellen absicherst.',
        },
        {
          kind: 'text',
          heading: 'Das Sender-Empfänger-Modell',
          body: 'Kommunikation wirkt banal: Einer sagt etwas, der andere hört zu. Das klassische Modell von Shannon und Weaver stammt aus der Nachrichtentechnik und beschreibt Kommunikation als Übertragung. Auf Gespräche angewendet heißt das: Ein Sender verschlüsselt (enkodiert) seinen Gedanken in Worte, Tonfall und Körpersprache. Der Empfänger entschlüsselt (dekodiert) diese Signale wieder – mit seinem eigenen Vorwissen, seiner Stimmung und seinen Erwartungen. Beides läuft nie gleich ab. Herr Brandt hat „vier Tage Wartezeit" in das Wort „einfacher" verpackt, du hast daraus „weniger Klicks" ausgepackt.\n\nZwischen dem, was gemeint ist, und dem, was am Ende passiert, liegen mehrere solcher Übersetzungsschritte, die alle schiefgehen können: Gemeint ist nicht gesagt. Gesagt ist nicht gehört. Gehört ist nicht verstanden. Und verstanden ist noch lange nicht einverstanden oder umgesetzt.',
        },
        {
          kind: 'stairs',
          title: 'Vom Gedanken zur Umsetzung: sechs Stufen, fünf Übergänge',
          groups: [
            {
              label: 'Beim Sender',
              steps: [
                'Gedacht: das Bild in deinem Kopf',
                'Gesagt: die Worte, die du dafür findest',
              ],
            },
            {
              label: 'Beim Empfänger',
              steps: ['Gehört: was davon ankommt', 'Verstanden: wie er es deutet'],
            },
            {
              label: 'Bis zum Ergebnis',
              steps: ['Einverstanden: ob er es auch will', 'Umgesetzt: was am Ende passiert'],
            },
          ],
          caption:
            'An jedem Übergang kann etwas verloren gehen. Was unten ankommt, ist selten genau das, was oben gemeint war.',
        },
        {
          kind: 'text',
          heading: 'Fünf Übergänge, fünf Verluststellen',
          body: 'An welchem Übergang eine Botschaft hängen geblieben ist, bestimmt, was hilft. Wer nicht zugehört hat, braucht keine bessere Erklärung. Wer nicht einverstanden ist, braucht keine Wiederholung. Frag dich deshalb bei jedem Missverständnis zuerst, bis zu welcher Stufe die Botschaft gekommen ist.\n\nDie Kette endet auch nicht beim Verstehen. Kommunikation hat ihr Ziel erst erreicht, wenn das Vereinbarte passiert. Die Tabelle zeigt für jeden Übergang, was schiefgehen kann und womit du ihn absicherst.',
        },
        {
          kind: 'table',
          headers: ['Stufe', 'Was schiefgehen kann', 'So sicherst du sie ab'],
          rows: [
            [
              'Gedacht → Gesagt',
              'Unklare, verkürzte oder mehrdeutige Formulierung',
              'Vor dem Sprechen festlegen: Was soll der andere danach wissen oder tun?',
            ],
            [
              'Gesagt → Gehört',
              'Ablenkung, Lärm, Multitasking des Empfängers',
              'Erst Aufmerksamkeit holen, dann sprechen. Wichtiges nicht im Vorbeigehen und nicht als Nebensatz.',
            ],
            [
              'Gehört → Verstanden',
              'Anderes Vorwissen, andere Interpretation',
              'Fachbegriffe übersetzen, ein Beispiel geben, in eigenen Worten wiederholen lassen.',
            ],
            [
              'Verstanden → Einverstanden',
              'Andere Interessen, fehlende Überzeugung',
              'Nach Bedenken fragen. Schweigen nicht als Zustimmung werten.',
            ],
            [
              'Einverstanden → Umgesetzt',
              'Vergessen, keine Priorität, unklare Verantwortung',
              'Wer macht was bis wann: aussprechen, aufschreiben, nachhalten.',
            ],
          ],
        },
        {
          kind: 'example',
          title: 'Der Kunde im Jour fixe: „Die Freigabe muss einfacher werden."',
          bad: '„Alles klar, das nehme ich auf."',
          good: '„Damit ich das Richtige baue: Was stört heute am meisten – die Bedienung, die Zahl der Freigabestufen oder die Wartezeit? Schildern Sie mir bitte einen typischen Fall von letzter Woche."',
          note: 'Die erste Antwort bestätigt nur, dass du etwas gehört hast. Die zweite prüft, was gemeint ist, bevor Aufwand entsteht. Ein konkreter Fall zeigt den Bedarf genauer als Wörter wie „einfacher", „schneller" oder „flexibler".',
        },
        {
          kind: 'text',
          heading: 'Die Verantwortung liegt beim Sender',
          body: 'Im Beruf gilt: Wer etwas erreichen will, muss dafür sorgen, dass es ankommt, und deshalb empfängergerecht formulieren. „Das habe ich doch gesagt" hilft dir nicht, wenn das Falsche gebaut wurde. Zwei Dinge gehören zu jeder wichtigen Botschaft.\n\nErstens: vollständig senden. Eine Aufgabe ist erst übergeben, wenn klar ist, was genau zu tun ist, bis wann, wozu und in welcher Form du das Ergebnis brauchst. Das Wozu wird am häufigsten weggelassen. Dabei hilft gerade der Zweck dem anderen, bei unvorhergesehenen Fragen selbst richtig zu entscheiden.\n\nZweitens: Verständnis prüfen statt annehmen. „Alles klar?" prüft nichts, denn darauf antwortet fast jeder mit Ja – aus Höflichkeit oder weil er glaubt, verstanden zu haben. Lass dir stattdessen in eigenen Worten sagen, was angekommen ist.\n\nAls Empfänger drehst du das um: Wiederhole kurz, was du verstanden hast, bevor du losarbeitest. Im Jour fixe hätte dieser eine Satz zwei Wochen gespart.',
        },
        {
          kind: 'example',
          title: 'Aufgabenübergabe im Team',
          bad: '„Kümmer dich mal zeitnah um das Angebot."',
          good: '„Kannst du bis Donnerstag 12 Uhr den Entwurf für das Kundenangebot fertigstellen? Wichtig sind vor allem die Preistabelle und die Referenzen. Melde dich gern, wenn etwas unklar ist – passt das für dich?"',
          note: '„Zeitnah" und „kümmern" klingen nach einem Auftrag, lassen aber offen, was bis wann fertig sein soll. Die zweite Fassung nennt Frist, Ergebnis und Schwerpunkt. Die Schlussfrage sichert die Stufe „einverstanden": Die Kollegin kann sofort sagen, wenn der Termin nicht zu halten ist.',
        },
        {
          kind: 'example',
          title: 'Am Ende des Anforderungs-Workshops',
          bad: '„Soweit alles klar? Gut, dann sind wir für heute durch."',
          good: '„Bevor wir schließen: Frau Yilmaz, sagen Sie bitte in zwei Sätzen, was wir zur Rechnungsprüfung vereinbart haben? Dann sehe ich, ob ich es verständlich erklärt habe."',
          note: 'Die Zusammenfassung in eigenen Worten zeigt sofort, wo zwei Bilder auseinanderliegen. Der Nachsatz nimmt der Bitte den Prüfungscharakter: Geprüft wird deine Erklärung, nicht Frau Yilmaz.',
        },
        {
          kind: 'text',
          heading: 'Woran du deine eigenen Verluststellen erkennst',
          body: 'Die meisten Verluste entstehen aus Gewohnheiten, die sich im Alltag bewährt haben, weil sie Zeit sparen. Geh die Tabelle mit einem Missverständnis der letzten Wochen im Kopf durch.',
        },
        {
          kind: 'table',
          headers: ['Gewohnheit', 'Daran erkennst du sie', 'Gegenmittel'],
          rows: [
            [
              'Wissensvorsprung',
              'Du lässt Abkürzungen, Vorgeschichte und Zwischenschritte weg, weil sie dir selbstverständlich sind. Rückfragen überraschen dich.',
              'So formulieren, dass es jemand ohne dein Projektwissen versteht. Ein Beispiel dazugeben.',
            ],
            [
              '„Alles klar?" als Prüfung',
              'Du bekommst immer ein Ja und erlebst später trotzdem Überraschungen.',
              'Eine Frage stellen, die sich nicht mit Ja beantworten lässt: „Was nimmst du mit?"',
            ],
            [
              'Nicken als Zustimmung',
              'Im Workshop widerspricht niemand, und du verbuchst das als Entscheidung. Die Einwände kommen Wochen später.',
              'Bedenken aktiv abfragen: „Was spricht aus Ihrer Sicht dagegen?"',
            ],
            [
              'Beschluss ohne Namen',
              'In deinen Protokollen steht „sollte geprüft werden" und „wir müssten". Beim nächsten Termin ist nichts passiert.',
              'Jeder Punkt bekommt einen Namen und ein Datum. Vor dem Termin fragst du nach.',
            ],
          ],
        },
        {
          kind: 'text',
          heading: 'Der Kanal entscheidet mit',
          body: 'Kanäle sind unterschiedlich reich. Reich heißt: viele Signale gleichzeitig und sofortige Rückfragen. Im persönlichen Gespräch hast du Worte, Tonfall und Gesicht und kannst sofort nachfragen. Am Telefon fehlt das Gesicht, in E-Mail und Chat fehlen auch Tonfall und direkte Rückfrage.\n\nDie Faustregel: Je wichtiger die Botschaft, desto reicher der Kanal. Gespräch schlägt E-Mail. Eine Verzögerung, eine Kritik oder eine strittige Anforderung gehören ins Gespräch oder in den Call. Schriftliches ist dokumentiert, aber nicht automatisch verstanden. Es ergänzt das Gespräch und ersetzt es nicht: erst reden, dann das Vereinbarte kurz festhalten. Für Routine und reine Fakten wie Termine, Links oder Protokolle ist der schriftliche Kanal dagegen der richtige.',
        },
        {
          kind: 'spectrum',
          title: 'Wie reich ist dein Kanal?',
          lowPole: 'arm: wenige Signale',
          highPole: 'reich: viele Signale, sofortige Rückfrage',
          zones: [
            {
              label: 'E-Mail und Chat',
              text: 'Nur Worte. Tonfall und direkte Rückfrage fehlen. Richtig für Routine und reine Fakten.',
            },
            {
              label: 'Telefon',
              text: 'Worte und Tonfall, Rückfragen sofort. Das Gesicht fehlt.',
            },
            {
              label: 'Persönliches Gespräch',
              text: 'Worte, Tonfall und Gesicht, Rückfragen sofort. Richtig für Heikles und Strittiges.',
            },
          ],
          caption: 'Je wichtiger die Botschaft, desto weiter rechts sollte dein Kanal liegen.',
        },
        {
          kind: 'example',
          title: 'Der Go-live verschiebt sich um zwei Wochen',
          bad: 'Per E-Mail: „Sehr geehrter Herr Brandt, leider verschiebt sich der Go-live auf den 15. Die Gründe finden Sie im angehängten Statusbericht."',
          good: 'Per Anruf: „Herr Brandt, ich rufe an, weil ich Ihnen das nicht per Mail schreiben möchte. Der Go-live verschiebt sich um zwei Wochen. Ich erkläre Ihnen kurz den Grund und unseren Vorschlag. Danach bekommen Sie alles schriftlich."',
          note: 'Die Nachricht ist dieselbe, die Wirkung nicht. Am Telefon hört Herr Brandt deinen Ton und kann sofort nachfragen, und du merkst, was ihn am meisten trifft. Die E-Mail danach hält fest, was ihr besprochen habt.',
        },
        {
          kind: 'example',
          title: 'Im Chat nach der Abstimmung im Team',
          bad: '„Wie besprochen, bitte um Umsetzung. Danke!"',
          good: '„Kurz, was wir eben vereinbart haben:\n1. Tobias liefert bis Mittwoch die Testdaten aus dem Altsystem.\n2. Jana baut bis Freitag den Import.\n3. Offen: Wer klärt die Dubletten mit dem Fachbereich? Ich frage dort morgen nach.\nHabt ihr etwas anders verstanden? Dann meldet euch bitte bis heute Abend."',
          note: '„Wie besprochen" setzt voraus, dass alle dasselbe besprochen haben. Die zweite Nachricht sichert die letzte Stufe der Kette: Jeder Punkt hat einen Namen und ein Datum, und was offen ist, steht ausdrücklich da.',
        },
        {
          kind: 'text',
          heading: 'Fünf Handgriffe für eine wichtige Botschaft',
          body: '1. Ziel in einem Satz festlegen: Was soll der andere danach wissen oder tun?\n2. Kanal wählen: Heikles und Mehrdeutiges im Gespräch, Routine schriftlich.\n3. Vollständig senden: was, bis wann, wozu, in welcher Form.\n4. Verständnis prüfen, mit einer Frage, die sich nicht mit Ja beantworten lässt.\n5. Festhalten, wer was bis wann macht – und vor dem Termin nachfragen.',
        },
        {
          kind: 'phrases',
          title: 'Sätze zum Mitnehmen',
          items: [
            {
              situation: 'Du willst prüfen, ob deine Erklärung angekommen ist',
              phrase: 'Damit ich sehe, ob ich es verständlich erklärt habe: Was nimmst du mit?',
            },
            {
              situation: 'Der Kunde nennt eine Anforderung, die vieles bedeuten kann',
              phrase:
                'Was genau soll danach anders sein als heute? Schildern Sie mir bitte einen typischen Fall.',
            },
            {
              situation: 'Du hast einen Auftrag bekommen und willst sichergehen',
              phrase: 'Ich wiederhole kurz, was ich verstanden habe: … Stimmt das so?',
            },
            {
              situation: 'Alle nicken, und du traust der Zustimmung nicht',
              phrase:
                'Was spricht aus Ihrer Sicht dagegen? Jetzt lässt es sich noch leicht ändern.',
            },
            {
              situation: 'Ein Termin geht zu Ende',
              phrase: 'Halten wir fest: Wer macht was bis wann?',
            },
            {
              situation: 'Du übergibst eine Aufgabe',
              phrase:
                'Ich brauche das bis Donnerstag, 12 Uhr, weil ich damit am Freitag zum Kunden gehe.',
            },
            {
              situation: 'Du musst etwas Heikles mitteilen',
              phrase: 'Ich rufe an, weil ich Ihnen das nicht per Mail schreiben möchte.',
            },
            {
              situation: 'Du merkst, dass jemand etwas anderes verstanden hat als du',
              phrase:
                'Ich glaube, wir haben verschiedene Bilder im Kopf. Wie hast du unsere Absprache verstanden?',
            },
          ],
        },
        {
          kind: 'keypoints',
          title: 'Das Wichtigste in Kürze',
          points: [
            'Gedacht, gesagt, gehört, verstanden, einverstanden, umgesetzt: An jedem Übergang kann die Botschaft verloren gehen.',
            'Verantwortung beim Sender: Wer etwas erreichen will, muss empfängergerecht formulieren.',
            'Verstehen ist nie garantiert – deshalb Rückfragen stellen und Verständnis prüfen.',
            'Wichtige Botschaften brauchen Bestätigung („Was nimmst du mit?"), keine Annahmen.',
            'Je wichtiger die Botschaft, desto reicher der Kanal: Gespräch schlägt E-Mail.',
            'Zustimmung ist noch keine Umsetzung: Erst Name und Datum machen aus einem Beschluss eine Aufgabe.',
          ],
        },
      ],
      exercises: [
        {
          kind: 'quiz',
          id: 'basics-communication-model-q1',
          question: 'Was beschreibt das Sender-Empfänger-Modell im Kern?',
          options: [
            {
              text: 'Kommunikation als Übertragung: Der Sender verschlüsselt eine Botschaft, der Empfänger entschlüsselt sie mit seinem eigenen Hintergrund.',
              correct: true,
              explanation:
                'Genau: Enkodieren und Dekodieren laufen nie identisch ab – deshalb kommt selten exakt das an, was gemeint war.',
            },
            {
              text: 'Kommunikation funktioniert immer, solange der Sender sich klar ausdrückt.',
              correct: false,
              explanation:
                'Auch bei klarer Formulierung dekodiert der Empfänger mit eigenem Vorwissen und eigener Stimmung – Missverständnisse bleiben möglich.',
            },
            {
              text: 'Der Empfänger ist allein dafür verantwortlich, die Botschaft richtig zu verstehen.',
              correct: false,
              explanation:
                'Im Business gilt das Gegenteil: Die Hauptverantwortung für Verständlichkeit liegt beim Sender.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'basics-communication-model-q2',
          question:
            '„Gesagt ist nicht gehört, gehört ist nicht verstanden …" – was folgt daraus für die Praxis?',
          options: [
            {
              text: 'Wichtige Botschaften sollte man wiederholen, Verständnis aktiv prüfen und Vereinbarungen bestätigen lassen.',
              correct: true,
              explanation:
                'Richtig. Profis sichern Verständnis ab, z.B. durch Zusammenfassen und konkrete Rückfragen – statt auf Annahmen zu bauen.',
            },
            {
              text: 'Man sollte möglichst viel schriftlich kommunizieren, dann gibt es keine Missverständnisse.',
              correct: false,
              explanation:
                'Schriftliches ist dokumentiert, aber nicht automatisch verstanden – und es fehlen Tonfall und direkte Rückfragen.',
            },
            {
              text: 'Man sollte langsamer und lauter sprechen.',
              correct: false,
              explanation:
                'Lautstärke löst kein Verständnisproblem – es geht um Interpretation, nicht um Akustik.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'basics-communication-model-q3',
          question:
            'Im Meeting haben alle dem neuen Prozess zugestimmt – drei Wochen später arbeitet trotzdem niemand danach. Auf welcher Stufe der Übertragungskette ist die Kommunikation gescheitert?',
          options: [
            {
              text: 'Auf der Stufe „Einverstanden → Umgesetzt": Zustimmung garantiert keine Umsetzung – es fehlen Priorität, Erinnerung oder klare Verantwortung.',
              correct: true,
              explanation:
                'Richtig. Die Kette endet nicht beim Einverständnis: Ohne klare Verantwortlichkeiten, Termine und Nachhalten versandet auch eine beschlossene Änderung.',
            },
            {
              text: 'Auf der Stufe „Gesagt → Gehört": Die Teilnehmer haben im Meeting offenbar nicht zugehört.',
              correct: false,
              explanation:
                'Gehört und sogar verstanden wurde die Botschaft – sonst hätte niemand zustimmen können. Das Problem liegt eine Stufe weiter hinten: zwischen Einverständnis und Umsetzung.',
            },
            {
              text: 'Gar nicht – wenn alle zugestimmt haben, war die Kommunikation erfolgreich. Die Umsetzung ist ein reines Disziplinproblem.',
              correct: false,
              explanation:
                'Die Übertragungskette reicht bewusst bis zur Umsetzung: Kommunikation hat ihr Ziel erst erreicht, wenn das Vereinbarte auch passiert. Wer dort Verantwortung und Nachhalten einplant, kommuniziert vollständig.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'basics-communication-model-q4',
          question:
            'Du musst eine heikle Projektverzögerung an einen wichtigen Stakeholder kommunizieren. Welcher Kanal ist nach der Faustregel der Lektion am besten geeignet?',
          options: [
            {
              text: 'Das persönliche Gespräch oder ein Call – je wichtiger die Botschaft, desto reicher sollte der Kanal sein.',
              correct: true,
              explanation:
                'Richtig. Im Gespräch wirken Tonfall und Nachfragen sofort mit, Missverständnisse lassen sich direkt klären. Eine schriftliche Zusammenfassung kann danach ergänzen – aber nicht ersetzen.',
            },
            {
              text: 'Eine ausführliche E-Mail – dann ist alles dokumentiert und der Stakeholder kann in Ruhe reagieren.',
              correct: false,
              explanation:
                'Dokumentation ist wertvoll, aber bei heiklen Botschaften fehlen der E-Mail Tonfall und direkte Rückfragen – das Risiko der Fehlinterpretation ist am größten, wenn die Botschaft am wichtigsten ist.',
            },
            {
              text: 'Eine kurze Chat-Nachricht – schnell gesendet heißt schnell informiert.',
              correct: false,
              explanation:
                'Der ärmste Kanal für die wichtigste Botschaft: Eine Projektverzögerung per Chat wirkt beiläufig bis respektlos und provoziert Rückfragen-Pingpong statt Klärung.',
            },
          ],
        },
        {
          kind: 'scenario',
          id: 'basics-communication-model-s1',
          situation:
            'Du hast einer Kollegin eine wichtige Aufgabe übertragen: Sie soll bis Freitag die Zahlen für die Geschäftsführungs-Präsentation aufbereiten. Am Mittwoch merkst du im Vorbeigehen, dass sie an etwas völlig anderem arbeitet.',
          choices: [
            {
              text: '„Hast du kurz Zeit? Ich glaube, wir hatten die Zahlen für Freitag anders besprochen – wie hast du unsere Absprache verstanden?"',
              quality: 'best',
              feedback:
                'Sehr gut: Du klärst zuerst, was bei ihr angekommen ist, statt Vorwürfe zu machen. Oft liegt das Missverständnis in der ursprünglichen Übergabe – und die Verantwortung dafür trägt der Sender mit.',
            },
            {
              text: '„Nur zur Erinnerung: Freitag brauche ich die Zahlen!" – und du gehst weiter.',
              quality: 'ok',
              feedback:
                'Die Erinnerung ist besser als nichts, aber du erfährst nicht, warum sie an etwas anderem arbeitet. Vielleicht ist die Aufgabe anders angekommen oder sie hat einen Konflikt mit anderen Prioritäten.',
            },
            {
              text: 'Du sagst nichts – sie wird schon wissen, was sie tut. Freitag wirst du es ja sehen.',
              quality: 'bad',
              feedback:
                'Riskant: Wenn Freitag nichts fertig ist, ist der Schaden da und nicht mehr korrigierbar. Verständnis prüfen kostet 30 Sekunden – eine geplatzte Deadline kostet deutlich mehr.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'basics-communication-model-f1',
          task: 'Formuliere diese unklare Aufgabenübergabe so um, dass sie empfängergerecht ist: „Schau dir bei Gelegenheit mal die Reklamation von Firma Berger an."',
          placeholder: 'Deine klarere Formulierung …',
          sampleSolution:
            '„Kannst du bitte bis morgen 16 Uhr die Reklamation von Firma Berger prüfen? Konkret: Ist der Fehler bei uns passiert, und was schlagen wir als Lösung vor? Das Ergebnis brauche ich als kurze Mail, weil ich Donnerstag mit Herrn Berger telefoniere. Sag mir gern direkt, falls du dafür etwas von mir brauchst."',
          checklist: [
            'Ich habe eine konkrete Frist genannt (nicht „bei Gelegenheit").',
            'Ich habe gesagt, WAS genau zu tun ist (prüfen, bewerten, Lösung vorschlagen).',
            'Ich habe das WARUM bzw. den Kontext ergänzt.',
            'Ich habe das gewünschte Ergebnisformat benannt (z.B. kurze Mail).',
            'Ich habe Raum für Rückfragen geöffnet.',
          ],
        },
        {
          kind: 'scenario',
          id: 'basics-communication-model-s2',
          situation:
            'Anforderungs-Workshop mit dem Fachbereich Personal, sechs Teilnehmende. Du hast am Whiteboard gezeigt, wie die Reisekostenabrechnung künftig durch die App laufen soll. Zum Schluss fragst du: „Passt das so für alle?" Alle nicken, niemand sagt etwas, zwei schauen schon auf ihr Handy. Übermorgen beginnt der Sprint, in dem du genau diesen Ablauf baust.',
          choices: [
            {
              text: 'Du bittest die Key-Userin, eine echte Abrechnung der letzten Woche laut durch den neuen Ablauf zu führen, und fragst die Runde, wo es dabei hakt.',
              quality: 'best',
              feedback:
                'Nicken zeigt höchstens, dass etwas gehört wurde. Am echten Fall siehst du, ob der Ablauf verstanden ist und ob der Fachbereich ihn so will. Einwände kommen jetzt auf den Tisch, solange eine Änderung nur einen Strich am Whiteboard kostet und keinen Sprint.',
            },
            {
              text: 'Du fotografierst das Whiteboard, schickst noch am selben Tag ein Protokoll mit dem Ablauf an alle und bittest um Einwände bis morgen Abend, bevor der Sprint beginnt.',
              quality: 'ok',
              feedback:
                'Das Protokoll dokumentiert den Stand, und die Frist ist klar. Ob es jemand liest und versteht, weißt du aber nicht: Bleibt eine Antwort aus, wertest du wieder Schweigen als Zustimmung, diesmal schriftlich. Als Ergänzung nach einer echten Verständnisprüfung ist die Mail richtig.',
            },
            {
              text: 'Du wertest das Nicken als Freigabe, bedankst dich und übernimmst den Ablauf ins Backlog. Schließlich hatten alle im Workshop die Gelegenheit, Einwände zu nennen.',
              quality: 'bad',
              feedback:
                'Du prüfst weder die Stufe „verstanden" noch die Stufe „einverstanden". „Passt das für alle?" lässt sich nur mit Ja beantworten, und wer schon aufs Handy schaut, hat vielleicht nicht einmal zugehört. Die Einwände kommen dann im Sprint-Review, wenn der Ablauf gebaut ist.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'basics-communication-model-f2',
          task: 'Transfer auf deinen Alltag: Nimm eine Botschaft der letzten Wochen, die anders angekommen ist, als du sie gemeint hast – oder eine wichtige, die du in den nächsten Tagen senden musst (eine Aufgabe, eine Statusmeldung, eine Terminänderung). Bestimme, an welchem Übergang der Kette sie verloren ging oder am ehesten verloren geht. Plane sie dann neu: Kanal, Wortlaut und die Frage, mit der du das Verständnis prüfst.',
          placeholder:
            'Die Botschaft: …\nEmpfänger: …\nVerloren an der Stufe: …\nKanal: …\nMein Wortlaut: „…"\nSo prüfe ich das Verständnis: „…"\nSo halte ich es fest: …',
          sampleSolution:
            'Für deine eigene Botschaft gibt es keine einzig richtige Lösung. So kann eine vollständige Planung aussehen:\n\nDie Botschaft: Der Key-User soll bis zum Go-live die Stammdaten im Altsystem bereinigen.\nEmpfänger: Herr Aksoy, Key-User Einkauf.\nVerloren an der Stufe: Verstanden → Einverstanden. Ich hatte es im Sprint-Review nebenbei erwähnt, er hat genickt. Passiert ist nichts, weil er dafür keine Zeit eingeplant bekommt.\nKanal: Kurzer Call, weil es um seine Arbeitslast geht. Danach eine Mail an ihn und seine Teamleiterin.\nMein Wortlaut: „Herr Aksoy, für den Go-live am 3. brauchen wir bereinigte Lieferantenstammdaten, sonst übernehmen wir die Dubletten in die neue App. Es geht um etwa 400 Datensätze. Ist das für Sie bis zum 24. machbar, und was brauchen Sie dafür?"\nSo prüfe ich das Verständnis: „Wie würden Sie vorgehen, und woran könnte es scheitern?"\nSo halte ich es fest: Mail mit Umfang, Termin 24. und seinem Namen. Am 17. frage ich nach dem Zwischenstand.',
          checklist: [
            'Ich habe die Stufe benannt, an der die Botschaft verloren ging oder verloren gehen kann.',
            'Ich habe den Kanal passend zur Wichtigkeit der Botschaft gewählt.',
            'Mein Wortlaut nennt, was zu tun ist, bis wann und wozu.',
            'Ich prüfe das Verständnis mit einer Frage, die sich nicht mit Ja beantworten lässt.',
            'Ich habe festgelegt, wie ich die Vereinbarung festhalte und wann ich nachfrage.',
          ],
        },
      ],
    },
    {
      id: 'basics-four-sides',
      title: 'Die vier Seiten einer Nachricht',
      theory: [
        {
          kind: 'text',
          heading: 'Eine harmlose Frage im Daily',
          body: 'Montag, 9:15 Uhr, Daily. Projektleiterin Sandra fragt in die Runde: „Ist die SAP-Schnittstelle eigentlich schon getestet?" Du arbeitest seit drei Tagen an genau dieser Schnittstelle und antwortest schärfer als geplant: „Ich mache seit Donnerstag nichts anderes." Kurze Stille, das Daily läuft gedrückt weiter.\n\nSandra wollte nur wissen, ob sie dem Kunden den Demo-Termin am Donnerstag zusagen kann. Du hast gehört: „Du bist zu langsam." Niemand hat etwas Falsches gesagt, und trotzdem ist die Stimmung beschädigt und Sandras Frage unbeantwortet. Das 4-Seiten-Modell von Friedemann Schulz von Thun erklärt, wie so etwas passiert – und wie du es als Sender und als Empfänger verhinderst.',
        },
        {
          kind: 'text',
          heading: 'Jede Nachricht hat vier Seiten',
          body: 'Nach Schulz von Thun enthält jede Äußerung vier Botschaften gleichzeitig – ob der Sender das will oder nicht:\n\nSachinhalt: die Information, um die es geht.\nSelbstkundgabe: was der Sender über sich zeigt – seine Lage, seine Stimmung, was ihm wichtig ist.\nBeziehung: was der Sender vom Empfänger hält und wie er das Verhältnis sieht. Sie steckt selten in den Worten, meist in Tonfall, Wortwahl und Zeitpunkt.\nAppell: was der Sender erreichen will.\n\nAusgesprochen wird meist nur eine Seite, fast immer die Sache. Die anderen drei schwingen unausgesprochen mit – und genau diese drei muss der Empfänger erraten.',
        },
        {
          kind: 'fourSides',
          title: 'Sandras Frage, auf vier Seiten gelesen',
          speaker: 'Sandra, Projektleiterin, im Daily',
          message: 'Ist die SAP-Schnittstelle eigentlich schon getestet?',
          sides: {
            fact: 'Ich weiß nicht, wie weit der Test ist.',
            self: 'Ich muss dem Kunden heute zusagen und bin unsicher.',
            relationship: 'Du bist derjenige, der den Stand kennt.',
            appeal: 'Sag mir, ob ich die Demo zusagen kann.',
          },
          caption:
            'So hat Sandra es gemeint. Ausgesprochen hat sie nur die Sachseite, die anderen drei musstest du erraten. Modell nach Friedemann Schulz von Thun: „Miteinander reden 1" (1981).',
        },
        {
          kind: 'text',
          heading: 'Vier Seiten, vier Ohren',
          body: 'Zu den vier Seiten des Senders gehören vier Ohren des Empfängers. Auf welchem Ohr du hörst, entscheidest du – meist in Sekundenbruchteilen und ohne es zu merken. Was bei dir ankommt, ist deshalb zu einem guten Teil dein eigenes Werk: Du füllst die drei unausgesprochenen Seiten mit dem, was du erwartest, befürchtest oder von dieser Person gewohnt bist.\n\nIm Daily hast du auf dem Beziehungsohr gehört. Mit jedem der drei anderen Ohren wäre das Gespräch anders weitergegangen:',
        },
        {
          kind: 'table',
          headers: ['Ohr', 'So kommt Sandras Frage an', 'Typische Reaktion'],
          rows: [
            [
              'Sachohr',
              'Sie kennt den Teststatus nicht.',
              '„Der Normalfall ist getestet, die Fehlerfälle fehlen noch."',
            ],
            [
              'Selbstkundgabe-Ohr',
              'Sie steht unter Druck, vermutlich wegen des Kunden.',
              '„Brauchst du den Stand für den Kunden?"',
            ],
            [
              'Beziehungsohr',
              'Sie hält mich für zu langsam und kontrolliert mich.',
              '„Ich mache seit Donnerstag nichts anderes."',
            ],
            [
              'Appellohr',
              'Ich soll schneller fertig werden.',
              'Du lässt alles andere liegen und testest bis abends, ohne zu wissen, ob das nötig ist.',
            ],
          ],
        },
        {
          kind: 'example',
          title: 'Deine Antwort im Daily',
          bad: '„Ich mache seit Donnerstag nichts anderes."',
          good: '„Der Normalfall läuft durch, die Fehlerfälle teste ich noch – morgen Mittag bin ich fertig. Brauchst du den Stand für den Kunden?"',
          note: 'Die zweite Antwort beantwortet erst die Sache und prüft dann mit einer Rückfrage, was hinter der Frage steckt. Sandra kann ihre Lage erklären, und du erfährst, was sie wirklich braucht.',
        },
        {
          kind: 'text',
          heading: 'Welches Ohr ist bei dir zu groß?',
          body: 'Die meisten Menschen haben ein Lieblingsohr, das sich unter Stress von selbst einschaltet. Schulz von Thun beschreibt, was passiert, wenn ein Ohr die anderen übertönt. Lies die Tabelle mit einer konkreten Situation der letzten Wochen im Kopf: Das eigene Muster erkennt man an der Reaktion, nicht an der Absicht.\n\nDas Selbstkundgabe-Ohr wird dabei am meisten unterschätzt. Wer bei einem gereizten Satz zuerst fragt „Was ist bei ihm gerade los?", nimmt den Angriff nicht persönlich und bleibt handlungsfähig. Zum Problem wird dieses Ohr erst, wenn du damit jede Kritik wegerklärst.',
        },
        {
          kind: 'table',
          headers: ['Gewohnheit', 'Daran erkennst du sie', 'Gegenmittel'],
          rows: [
            [
              'Empfindliches Beziehungsohr',
              'Du rechtfertigst dich, bevor jemand einen Vorwurf gemacht hat. Sachliche Rückfragen fühlen sich wie Kritik an.',
              'Erst die Sachfrage beantworten. Wenn der Verdacht bleibt: nachfragen statt deuten.',
            ],
            [
              'Übergroßes Appellohr',
              'Du sagst Dinge zu, um die niemand gebeten hat. Aus einem lauten Gedanken des Kunden wird bei dir ein Arbeitspaket.',
              'Klären, ob es ein Wunsch oder ein Auftrag ist, bevor du etwas einplanst.',
            ],
            [
              'Reines Sachohr',
              'Du lieferst korrekte Fakten, und das Gespräch dreht sich trotzdem im Kreis. Der andere wird lauter, du wirst genauer.',
              'Die Sache kurz ruhen lassen und ansprechen, was zwischen euch steht.',
            ],
            [
              'Deutendes Selbstkundgabe-Ohr',
              'Du erklärst dir Kritik mit der Laune des anderen („der hat nur Stress") und nimmst sie deshalb nicht an.',
              'Die Lage des anderen sehen und trotzdem prüfen, was an der Kritik stimmt.',
            ],
          ],
        },
        {
          kind: 'example',
          title: 'Der Kunde im Sprint-Review: „Das hatten wir im Workshop aber anders besprochen."',
          bad: '„Im Protokoll vom 12. steht es genau so. Das können Sie gern nachlesen."',
          good: '„Dann haben wir aus dem Workshop unterschiedliche Bilder mitgenommen – gut, dass es jetzt auffällt und nicht erst beim Go-live. Zeigen Sie mir, wie Sie den Ablauf erwartet haben? Danach schauen wir gemeinsam ins Protokoll und entscheiden, was das für den Sprint bedeutet."',
          note: 'Die erste Antwort ist sachlich richtig und verliert trotzdem. Der Kunde sendet vor allem auf der Beziehungsseite: „Ich fühle mich nicht verstanden." Wer darauf nur mit dem Protokoll antwortet, gewinnt den Punkt und beschädigt das Vertrauen. Die zweite Antwort nimmt zuerst die Beziehung auf und klärt dann die Sache.',
        },
        {
          kind: 'example',
          title:
            'Der Kunde in der Demo: „Schön wäre ja, wenn man das auch nach Excel exportieren könnte."',
          bad: '„Klar, das bauen wir ein. Bis zum Go-live kriegen wir das hin."',
          good: '„Den Wunsch nehme ich auf. Brauchen Sie den Export schon zum Start, oder ist das eine Idee für später? Wenn er zum Start gehört, schätze ich den Aufwand, und wir entscheiden gemeinsam, was dafür nach hinten rückt."',
          note: 'Das Appellohr macht aus einem lauten Gedanken eine Zusage. So entstehen Zusatzaufwände, die niemand beauftragt hat und die später niemand bezahlen will. Die Rückfrage kostet zehn Sekunden und klärt, ob überhaupt ein Appell gemeint war.',
        },
        {
          kind: 'text',
          heading: 'Als Empfänger: erst sortieren, dann antworten',
          body: 'Zwischen dem Satz und deiner Reaktion liegen drei Schritte, die normalerweise zu einem verschmelzen: Du nimmst etwas wahr (Sandra fragt nach dem Teststatus), du deutest es (sie hält mich für langsam) und du fühlst etwas dazu (Ärger). Nur der erste Schritt ist eine Tatsache. Die Deutung stammt von dir, und sie lässt sich überprüfen.\n\nDrei Handgriffe für den Moment:\n\n1. Die Sachfrage zuerst beantworten. Das ist nie falsch und verschafft dir Zeit.\n2. Bewusst das Ohr wechseln: Was sagt der Satz über die Lage des anderen? Was braucht er von mir?\n3. Nachfragen, wenn die Deutung nicht verschwindet – ohne den Vorwurf schon zu unterstellen. „Wie meinst du das?" klingt je nach Ton selbst nach Angriff. Besser ist eine Frage mit Auswahl: „Geht es dir um den Termin oder um die Qualität?"',
        },
        {
          kind: 'flow',
          title: 'Vom Satz zur Reaktion: drei Schritte, die zu einem verschmelzen',
          steps: [
            {
              label: 'Wahrnehmen',
              text: 'Sandra fragt nach dem Teststatus. Das ist die Tatsache.',
            },
            {
              label: 'Deuten',
              text: '„Sie hält mich für langsam." Das stammt von dir.',
            },
            {
              label: 'Fühlen',
              text: 'Ärger – und daraus die scharfe Antwort.',
            },
          ],
          caption:
            'Nur der erste Schritt ist eine Tatsache. Die Deutung im zweiten kannst du überprüfen, bevor du antwortest.',
        },
        {
          kind: 'text',
          heading: 'Als Sender: die heikle Seite aussprechen',
          body: 'Als Sender kannst du dem Empfänger das Raten ersparen. Je kürzer und beiläufiger ein Satz ist, desto mehr Spielraum lässt er – und desto eher füllt das Beziehungsohr die Lücke mit einem Vorwurf. Drei Ergänzungen machen aus einer mehrdeutigen Frage eine klare:\n\n1. Den Anlass nennen: warum du fragst und wofür du die Antwort brauchst. Das ist ausgesprochene Selbstkundgabe.\n2. Die Beziehung klären, wenn die Frage nach Kontrolle klingen könnte: „Das ist kein Zweifel an deiner Arbeit."\n3. Den Appell aussprechen statt andeuten: was genau du brauchst und bis wann.\n\nSchriftlich gilt das doppelt. Im Chat und in der E-Mail fehlen Tonfall und Gesichtsausdruck, also genau die Signale, an denen der Empfänger die Beziehungsseite sonst abliest. „Wo bleibt das Konzept?" ist gesprochen oft harmlos und geschrieben fast immer ein Vorwurf.',
        },
        {
          kind: 'example',
          title: 'Sandras Frage, klar gesendet',
          bad: '„Ist die SAP-Schnittstelle eigentlich schon getestet?"',
          good: '„Ich will dem Kunden heute die Demo für Donnerstag zusagen. Dafür muss ich wissen, wie weit der Schnittstellentest ist. Reicht der Stand für eine Demo, oder soll ich den Termin offenhalten?"',
          note: 'Anlass, Sache und Appell sind ausgesprochen. Für die Beziehungsseite bleibt nichts zu erraten: Die Frage dient erkennbar der Zusage an den Kunden, nicht der Kontrolle.',
        },
        {
          kind: 'example',
          title: 'Im Chat: Erinnerung an ein überfälliges Konzept',
          bad: '„Wo bleibt das Konzept?"',
          good: '„Kurze Frage zur Planung: Schaffst du das Konzept bis Mittwoch? Ich brauche es als Grundlage für das Angebot. Wenn es eng wird, sag Bescheid – dann verschiebe ich den Angebotstermin."',
          note: 'Geschrieben fehlt der Tonfall, und die kurze Frage lässt dem Beziehungsohr nur den Vorwurf. Die zweite Nachricht nennt Anlass und Frist und bietet einen Ausweg an: Der Kollege kann ehrlich antworten, ohne sich rechtfertigen zu müssen.',
        },
        {
          kind: 'phrases',
          title: 'Sätze zum Mitnehmen',
          items: [
            {
              situation: 'Du bist unsicher, wie etwas gemeint ist',
              phrase: 'Geht es dir um den Termin oder um die Qualität?',
            },
            {
              situation: 'Du merkst, dass du gerade gekränkt reagierst',
              phrase: 'Moment, ich habe das eben als Kritik gehört. War es so gemeint?',
            },
            {
              situation: 'Du stellst eine Frage, die nach Kontrolle klingen könnte',
              phrase:
                'Ich frage, weil ich dem Kunden heute zusagen muss – nicht, weil ich an deiner Arbeit zweifle.',
            },
            {
              situation: 'Jemand äußert einen Wunsch, und du weißt nicht, ob es ein Auftrag ist',
              phrase: 'Ist das eine Idee für später, oder soll ich es einplanen?',
            },
            {
              situation: 'Jemand reagiert gereizt auf deine sachliche Frage',
              phrase: 'Das kam offenbar anders an, als ich es gemeint habe. Mir geht es nur um …',
            },
            {
              situation: 'Die Fakten sind geklärt, aber das Gespräch dreht sich weiter im Kreis',
              phrase:
                'Ich habe den Eindruck, es geht um mehr als das Protokoll. Was läuft aus Ihrer Sicht gerade nicht gut?',
            },
            {
              situation: 'Du brauchst etwas und willst es nicht nur andeuten',
              phrase:
                'Meine Bitte: Gib mir bis morgen Mittag den Stand, damit ich den Termin zusagen kann.',
            },
          ],
        },
        {
          kind: 'keypoints',
          title: 'Das Wichtigste in Kürze',
          points: [
            'Jede Nachricht hat vier Seiten: Sachinhalt, Selbstkundgabe, Beziehung, Appell. Ausgesprochen wird meist nur die Sache.',
            'Der Empfänger entscheidet, auf welchem Ohr er hört. Seine Deutung ist eine Vermutung, keine Tatsache.',
            'Als Empfänger: erst die Sachfrage beantworten, dann das Ohr wechseln, im Zweifel nachfragen.',
            'Als Sender: Anlass nennen, Beziehung klären, Appell aussprechen – schriftlich erst recht.',
            'Kenne dein Lieblingsohr: Rechtfertigung zeigt das Beziehungsohr, vorschnelle Zusagen zeigen das Appellohr.',
            'Beim Kunden gilt: Wer nur auf dem Sachohr antwortet, kann recht behalten und trotzdem Vertrauen verlieren.',
          ],
        },
      ],
      exercises: [
        {
          kind: 'quiz',
          id: 'basics-four-sides-q1',
          question: 'Welche vier Seiten hat laut Schulz von Thun jede Nachricht?',
          options: [
            {
              text: 'Sachinhalt, Selbstkundgabe, Beziehung, Appell',
              correct: true,
              explanation: 'Richtig – und jede Äußerung sendet auf allen vier Seiten gleichzeitig.',
            },
            {
              text: 'Inhalt, Lautstärke, Körpersprache, Tonfall',
              correct: false,
              explanation:
                'Das sind Ausdrucksmittel, keine Nachrichtenseiten. Die vier Seiten sind Sache, Selbstkundgabe, Beziehung und Appell.',
            },
            {
              text: 'Fakten, Meinungen, Gefühle, Bewertungen',
              correct: false,
              explanation:
                'Klingt plausibel, ist aber nicht das Modell von Schulz von Thun: Sache, Selbstkundgabe, Beziehung, Appell.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'basics-four-sides-q2',
          question:
            'Dein Chef sagt: „Interessant, wie du das Meeting strukturiert hast." Du denkst sofort: „Er findet mich chaotisch!" Auf welchem Ohr hast du gehört?',
          options: [
            {
              text: 'Auf dem Beziehungsohr',
              correct: true,
              explanation:
                'Genau: Du interpretierst die Aussage als Urteil über dich. Auf dem Sachohr wäre es schlicht eine Bemerkung zur Meeting-Struktur – im Zweifel: nachfragen, wie es gemeint war.',
            },
            {
              text: 'Auf dem Sachohr',
              correct: false,
              explanation:
                'Auf dem Sachohr würdest du nur die Information hören („Er hat die Struktur bemerkt") – nicht ein verstecktes Urteil über dich.',
            },
            {
              text: 'Auf dem Appellohr',
              correct: false,
              explanation:
                'Auf dem Appellohr würdest du eine Handlungsaufforderung hören, etwa „Struktur beibehalten!" – nicht eine Bewertung deiner Person.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'basics-four-sides-q3',
          question:
            'Du musst eine Kollegin an einen Termin erinnern und willst vermeiden, dass sie die Nachricht als Kritik auf dem Beziehungsohr hört. Was empfiehlt das Modell für den Sender?',
          options: [
            {
              text: 'Die heikle Seite explizit machen: „Mir geht es nur um den Termin, nicht um deine Arbeit – kriegen wir das bis Freitag hin?"',
              correct: true,
              explanation:
                'Richtig. Wer die Beziehungsseite ausdrücklich klärt, nimmt der Nachricht die Mehrdeutigkeit – das Gegenüber muss nicht raten, wie etwas gemeint ist.',
            },
            {
              text: 'Die Erinnerung möglichst knapp halten („Freitag!") – je weniger Worte, desto weniger kann falsch ankommen.',
              correct: false,
              explanation:
                'Das Gegenteil stimmt: Je knapper die Nachricht, desto mehr Interpretationsspielraum bleibt – und desto eher füllt das Beziehungsohr die Lücken mit einem vermuteten Vorwurf.',
            },
            {
              text: 'Die Erinnerung über eine dritte Person ausrichten lassen, damit sie neutraler wirkt.',
              correct: false,
              explanation:
                'Der Umweg über Dritte wirkt selten neutral – eher nach „Er traut sich nicht" oder „Sie beschwert sich hintenrum" und belastet damit genau die Beziehungsebene, die du schonen wolltest.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'basics-four-sides-q4',
          question:
            'Deine Teamleiterin sagt im Vorbeigehen: „Das Kundenmeeting morgen wird anspruchsvoll." Du räumst daraufhin sofort deinen Nachmittag frei, um dich vorzubereiten. Auf welchem Ohr hast du gehört?',
          options: [
            {
              text: 'Auf dem Appellohr: Du hast aus der Bemerkung eine Handlungsaufforderung herausgehört („Bereite dich gut vor!").',
              correct: true,
              explanation:
                'Genau. Die Reaktion – sofort handeln – zeigt das Appellohr. Gemeint sein kann aber auch reine Selbstkundgabe („Ich bin angespannt") – im Zweifel klärt eine kurze Rückfrage, was erwartet wird.',
            },
            {
              text: 'Auf dem Sachohr: Du hast nur die Information über das Meeting aufgenommen.',
              correct: false,
              explanation:
                'Auf dem Sachohr hättest du die Aussage schlicht zur Kenntnis genommen („Aha, anspruchsvoll"). Dass du sofort in Aktion gehst, zeigt: Du hast einen Appell gehört.',
            },
            {
              text: 'Auf dem Beziehungsohr: Die Aussage sagt vor allem etwas über euer Verhältnis.',
              correct: false,
              explanation:
                'Auf dem Beziehungsohr hättest du etwas über dich gehört („Sie traut mir das nicht zu"). Deine Reaktion – vorbereiten statt grübeln – ist die klassische Appellohr-Antwort.',
            },
          ],
        },
        {
          kind: 'scenario',
          id: 'basics-four-sides-s1',
          situation:
            'Eine Kollegin schreibt dir im Chat: „Wow, du bist ja heute schon um 9 im Büro." Du bist unsicher, wie das gemeint ist – neutral, anerkennend oder spitz, weil du sonst später kommst.',
          choices: [
            {
              text: 'Locker und sachlich antworten: „Ja, ich hab heute früh einen Kundentermin. Magst du einen Kaffee mittrinken?"',
              quality: 'best',
              feedback:
                'Stark: Du entscheidest dich bewusst für das Sachohr und eskalierst nicht. Falls ein Seitenhieb gemeint war, läuft er ins Leere; falls nicht, ist alles gut.',
            },
            {
              text: 'Direkt nachfragen: „Wie meinst du das denn? Findest du, ich komme sonst zu spät?"',
              quality: 'ok',
              feedback:
                'Nachfragen ist grundsätzlich legitim – aber diese Formulierung unterstellt schon einen Vorwurf und macht aus einer Mini-Bemerkung schnell ein Thema. Besser erst mal neutral reagieren.',
            },
            {
              text: 'Zurückschießen: „Besser als manche, die um 16 Uhr schon weg sind."',
              quality: 'bad',
              feedback:
                'Du hast auf dem Beziehungsohr gehört und greifst sofort an. So wird aus einer harmlosen (vielleicht sogar netten) Bemerkung ein echter Konflikt.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'basics-four-sides-f1',
          task: 'Analysiere den Satz eines Projektleiters im Statusmeeting: „Wir liegen zwei Wochen hinter dem Plan." Schreibe zu jeder der vier Seiten (Sache, Selbstkundgabe, Beziehung, Appell) eine mögliche Botschaft.',
          placeholder: 'Sache: …\nSelbstkundgabe: …\nBeziehung: …\nAppell: …',
          sampleSolution:
            'Sache: Das Projekt ist zwei Wochen im Verzug.\nSelbstkundgabe: Ich bin besorgt und stehe unter Druck gegenüber dem Auftraggeber.\nBeziehung: Ich erwarte von euch als Team mehr Einsatz / Ich sehe uns gemeinsam in der Pflicht.\nAppell: Priorisiert das Projekt, findet Wege zum Aufholen, meldet Blocker sofort.',
          checklist: [
            'Ich habe alle vier Seiten benannt.',
            'Die Sachseite enthält nur die nackte Information.',
            'Die Selbstkundgabe beschreibt, was der Sender über sich preisgibt (Gefühl, Zustand).',
            'Beziehungs- und Appellseite sind plausibel aus der Situation abgeleitet.',
          ],
        },
        {
          kind: 'scenario',
          id: 'basics-four-sides-s2',
          situation:
            'Du präsentierst dem Kunden den Projektstand. Der Fachbereichsleiter verschränkt die Arme und sagt: „Bei Ihrem Vorgänger wussten wir immer, woran wir sind." Die Zahlen auf deiner Folie sind korrekt und vollständig.',
          choices: [
            {
              text: 'Nachfragen: „Das klingt, als fehlt Ihnen etwas, um den Stand einschätzen zu können. Was hat Ihnen früher diese Sicherheit gegeben?"',
              quality: 'best',
              feedback:
                'Der Satz sagt wenig über die Folie und viel über seine Lage: Ihm fehlt Orientierung. Mit der Rückfrage erfährst du, was er konkret braucht – vielleicht nur einen wöchentlichen Kurzstatus – und zeigst, dass du den Vergleich nicht als Angriff nimmst.',
            },
            {
              text: 'Die Zahlen noch einmal Schritt für Schritt durchgehen und jede Kennzahl ausführlich erläutern, damit keine Frage zum Projektstand offenbleibt.',
              quality: 'ok',
              feedback:
                'Gut gemeint, aber du antwortest auf dem Sachohr auf eine Botschaft, die nicht von der Sache handelt. Mehr Zahlen beheben kein fehlendes Vertrauen: Im besten Fall verpufft die Erklärung, im schlechtesten wirkt sie belehrend.',
            },
            {
              text: 'Ruhig klarstellen: „Ich kann nur für meine eigene Arbeit sprechen. Die Zahlen auf dieser Folie sind korrekt und vollständig, das können Sie gern prüfen."',
              quality: 'bad',
              feedback:
                'Du hast einen Angriff gehört und verteidigst dich. Sachlich stimmt jeder Satz, aber der Kunde hört: „Ihr Eindruck interessiert mich nicht." Sein eigentliches Anliegen, die fehlende Orientierung, bleibt ungeklärt.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'basics-four-sides-f2',
          task: 'Transfer auf deinen Alltag: Nimm einen Satz aus den letzten zwei Wochen, der dich geärgert, verunsichert oder sofort in Bewegung gesetzt hat – aus einem Meeting, einem Chat oder einer E-Mail. Schreibe ihn wörtlich auf und analysiere ihn: Auf welchem Ohr hast du ihn gehört? Was könnte auf den vier Seiten gemeint gewesen sein? Wie würdest du heute antworten?',
          placeholder:
            'Der Satz: „…"\nGehört habe ich auf dem …ohr: …\nSache: …\nSelbstkundgabe: …\nBeziehung: …\nAppell: …\nMeine Antwort heute: „…"',
          sampleSolution:
            'Für deinen eigenen Satz gibt es keine einzig richtige Lösung. So kann eine vollständige Analyse aussehen:\n\nDer Satz: „Können Sie das bis Freitag überhaupt schaffen?" (Kunde im Jour fixe)\nGehört auf dem Beziehungsohr: Er traut mir das nicht zu.\nSache: Er fragt, ob der Termin realistisch ist.\nSelbstkundgabe: Er hat den Termin intern schon zugesagt und fürchtet, sein Wort nicht halten zu können.\nBeziehung: Möglich ist auch „Ich verlasse mich auf Ihre ehrliche Einschätzung".\nAppell: Sagen Sie mir früh, wenn es nicht klappt.\nMeine Antwort heute: „Die Kernfunktion schaffe ich bis Freitag, der Export wird knapp. Was davon haben Sie intern zugesagt? Dann priorisiere ich danach."',
          checklist: [
            'Ich habe den Satz wörtlich aufgeschrieben, nicht meine Deutung davon.',
            'Ich habe benannt, auf welchem Ohr ich gehört habe.',
            'Ich habe für jede der vier Seiten eine mögliche Botschaft gefunden.',
            'Meine neue Antwort beantwortet zuerst die Sache und klärt dann, was gemeint war.',
            'Ich weiß jetzt, welches Ohr bei mir in solchen Momenten zuerst anspringt.',
          ],
        },
      ],
    },
    {
      id: 'basics-iceberg-axioms',
      title: 'Eisbergmodell & Watzlawicks Axiome',
      theory: [
        {
          kind: 'text',
          heading: 'Der dritte Einwand in drei Terminen',
          body: 'Dritter Abstimmungstermin beim Kunden. Die Disposition plant ihre Touren bisher in Excel, du sollst das durch eine Mendix-App ablösen. Frau Albrecht, die Leiterin der Disposition, hatte im ersten Termin Bedenken wegen der Datenqualität; du hast eine Bereinigung eingeplant. Im zweiten ging es um den Schulungsaufwand; du hast ein Schulungskonzept geliefert. Heute sagt sie: „Vor der Hochsaison stellen wir sicher nichts um." Du ahnst: Auch ein neuer Zeitplan wird nichts ändern.\n\nWas du nicht weißt: Vor zwei Jahren ist in ihrer Abteilung eine Software-Einführung gescheitert, und Frau Albrecht musste das vor der Geschäftsführung vertreten. Die neue App wurde beschlossen, ohne ihr Team zu fragen. Ihre Einwände sind sachlich, der Grund für ihren Widerstand ist es nicht. Das Eisbergmodell und die Axiome von Paul Watzlawick helfen dir zu erkennen, wann ein Gespräch nicht mehr von der Sache handelt – und was du dann tust, statt die nächste Folie zu bauen.',
        },
        {
          kind: 'text',
          heading: 'Das Eisbergmodell',
          body: 'Von einem Eisberg ragt nur die Spitze aus dem Wasser. Das Eisbergmodell überträgt dieses Bild auf Gespräche. Sichtbar ist die Sachebene: Zahlen, Fakten, Argumente. „Unter der Wasseroberfläche" liegt die Beziehungsebene: Gefühle, Erfahrungen, Status, Sympathie, Ängste. Oft wird dazu das Verhältnis 20 zu 80 Prozent genannt. Nimm diese Zahlen als Bild, nicht als Messwert – gezählt hat das niemand. Die Aussage dahinter trägt trotzdem: Was ein Gespräch steuert, wird zum größeren Teil nicht ausgesprochen.\n\nFür den Projektalltag heißt das: Wenn eine Diskussion auf der Sachebene nicht vorankommt, liegt das Problem meist darunter. Dann helfen keine weiteren Argumente, sondern ein Blick auf die Beziehungsebene: Fühlt sich jemand übergangen? Geht es um Anerkennung, Revierdenken, Vertrauen?',
        },
        {
          kind: 'iceberg',
          title: 'Frau Albrecht und die neue Dispositions-App',
          above: {
            label: 'Sachebene: sichtbar',
            items: ['Datenqualität', 'Schulungsaufwand', 'Zeitpunkt der Umstellung'],
          },
          below: {
            label: 'Beziehungsebene: unter der Oberfläche',
            items: [
              'Erfahrung mit einem gescheiterten Projekt',
              'Sorge, erneut das Gesicht zu verlieren',
              'Ärger, nicht gefragt worden zu sein',
              'Zweifel, ob sie dir trauen kann',
            ],
          },
          caption:
            'Diskutiert wird über der Wasserlinie. Ob deine Argumente ankommen, entscheidet sich darunter.',
        },
        {
          kind: 'text',
          heading: 'Woran du merkst, dass es nicht um die Sache geht',
          body: 'Die Beziehungsebene meldet sich selten offen. Du erkennst sie an Mustern:\n\nEin Einwand ist beantwortet, und sofort kommt ein neuer.\nDie Reaktion ist heftiger, als der Anlass erklärt.\nDer Ton wird betont förmlich, oder jemand verstummt.\nDieselbe Diskussion kehrt in jedem Termin zurück.\n\nNicht jeder Einwand ist ein versteckter Konflikt. Beantworte die Sachfrage zuerst gründlich. Erst wenn die Einwände trotz guter Antworten wechseln, lohnt der Blick unter die Wasserlinie.',
        },
        {
          kind: 'example',
          title: 'Festgefahrene Budget-Diskussion',
          bad: '„Hier sind noch drei weitere Folien mit Zahlen, die eindeutig für meinen Vorschlag sprechen."',
          good: '„Ich habe das Gefühl, wir drehen uns im Kreis. Lass uns kurz einen Schritt zurückgehen: Was ist dir bei dieser Entscheidung besonders wichtig?"',
          note: 'Weitere Zahlen beantworten eine Frage, die niemand gestellt hat. Die zweite Fassung benennt das Muster, ohne jemandem die Schuld zu geben, und fragt nach dem, was darunter liegt.',
        },
        {
          kind: 'example',
          title: 'Unter vier Augen mit Frau Albrecht',
          bad: '„Ich habe den Eindruck, es geht Ihnen gar nicht um den Zeitpunkt. Sie wollen die App grundsätzlich nicht."',
          good: '„Wir haben jetzt dreimal über Einzelpunkte gesprochen, und ich merke, dass ich Sie nicht überzeuge. Sie tragen das Risiko, wenn die Umstellung in Ihrer Abteilung schiefgeht. Was müsste sichergestellt sein, damit Sie sagen: So kann ich das vertreten?"',
          note: 'Die erste Fassung spricht eine Deutung als Tatsache aus, und Frau Albrecht muss sich verteidigen. Die zweite beschreibt nur, was du beobachtest, erkennt ihr Risiko an und fragt, was sie braucht. Ob sie von dem gescheiterten Projekt erzählt, bleibt ihre Entscheidung.',
        },
        {
          kind: 'text',
          heading: 'Man kann nicht nicht kommunizieren',
          body: 'Paul Watzlawick hat mit Janet Beavin und Don Jackson fünf Axiome der Kommunikation formuliert („Menschliche Kommunikation", 1969). Ein Axiom ist eine Grundannahme, die in jedem Gespräch gilt. Das berühmteste: Jedes Verhalten ist Kommunikation – auch Schweigen, ein verschobener Termin oder eine unbeantwortete E-Mail senden eine Botschaft. Wer im Meeting demonstrativ aufs Handy schaut, kommuniziert, auch ohne ein Wort zu sagen.\n\nFür dich folgt daraus zweierlei. Dein eigenes Nicht-Reagieren wird gedeutet, oft ungünstiger als gemeint: Wer dem Kunden eine Woche keinen Stand meldet, sendet „Es läuft schlecht". Eine kurze Zwischenmeldung verhindert das. Und das Schweigen anderer kannst du nicht sicher lesen: Desinteresse, Überlastung und eine übersehene Nachricht sehen von außen gleich aus. Deshalb nachfassen statt deuten.',
        },
        {
          kind: 'example',
          title: 'Per E-Mail: Der Key-User antwortet seit einer Woche nicht',
          bad: '„Sehr geehrter Herr Demir, ich warte seit einer Woche auf Ihre Rückmeldung zu den Testfällen. Ohne Ihre Freigabe kann ich den Termin nicht halten."',
          good: '„Guten Morgen Herr Demir, ich weiß nicht, ob meine Mail vom 4. bei Ihnen untergegangen ist. Ich brauche bis Donnerstag Ihr Okay zu den fünf Testfällen, sonst verschiebt sich der Go-live. Wenn Ihnen gerade die Zeit fehlt: Sollen wir sie in 15 Minuten am Telefon durchgehen?"',
          note: 'Die erste Mail deutet das Schweigen als Nachlässigkeit und klingt nach Vorwurf. Die zweite unterstellt nichts, sagt, was du bis wann brauchst, und macht die Antwort leicht.',
        },
        {
          kind: 'text',
          heading: 'Alle fünf Axiome im Projektalltag',
          body: 'Jedes Axiom mit einer Situation, in der du es wiedererkennst.',
        },
        {
          kind: 'table',
          headers: ['Axiom', 'Was es sagt', 'Im Projektalltag'],
          rows: [
            [
              '1. Man kann nicht nicht kommunizieren',
              'Jedes Verhalten wirkt als Botschaft, auch Schweigen und Nicht-Reagieren.',
              'Du schaltest im Jour fixe die Kamera aus und beantwortest nebenbei Mails. Der Kunde liest: „Mein Thema ist ihm nicht wichtig."',
            ],
            [
              '2. Inhalt und Beziehung',
              'Jede Mitteilung hat einen Inhalt und zeigt zugleich, wie der Sender zum Empfänger steht.',
              'Den Hinweis auf einen Fehler im Datenmodell nimmt der Architekt von der vertrauten Kollegin dankbar an, vom neuen Berater als Einmischung.',
            ],
            [
              '3. Interpunktion',
              'Jeder gliedert den Ablauf anders und sieht das eigene Verhalten als Reaktion auf den anderen.',
              'Du schickst dem Kunden immer genauere Rückfragen, weil er so knapp antwortet. Er antwortet knapp, weil ihn deine langen Rückfragen erschlagen.',
            ],
            [
              '4. Digital und analog',
              'Worte übermitteln den Inhalt (digital), Tonfall, Mimik und Haltung vor allem die Beziehung (analog). Passt beides nicht zusammen, ist die Botschaft unklar.',
              'Der Kunde sagt in der Demo „Sieht gut aus", lehnt sich zurück und schaut auf die Uhr. Du fragst nach, statt das Lob zu verbuchen.',
            ],
            [
              '5. Symmetrisch oder komplementär',
              'Gesprächspartner begegnen sich als Gleiche (symmetrisch) oder in ungleichen Rollen, die sich ergänzen (komplementär). Schwierig wird es, wenn beide die Rollen verschieden sehen.',
              'Du siehst dich als Berater auf Augenhöhe, der Kunde sieht einen Dienstleister, der umsetzt, was bestellt ist. Jeder Vorschlag von dir klingt dann wie Widerspruch.',
            ],
          ],
        },
        {
          kind: 'text',
          heading: 'Die Beziehung färbt den Inhalt, und jeder sieht einen anderen Anfang',
          body: 'Zwei Axiome sind im Projekt besonders nützlich.\n\nDas zweite sagt dasselbe wie der Eisberg: Jede Kommunikation hat einen Inhalts- und einen Beziehungsaspekt, wobei die Beziehung den Inhalt färbt. Deshalb gilt: zuerst Vertrauen, dann Argumente. Wer beim Kunden neu ist, erreicht mit Zuhören und gehaltenen Zusagen mehr als mit der besten Folie.\n\nDas dritte erklärt Teufelskreise. Kommunikation wird unterschiedlich „interpunktiert": Jeder setzt den Anfang der Geschichte woanders und sieht sein Verhalten als Reaktion auf den anderen. „Ich ziehe mich zurück, WEIL du nörgelst" – „Ich nörgle, WEIL du dich zurückziehst." Beide Sichtweisen sind in sich stimmig, deshalb lässt sich die Frage „Wer hat angefangen?" nicht klären. Heraus kommt ihr, wenn eine Seite den Kreislauf beschreibt und ihren eigenen Anteil ändert.',
        },
        {
          kind: 'cycle',
          title: 'Interpunktion: knappe Antworten und lange Rückfragen im Kreis',
          steps: [
            {
              label: 'Der Kunde antwortet knapp',
            },
            {
              label: 'Du schickst genauere Rückfragen',
              text: 'Deine Sicht: Ich frage nach, weil er so knapp antwortet.',
            },
            {
              label: 'Die langen Rückfragen erschlagen ihn',
              text: 'Seine Sicht: Ich antworte knapp, weil er so viel fragt.',
            },
          ],
          center: 'Jeder sieht sich als den, der nur reagiert',
          caption:
            'Der Kreis hat keinen Anfang, deshalb bleibt „Wer hat angefangen?" ohne Antwort. Er endet, wenn eine Seite ihren Anteil ändert.',
        },
        {
          kind: 'example',
          title: 'Die Projektleiterin fragt ständig nach, du meldest dich immer seltener',
          bad: '„Wenn du nicht dreimal am Tag nachfragen würdest, käme ich auch zum Arbeiten."',
          good: '„Mir fällt ein Muster auf: Du fragst oft nach dem Stand, ich melde mich deshalb seltener, und dann fragst du noch öfter. Wer angefangen hat, ist egal. Mein Vorschlag: Ich schicke dir täglich um 16 Uhr drei Zeilen zum Stand, und du fragst dazwischen nur, wenn es brennt."',
          note: 'Der erste Satz setzt den Anfang bei ihr und lädt zur Gegenrechnung ein. Der zweite beschreibt den Kreislauf mit beiden Anteilen und ändert den eigenen zuerst.',
        },
        {
          kind: 'text',
          heading: 'Vier Gewohnheiten, die es schlimmer machen',
          body: 'Welche davon deine ist, zeigt sich nach einem zähen Termin.',
        },
        {
          kind: 'table',
          headers: ['Gewohnheit', 'Daran erkennst du sie', 'Gegenmittel'],
          rows: [
            [
              'Noch mehr Argumente',
              'Du baust nach jedem Termin neue Folien, und der Widerstand bleibt gleich.',
              'Aufhören zu argumentieren und fragen, was dem anderen wichtig ist.',
            ],
            [
              'Diagnose aussprechen',
              'Du sagst dem anderen, worum es ihm „eigentlich" geht.',
              'Die Deutung für dich behalten. Beobachtung und offene Frage, unter vier Augen.',
            ],
            [
              'Schweigen deuten',
              'Du weißt schon, warum jemand nicht antwortet, ohne ihn gefragt zu haben.',
              'Ohne Vorwurf nachfassen.',
            ],
            [
              'Selbst verstummen',
              'Du meldest dich erst mit einem Ergebnis. Der Kunde fragt von sich aus nach.',
              'Zwischenstand melden und sagen, wann du dich wieder meldest.',
            ],
          ],
        },
        {
          kind: 'text',
          heading: 'Wenn die Sachdiskussion feststeckt: vier Schritte',
          body: '1. Bemerken: Ein Einwand wiederholt sich, oder ein neuer taucht auf, sobald der alte beantwortet ist.\n2. Aufhören zu argumentieren: keine weitere Folie.\n3. Die Ebene wechseln, mit einer Beobachtung und einer offenen Frage. Heikles unter vier Augen, nie vor der Runde.\n4. Anerkennen und einbinden: Erfahrung würdigen, den anderen mitgestalten lassen. Erst danach zurück zur Sache.',
        },
        {
          kind: 'phrases',
          title: 'Sätze zum Mitnehmen',
          items: [
            {
              situation: 'Die Sachdiskussion dreht sich im Kreis',
              phrase:
                'Wir drehen uns im Kreis. Was ist Ihnen bei dieser Entscheidung besonders wichtig?',
            },
            {
              situation: 'Jemand wurde bei einer Entscheidung übergangen',
              phrase:
                'Sie kennen den Ablauf am besten, und ich hätte Sie früher fragen sollen. Worauf muss ich achten?',
            },
            {
              situation: 'Der Kunde wartet, und du hast noch kein Ergebnis',
              phrase:
                'Kurzer Zwischenstand: Die Analyse läuft noch. Am Donnerstag melde ich mich wieder, auch wenn dann noch etwas offen ist.',
            },
            {
              situation: 'Ihr schiebt euch gegenseitig die Ursache zu',
              phrase:
                'Wer angefangen hat, klären wir nicht mehr. Was kann jeder von uns ab morgen anders machen?',
            },
            {
              situation: 'Worte und Körpersprache passen nicht zusammen',
              phrase:
                'Sie sagen, es passt. Ich habe trotzdem den Eindruck, dass Sie noch etwas stört. Liege ich da richtig?',
            },
          ],
        },
        {
          kind: 'keypoints',
          title: 'Das Wichtigste in Kürze',
          points: [
            'Eisberg: Sichtbar ist die Sachebene, die Beziehungsebene wirkt im Verborgenen. Die oft genannten 20 und 80 Prozent sind ein Bild, kein Messwert.',
            'Stockt die Sachdiskussion, liegt die Ursache meist auf der Beziehungsebene.',
            'Man kann nicht nicht kommunizieren – auch Schweigen und Nicht-Reagieren senden Botschaften.',
            'Die Beziehungsebene bestimmt, wie der Inhalt verstanden wird – deshalb zuerst Vertrauen, dann Argumente.',
            'Interpunktion: Jeder sieht sein Verhalten als Reaktion auf den anderen. Den Kreislauf beschreiben, statt den Schuldigen zu suchen.',
            'Deutungen behältst du für dich: Beobachtung und Frage statt Diagnose, Heikles unter vier Augen.',
          ],
        },
      ],
      exercises: [
        {
          kind: 'quiz',
          id: 'basics-iceberg-axioms-q1',
          question: 'Was besagt das Eisbergmodell für Business-Diskussionen?',
          options: [
            {
              text: 'Der Großteil der Kommunikation wird von der unsichtbaren Beziehungsebene bestimmt – stockende Sachdiskussionen haben ihre Ursache meist dort.',
              correct: true,
              explanation:
                'Richtig. Mehr Argumente helfen dann nicht – erst muss die Beziehungsebene geklärt werden.',
            },
            {
              text: 'Man sollte in Diskussionen immer möglichst viele Fakten präsentieren, um den sichtbaren Teil zu vergrößern.',
              correct: false,
              explanation:
                'Genau das Gegenteil: Wenn es unter der Oberfläche hakt, prallen zusätzliche Fakten wirkungslos ab.',
            },
            {
              text: 'Nur 20 % der Informationen in einem Gespräch sind korrekt.',
              correct: false,
              explanation:
                'Das Modell sagt nichts über Korrektheit – es beschreibt das Verhältnis von sichtbarer Sachebene zu verborgener Beziehungsebene.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'basics-iceberg-axioms-q2',
          question:
            'Ein Kollege beantwortet deine wichtige E-Mail seit einer Woche nicht. Was sagt Watzlawicks erstes Axiom dazu?',
          options: [
            {
              text: 'Auch das Nicht-Antworten ist Kommunikation – es sendet eine Botschaft, die du allerdings leicht fehlinterpretieren kannst.',
              correct: true,
              explanation:
                'Richtig. Ob Desinteresse, Überlastung oder Übersehen – es wirkt als Botschaft. Deshalb besser aktiv nachfassen, statt zu interpretieren.',
            },
            {
              text: 'Keine Antwort ist keine Kommunikation – es ist einfach nichts passiert.',
              correct: false,
              explanation:
                '„Man kann nicht nicht kommunizieren": Auch Schweigen wird als Botschaft wahrgenommen und interpretiert.',
            },
            {
              text: 'Das Axiom verpflichtet den Kollegen, innerhalb von 48 Stunden zu antworten.',
              correct: false,
              explanation:
                'Das Axiom beschreibt, wie Kommunikation wirkt – es ist keine Verhaltensregel oder Frist.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'basics-iceberg-axioms-q3',
          question:
            'Zwei Teams schieben sich gegenseitig die Schuld zu: „Wir liefern spät, WEIL ihr unklare Anforderungen schickt" – „Wir fragen ständig nach, WEIL ihr spät liefert." Welches Phänomen beschreibt Watzlawick damit?',
          options: [
            {
              text: 'Unterschiedliche Interpunktion: Jede Seite sieht ihr Verhalten nur als Reaktion auf die andere – der Kreislauf hat aus beiden Sichten einen anderen „Anfang".',
              correct: true,
              explanation:
                'Richtig. Die Schuldfrage ist in solchen Kreisläufen unlösbar, weil beide Sichtweisen in sich stimmig sind. Raus kommt man nicht über „Wer hat angefangen?", sondern indem eine Seite das Muster durchbricht.',
            },
            {
              text: 'Das Eisbergmodell: Beide Teams kommunizieren zu wenig auf der Sachebene.',
              correct: false,
              explanation:
                'Die Beziehungsebene spielt mit, aber das beschriebene Muster – jeder sieht sich als Reagierenden – ist die unterschiedliche Interpunktion des Geschehens.',
            },
            {
              text: 'Einen Enkodierungsfehler: Die Anforderungen wurden sprachlich schlecht formuliert.',
              correct: false,
              explanation:
                'Formulierungen mögen eine Rolle spielen, aber der Kern des Phänomens ist der gegenseitige Reaktions-Kreislauf: Beide begründen ihr Verhalten mit dem Verhalten der anderen.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'basics-iceberg-axioms-q4',
          question:
            'Derselbe Sparvorschlag wird vom einen Kollegen begeistert aufgenommen, vom anderen sofort zerpflückt – obwohl Inhalt und Folien identisch waren. Welches Axiom erklärt das am besten?',
          options: [
            {
              text: 'Jede Kommunikation hat einen Inhalts- und einen Beziehungsaspekt – und die Beziehung bestimmt, wie der Inhalt verstanden wird.',
              correct: true,
              explanation:
                'Genau. Vertrauen und Beziehung färben die Bewertung des Inhalts: Vom geschätzten Kollegen wirkt derselbe Vorschlag konstruktiv, vom Rivalen wie ein Angriff. Deshalb gilt: zuerst Vertrauen, dann Argumente.',
            },
            {
              text: 'Man kann nicht nicht kommunizieren – auch der Vorschlag selbst war schon Kommunikation.',
              correct: false,
              explanation:
                'Das Axiom stimmt, erklärt hier aber nichts: Die Frage ist ja, warum identischer Inhalt unterschiedlich ankommt – und das liegt am Beziehungsaspekt, der den Inhalt färbt.',
            },
            {
              text: 'Der Vorschlag wurde beim zweiten Kollegen akustisch schlechter übertragen.',
              correct: false,
              explanation:
                'Es geht nicht um Übertragungsqualität: Beide haben denselben Inhalt verstanden – aber auf unterschiedlichem Beziehungsfundament völlig anders bewertet.',
            },
          ],
        },
        {
          kind: 'scenario',
          id: 'basics-iceberg-axioms-s1',
          situation:
            'Im Projektmeeting lehnt ein erfahrener Kollege zum dritten Mal deinen Vorschlag ab – jedes Mal mit neuen, eher vorgeschobenen Sachargumenten. Du vermutest langsam, dass es gar nicht um die Sache geht: Der Vorschlag betrifft einen Bereich, den er jahrelang allein verantwortet hat.',
          choices: [
            {
              text: 'Das Gespräch unter vier Augen suchen: „Mir ist wichtig, dass dein Know-how in die Lösung einfließt – wie müsste der Vorschlag aussehen, damit er für dich passt?"',
              quality: 'best',
              feedback:
                'Sehr gut: Du wechselst von der Sach- auf die Beziehungsebene, gibst Anerkennung und machst ihn vom Verhinderer zum Mitgestalter. Genau das empfiehlt das Eisbergmodell.',
            },
            {
              text: 'Für das nächste Meeting noch mehr Daten und Benchmarks sammeln, die deinen Vorschlag belegen.',
              quality: 'ok',
              feedback:
                'Gute Vorbereitung schadet nie – aber wenn der Widerstand von der Beziehungsebene kommt (Revier, Anerkennung), prallen auch die besten Zahlen ab. Das eigentliche Problem bleibt ungelöst.',
            },
            {
              text: 'Im Meeting klarstellen: „Deine Argumente sind doch nur vorgeschoben – dir geht es doch nur um dein Revier."',
              quality: 'bad',
              feedback:
                'Inhaltlich vielleicht sogar richtig – aber als öffentliche Bloßstellung zerstört es die Beziehungsebene endgültig. Danach bekommst du bei keinem Thema mehr seine Unterstützung.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'basics-iceberg-axioms-f1',
          task: 'Denke an eine festgefahrene Diskussion aus deinem (Arbeits-)Alltag. Beschreibe kurz: Was war das sichtbare Sachthema – und welche verborgenen Faktoren (Beziehungsebene) könnten darunter gelegen haben?',
          placeholder: 'Sachthema: …\nMögliche verborgene Faktoren: …',
          sampleSolution:
            'Beispiel – Sachthema: Streit über die Wahl eines Software-Tools.\nVerborgene Faktoren: Der Kollege hatte das alte Tool eingeführt und verband damit Anerkennung; das neue Tool kam von „außen" und fühlte sich wie Kritik an seiner Arbeit an; zusätzlich Sorge, Expertenstatus zu verlieren.\nErkenntnis: Die Diskussion entspannte sich erst, als seine Erfahrung ausdrücklich gewürdigt und er in die Auswahl einbezogen wurde.',
          checklist: [
            'Ich habe Sachebene und Beziehungsebene klar getrennt.',
            'Ich habe mindestens zwei plausible verborgene Faktoren benannt (z.B. Anerkennung, Status, Vertrauen, Angst).',
            'Ich habe überlegt, welcher Schritt auf der Beziehungsebene die Situation lösen könnte.',
          ],
        },
        {
          kind: 'scenario',
          id: 'basics-iceberg-axioms-s2',
          situation:
            'Kurz vor dem Go-live ist im Test ein Fehler im Datenimport aufgetaucht. Du hattest Herrn Lindner, dem Projektleiter des Kunden, für Montag einen Statusbericht zugesagt. Heute ist Mittwoch, die Ursache ist noch nicht gefunden, und du hast nichts geschickt, weil du nichts Belastbares hast. Gestern hat er im Chat gefragt: „Gibt es schon etwas Neues?"',
          choices: [
            {
              text: 'Du rufst ihn heute an und sagst, was du weißt, was noch offen ist und wann du dich wieder meldest, auch ohne Ergebnis.',
              quality: 'best',
              feedback:
                'Dein Schweigen seit Montag war bereits eine Botschaft, und Herr Lindner füllt die Lücke selbst, vermutlich mit dem schlimmsten Fall. Ein ehrlicher Zwischenstand mit festem nächsten Termin ersetzt seine Deutung durch Information. Dass die Ursache noch offen ist, verzeiht ein Kunde eher als das Gefühl, im Dunkeln gelassen zu werden.',
            },
            {
              text: 'Du antwortest im Chat: „Wir sind dran, ich melde mich, sobald ich mehr weiß", und arbeitest mit voller Kraft weiter an der Fehleranalyse, damit der Bericht bald fertig wird.',
              quality: 'ok',
              feedback:
                'Du brichst das Schweigen, das ist besser als nichts. Die Antwort enthält aber weder einen Stand noch einen Termin. Herr Lindner weiß danach so wenig wie vorher und muss weiter raten, wie ernst die Lage ist. „Sobald ich mehr weiß" lässt offen, ob das morgen ist oder in zwei Wochen.',
            },
            {
              text: 'Du antwortest erst, wenn die Analyse abgeschlossen ist. Ein halber Stand wirft nur Fragen auf, und mit dem vollständigen Bericht kann Herr Lindner mehr anfangen.',
              quality: 'bad',
              feedback:
                'Man kann nicht nicht kommunizieren: Ein zugesagter Bericht, der ausbleibt, und eine unbeantwortete Nachfrage senden „Es läuft schlecht" oder „Er weicht mir aus". Je länger du schweigst, desto mehr Vertrauen kostet es, und desto schwerer wiegt die schlechte Nachricht, wenn sie schließlich kommt.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'basics-iceberg-axioms-f2',
          task: 'Transfer auf deinen Alltag: Wähle eine Abstimmung aus den letzten Wochen oder den kommenden Tagen, die stockt – ein Einwand, der immer wiederkommt, oder jemand, der nicht mehr antwortet. Beschreibe, was über und was möglicherweise unter der Wasserlinie liegt, welches Axiom du darin wiedererkennst und was du als Nächstes sagst oder schreibst.',
          placeholder:
            'Die Situation: …\nÜber der Wasserlinie (Sache): …\nMöglicherweise darunter: …\nDas Axiom, das ich wiedererkenne: …\nMein nächster Satz (Beobachtung + offene Frage): „…"\nWann und wo ich ihn sage: …',
          sampleSolution:
            'Für deine eigene Situation gibt es keine einzig richtige Lösung. So kann eine vollständige Ausarbeitung aussehen:\n\nDie Situation: Der Architekt des Kunden, Herr Kowalski, lehnt im Anforderungs-Workshop zum zweiten Mal das vorgeschlagene Datenmodell ab, erst wegen der Performance, jetzt wegen der Wartbarkeit. Seit dem Workshop beantwortet er meine Mail mit dem überarbeiteten Entwurf nicht.\nÜber der Wasserlinie: Performance, Wartbarkeit, Namenskonventionen.\nMöglicherweise darunter: Das Datenmodell kam von uns, nicht von ihm. Er war bei der Toolauswahl nicht dabei und fürchtet, dass seine Architekturrichtlinien nicht mehr zählen.\nDas Axiom: Inhalt und Beziehung – derselbe Entwurf käme von einem eigenen Kollegen vermutlich anders an. Dazu das erste Axiom: Sein Schweigen ist auch eine Botschaft, die ich aber nicht sicher lesen kann.\nMein nächster Satz: „Herr Kowalski, wir haben jetzt zweimal über Einzelpunkte gesprochen, und ich habe den Eindruck, das Modell passt für Sie grundsätzlich noch nicht. Was müsste es erfüllen, damit Sie es in Ihrer Architektur vertreten können?"\nWann und wo: Morgen in einem kurzen Telefonat unter vier Augen, nicht im nächsten Workshop vor dem Fachbereich.',
          checklist: [
            'Ich habe die Sachargumente wörtlich aufgeschrieben, getrennt von meiner Vermutung über das Darunter.',
            'Ich habe meine Vermutung als Möglichkeit formuliert, nicht als Tatsache.',
            'Ich habe ein konkretes Axiom benannt und begründet, warum es hier passt.',
            'Mein nächster Satz enthält eine Beobachtung und eine offene Frage, aber keine Diagnose.',
            'Ich habe festgelegt, wann ich ihn sage, und Heikles unter vier Augen eingeplant.',
          ],
        },
      ],
    },
  ],
}
