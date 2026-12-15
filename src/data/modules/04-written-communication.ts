import type { Module } from '@/types/content'

export const writtenCommunication: Module = {
  id: 'written-communication',
  title: 'Schriftliche Business-Kommunikation',
  description:
    'E-Mails, die gelesen und beantwortet werden, klare Texte ohne Beamtendeutsch und souveräne Chat-Etikette: Schreiben, das im Büroalltag wirkt.',
  category: 'communication',
  lessons: [
    {
      id: 'written-emails',
      title: 'Professionelle E-Mails',
      theory: [
        {
          kind: 'text',
          heading: 'Eine Mail, auf die niemand antwortet',
          body: 'Dienstagnachmittag. Du schickst der Projektleiterin deines Kunden, Frau Albrecht, eine Mail mit dem Betreff „Stand Portal und offene Punkte". Darin steht, was im Sprint fertig geworden ist, ein Hinweis zu den Testbenutzern, eine Terminidee für den nächsten Workshop – und mittendrin die Frage, ob das Rollenkonzept so passt. Ohne diese Freigabe kann dein Team am Donnerstag nicht mit der Rechteverwaltung beginnen. In „An" stehen Frau Albrecht, der Key-User und der Architekt. Am Freitag hast du genau eine Antwort: Der Key-User schreibt etwas zu den Testbenutzern.\n\nNiemand hat dich ignoriert. Der Betreff hat nicht verraten, dass du etwas brauchst, die Bitte stand mitten im Text, und drei Empfänger haben jeweils angenommen, dass ein anderer antwortet. Diese Lektion gibt dir einen Aufbau, mit dem der Empfänger in zehn Sekunden erkennt, was du von ihm willst, und in einer Minute antworten kann.',
        },
        {
          kind: 'text',
          heading: 'Deine Mail wird überflogen, nicht gelesen',
          body: 'Führungskräfte und Fachleute erhalten täglich Dutzende E-Mails und überfliegen die meisten in wenigen Sekunden. Deine Mail konkurriert also nicht mit anderen Texten, sondern mit der Löschtaste. Sie muss ihre Aufgabe schon beim Überfliegen erfüllen.\n\nDafür hat jede Zone der Mail eine eigene Aufgabe. Das Schaubild zeigt sie von oben nach unten, die Tabelle darunter je ein schwaches und ein starkes Beispiel.',
        },
        {
          kind: 'flow',
          title: 'Eine E-Mail von oben nach unten',
          steps: [
            { label: 'An und CC', text: 'An: wer etwas tun soll. CC: wer nur mitliest.' },
            { label: 'Betreff', text: 'Thema, erwartete Aktion, Frist.' },
            { label: 'Die ersten zwei Sätze', text: 'Kernbotschaft und Bitte.' },
            { label: 'Details', text: 'Kurze Absätze oder Aufzählung, nur ein Thema.' },
            { label: 'Call-to-Action', text: 'Wer tut was bis wann?' },
          ],
          caption:
            'Der Empfänger liest von oben nach unten und steigt aus, sobald er genug weiß. Deshalb steht das Wichtige oben.',
        },
        {
          kind: 'table',
          headers: ['Element', 'Schwach', 'Stark'],
          rows: [
            ['Betreff', '„Kurze Frage"', '„Onboarding Müller: Laptop-Bestellung bis Fr nötig"'],
            ['Einstieg', 'Drei Absätze Vorgeschichte', 'Kernbotschaft und Bitte in Satz 1–2'],
            [
              'Empfänger',
              'Halbe Abteilung in An und CC',
              'Eine verantwortliche Person in An, Minimal-CC',
            ],
            [
              'Schluss',
              '„Wäre gut, wenn sich da was tut."',
              '„Bitte Rückmeldung bis Di, 10 Uhr: Variante A oder B?"',
            ],
          ],
        },
        {
          kind: 'text',
          heading: 'Der Betreff: Thema, Aktion, Frist',
          body: 'Der Betreff ist die wichtigste Zeile der ganzen Mail: Er entscheidet, ob und wann sie geöffnet wird, und er muss die Mail auch Wochen später in der Suche wiederfindbar machen. Gute Betreffs nennen Thema plus erwartete Aktion, gern mit Frist: „Angebot Berger: Freigabe bis Do 12 Uhr erbeten" statt „Kurze Frage" oder „WG: WG: AW: Meeting".\n\nGroßbuchstaben und „DRINGEND" ersetzen keine Frist. Der Stempel nutzt sich schnell ab, ein Datum nicht.',
        },
        {
          kind: 'text',
          heading: 'Das Wichtigste zuerst, ein Thema pro Mail',
          body: 'Kernbotschaft und gewünschte Aktion gehören in die ersten zwei Sätze, nicht ans Ende eines Fließtext-Blocks. Danach folgen die Details, gegliedert in kurze Absätze oder Aufzählungen, sodass die Mail auch beim Überfliegen funktioniert.\n\nUnd: ein Thema pro Mail. Wer drei Anliegen in eine Mail packt, bekommt typischerweise eine Antwort auf das erste oder das einfachste. Die anderen gehen unter, so wie die Freigabe bei Frau Albrecht. Drei Themen heißen drei Mails (oder ein Gespräch). Getrennte Mails lassen sich außerdem einzeln beantworten, weiterleiten und abhaken.',
        },
        {
          kind: 'example',
          title: 'Die Mail an Frau Albrecht',
          bad: 'Betreff: Stand Portal und offene Punkte\n\nHallo Frau Albrecht, hallo zusammen,\n\nim letzten Sprint haben wir die Antragsübersicht und den Export fertiggestellt. Bei den Testbenutzern gab es noch Probleme mit der Anmeldung, das schauen wir uns an. Außerdem wollte ich fragen, ob das Rollenkonzept aus dem Workshop so passt, weil wir das demnächst brauchen. Und für den nächsten Workshop wäre vielleicht die übernächste Woche gut.\n\nViele Grüße',
          good: 'Betreff: Rollenkonzept Portal: Freigabe bis Mi 12 Uhr erbeten\n\nGuten Tag Frau Albrecht,\n\nich brauche bis Mittwoch, 12 Uhr, Ihre Freigabe für das Rollenkonzept (Anhang, zwei Seiten). Am Donnerstag beginnt der Sprint, in dem wir die Rechteverwaltung darauf aufbauen.\n\nGeändert seit dem Workshop:\n– Sachbearbeiter dürfen Anträge lesen, aber nicht löschen.\n– Die Teamleitung gibt Anträge ab 5.000 Euro frei.\n\nEin kurzes „Freigegeben" als Antwort genügt. Bei Änderungen rufe ich Sie am Mittwochvormittag an.\n\nViele Grüße',
          note: 'Betreff und erster Satz sagen, was gebraucht wird und bis wann. Die Mail hat ein Thema und eine Empfängerin, und die Antwort kostet Frau Albrecht ein Wort. Sprintstand, Testbenutzer und Workshop-Termin gehören in eigene Mails oder in den Jour fixe.',
        },
        {
          kind: 'example',
          title: 'Bitte um Freigabe an die Teamleiterin',
          bad: 'Betreff: Mal drüberschauen?\n\nHi Miriam,\n\nanbei mal der aktuelle Stand der Präsi, da ist noch einiges im Fluss, aber vielleicht magst du ja bei Gelegenheit mal reinschauen. Ach ja, und wegen des Budgets für Q3 müssten wir auch nochmal reden, und war da nicht noch was mit dem Teamevent?',
          good: 'Betreff: Kundenpräsentation Novak: Freigabe bis Mi 16 Uhr\n\nHallo Miriam,\n\nich brauche deine Freigabe für die angehängte Präsentation bis Mittwoch, 16 Uhr – Donnerstag früh ist der Termin. Geändert habe ich: neue Preisstruktur (Folie 4) und aktualisierte Referenzen (Folie 9).\n\nWenn ich bis Mittwoch nichts höre, gehe ich von Freigabe aus. Danke dir!',
          note: 'Die erste Mail hat drei Themen und keine Bitte. Die zweite nennt Frist, Grund und die beiden geänderten Folien, und der letzte Satz regelt, was ohne Antwort gilt.',
        },
        {
          kind: 'text',
          heading: 'An, CC und „Antwort an alle"',
          body: 'Die Empfängerzeilen sind eine Botschaft für sich: An steht für „Ich erwarte etwas von dir", CC für „Nur zur Information, keine Aktion nötig". Wer das mischt, erzeugt Verantwortungsdiffusion: Je mehr Menschen zuständig sein könnten, desto weniger fühlt sich der Einzelne zuständig. Fünf Leute in An, und niemand antwortet. CC-Disziplin heißt: so wenige Empfänger wie möglich, und vor jedem CC die Frage, ob diese Person die Information wirklich braucht. Dasselbe gilt für „Antwort an alle".\n\nBesondere Vorsicht beim CC an Vorgesetzte. Es wird schnell als Eskalation oder Absicherung gelesen und vergiftet die Zusammenarbeit. Muss eine Führungskraft wirklich Bescheid wissen, dann schreib offen in die Mail, warum sie mitliest.',
        },
        {
          kind: 'example',
          title: 'Erinnerung an den Architekten des Kunden',
          bad: 'An: Herr Vogt · CC: IT-Leiter, Frau Albrecht\n\nHallo Herr Vogt,\n\nich hatte Sie bereits am Montag um die Schnittstellenbeschreibung gebeten. Leider liegt sie uns bis heute nicht vor. Ich weise darauf hin, dass sich dadurch der Go-live verzögern kann.',
          good: 'An: Herr Vogt\n\nHallo Herr Vogt,\n\nfür den Sprint ab Montag brauche ich bis Donnerstag die Schnittstellenbeschreibung zum ERP-System. Ein Entwurf reicht für den Start.\n\nWoran hängt es gerade? Gern schicke ich Ihnen eine Vorlage mit unseren Feldern.',
          note: 'Das CC an den IT-Leiter macht aus einer Erinnerung eine Anklage vor Publikum. Die zweite Mail nennt Frist und Grund und macht Herrn Vogt die Antwort leicht.',
        },
        {
          kind: 'text',
          heading: 'Der Call-to-Action: wer, was, bis wann',
          body: 'Jede Mail, die etwas erreichen soll, endet mit einem klaren Call-to-Action, also einer Handlungsaufforderung: Wer soll was bis wann tun? „Bitte gib mir bis Mittwoch, 12 Uhr, deine Freigabe für Variante A oder B" ist ein Call-to-Action. „Es wäre schön, wenn wir da irgendwie mal weiterkommen" ist keiner. Am leichtesten zu beantworten ist eine Frage mit Auswahl: A oder B, ja oder nein.\n\nWenn du von mehreren Personen etwas brauchst, adressiere sie namentlich: „@Anna: Zahlen bis Di, @Murat: Review bis Mi." Unter Kollegen kannst du auch festlegen, was ohne Antwort gilt. Bei Kundenfreigaben, an denen Geld oder Umfang hängt, zählt Schweigen nicht als Zustimmung. Dort fasst du nach.',
        },
        {
          kind: 'example',
          title: 'Nach dem Anforderungs-Workshop: offene Punkte an drei Personen',
          bad: 'Hallo zusammen,\n\ndanke für den guten Workshop! Ein paar Punkte sind ja noch offen (Testdaten, Freigabegrenze, Demo-Termin). Es wäre gut, wenn sich da zeitnah jemand kümmern könnte.\n\nViele Grüße',
          good: 'Betreff: Workshop Reisekosten: drei Aufgaben bis Freitag\n\nHallo zusammen,\n\ndamit wir am Montag mit der Umsetzung starten können, brauche ich bis Freitag drei Dinge:\n\nFrau Demir: 20 anonymisierte Testanträge als Excel-Datei\nHerr Brandt: Entscheidung, ob die Teamleitung ab 500 oder ab 1.000 Euro freigibt\nHerr Okafor: zwei Terminvorschläge für die Demo',
          note: '„Jemand" ist niemand. Erst Name plus Aufgabe plus Frist macht aus einer Rundmail drei Aufträge, und jeder findet seine Zeile auf einen Blick.',
        },
        {
          kind: 'text',
          heading: 'Typische Fehler – und woran du sie bei dir erkennst',
          body: 'Geh die Tabelle mit deinem Ordner „Gesendet" im Kopf durch.',
        },
        {
          kind: 'table',
          headers: ['Gewohnheit', 'Daran erkennst du sie', 'Gegenmittel'],
          rows: [
            [
              'Chronologisch erzählen',
              'Die Mail beginnt mit der Vorgeschichte, die Bitte steht im letzten Absatz.',
              'Den letzten Absatz nach oben ziehen, den Rest kürzen.',
            ],
            [
              'Sammelmail',
              'Du schreibst „außerdem" und „ach ja". Antworten kommen nur zu einem Punkt.',
              'Pro Thema eine Mail mit eigenem Betreff.',
            ],
            [
              'Absicherungs-CC',
              'Jemand steht „sicherheitshalber" in CC, und du könntest nicht sagen, was er mit der Mail tun soll.',
              'CC streichen oder im Text begründen.',
            ],
            [
              'Weiche Bitte',
              'Im Schlusssatz stehen „mal", „irgendwie", „zeitnah". Du musst oft nachfassen.',
              'Name, Aufgabe und Datum in einen Satz.',
            ],
          ],
        },
        {
          kind: 'text',
          heading: 'Vor dem Senden: eine Minute Kontrolle',
          body: '1. Betreff: Thema, Aktion und Frist drin?\n2. Die ersten zwei Sätze: Weiß der Empfänger danach, was du willst?\n3. Mehr als ein Thema? Dann teilen.\n4. Empfänger: Wer in An steht, soll etwas tun. Jedes CC kannst du begründen.\n5. Letzter Satz: Wer tut was bis wann?\n\nKommt trotzdem keine Antwort, erinnerst du einmal freundlich und wechselst dann den Kanal. Nach zwei unbeantworteten Mails liegt es selten an der Formulierung. Ein Anruf klärt in zwei Minuten, woran es hängt.',
        },
        {
          kind: 'phrases',
          title: 'Sätze zum Mitnehmen',
          items: [
            {
              situation: 'Du willst dem Empfänger die Antwort leicht machen',
              phrase: 'Ein kurzes „Passt so" als Antwort genügt mir.',
            },
            {
              situation: 'Eine Führungskraft liest mit, und der Empfänger soll wissen, warum',
              phrase: 'Herr Lindner liest mit, weil er das Budget freigibt.',
            },
            {
              situation: 'Beim Schreiben drängt sich ein zweites Thema auf',
              phrase: 'Zum Workshop-Termin schreibe ich Ihnen gleich eine eigene Mail.',
            },
            {
              situation: 'Zwei Mails blieben ohne Antwort, du rufst an',
              phrase:
                'Ich brauche die Zahlen bis morgen Mittag für den Bericht. Was fehlt dir, damit das klappt?',
            },
            {
              situation: 'Du hältst nach einem Telefonat das Ergebnis per Mail fest',
              phrase:
                'Wie eben besprochen: Sie schicken mir den Entwurf bis Donnerstag, ich melde mich am Freitag mit Rückfragen.',
            },
          ],
        },
        {
          kind: 'keypoints',
          title: 'Das Wichtigste in Kürze',
          points: [
            'Betreff = Thema + erwartete Aktion (+ Frist): macht die Mail öffnenswert und wiederfindbar.',
            'Kernbotschaft in die ersten zwei Sätze – Details danach, gegliedert und überfliegbar.',
            'Ein Thema pro Mail: Mehrere Anliegen gehen in Sammel-Mails verloren.',
            'An = Aktion erwartet, CC = nur Information. So wenige Empfänger wie möglich, kein Chef-CC als Druckmittel.',
            'Jede Mail endet mit einem klaren Call-to-Action: Wer tut was bis wann?',
            'Zwei Mails ohne Antwort: Kanal wechseln statt schärfer formulieren.',
          ],
        },
      ],
      exercises: [
        {
          kind: 'quiz',
          id: 'written-emails-q1',
          question: 'Warum gilt die Regel „ein Thema pro Mail"?',
          options: [
            {
              text: 'Mails mit mehreren Anliegen werden typischerweise nur zum ersten Punkt beantwortet – die übrigen Themen gehen unter und müssen nachgefasst werden.',
              correct: true,
              explanation:
                'Genau: Der Empfänger antwortet auf das, was ihm zuerst ins Auge fällt oder am leichtesten fällt. Getrennte Mails lassen sich außerdem einzeln beantworten, weiterleiten und abhaken.',
            },
            {
              text: 'Mail-Server können lange Mails mit mehreren Themen technisch nicht zuverlässig zustellen.',
              correct: false,
              explanation:
                'Technisch ist das kein Problem – die Regel ist eine Kommunikationsregel: Es geht um Antwortbarkeit und darum, dass kein Anliegen verloren geht.',
            },
            {
              text: 'Aus rechtlichen Gründen darf eine geschäftliche E-Mail nur ein Thema enthalten.',
              correct: false,
              explanation:
                'Eine solche Rechtsvorschrift gibt es nicht. Die Regel dient allein der Wirksamkeit: Ein Anliegen pro Mail wird beantwortet, drei Anliegen werden vergessen.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'written-emails-q2',
          question:
            'Was signalisiert das CC-Feld richtig eingesetzt – und was ist die größte CC-Falle?',
          options: [
            {
              text: 'CC heißt „nur zur Information, keine Aktion erwartet" – die Falle ist das reflexhafte Mit-CCen von Vorgesetzten, das als Eskalation oder Absicherung gelesen wird.',
              correct: true,
              explanation:
                'Richtig: An und CC sind eine klare Rollenverteilung. Ein unnötiges Chef-CC verändert den Ton der ganzen Mail – der eigentliche Empfänger liest es als Misstrauen oder Druckmittel.',
            },
            {
              text: 'CC heißt, dass die Mail besonders dringend ist und bevorzugt beantwortet werden soll.',
              correct: false,
              explanation:
                'Dringlichkeit gehört in Betreff und Text (mit konkreter Frist) – das CC-Feld sagt nur: Diese Person liest mit, muss aber nichts tun.',
            },
            {
              text: 'CC sollte man grundsätzlich großzügig nutzen, damit alle immer über alles informiert sind.',
              correct: false,
              explanation:
                'Großzügiges CC erzeugt genau das Gegenteil von Information: volle Postfächer, Verantwortungsdiffusion und Empfänger, die Mails von dir gar nicht mehr richtig lesen.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'written-emails-q3',
          question: 'Was macht eine Betreffzeile stark?',
          options: [
            {
              text: 'Sie nennt Thema und erwartete Aktion, idealerweise mit Frist – und macht die Mail auch Wochen später in der Suche wiederfindbar.',
              correct: true,
              explanation:
                'Richtig: „Angebot Berger: Freigabe bis Do 12 Uhr erbeten" sagt dem Empfänger vor dem Öffnen, worum es geht und was zu tun ist – und taucht bei der Suche nach „Berger" sofort wieder auf.',
            },
            {
              text: 'Sie ist möglichst kurz und allgemein gehalten („Frage", „Info"), damit sie neugierig macht.',
              correct: false,
              explanation:
                'Neugier ist im Posteingang kein Erfolgsfaktor, sondern ein Risiko: Vage Betreffs wie „Kurze Frage" werden aufgeschoben, falsch priorisiert und sind später unauffindbar.',
            },
            {
              text: 'Sie enthält Großbuchstaben und „DRINGEND", damit die Mail bevorzugt geöffnet wird.',
              correct: false,
              explanation:
                'Der Dringend-Stempel nutzt sich schnell ab und wirkt unprofessionell. Echte Dringlichkeit transportiert eine konkrete Frist im Betreff – nicht die Lautstärke.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'written-emails-q4',
          question:
            'Du brauchst in einer Mail etwas von drei verschiedenen Personen. Wie formulierst du den Call-to-Action wirksam?',
          options: [
            {
              text: 'Jede Person namentlich mit ihrer Aufgabe und Frist adressieren: „@Anna: Zahlen bis Di, @Murat: Review bis Mi."',
              correct: true,
              explanation:
                'Genau: Ohne namentliche Zuordnung entsteht Verantwortungsdiffusion – jeder denkt, die anderen machen es. Name plus Aufgabe plus Frist macht aus einer Rundmail drei klare Aufträge.',
            },
            {
              text: 'Allgemein an alle schreiben: „Es wäre gut, wenn sich jemand um die offenen Punkte kümmern könnte."',
              correct: false,
              explanation:
                '„Jemand" ist niemand: Eine Bitte ohne Adressaten, ohne konkrete Aufgabe und ohne Frist erfüllt keines der drei Kriterien eines Call-to-Action – und bleibt erfahrungsgemäß liegen.',
            },
            {
              text: 'Den Call-to-Action weglassen – wer die Mail aufmerksam liest, erkennt selbst, was zu tun ist.',
              correct: false,
              explanation:
                'Empfänger überfliegen Mails in Sekunden – was nicht explizit als Aufgabe mit Frist dasteht, wird nicht als Aufgabe behandelt. Jede Mail mit Ziel braucht einen klaren Call-to-Action.',
            },
          ],
        },
        {
          kind: 'scenario',
          id: 'written-emails-s1',
          situation:
            'Du brauchst vom Kollegen Jonas dringend Zahlen für deinen Quartalsbericht. Vor einer Woche hast du ihn per Mail darum gebeten – keine Reaktion. Vor drei Tagen hast du freundlich erinnert – wieder nichts. Der Bericht ist übermorgen fällig.',
          choices: [
            {
              text: 'Zum Hörer greifen oder vorbeigehen: „Jonas, ich brauche die Q3-Zahlen bis morgen 12 Uhr für den Vorstandsbericht – was brauchst du, damit das klappt?"',
              quality: 'best',
              feedback:
                'Sehr gut: Nach zwei erfolglosen Mails ist der Kanal das Problem, nicht die Formulierung. Das direkte Gespräch klärt in zwei Minuten, woran es hängt – vielleicht hat Jonas einen guten Grund, den dir keine dritte Mail verraten hätte. Das Ergebnis kannst du danach kurz per Mail festhalten.',
            },
            {
              text: 'Eine dritte Mail schreiben, diesmal mit dem Abteilungsleiter in CC, damit Jonas den Ernst der Lage begreift.',
              quality: 'bad',
              feedback:
                'Das Chef-CC ist eine öffentliche Eskalation, bevor du überhaupt weißt, warum Jonas nicht antwortet – vielleicht ist er krank oder wartet selbst auf Zahlen. Du bekommst deine Daten vielleicht, aber die Zusammenarbeit mit Jonas ist beschädigt. Eskalation ist das letzte Mittel, nicht das dritte.',
            },
            {
              text: 'Eine dritte, deutlich knappere Mail mit hoher Priorität und Frist senden: „Deadline übermorgen – brauche die Zahlen bis morgen 12 Uhr."',
              quality: 'ok',
              feedback:
                'Immerhin klar und mit Frist – aber zweimal hat der Kanal Mail schon versagt, warum sollte es beim dritten Mal klappen? Bei Dringlichkeit und ausbleibender Reaktion ist der Kanalwechsel (Anruf, Chat, persönlich) fast immer schneller und konfliktärmer.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'written-emails-f1',
          task: 'Schreibe diese Mail professionell um – mit aussagekräftigem Betreff, Kernbotschaft zuerst und klarem Call-to-Action:\n\nBetreff: „Hallo"\n„Hi zusammen, ich wollte mal fragen, wie wir das jetzt mit dem Workshop machen. Da gab es ja verschiedene Meinungen zum Termin und auch zur Frage, ob extern oder bei uns im Haus. Wäre gut, wenn wir da mal zu Potte kommen. Viele Grüße"',
          placeholder: 'Betreff: …\n\nText: …',
          sampleSolution:
            'Betreff: „Team-Workshop: Abstimmung Termin + Ort bis Fr 12 Uhr"\n\n„Hallo zusammen,\n\nich möchte den Team-Workshop diese Woche festzurren. Bitte stimmt bis Freitag, 12 Uhr, über diese zwei Punkte ab:\n\n1. Termin: 14./15. November oder 21./22. November?\n2. Ort: extern (Tagungshotel, ca. 1.800 Euro) oder bei uns im Haus (kostenlos, aber mit Unterbrechungsrisiko)?\n\nAntwortet mir kurz mit eurer Präferenz zu beiden Punkten. Bei Stimmengleichheit entscheide ich am Freitagnachmittag, damit wir buchen können.\n\nViele Grüße"',
          checklist: [
            'Mein Betreff nennt Thema und erwartete Aktion, idealerweise mit Frist.',
            'Die Kernbotschaft und die Bitte stehen in den ersten zwei Sätzen.',
            'Ich habe die Entscheidungspunkte klar strukturiert (Aufzählung, konkrete Optionen).',
            'Mein Call-to-Action sagt, wer was bis wann tun soll.',
            'Ich habe geregelt, was passiert, wenn keine (einheitliche) Antwort kommt.',
          ],
        },
        {
          kind: 'scenario',
          id: 'written-emails-s2',
          situation:
            'Zwei Wochen vor dem Go-live zeigt der Lasttest: Die Schnittstelle zum ERP-System ist zu langsam. Am Telefon hast du die Projektleiterin des Kunden, Frau Albrecht, schon vorgewarnt. Jetzt braucht sie es schriftlich, denn sie muss bis Donnerstag entscheiden: pünktlich live gehen ohne die Schnittstelle oder zwei Wochen später mit vollem Umfang. Wie baust du die Mail auf?',
          choices: [
            {
              text: 'Betreff „Ergebnis Lasttest". Du schilderst der Reihe nach Testaufbau, Messwerte und Ursache und nennst im letzten Absatz die beiden Optionen mit der Bitte um Entscheidung bis Donnerstag.',
              quality: 'ok',
              feedback:
                'Inhaltlich vollständig, aber in der Reihenfolge, in der du es erlebt hast, nicht in der, in der Frau Albrecht es braucht. Der Betreff verrät nicht, dass eine Entscheidung fällig ist, und die Bitte steht im letzten Absatz. Wer nur den Anfang liest, hält die Mail für einen Testbericht.',
            },
            {
              text: 'Betreff „Go-live Portal: Entscheidung bis Do 12 Uhr". Der erste Satz nennt Problem und Entscheidung, danach folgen beide Optionen mit Folgen und deine Empfehlung. In An steht nur Frau Albrecht.',
              quality: 'best',
              feedback:
                'Frau Albrecht erkennt schon im Posteingang, dass eine Entscheidung mit Frist ansteht, und findet in der Mail alles, was sie dafür braucht: zwei Optionen, die Folgen, deine Empfehlung. Die Messwerte gehören in den Anhang. Weil nur sie in An steht, ist klar, wer entscheidet.',
            },
            {
              text: 'Du nimmst das Thema in den wöchentlichen Statusbericht an den ganzen Verteiler auf, unter „Risiken", mit dem Hinweis, dass der Go-live-Termin zeitnah noch einmal bewertet werden sollte.',
              quality: 'bad',
              feedback:
                'Eine Entscheidung mit Frist geht im Statusbericht unter: ein Thema unter vielen, kein Adressat, kein Datum. Der ganze Verteiler liest von einem wackelnden Go-live, bevor Frau Albrecht entschieden hat – und sie hat immer noch nichts in der Hand, worauf sie antworten kann.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'written-emails-f2',
          task: 'Transfer auf deinen Alltag: Nimm eine E-Mail, die du in den nächsten Tagen schreiben musst – oder eine aus den letzten Wochen, auf die keine oder nur eine halbe Antwort kam. Schreibe sie nach dem Aufbau dieser Lektion: Empfänger in An und CC, Betreff, Kernbotschaft in den ersten zwei Sätzen, Details, Call-to-Action.',
          placeholder: 'An: …\nCC: …\nBetreff: …\n\nText: …',
          sampleSolution:
            'Für deine eigene Mail gibt es keine einzig richtige Lösung. So kann eine vollständige Mail aussehen:\n\nAn: Herr Brandt (Fachbereichsleiter)\nCC: niemand\nBetreff: Demo Reisekosten-App: Terminbestätigung bis Mittwoch erbeten\n\nGuten Tag Herr Brandt,\n\nich möchte Ihnen und Ihren Key-Usern am Dienstag von 10 bis 11 Uhr den ersten Stand der Reisekosten-App zeigen. Bitte bestätigen Sie mir den Termin bis Mittwoch, dann buche ich den Raum und verschicke die Einladung.\n\nGezeigt wird:\n– Antrag anlegen und einreichen\n– Freigabe durch die Teamleitung\n\nFalls der Dienstag nicht passt: Donnerstag, 14 Uhr, wäre meine Alternative.\n\nViele Grüße',
          checklist: [
            'In An steht nur, wer etwas tun soll; jedes CC kann ich begründen.',
            'Mein Betreff nennt Thema, erwartete Aktion und Frist.',
            'Nach den ersten zwei Sätzen weiß der Empfänger, was ich von ihm will.',
            'Meine Mail hat genau ein Thema.',
            'Mein Schluss sagt, wer was bis wann tut, und die Antwort ist leicht (ja/nein, A oder B).',
          ],
        },
      ],
    },
    {
      id: 'written-tone',
      title: 'Ton & Klarheit',
      theory: [
        {
          kind: 'text',
          heading: 'Eine korrekte Antwort, die den Kunden verärgert',
          body: 'Donnerstag, 17:50 Uhr. Fachbereichsleiter Herr Kessler fragt per Mail, ob sich der Freigabe-Workflow vor dem Go-live noch um eine dritte Stufe erweitern lässt. Du antwortest zwischen zwei Terminen: „Eine Änderung des Freigabe-Workflows ist vor dem Go-live nicht mehr möglich. Der Umfang wurde im Workshop abgestimmt. Änderungswünsche können danach als Change Request eingereicht werden." Am nächsten Morgen ruft deine Projektleiterin an: Herr Kessler hat sich über den Ton beschwert.\n\nJeder Satz war richtig, und gemeint war er sachlich. Gelesen hat Herr Kessler eine Abfuhr, einen Vorwurf und einen Verweis auf den Dienstweg. Am Telefon hätte deine Stimme den guten Willen mitgeliefert, in der Mail fehlte er. Diese Lektion zeigt dir, wie du den Ton in die Wortwahl legst und so schreibst, dass der Leser dich beim ersten Lesen versteht.',
        },
        {
          kind: 'text',
          heading: 'Schrift hat keinen Tonfall',
          body: 'Geschriebene Worte kommen ohne Tonfall, Mimik und die Möglichkeit zur sofortigen Rückfrage beim Empfänger an. Was mündlich freundlich-ironisch gemeint war, liest sich schriftlich schnell kalt oder schnippisch. Die Forschung zur E-Mail-Kommunikation beschreibt eine Negativ-Verzerrung: Neutrale Texte werden tendenziell negativer gelesen als gemeint. Dazu kommt, was Justin Kruger und Nicholas Epley in Versuchen mit E-Mails gezeigt haben: Schreibende überschätzen, wie gut ihr Ton ankommt. Du hörst beim Schreiben deine eigene Stimme mit, der Leser nicht. Wer schreibt, muss den fehlenden Tonfall deshalb durch Wortwahl ersetzen.\n\nDas zweite Thema ist die Klarheit: Verschachtelte Sätze, Passivkonstruktionen und Substantivierungen („die Durchführung der Überprüfung der Unterlagen erfolgt …") sind die Erbkrankheit deutscher Bürotexte. Sie kosten den Leser Zeit und dich Wirkung. Ton und Klarheit sind zwei verschiedene Achsen, und ein guter Text braucht beide.',
        },
        {
          kind: 'matrix',
          title: 'Ton und Klarheit: vier Arten zu schreiben',
          xAxis: { label: 'Klarheit', low: 'vage', high: 'eindeutig' },
          yAxis: { label: 'Ton', low: 'kühl', high: 'zugewandt' },
          cells: {
            topLeft: {
              label: 'Nett, aber vage',
              text: '„Wir schauen mal, was sich machen lässt."',
            },
            topRight: {
              label: 'Klar und zugewandt',
              text: 'Zusage mit Termin und nächstem Schritt.',
              highlight: true,
            },
            bottomLeft: { label: 'Amtsdeutsch', text: '„Eine Prüfung wurde veranlasst."' },
            bottomRight: { label: 'Die korrekte Abfuhr', text: '„Das ist nicht mehr möglich."' },
          },
          caption:
            'Die Antwort an Herrn Kessler stand unten rechts: eindeutig, aber kühl. Ziel ist das Feld oben rechts.',
        },
        {
          kind: 'text',
          heading: 'Positiv formulieren: sagen, was geht',
          body: 'Positive Formulierung heißt: sagen, was geht, statt was nicht geht. „Das Dokument liegt Ihnen am Montag vor" statt „Vor Montag kann ich Ihnen das nicht schicken" – derselbe Sachverhalt, völlig andere Wirkung. Das ist keine Schönfärberei: Die Information bleibt identisch, aber der Leser erhält eine Zusage statt einer Abfuhr. Besonders in Kundenkommunikation und bei Absagen macht das den Unterschied zwischen „schwierig" und „lösungsorientiert".\n\nDie Grenze: Positiv formulieren heißt nie, Fakten zu verschweigen oder etwas zuzusagen, das du nicht halten kannst. Eine gebrochene Zusage kostet mehr Vertrauen als jede ehrlich mitgeteilte Verzögerung. Das Nein bleibt im Text, es steht nur nicht allein.',
        },
        {
          kind: 'spectrum',
          title: 'Wie viel Nein steht im Text?',
          lowPole: 'nur das Nein',
          highPole: 'nur das Angenehme',
          zones: [
            {
              label: 'Das nackte Nein',
              text: '„Das ist nicht mehr möglich." Richtig, aber der Leser erhält eine Abfuhr.',
            },
            {
              label: 'Positiv formuliert',
              text: 'Sagt, was geht und bis wann. Das Nein bleibt im Text, steht aber nicht allein.',
              highlight: true,
            },
            {
              label: 'Geschönt',
              text: 'Verschweigt Fakten oder sagt etwas zu, das du nicht halten kannst.',
            },
          ],
          caption:
            'Positiv formulieren liegt in der Mitte: dieselbe Information wie links, aber ohne die leere Zusage von rechts.',
        },
        {
          kind: 'example',
          title: 'Die Antwort an Herrn Kessler',
          bad: 'Sehr geehrter Herr Kessler,\n\neine Änderung des Freigabe-Workflows ist vor dem Go-live nicht mehr möglich. Der Umfang wurde im Workshop abgestimmt. Änderungswünsche können danach als Change Request eingereicht werden.\n\nMit freundlichen Grüßen',
          good: 'Guten Abend Herr Kessler,\n\ndie dritte Freigabestufe können wir einbauen – als erstes Update nach dem Go-live. Vorher schaffen wir es nicht mehr, ohne die Tests zu gefährden.\n\nBis Dienstag schätze ich den Aufwand und nenne Ihnen einen Termin. Hilft Ihnen für die ersten Wochen eine Übergangslösung, zum Beispiel eine Benachrichtigung an die Bereichsleitung?\n\nViele Grüße',
          note: 'Die Auskunft ist dieselbe: nicht vor dem Go-live. Aber Herr Kessler liest zuerst, was geht, erfährt den Grund und bekommt einen Termin und ein Angebot. Der Hinweis auf den Workshop fehlt, weil er nur dazu dient, recht zu behalten.',
        },
        {
          kind: 'text',
          heading: 'Aktiv schreiben: Sätze mit Handelndem',
          body: 'Aktiv statt Passiv heißt: Der Satz hat einen Handelnden. „Wir prüfen Ihre Reklamation bis Freitag" statt „Die Reklamation wird geprüft". Das Passiv versteckt, wer verantwortlich ist – manchmal gewollt, meist aber nur Gewohnheit. Aktive Sätze sind kürzer, klarer und verbindlicher. Gleiches gilt für Substantivierungen: „Wir entscheiden nächste Woche" schlägt „Die Entscheidungsfindung erfolgt in der kommenden Woche" um Längen.\n\nFalsch ist das Passiv nicht. Es passt, wenn der Handelnde unbekannt oder unwichtig ist: „Der Server wurde am Wochenende neu gestartet."',
        },
        {
          kind: 'table',
          headers: ['Bürodeutsch', 'Klar und aktiv'],
          rows: [
            [
              '„Die Bearbeitung Ihrer Anfrage erfolgt schnellstmöglich."',
              '„Wir antworten Ihnen bis Donnerstag."',
            ],
            [
              '„Eine Teilnahme ist leider nicht möglich."',
              '„Ich bin am 12.11. wieder dabei – heute vertritt mich Frau Yilmaz."',
            ],
            [
              '„Es wurde festgestellt, dass Fehler aufgetreten sind."',
              '„Uns ist beim Import ein Fehler unterlaufen – wir korrigieren ihn bis 15 Uhr."',
            ],
            [
              '„Zwecks Terminfindung bitten wir um Rückmeldung."',
              '„Passt dir Dienstag 10 Uhr oder Mittwoch 14 Uhr?"',
            ],
          ],
        },
        {
          kind: 'example',
          title: 'Antwort auf eine Kundenanfrage, die nicht sofort lösbar ist',
          bad: 'Ihre Anfrage kann derzeit nicht beantwortet werden, da die Zuständigkeit für die Schnittstellenkonfiguration nicht in meinem Bereich liegt. Eine Weiterleitung wurde veranlasst. Mit einer Rückmeldung ist zu gegebener Zeit zu rechnen.',
          good: 'Danke für Ihre Nachricht! Ihre Frage zur Schnittstellenkonfiguration kläre ich mit unserem Entwicklungsteam – Sie erhalten bis Mittwoch, 12 Uhr, eine konkrete Antwort von mir.\n\nFalls es vorher brennt: Sie erreichen mich unter der 030/1234-56.',
          note: 'Im ersten Text handelt niemand, und „zu gegebener Zeit" verspricht nichts. Im zweiten gibt es eine Person, einen Termin und einen Weg für den Notfall – obwohl du die Antwort selbst noch nicht kennst.',
        },
        {
          kind: 'text',
          heading: 'Länge und Empfängerperspektive',
          body: 'Für die Länge gilt die Faustregel: so kurz wie möglich, so lang wie nötig. Hauptsachen in Hauptsätze, ein Gedanke pro Satz, Sätze im Schnitt unter 15 bis 20 Wörtern. Lange Texte signalisieren nicht Gründlichkeit, sondern mangelnde Rücksicht auf die Zeit des Lesers. „Entschuldige den langen Brief, ich hatte keine Zeit für einen kurzen" – der Satz geht sinngemäß auf Blaise Pascal zurück und bringt es auf den Punkt: Kürzen ist Arbeit, die der Schreiber dem Leser abnimmt.\n\nDie Empfängerperspektive ist der Lackmustest für jeden Text: Lies deine Mail vor dem Absenden einmal mit den Augen des Empfängers. Versteht er ohne dein Hintergrundwissen, worum es geht? Sind Abkürzungen und interne Projektnamen für ihn lesbar? Steht vorn, was für ihn zählt – oder das, was dir am wichtigsten erscheint? Ein einfacher Trick: Formuliere Nutzen statt Merkmal. Nicht „Wir haben das neue Template fertiggestellt", sondern „Ab sofort spart euch das neue Template den manuellen Versionsabgleich."',
        },
        {
          kind: 'example',
          title: 'Release-Info an die Key-User',
          bad: 'Hallo zusammen,\n\nmit Release 2.4 wurden DEV-481 und DEV-503 auf PROD deployt. Der Approval-Microflow wurde refaktoriert, außerdem gibt es ein neues Dashboard-Widget für Pending Requests.\n\nViele Grüße',
          good: 'Betreff: Reisekosten-App: Das ist ab Montag neu\n\nHallo zusammen,\n\nab Montag sehen Sie auf der Startseite sofort, welche Anträge auf Ihre Freigabe warten. Das Suchen in der Gesamtliste entfällt.\n\nAußerdem öffnet sich ein Antrag jetzt ohne Wartezeit. An der Bedienung ändert sich für Sie nichts.\n\nViele Grüße',
          note: 'Die erste Mail beschreibt in der Sprache des Entwicklungsteams, was es getan hat. Die zweite sagt, was sich für die Key-User ändert: Nutzen statt Merkmal, und kein Begriff, den sie nicht selbst benutzen würden.',
        },
        {
          kind: 'text',
          heading: 'Den Ton in die Wortwahl legen',
          body: 'Was am Telefon die Stimme leistet, übernehmen im Text ein paar Wörter: eine Anrede, die zur Beziehung passt, ein Dank oder ein Halbsatz, der das Anliegen aufnimmt, ein Grund, ein Angebot. Das sind selten mehr als zehn Wörter, und sie entscheiden, ob dieselbe Auskunft kühl oder zugewandt klingt.\n\nUmgekehrt kommen manche Formulierungen schriftlich fast immer als Vorwurf an: „wie bereits mitgeteilt", „wie Sie wissen", „bitte beachten Sie". Auch Ironie und ein einzelnes „?" funktionieren nur mit Stimme. Und wenn du dich über eine Nachricht ärgerst: Entwurf schreiben, liegen lassen, später lesen – oder anrufen.',
        },
        {
          kind: 'example',
          title: 'Im Chat: Rückmeldung zum Datenmodell eines Kollegen',
          bad: '„Das Datenmodell passt so nicht. Bitte überarbeiten."',
          good: '„Danke fürs Datenmodell, Timo! Zwei Stellen würde ich ändern, bevor wir darauf aufbauen: die Beziehung zwischen Antrag und Position und den Datentyp beim Betrag. Hast du um 14 Uhr zehn Minuten? Dann gehen wir es am Bildschirm durch."',
          note: 'Der erste Text ist sachlich gemeint und liest sich wie ein Urteil über die ganze Arbeit. Der zweite sagt, was genau sich ändern soll und wie es weitergeht.',
        },
        {
          kind: 'text',
          heading: 'Typische Fehler – und woran du sie bei dir erkennst',
          body: 'Such die Muster in deinen letzten zehn gesendeten Mails, nicht in deiner Absicht.',
        },
        {
          kind: 'table',
          headers: ['Gewohnheit', 'Daran erkennst du sie', 'Gegenmittel'],
          rows: [
            [
              'Das nackte Nein',
              'Deine Antwort beginnt mit „leider" oder „nicht möglich" und endet dort.',
              'Erst sagen, was geht und bis wann.',
            ],
            [
              'Verstecken im Passiv',
              'Bei dir „wird geprüft", „wurde veranlasst", „erfolgt". Niemand tut etwas.',
              'Jedem Satz ein „ich" oder „wir" und ein Datum geben.',
            ],
            [
              'Recht behalten',
              'Du schreibst „wie bereits mitgeteilt" oder „wie im Workshop abgestimmt".',
              'Den Verweis streichen und die Antwort noch einmal geben.',
            ],
            [
              'Werkstattsprache',
              'Ticketnummern, Abkürzungen und Systemnamen, die der Kunde nie benutzt.',
              'Bei jedem Begriff prüfen: Würde der Empfänger ihn selbst verwenden?',
            ],
            [
              'Weichzeichner',
              'Sätze voller „grundsätzlich", „gegebenenfalls", „zeitnah".',
              'Durch eine Aussage und ein Datum ersetzen.',
            ],
          ],
        },
        {
          kind: 'text',
          heading: 'Vor dem Senden: vier Prüfungen',
          body: '1. Mit den Augen des Empfängers lesen: Versteht er es ohne dein Vorwissen?\n2. Jedes „nicht" und „leider" prüfen: Kannst du stattdessen sagen, was geht und bis wann?\n3. Jeden Passivsatz prüfen: Wer handelt?\n4. Kürzen: ein Gedanke pro Satz, Füllwörter raus.\n\nBei heiklen Nachrichten kommt eine fünfte dazu: laut lesen. Was du dem Empfänger so nicht ins Gesicht sagen würdest, schreibst du ihm auch nicht.',
        },
        {
          kind: 'phrases',
          title: 'Sätze zum Mitnehmen',
          items: [
            {
              situation: 'Du kannst den Wunschtermin nicht halten',
              phrase:
                'Vollständig getestet bekommen Sie das Feature am 15. Wenn ein Teil besonders eilt, ziehen wir ihn vor.',
            },
            {
              situation: 'Du kennst die Antwort noch nicht',
              phrase:
                'Das kläre ich mit dem Entwicklungsteam. Sie haben meine Antwort bis Mittwoch, 12 Uhr.',
            },
            {
              situation: 'Ein Änderungswunsch kommt zu spät für den Go-live',
              phrase:
                'Zum Go-live schaffen wir das nicht mehr sauber. Ich schlage das erste Update danach vor.',
            },
            {
              situation: 'Euch ist ein Fehler passiert',
              phrase:
                'Uns ist beim Import ein Fehler unterlaufen. Wir korrigieren ihn bis 15 Uhr, und ich melde mich, sobald alles stimmt.',
            },
            {
              situation: 'Du erinnerst an eine frühere Absprache, ohne recht haben zu wollen',
              phrase:
                'Im Workshop hatten wir uns auf zwei Stufen geeinigt. Wenn sich das geändert hat, schauen wir gemeinsam, was es für den Termin bedeutet.',
            },
            {
              situation: 'Jemand hat sich über den Ton deiner Mail geärgert',
              phrase:
                'Meine Mail gestern war knapper, als ich sie gemeint habe. Mir ging es nur um den Termin.',
            },
          ],
        },
        {
          kind: 'keypoints',
          title: 'Das Wichtigste in Kürze',
          points: [
            'Schrift hat keinen Tonfall – neutrale Texte werden negativer gelesen als gemeint. Freundlichkeit muss in die Wortwahl.',
            'Positiv formulieren: sagen, was geht und bis wann – nicht, was nicht geht.',
            'Positiv heißt nicht geschönt: keine verschwiegenen Fakten, keine Zusagen, die du nicht halten kannst.',
            'Aktiv statt Passiv: Sätze mit Handelndem sind kürzer, klarer und verbindlicher.',
            'So kurz wie möglich: ein Gedanke pro Satz, Kürzen ist Service am Leser.',
            'Empfängerperspektive: Vor dem Senden einmal mit den Augen des Lesers lesen – versteht er es ohne mein Vorwissen?',
          ],
        },
      ],
      exercises: [
        {
          kind: 'quiz',
          id: 'written-tone-q1',
          question:
            'Warum sollten Passivkonstruktionen in Business-Texten sparsam eingesetzt werden?',
          options: [
            {
              text: 'Das Passiv verschleiert, wer handelt und verantwortlich ist – aktive Sätze sind kürzer, klarer und verbindlicher.',
              correct: true,
              explanation:
                'Genau: „Die Reklamation wird geprüft" lässt offen, wer prüft und bis wann. „Ich prüfe Ihre Reklamation bis Freitag" ist eine überprüfbare Zusage.',
            },
            {
              text: 'Das Passiv ist grammatikalisch falsch und sollte in professionellen Texten nie vorkommen.',
              correct: false,
              explanation:
                'Das Passiv ist korrekt und manchmal sogar richtig – etwa wenn der Handelnde unbekannt oder unwichtig ist. Problematisch ist nur der gewohnheitsmäßige Gebrauch, der Verantwortung versteckt.',
            },
            {
              text: 'Passivsätze sind immer länger als Aktivsätze und sprengen deshalb jede Mail.',
              correct: false,
              explanation:
                'Passivsätze sind oft etwas länger, aber das ist nicht der Kern des Problems: Entscheidend ist die fehlende Verantwortlichkeit – kein Handelnder, keine Zusage.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'written-tone-q2',
          question: 'Was bedeutet „Empfängerperspektive einnehmen" beim Schreiben konkret?',
          options: [
            {
              text: 'Den Text vor dem Senden mit den Augen des Empfängers lesen: Versteht er ihn ohne mein Vorwissen, und steht das für ihn Relevante vorn?',
              correct: true,
              explanation:
                'Richtig: Der häufigste Schreibfehler ist, aus der eigenen Logik zu schreiben – mit internen Abkürzungen, fehlendem Kontext und der eigenen Priorität vorn statt der des Lesers.',
            },
            {
              text: 'Den Schreibstil des Empfängers exakt imitieren, damit er sich wohlfühlt.',
              correct: false,
              explanation:
                'Eine gewisse Anpassung an Ton und Förmlichkeit des Gegenübers ist sinnvoll – aber Empfängerperspektive meint primär Verständlichkeit und Relevanz aus Sicht des Lesers, nicht Stil-Mimikry.',
            },
            {
              text: 'Immer besonders förmlich schreiben, weil man nie weiß, wer die Mail noch liest.',
              correct: false,
              explanation:
                'Übertriebene Förmlichkeit erzeugt Distanz und oft genau das Beamtendeutsch, das Klarheit verhindert. Angemessenheit schlägt Förmlichkeit.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'written-tone-q3',
          question:
            'Warum müssen geschriebene Texte freundlicher formuliert werden, als es mündlich nötig wäre?',
          options: [
            {
              text: 'Schrift hat keinen Tonfall und keine Mimik – neutrale Texte werden tendenziell negativer gelesen als gemeint (Negativ-Verzerrung).',
              correct: true,
              explanation:
                'Richtig: Was mündlich durch ein Lächeln oder einen warmen Ton entschärft wird, fehlt im Text komplett. Die Freundlichkeit muss deshalb in die Wortwahl – sonst liest der Empfänger Kälte, wo keine gemeint war.',
            },
            {
              text: 'Weil geschriebene Kritik rechtlich angreifbarer ist als mündliche.',
              correct: false,
              explanation:
                'Dokumentierbarkeit ist ein eigenes Thema – die Negativ-Verzerrung aber ist ein Wahrnehmungseffekt: Ohne Tonfall interpretiert der Leser neutrale Formulierungen tendenziell negativ.',
            },
            {
              text: 'Das stimmt nicht – ein sachlicher Text wird genauso sachlich gelesen, wie er gemeint ist.',
              correct: false,
              explanation:
                'Genau das ist der Irrtum: Empfänger deuten neutrale Texte tendenziell negativer als beabsichtigt. Wer nur sachlich schreibt, klingt beim Leser schnell kühl oder verärgert.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'written-tone-q4',
          question: 'Was bedeutet „positiv formulieren" in der Business-Kommunikation?',
          options: [
            {
              text: 'Sagen, was geht und bis wann – statt was nicht geht: „Das Dokument liegt Ihnen Montag vor" statt „Vor Montag kann ich nicht liefern."',
              correct: true,
              explanation:
                'Genau: Die Information bleibt identisch, aber der Leser erhält eine Zusage statt einer Abfuhr. Das ist keine Schönfärberei – nur die lösungsorientierte Hälfte derselben Wahrheit.',
            },
            {
              text: 'Probleme und Verzögerungen freundlich verschweigen, damit keine schlechte Stimmung entsteht.',
              correct: false,
              explanation:
                'Positiv formulieren heißt nie, Fakten zu unterschlagen oder unhaltbare Zusagen zu machen – eine gebrochene Zusage kostet mehr Vertrauen als jede ehrlich kommunizierte Verzögerung.',
            },
            {
              text: 'Jede Mail mit Lob und Ausrufezeichen anreichern, damit sie optimistisch wirkt.',
              correct: false,
              explanation:
                'Aufgesetzter Enthusiasmus ist nicht gemeint. Es geht um die Blickrichtung der Aussage: die machbare Lösung mit konkretem Termin statt der Absage in den Vordergrund stellen.',
            },
          ],
        },
        {
          kind: 'scenario',
          id: 'written-tone-s1',
          situation:
            'Ein wichtiger Kunde fragt per Mail, ob ihr sein gewünschtes Zusatzfeature bis zum Monatsende liefern könnt. Du weißt: Bis Monatsende ist unrealistisch, Mitte nächsten Monats ist sicher machbar. Wie antwortest du?',
          choices: [
            {
              text: '„Gern liefern wir Ihnen das Feature vollständig getestet bis zum 15. des nächsten Monats. Wenn Ihnen einzelne Funktionen besonders eilen, priorisieren wir diese gern – dann erhalten Sie einen ersten Teil schon zum Monatsende. Was wäre Ihnen am wichtigsten?"',
              quality: 'best',
              feedback:
                'Sehr gut: positiv formuliert (was geht und bis wann), ein konkretes verbindliches Datum, plus ein lösungsorientiertes Angebot mit Rückfrage. Der Kunde liest eine Zusage, keine Absage – obwohl du seinen Wunschtermin nicht hältst.',
            },
            {
              text: '„Bis Monatsende ist das leider nicht möglich. Die Umsetzung kann frühestens im nächsten Monat erfolgen."',
              quality: 'ok',
              feedback:
                'Ehrlich, aber doppelt negativ formuliert und ohne konkretes Datum: Der Kunde liest zwei Absagen und weiß immer noch nicht, wann er liefern kann. „Frühestens im nächsten Monat" klingt zudem vager, als es sein müsste – das kostet Vertrauen.',
            },
            {
              text: '„Ja, das bekommen wir bis Monatsende hin!" – intern wird das Team es schon irgendwie schaffen, und notfalls verschiebt man eben kurzfristig.',
              quality: 'bad',
              feedback:
                'Die bequeme Zusage rächt sich: Eine gebrochene Zusage beschädigt das Vertrauen weit mehr als ein ehrlich kommunizierter späterer Termin. Positiv formulieren heißt nie, unhaltbare Versprechen zu machen.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'written-tone-f1',
          task: 'Übersetze diese Absage in positives, aktives und empfängerorientiertes Deutsch:\n\n„Ihrem Wunsch nach einer kurzfristigen Terminverschiebung kann leider nicht entsprochen werden, da eine Umplanung der bereits erfolgten Ressourcenallokation nicht mehr durchgeführt werden kann. Eine Bearbeitung ist erst im Folgemonat wieder möglich."',
          placeholder: 'Deine Umformulierung …',
          sampleSolution:
            '„Vielen Dank für Ihre Nachricht! Für diesen Monat sind unsere Techniker-Teams bereits fest verplant – den nächstmöglichen Termin kann ich Ihnen am 4. des kommenden Monats anbieten. Soll ich ihn direkt für Sie reservieren? Falls bei uns kurzfristig ein Termin frei wird, melde ich mich sofort bei Ihnen."',
          checklist: [
            'Ich habe gesagt, was geht (konkreter Termin), statt nur, was nicht geht.',
            'Ich habe aktiv formuliert: In meinen Sätzen handelt jemand („ich", „wir").',
            'Ich habe Substantivierungen und Amtsdeutsch („Ressourcenallokation", „erfolgen") entfernt.',
            'Ich habe dem Empfänger einen nächsten Schritt angeboten.',
            'Mein Text ist kürzer oder gleich lang wie das Original.',
          ],
        },
        {
          kind: 'scenario',
          id: 'written-tone-s2',
          situation:
            'Key-Userin Frau Roth schreibt dir um 10 Uhr: „Der Export funktioniert schon wieder nicht. So kann ich nicht arbeiten." Du kennst die Ursache: Der Fehler ist gefunden, die Korrektur wird morgen früh eingespielt. Im Jour fixe am Montag hattest du das bereits angekündigt. Wie antwortest du?',
          choices: [
            {
              text: '„Hallo Frau Roth, wie am Montag im Jour fixe mitgeteilt, ist der Fehler bekannt und für das Release morgen eingeplant. Bis dahin bitte ich um etwas Geduld. Den Status können Sie im Ticket DEV-512 jederzeit selbst nachsehen."',
              quality: 'bad',
              feedback:
                '„Wie mitgeteilt" sagt ihr: Sie hätten zuhören sollen. Damit behältst du recht und verlierst die Key-Userin. Die Ticketnummer ist Sprache aus deiner Werkstatt und hilft ihr nicht. Und „etwas Geduld" liest sich ohne Tonfall wie eine Zurechtweisung.',
            },
            {
              text: '„Hallo Frau Roth, ärgerlich, dass der Export Sie wieder aufhält. Wir haben die Ursache gefunden: Ab morgen, 8 Uhr, läuft er wieder. Welche Liste brauchen Sie heute noch? Die schicke ich Ihnen bis 12 Uhr direkt zu."',
              quality: 'best',
              feedback:
                'Du nimmst den Ärger in einem Halbsatz auf, sagst, wer handelt und bis wann, und bietest für heute einen Ausweg an. Die Information ist dieselbe wie in den anderen Antworten, aber Frau Roth liest eine Zusage und ein Angebot.',
            },
            {
              text: '„Sehr geehrte Frau Roth, der Fehler im Export ist bekannt und wird mit dem nächsten Release behoben, das voraussichtlich morgen eingespielt wird. Bis dahin steht die Funktion leider nicht zur Verfügung. Wir bitten um Ihr Verständnis."',
              quality: 'ok',
              feedback:
                'Sachlich richtig und höflich, aber im Passiv und mit „voraussichtlich" und „leider nicht": Niemand handelt, nichts ist zugesagt, und für heute bleibt Frau Roth ohne Hilfe. So schreibt eine Behörde, kein Projektpartner.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'written-tone-f2',
          task: 'Transfer auf deinen Alltag: Suche in deinen gesendeten Mails oder Chats der letzten zwei Wochen eine Nachricht, in der du etwas abgelehnt, verschoben oder eine schlechte Nachricht überbracht hast – oder nimm eine, die in den nächsten Tagen ansteht. Schreibe die kritischen Sätze wörtlich auf, überlege, wie sie beim Empfänger ankommen können, und formuliere sie neu: positiv, aktiv, kurz und aus Sicht des Empfängers.',
          placeholder:
            'So stand es da (oder so hätte ich es geschrieben): „…"\nSo kann es ankommen: …\nNeu: „…"',
          sampleSolution:
            'Für deine eigene Nachricht gibt es keine einzig richtige Lösung. So kann eine vollständige Überarbeitung aussehen:\n\nSo stand es da: „Eine Teilnahme am Abnahmetest ist mir am Donnerstag leider nicht möglich, da ich anderweitig eingeplant bin. Die Durchführung müsste ggf. verschoben werden."\nSo kann es ankommen: Der Test ist ihm nicht wichtig, und um den neuen Termin soll ich mich kümmern.\nNeu: „Am Donnerstag bin ich beim Go-live eines anderen Kunden gebunden. Den Abnahmetest kann ich am Freitag ab 9 Uhr oder am Montag ganztägig begleiten. Welcher Tag passt Ihren Key-Usern besser? Wenn es beim Donnerstag bleiben muss, übernimmt meine Kollegin Frau Aydin – sie kennt die Testfälle."',
          checklist: [
            'Ich habe eine echte eigene Nachricht genommen, kein erfundenes Beispiel.',
            'Meine neue Fassung sagt, was geht und bis wann – ohne etwas zu verschweigen oder zu versprechen, was ich nicht halten kann.',
            'In meinen Sätzen handelt jemand („ich", „wir"); Passiv und Substantivierungen sind raus.',
            'Der Empfänger versteht den Text ohne mein Vorwissen und ohne interne Abkürzungen.',
            'Ich habe einen nächsten Schritt oder eine Auswahl angeboten.',
          ],
        },
      ],
    },
    {
      id: 'written-chat',
      title: 'Chat & Messenger-Etikette',
      theory: [
        {
          kind: 'text',
          heading: 'Ein Nachmittag im Kundenkanal',
          body: 'Dienstag, 14:10 Uhr. Für den nächsten Sprint brauchst du die Freigabe der Feldliste von Frau Hartmann, Key-Userin im Einkauf des Kunden. Im gemeinsamen Teams-Kanal schreibst du: „Hallo Frau Hartmann, haben Sie kurz Zeit?" Sie sitzt im Workshop und antwortet um 15:30: „Ja, worum geht es?" Da bist du im Daily eines anderen Projekts. Um 16:45 schickst du die eigentliche Frage, Frau Hartmann ist schon weg. Am nächsten Morgen schreibt sie „Passt so, danke!" – unter eine andere Nachricht. Drei Wochen später fragt der Projektleiter im Sprint-Review, wer die Feldliste freigegeben hat. Niemand findet die Stelle.\n\nDu hast den Chat benutzt wie ein Telefon, bei dem sofort jemand abnimmt, und wie ein Archiv, in dem Entscheidungen sicher liegen. Er ist keins von beiden. Chat ist schnell, informell und flüchtig, und genau dafür ist er stark. Diese Lektion zeigt dir, wie eine Nachricht aussieht, die beim ersten Lesen beantwortet werden kann, wie du Erreichbarkeit respektierst und wann ein anderer Kanal der bessere ist.',
        },
        {
          kind: 'text',
          heading: 'Was Chat kann und was nicht',
          body: 'Slack, Microsoft Teams und ähnliche Werkzeuge haben die Bürokommunikation beschleunigt – und neue Reibungspunkte geschaffen: ständige Unterbrechungen, der Druck sofortiger Antworten, wichtige Entscheidungen, die in endlosen Threads versickern. Ein Thread ist der Antwortstrang unter einer Nachricht, in dem die Diskussion zu genau diesem Thema bleibt.\n\nDer Schlüssel ist ein Wort: asynchron. Senden und Antworten sind zeitlich entkoppelt. Du schreibst, wann es dir passt, der andere antwortet, wann es ihm passt. Daraus folgen fast alle Regeln dieser Lektion: Die Nachricht muss ohne Rückfrage verständlich sein, niemand schuldet eine Antwort in Minuten, und was dringend, heikel oder verbindlich ist, gehört in einen anderen Kanal.',
        },
        {
          kind: 'text',
          heading: 'Chat, Mail oder Anruf? Die Kanalwahl',
          body: 'Die wichtigste Etikette-Frage ist die Kanalwahl selbst. Chat eignet sich für schnelle Fragen mit kurzen Antworten, informelle Abstimmungen und Statusupdates im Team. E-Mail ist der Kanal für alles, was dokumentiert, formal oder an Externe gerichtet ist: Vereinbarungen, Freigaben, Entscheidungen mit mehreren Beteiligten, alles mit Anhängen, die wiedergefunden werden müssen. Der Anruf oder das kurze Gespräch gewinnt, wenn es dringend, emotional oder komplex ist: Was im Chat mehr als drei Hin-und-her-Nachrichten braucht, ist in fünf Minuten Gespräch meist schneller geklärt.\n\nEine Regel gilt unabhängig davon: Konflikte und Kritik haben im Chat nichts verloren. Ohne Tonfall eskalieren Missverständnisse in Minuten, und geschriebene Spitzen bleiben für immer lesbar – auch für Leute, die später den Screenshot sehen. Sobald ein Chat emotional wird, ist der beste Schritt: „Lass uns kurz telefonieren."',
        },
        {
          kind: 'matrix',
          title: 'Welcher Kanal passt?',
          xAxis: { label: 'Dringlichkeit', low: 'kann warten', high: 'eilt' },
          yAxis: { label: 'Muss festgehalten werden', low: 'nein', high: 'ja' },
          cells: {
            topLeft: { label: 'E-Mail', text: 'Freigaben, Vereinbarungen, alles an Externe.' },
            topRight: {
              label: 'Anruf, dann Mail',
              text: 'Sofort klären, das Ergebnis schriftlich festhalten.',
            },
            bottomLeft: {
              label: 'Chat',
              text: 'Schnelle Sachfragen, Abstimmungen, Status im Team.',
              highlight: true,
            },
            bottomRight: { label: 'Anruf', text: 'Blocker, die sofort gelöst werden müssen.' },
          },
          caption:
            'Kritik, Konflikte und heikle Themen gehören unabhängig von beiden Achsen ins Gespräch.',
        },
        {
          kind: 'table',
          headers: ['Situation', 'Bester Kanal', 'Warum'],
          rows: [
            [
              'Schnelle Sachfrage („Wo liegt das Template?")',
              'Chat',
              'Kurz, informell, asynchron beantwortbar',
            ],
            ['Freigabe, Vereinbarung, Externe', 'E-Mail', 'Dokumentiert, wiederauffindbar, formal'],
            [
              'Dringender Blocker, komplexe Abstimmung',
              'Anruf / Gespräch',
              'Sofortige Rückfragen, schneller als 10 Chat-Nachrichten',
            ],
            [
              'Kritik, Konflikt, heikle Themen',
              'Gespräch (nie Chat)',
              'Tonfall nötig, Eskalationsgefahr in Schriftform',
            ],
            [
              'Info an viele ohne Antwortbedarf',
              'Kanal-Post oder Mail',
              'Kein Antwortdruck, bleibt nachlesbar',
            ],
          ],
        },
        {
          kind: 'text',
          heading: 'Chat-Grundregeln, die Zeit sparen',
          body: 'Regel eins: kein „Hallo" ohne Inhalt. Wer nur „Hi, hast du kurz Zeit?" schickt und auf Antwort wartet, erzwingt einen zweiten Kommunikationsschritt und lässt das Gegenüber rätseln. Besser die ganze Frage in die erste Nachricht: „Hi Lena! Weißt du, wer die Zugänge fürs CRM freischaltet? Ich brauche einen für unseren neuen Werkstudenten." Das Gegenüber kann antworten, wann es passt – genau das ist die Stärke von asynchroner Kommunikation.\n\nRegel zwei: Threads nutzen und Kontext geben. Antworten gehören in den Thread zur Ursprungsnachricht, nicht als neue Nachricht in den Kanal – sonst zerfasert jede Diskussion. Regel drei: Erreichbarkeit respektieren. Der Status („Fokuszeit", „im Termin", abwesend) ist eine Information, kein Dekor. Niemand schuldet eine Antwort in Minuten – wer echte Dringlichkeit hat, ruft an. Und außerhalb der Arbeitszeiten gilt: Nachrichten planen oder ohne Antworterwartung senden („Keine Eile – bis morgen reicht völlig").\n\nIm gemeinsamen Kanal mit dem Kunden kommt dazu: Sie, ganze Sätze, keine internen Abkürzungen. Ein knappes „ok" wirkt unter Kollegen locker und beim Kunden schnell unwirsch.',
        },
        {
          kind: 'flow',
          title: 'Eine Chat-Nachricht, die ohne Rückfrage beantwortet werden kann',
          steps: [
            {
              label: 'Gruß',
              text: 'In derselben Nachricht, nicht als eigene.',
            },
            {
              label: 'Anliegen',
              text: 'Was du brauchst, in einem Satz.',
            },
            {
              label: 'Kontext',
              text: 'Wofür du es brauchst, mit Link oder Fundstelle.',
            },
            {
              label: 'Frage und Frist',
              text: 'Konkret gefragt, mit ehrlicher Dringlichkeit.',
            },
          ],
          caption:
            'Fehlt ein Teil, muss der andere nachfragen, und aus einer Nachricht werden drei.',
        },
        {
          kind: 'example',
          title: 'Im Kundenkanal: die Frage an Frau Hartmann',
          bad: '14:10 „Hallo Frau Hartmann, haben Sie kurz Zeit?"\n15:30 Frau Hartmann: „Ja, worum geht es?"\n16:45 „Es geht um die Feldliste. Passt die so?"',
          good: '„Hallo Frau Hartmann,\nfür den nächsten Sprint brauche ich Ihre Freigabe der Feldliste zur Bestellmaske: [Link]\nNeu sind nur die Felder Kostenstelle und Lieferadresse.\nSchaffen Sie das bis Donnerstag, 12 Uhr? Wenn es am Telefon schneller geht, rufen Sie mich gern an."',
          note: 'Die erste Fassung kostet Frau Hartmann einen Zwischenschritt und dich zweieinhalb Stunden. Die zweite enthält alles, was sie zum Antworten braucht: Anlass, Link, was sich geändert hat, Frist. Sie kann zwischen zwei Workshop-Blöcken entscheiden.',
        },
        {
          kind: 'example',
          title: 'Bitte an eine Kollegin im Teams-Chat',
          bad: '15:02 „Hallo"\n15:02 „bist du da?"\n15:04 „???"\n15:11 „ok dann nicht"\n15:40 „sag mal, bekommst du eigentlich mit, dass hier alle auf dich warten?!"',
          good: '„Hi Dana! Im Angebot für Novak fehlt noch deine Preiskalkulation (Zeile 12–18 im Sheet, Link anbei). Schaffst du das bis morgen 12 Uhr? Keine Eile heute Abend – morgen früh reicht völlig."',
          note: 'Die Kette zeigt drei Fehler auf einmal: Hallo ohne Inhalt, Drängeln nach Minuten und am Ende ein Vorwurf im Chat. Die bessere nennt Anliegen, Fundstelle und Frist.',
        },
        {
          kind: 'text',
          heading: 'Woran du schlechte Chat-Gewohnheiten erkennst',
          body: 'Niemand hält sich für den Kollegen, der „???" schreibt. Prüf deine letzten Nachrichten auf diese Signale:',
        },
        {
          kind: 'table',
          headers: ['Gewohnheit', 'Daran erkennst du sie', 'Gegenmittel'],
          rows: [
            [
              'Hallo ohne Inhalt',
              'Deine erste Nachricht ist „Hi, hast du kurz Zeit?", und du wartest, bevor du fragst.',
              'Gruß, Anliegen, Kontext und Frist in eine Nachricht.',
            ],
            [
              'Drängeln',
              'Du schreibst „???" oder „bist du da?", wenn nach zehn Minuten nichts kommt.',
              'Die Dringlichkeit in die erste Nachricht schreiben. Wenn es wirklich eilt: anrufen.',
            ],
            [
              'Neue Nachricht statt Thread',
              'Im Kanal laufen drei Themen durcheinander, Antworten stehen unter der falschen Frage.',
              'Im Thread der Ursprungsnachricht antworten, ein Thema pro Thread.',
            ],
            [
              'Entscheidung im Chat liegen lassen',
              'Ein „passt so" im Chat ist die einzige Spur einer Freigabe.',
              'Das Ergebnis im Thread zusammenfassen und per Mail oder im Ticket festhalten.',
            ],
            [
              'Diskutieren statt anrufen',
              'Mehr als drei Hin-und-her-Nachrichten, die Sätze werden länger und spitzer.',
              'Einen Anruf vorschlagen und danach das Ergebnis in den Thread schreiben.',
            ],
            [
              'Abendnachricht mit Erwartung',
              'Du schreibst um 22 Uhr und schaust nach, ob die Nachricht schon gelesen wurde.',
              'Die Nachricht planen oder dazuschreiben, dass morgen reicht.',
            ],
          ],
        },
        {
          kind: 'example',
          title: 'Ende eines langen Threads: die Entscheidung festhalten',
          bad: 'Tarek: „dann nehmen wir variante b?"\nFrau Hartmann: „Ja, passt."\nDu: „Super, danke!"',
          good: '„Kurze Zusammenfassung für alle:\nEntschieden: Bestellungen ab 5.000 € gibt die Abteilungsleitung frei (Variante B).\nOffen: Vertretung bei Urlaub, kläre ich bis Freitag mit Herrn Wendt.\nIch halte das heute noch per Mail an alle Beteiligten fest."',
          note: 'Im ersten Verlauf ist die Entscheidung gefallen, aber in drei Wochen weiß niemand mehr, welche. Die Zusammenfassung macht sie im Thread auffindbar, und die Mail macht sie gegenüber dem Kunden verbindlich.',
        },
        {
          kind: 'example',
          title: 'Der Ton kippt: vom Chat ins Telefonat',
          bad: 'Max: „Wieso ist das Datenmodell schon wieder geändert?"\nDu: „Weil sich die Anforderung geändert hat. Steht im Ticket."\nMax: „Toll. Und wer passt jetzt meine Microflows an?"\nDu: „Hättest du ins Ticket geschaut, wüsstest du es."',
          good: 'Max: „Wieso ist das Datenmodell schon wieder geändert?"\nDu: „Das betrifft deine Microflows, ich verstehe den Ärger. Lass uns kurz telefonieren, dann schauen wir zusammen, was du anpassen musst. Passt dir 14 Uhr?"',
          note: 'Ab der dritten Nachricht geht es nicht mehr um die Sache, und jede geschriebene Spitze bleibt stehen. Der Anruf holt den Tonfall zurück und klärt in fünf Minuten, wofür der Chat zwanzig Nachrichten gebraucht hätte.',
        },
        {
          kind: 'example',
          title: 'Nach Feierabend: eine Bitte an einen Kollegen',
          bad: '22:47 „Kannst du dir noch meinen Branch anschauen? Morgen früh ist Demo."',
          good: 'Geplant für 8:00 Uhr:\n„Guten Morgen Ilyas, kannst du dir vor der Demo um 11 meinen Branch zur Rabattberechnung anschauen? Es geht nur um einen Microflow, etwa zehn Minuten. Falls es nicht passt, sag kurz Bescheid, dann frage ich Lea."',
          note: 'Die Abendnachricht erzeugt Druck zu einer Zeit, in der niemand handeln kann. Für den Morgen geplant enthält sie alles: was, wie lange, bis wann und einen Ausweg.',
        },
        {
          kind: 'text',
          heading: 'Im Moment: bevor du auf Senden drückst',
          body: '1. Kanal prüfen: Schnell und unkritisch ist Chat. Muss es festgehalten werden, Mail. Eilt es oder ist es heikel, Anruf.\n2. Alles in eine Nachricht: Gruß, Anliegen, Kontext oder Link, konkrete Frage, Frist.\n3. Dringlichkeit ehrlich angeben: „bis 11 Uhr, sonst reiße ich die Deadline" oder „keine Eile".\n4. Den richtigen Ort wählen: Thread statt neuer Nachricht, Direktnachricht statt Kanal, wenn es nur eine Person betrifft.\n5. Einmal lesen, als würdest du es sagen. Klingt es schroff, umformulieren oder anrufen.\n6. Ist etwas entschieden, es zusammenfassen und festhalten.',
        },
        {
          kind: 'phrases',
          title: 'Sätze zum Mitnehmen',
          items: [
            {
              situation: 'Du brauchst etwas und willst keinen Druck machen',
              phrase: 'Keine Eile – morgen bis 10 Uhr reicht völlig.',
            },
            {
              situation: 'Du störst jemanden in der Fokuszeit',
              phrase:
                'Sorry für die Störung in der Fokuszeit – ich bin geblockt und brauche nur eine kurze Info.',
            },
            {
              situation: 'Ein Chat wird gereizt',
              phrase: 'Ich glaube, wir schreiben aneinander vorbei. Lass uns kurz telefonieren.',
            },
            {
              situation: 'Ein langer Thread hat ein Ergebnis',
              phrase: 'Kurze Zusammenfassung für alle: Entschieden ist …, offen ist noch …',
            },
            {
              situation: 'Eine Vereinbarung mit dem Kunden steht nur im Chat',
              phrase: 'Ich halte das gleich noch per Mail fest, damit wir es später wiederfinden.',
            },
            {
              situation: 'Die Frage ist für den Chat zu komplex geworden',
              phrase: 'Das wird mir im Chat zu lang. Haben Sie heute zehn Minuten für einen Anruf?',
            },
          ],
        },
        {
          kind: 'keypoints',
          title: 'Das Wichtigste in Kürze',
          points: [
            'Kein „Hallo" ohne Inhalt: Frage komplett in die erste Nachricht – das macht Chat asynchron nutzbar.',
            'Threads nutzen, Kontext mitliefern, Status des Gegenübers respektieren.',
            'Chat ist asynchron: Niemand schuldet Antworten in Minuten. Echte Dringlichkeit = Anruf.',
            'Kanalwahl: Chat für Schnelles, Mail für Dokumentiertes und Externes, Anruf für Dringendes, Emotionales, Komplexes.',
            'Konflikte nie im Chat austragen – beim ersten Anzeichen von Spannung: „Lass uns telefonieren."',
            'Chat ist kein Archiv: Entscheidungen im Thread zusammenfassen und per Mail festhalten.',
          ],
        },
      ],
      exercises: [
        {
          kind: 'quiz',
          id: 'written-chat-q1',
          question: 'Warum gilt „kein ‚Hallo‛ ohne Inhalt" als wichtigste Chat-Regel?',
          options: [
            {
              text: 'Eine Nachricht nur mit „Hi, hast du kurz Zeit?" erzwingt Rückfragen und Wartezeit – steht die ganze Frage in der ersten Nachricht, kann das Gegenüber antworten, wann es passt.',
              correct: true,
              explanation:
                'Genau: Chat ist asynchron am stärksten. Die vollständige Frage respektiert die Zeit des anderen und beschleunigt die Antwort – oft um Stunden.',
            },
            {
              text: 'Begrüßungen sind im Berufsleben generell unhöflich und sollten weggelassen werden.',
              correct: false,
              explanation:
                'Ein „Hi Lena!" ist völlig in Ordnung – nur eben zusammen mit dem Anliegen in derselben Nachricht, nicht als einzelne Nachricht, die auf Antwort wartet.',
            },
            {
              text: 'Kurze Nachrichten verstopfen den Server und verlangsamen den Chat für alle.',
              correct: false,
              explanation:
                'Technisch ist das irrelevant. Es geht um Kommunikation: Das inhaltsleere „Hallo" blockiert den Empfänger, weil er nachfragen muss, bevor er helfen kann.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'written-chat-q2',
          question:
            'In einem Chat-Austausch mit einem Kollegen merkst du, dass der Ton gereizt wird und ihr euch missversteht. Was ist der beste nächste Schritt?',
          options: [
            {
              text: 'Den Kanal wechseln: „Lass uns kurz telefonieren" – heikle und emotionale Themen brauchen Tonfall und direkte Rückfragen.',
              correct: true,
              explanation:
                'Richtig: Ohne Tonfall schaukeln sich Missverständnisse im Chat schnell hoch, und geschriebene Spitzen bleiben dauerhaft lesbar. Fünf Minuten Telefonat klären, was zwanzig Nachrichten eskalieren lassen.',
            },
            {
              text: 'Die eigene Position noch einmal ausführlicher und mit mehr Argumenten in den Chat schreiben.',
              correct: false,
              explanation:
                'Mehr Text löst kein Tonfall-Problem: Auch die ausführliche Version wird im gereizten Zustand negativ gelesen. Der Kanal ist das Problem, nicht die Argumentlänge.',
            },
            {
              text: 'Die Nachrichten des Kollegen per Screenshot an den Teamlead schicken, damit der die Lage einschätzen kann.',
              correct: false,
              explanation:
                'Das ist eine verdeckte Eskalation, die das Vertrauen dauerhaft beschädigt, sobald sie herauskommt – und sie kommt fast immer heraus. Erst das direkte Gespräch suchen.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'written-chat-q3',
          question:
            'Ihr habt im Teams-Chat eine Freigabe mit einem externen Dienstleister grob abgestimmt. Was ist jetzt der richtige Umgang mit dem Kanal?',
          options: [
            {
              text: 'Die Vereinbarung per E-Mail festhalten: Freigaben, Vereinbarungen und Kommunikation mit Externen gehören in den dokumentierten, wiederauffindbaren Kanal.',
              correct: true,
              explanation:
                'Richtig: Chat ist schnell, aber flüchtig – Vereinbarungen versinken in Threads und sind später kaum belegbar. Die Mail mit dem festgehaltenen Ergebnis macht die Absprache verbindlich und auffindbar.',
            },
            {
              text: 'Nichts weiter tun – der Chatverlauf ist ja gespeichert und kann notfalls durchsucht werden.',
              correct: false,
              explanation:
                'Theoretisch ja, praktisch nein: Entscheidendes steht zwischen Smalltalk und Emojis verstreut, Beteiligte verlassen Kanäle, und gegenüber Externen fehlt die formale Verbindlichkeit einer Mail.',
            },
            {
              text: 'Die Freigabe zusätzlich in drei weiteren Chat-Kanälen posten, damit sie niemand übersieht.',
              correct: false,
              explanation:
                'Mehr Kanäle heißt mehr Streuung, nicht mehr Verbindlichkeit. Die Regel lautet Kanalwechsel: Dokumentationswürdiges wandert vom Chat in die E-Mail (oder das Ablagesystem), nicht in weitere Chats.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'written-chat-q4',
          question: 'Was bedeutet es praktisch, dass Chat ein asynchroner Kanal ist?',
          options: [
            {
              text: 'Niemand schuldet eine Antwort in Minuten: Der Status des Gegenübers wird respektiert, und wer echte Dringlichkeit hat, ruft an statt zu drängeln.',
              correct: true,
              explanation:
                'Genau: Die Stärke von Chat ist, dass der Empfänger antwortet, wann es passt. Wer Sofort-Antworten erwartet („???"), missbraucht den Kanal – für Dringendes ist der Anruf da.',
            },
            {
              text: 'Nachrichten dürfen jederzeit gesendet werden, und der Empfänger muss sie auch abends und am Wochenende zeitnah beantworten.',
              correct: false,
              explanation:
                'Asynchron heißt das Gegenteil: Senden ist jederzeit okay – aber ohne Antwort-Erwartung. Außerhalb der Arbeitszeit gehört die Nachricht geplant oder mit dem Zusatz „Keine Eile – bis morgen reicht".',
            },
            {
              text: 'Chat eignet sich nicht für wichtige Themen, weil die Antwort zu lange dauern kann.',
              correct: false,
              explanation:
                'Auch wichtige Sachfragen funktionieren im Chat gut – solange sie nicht dringend, emotional oder dokumentationspflichtig sind. Die Kanalwahl hängt am Inhaltstyp, nicht an der Wichtigkeit allein.',
            },
          ],
        },
        {
          kind: 'scenario',
          id: 'written-chat-s1',
          situation:
            'Es ist 9:30 Uhr, du hängst an einem Blocker: Ohne eine Info von Kollegin Carla kommst du nicht weiter, und dein Teil muss bis 12 Uhr fertig sein. Carlas Teams-Status steht auf „Fokuszeit – bitte nur Dringendes". Was tust du?',
          choices: [
            {
              text: 'Eine vollständige Chat-Nachricht mit Kontext und Frist schicken: „Hi Carla, sorry für die Störung in der Fokuszeit – ich bin geblockt: Welchen API-Key nutzt das Staging-System? Brauche die Info bis 11 Uhr, sonst reiße ich die 12-Uhr-Deadline. Danke dir!"',
              quality: 'best',
              feedback:
                'Sehr gut: Du respektierst den Status, machst die Dringlichkeit transparent und lieferst alles in einer Nachricht – Carla kann in 30 Sekunden antworten, ohne aus dem Fokus gerissen zu werden. Genau dafür ist die Ausnahme „nur Dringendes" da. Kommt bis 10:30 nichts, ist der Anruf der legitime nächste Schritt.',
            },
            {
              text: 'Carla sofort anrufen – dein Blocker ist schließlich dringend, und der Status wird schon nicht so gemeint sein.',
              quality: 'ok',
              feedback:
                'Bei echter Dringlichkeit ist der Anruf grundsätzlich legitim – aber als erster Schritt um 9:30 bei einer 12-Uhr-Deadline übergehst du ihre Fokuszeit unnötig: Eine präzise Chat-Nachricht hätte ihr die Chance gegeben, selbst zu entscheiden. Der Anruf ist die Eskalationsstufe, wenn der Chat unbeantwortet bleibt.',
            },
            {
              text: 'Nichts sagen und warten, bis die Fokuszeit vorbei ist – ihren Status zu stören wäre unhöflich. Wenn es um 12 Uhr nicht fertig ist, lag es ja an Carla.',
              quality: 'bad',
              feedback:
                'Falsch verstandene Höflichkeit: Der Status sagt „nur Dringendes" – und einen Deadline-Blocker DARFST du melden. Schweigen gefährdet die Deadline, und die Schuld hinterher Carla zu geben ist unfair: Sie wusste ja nichts von deinem Blocker.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'written-chat-f1',
          task: 'Diese Chat-Nachricht an einen Kollegen ist unbrauchbar: „Hey, wegen der Sache von neulich, da müsste man nochmal ran, kannst du da mal schauen?" Schreibe sie so um, dass der Kollege ohne Rückfrage antworten kann – mit Kontext, konkreter Bitte und Zeitangabe.',
          placeholder: 'Deine Chat-Nachricht …',
          sampleSolution:
            '„Hi Tom! Es geht um den Export-Bug aus dem Sprint-Review letzte Woche (Ticket KP-342): Der CSV-Export schneidet weiterhin Umlaute ab. Kannst du bis Donnerstag draufschauen und im Ticket kurz einschätzen, ob wir das im laufenden Sprint fixen können? Kein Drama, falls nicht – dann plane ich es für den nächsten ein. Danke dir!"',
          checklist: [
            'Ich habe den Kontext benannt (worum geht es, woher kommt das Thema, ggf. Ticket/Link).',
            'Meine Bitte ist konkret: was genau getan oder beantwortet werden soll.',
            'Ich habe eine Zeitangabe gemacht und gesagt, wie dringend es wirklich ist.',
            'Die Nachricht ist vollständig – der Kollege kann ohne Rückfrage antworten.',
          ],
        },
        {
          kind: 'scenario',
          id: 'written-chat-s2',
          situation:
            'Dienstag, 18:20 Uhr. Herr Wendt, Projektleiter beim Kunden, schreibt in den gemeinsamen Teams-Kanal: „Können wir den Excel-Export noch in den Sprint nehmen? Wäre für die Präsentation am Freitag super wichtig." Der Sprint ist voll, den Aufwand für den Export kennst du noch nicht.',
          choices: [
            {
              text: 'Im Thread antworten: „Ich prüfe das morgen früh und rufe Sie bis 10 Uhr an. Die Entscheidung halte ich dann per Mail fest."',
              quality: 'best',
              feedback:
                'Herr Wendt weiß nach einer Minute, wann er eine Antwort bekommt. Die Umfangsfrage klärst du am Telefon, wo Rückfragen schnell gehen, und die Entscheidung landet in der Mail, wo sie später auffindbar ist. Du antwortest abends, ohne abends zu arbeiten.',
            },
            {
              text: 'Noch heute Abend den Aufwand grob schätzen und im Thread drei Optionen mit Vor- und Nachteilen zur Auswahl auflisten.',
              quality: 'ok',
              feedback:
                'Du nimmst die Frage ernst, aber eine Umfangsentscheidung mit drei Optionen ist für den Chat zu komplex, und eine Schätzung am Abend ohne Team ist wackelig. Das Ergebnis stünde außerdem in einem Thread statt in einer Mail.',
            },
            {
              text: 'Sofort zusagen: „Klar, nehmen wir mit rein, das kriegen wir bis Freitag hin." Den Rest klärst du morgen mit dem Team.',
              quality: 'bad',
              feedback:
                'Eine Zusage im Chat, ohne Schätzung und ohne Rücksprache mit dem Team: schnell geschrieben, schwer zurückzunehmen. Fehlt der Export am Freitag, steht dein „Klar" für alle lesbar im Kanal.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'written-chat-f2',
          task: 'Transfer auf deinen Alltag: Öffne deinen Teams- oder Slack-Verlauf der letzten Woche. Such dir eine eigene Nachricht, die eine Rückfrage, Wartezeit oder ein Missverständnis ausgelöst hat, und eine Unterhaltung, die in einem anderen Kanal besser aufgehoben gewesen wäre. Schreib die Nachricht so um, dass sie ohne Rückfrage beantwortet werden kann, und begründe, welcher Kanal für die Unterhaltung gepasst hätte.',
          placeholder:
            'Meine Nachricht damals: „…"\nWas daraus wurde: …\nMeine neue Fassung: „…"\nUnterhaltung im falschen Kanal: …\nBesserer Kanal und warum: …\nMeine Regel für die nächsten Tage: …',
          sampleSolution:
            'Für deinen eigenen Verlauf gibt es keine einzig richtige Lösung. So kann eine vollständige Auswertung aussehen:\n\nMeine Nachricht damals: „Hi Svenja, hast du kurz Zeit?"\nWas daraus wurde: Svenja hat nach einer Stunde „Klar, was gibt\'s?" geschrieben, da war ich im Workshop. Die eigentliche Frage hat sie erst am Nachmittag bekommen.\nMeine neue Fassung: „Hi Svenja, weißt du, mit welchem Benutzer der Testlauf der Lager-Schnittstelle läuft? Ich will morgen im Daily den Fehler vom Montag nachstellen. Bis morgen 9 Uhr reicht."\nUnterhaltung im falschen Kanal: Mit dem Key-User des Kunden haben wir im Chat in 14 Nachrichten über die Pflichtfelder der Bestellmaske diskutiert. Am Ende stand nur „ok, so machen wir es".\nBesserer Kanal und warum: Ein Anruf von zehn Minuten, weil es eine Abstimmung mit vielen Rückfragen war. Danach eine Mail mit den Pflichtfeldern, weil es eine Vereinbarung mit dem Kunden ist.\nMeine Regel für die nächsten Tage: Nach drei Hin-und-her-Nachrichten schlage ich einen Anruf vor.',
          checklist: [
            'Ich habe eine echte eigene Nachricht wörtlich aufgeschrieben.',
            'Meine neue Fassung enthält Anliegen, Kontext und eine Zeitangabe in einer Nachricht.',
            'Ich habe für die zweite Unterhaltung den passenden Kanal gewählt und begründet.',
            'Vereinbarungen mit Kunden oder Externen halte ich schriftlich außerhalb des Chats fest.',
            'Ich habe eine konkrete Regel formuliert, die ich ab morgen anwende.',
          ],
        },
      ],
    },
  ],
}
