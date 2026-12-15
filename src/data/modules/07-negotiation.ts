import type { Module } from '@/types/content'

export const negotiation: Module = {
  id: 'negotiation',
  title: 'Verhandeln & Überzeugen',
  description:
    'Sachgerecht verhandeln statt feilschen: das Harvard-Konzept, BATNA und Verhandlungsmacht, Anker und ZOPA – plus souveräne Einwandbehandlung und Nutzenargumentation.',
  category: 'communication',
  lessons: [
    {
      id: 'negotiation-harvard',
      title: 'Das Harvard-Konzept',
      theory: [
        {
          kind: 'text',
          heading: 'Der Go-live-Termin im Jour fixe',
          body: 'Jour fixe mit dem Kunden. Projektleiter Herr Brandt sagt: „Das Genehmigungsmodul geht am 1. März live. Daran gibt es nichts zu rütteln." Du antwortest: „Realistisch ist der 15. April." Zwanzig Minuten lang wiederholt jeder sein Datum. Am Ende einigt ihr euch auf den 20. März – einen Termin, den dein Team nicht halten kann und der Herrn Brandt nichts nützt.\n\nEine Frage hat gefehlt: wofür er den 1. März braucht. An diesem Tag tritt beim Kunden eine neue Einkaufsrichtlinie in Kraft, und dafür hätte ein Teil des Moduls gereicht. Ihr habt um ein Datum gefeilscht, statt das Problem zu lösen. Das Harvard-Konzept zeigt, wie aus einem solchen Tauziehen eine gemeinsame Lösungssuche wird.',
        },
        {
          kind: 'text',
          heading: 'Hart, weich – oder sachgerecht',
          body: 'Verhandelt wird ständig, mit Kunden und intern: über Termine, Budgets, Zuständigkeiten, Gehalt. Die meisten Menschen kennen dabei nur zwei Stile: hart (auf Positionen beharren, Druck machen) oder weich (nachgeben, um die Beziehung zu schonen). Beide haben einen hohen Preis: Der harte Stil beschädigt Beziehungen, der weiche führt zu schlechten Ergebnissen und wachsendem Frust.\n\nDas Harvard-Konzept von Roger Fisher und William Ury, 1981 im Buch „Getting to Yes" beschrieben, bietet einen dritten Weg: sachgerecht verhandeln. Hart in der Sache, weich zu den Menschen. Es ruht auf vier Prinzipien.',
        },
        {
          kind: 'table',
          headers: ['Prinzip', 'Kernfrage', 'Typische Formulierung'],
          rows: [
            [
              'Menschen und Probleme trennen',
              'Wie bleibe ich hart in der Sache, aber weich zur Person?',
              '„Ich schätze dich als Kollegin – und genau deshalb lass uns das Sachproblem knacken."',
            ],
            [
              'Interessen statt Positionen',
              'Was steckt hinter der Forderung?',
              '„Wofür brauchst du das genau? Was ist dir daran wichtig?"',
            ],
            [
              'Optionen entwickeln',
              'Welche Lösungen jenseits der einen Stellschraube gibt es?',
              '„Lass uns erst mal sammeln, ohne zu bewerten – was wäre alles denkbar?"',
            ],
            [
              'Objektive Kriterien',
              'An welchem fairen Maßstab messen wir das Ergebnis?',
              '„Welcher Vergleichswert wäre für uns beide akzeptabel?"',
            ],
          ],
        },
        {
          kind: 'text',
          heading: 'Prinzip 1: Menschen und Probleme trennen',
          body: 'In Verhandlungen vermischen sich Sachfragen schnell mit Beziehungsfragen: Eine harte Forderung wird als persönlicher Angriff gehört, ein Zugeständnis als Freundschaftsdienst erwartet. Das Harvard-Konzept trennt beides konsequent. In der Sache darfst du hartnäckig sein, der Person gegenüber bleibst du respektvoll: „Ich schätze unsere Zusammenarbeit sehr – und genau deshalb will ich, dass wir bei den Konditionen eine Lösung finden, die wirklich trägt."\n\nDas gilt in beide Richtungen: Wertschätzung ist kein Zugeständnis, und eine klare Forderung ist kein Angriff. Wenn der Kunde deine Schätzung zerpflückt, kritisiert er eine Zahl, nicht dich.',
        },
        {
          kind: 'example',
          title: 'E-Mail des Kunden: „40 Tage für ein paar Masken? Das ist nicht Ihr Ernst."',
          bad: '„Die Schätzung ist sorgfältig kalkuliert. Wenn Sie unserer Arbeit nicht vertrauen, sollten wir grundsätzlich über die Zusammenarbeit sprechen."',
          good: '„Ich verstehe, dass die 40 Tage Sie überraschen – in der Demo sahen die Masken nach wenig Arbeit aus. Im Anhang finden Sie die Schätzung, aufgeschlüsselt nach Masken, Schnittstelle und Test. Gehen wir sie am Donnerstag zusammen durch? Wo Sie den Umfang anders sehen, passen wir ihn an."',
          note: 'Die erste Antwort macht aus einer Zahl eine Vertrauensfrage. Die zweite bleibt freundlich zum Kunden und fest in der Sache: Die 40 Tage werden weder verteidigt noch gekürzt, sondern überprüfbar gemacht.',
        },
        {
          kind: 'text',
          heading: 'Prinzip 2: Interessen statt Positionen',
          body: 'Die Position ist das, was jemand fordert („Ich brauche das Feature bis Ende März"). Das Interesse ist das Warum dahinter („Ich habe dem Kunden eine Demo auf der Messe zugesagt"). Positionen kollidieren oft frontal, Interessen dagegen sind meist vereinbar: Vielleicht reicht für die Messe-Demo ein klickbarer Prototyp statt des fertigen Features. Die wichtigste Frage lautet deshalb: „Wofür brauchst du das? Was ist dir daran wichtig?"\n\nWer nur fragt und selbst nichts preisgibt, klingt nach Verhör. Sag deshalb dazu, worum es dir geht: „Mir geht es darum, dass wir nichts ungetestet live nehmen."',
        },
        {
          kind: 'iceberg',
          title: 'Position und Interesse',
          above: {
            label: 'Position: was gefordert wird',
            items: [
              '„Go-live am 1. März"',
              '„Das Feature bis Ende März"',
              '„Anna bleibt im April bei mir"',
            ],
          },
          below: {
            label: 'Interessen: wofür es gebraucht wird',
            items: [
              'Neue Richtlinie gilt ab 1. März',
              'Zugesagte Demo auf der Messe',
              'Migration in der ersten Aprilwoche',
              'Fast immer dabei: Wort halten, Gesicht wahren',
            ],
          },
          caption:
            'Positionen stoßen frontal aufeinander. Zu den Interessen darunter führen fast immer mehrere Wege.',
        },
        {
          kind: 'example',
          title: 'Interne Verhandlung um eine Entwicklerin',
          bad: '„Anna bleibt im April bei mir, Punkt. Mein Projekt hat Priorität. Wenn dir das nicht passt, klären wir das eben beim Bereichsleiter."',
          good: '„Du willst Anna im April voll in deinem Projekt – ich brauche sie für den Release. Lass uns sortieren, worum es uns geht: Mir geht es um die Datenbankmigration in Woche 1, dir um den Kundenworkshop ab Woche 2. Wenn das stimmt, könnten wir sie aufteilen: erste Aprilwoche bei mir, danach bei dir – und wir prüfen am Monatsende gemeinsam, ob der Schnitt gepasst hat."',
          note: 'Die erste Fassung nennt eine Position und droht mit Eskalation. Die zweite legt beide Interessen offen – und dabei zeigt sich, dass sie sich zeitlich gar nicht überschneiden.',
        },
        {
          kind: 'example',
          title: 'Herr Brandt im Jour fixe: „Das Modul geht am 1. März live."',
          bad: '„Der 1. März ist nicht zu schaffen. Vor dem 15. April geht es nicht, das habe ich schon letzte Woche gesagt."',
          good: '„Bevor wir über das Datum reden: Was muss am 1. März funktionieren, und was passiert, wenn es das nicht tut? (Herr Brandt: Ab dem 1. März gilt die neue Einkaufsrichtlinie.) Dann brauchen Sie zum Stichtag den Freigabe-Workflow, nicht das ganze Modul. Den schaffen wir. Auswertungen und Archiv kämen am 15. April nach. Passt das für Sie?"',
          note: 'Zwei Daten lassen sich nur mitteln. Liegt das Interesse hinter dem 1. März auf dem Tisch, gibt es eine Lösung, die beiden mehr bringt als der 20. März: Der Kunde erfüllt seine Richtlinie, dein Team liefert nichts Ungetestetes.',
        },
        {
          kind: 'text',
          heading: 'Prinzip 3: Optionen entwickeln',
          body: 'Die meisten Verhandlungen kreisen um eine einzige Stellschraube – meist den Preis – und werden damit zum Nullsummenspiel: Was der eine gewinnt, verliert der andere. Das Harvard-Konzept fordert eine eigene Kreativphase: Bevor entschieden wird, sammeln beide Seiten gemeinsam möglichst viele Optionen, ohne sie sofort zu bewerten. Laufzeit, Zahlungsziele, Leistungsumfang, Referenznennung, Pilotphase – je mehr Variablen auf dem Tisch liegen, desto eher findet sich ein Paket, das beiden mehr bringt als der Kompromiss in der Mitte.\n\nIm Projekt gibt es mehr Stellschrauben als Termin und Preis: Lieferung in Stufen, Abnahmekriterien, Mitarbeit der Key-User, Zusammensetzung des Teams. Wer früh bewertet („Geht nicht, weil …"), verwirft Ideen zu schnell und landet wieder beim Feilschen.',
        },
        {
          kind: 'text',
          heading: 'Prinzip 4: Objektive Kriterien nutzen',
          body: 'Wenn es ans Entscheiden geht, sollte nicht Sturheit gewinnen, sondern ein fairer Maßstab – Marktpreise, Branchenbenchmarks, Gutachten, gesetzliche Standards, Präzedenzfälle. Der Satz dazu: „Ich will weder, dass Sie mir etwas schenken, noch umgekehrt – lassen Sie uns einen Maßstab finden, den wir beide fair finden." Wer nach Kriterien verhandelt, kann nachgeben, ohne das Gesicht zu verlieren: Man beugt sich dem Argument, nicht dem Druck.\n\nIn deinem Alltag liegen die Maßstäbe meist schon vor: das Angebot, die abgenommene Anforderungsliste, der Aufwand vergleichbarer Funktionen aus früheren Sprints. Gibt es mehrere mögliche Maßstäbe, verhandelt ihr zuerst darüber, welcher gilt.',
        },
        {
          kind: 'example',
          title:
            'Der Kunde zum Change Request: „Das ist eine Kleinigkeit, das gehört in den Festpreis."',
          bad: '„Nein, das ist eindeutig ein Change Request. Das kostet extra, so ist das nun mal."',
          good: '„Das sollten weder Sie noch ich nach Gefühl entscheiden. Schauen wir in die abgenommene Anforderungsliste: Steht die Funktion drin, bauen wir sie ohne Mehrkosten. Steht sie nicht drin, schätze ich den Aufwand zu den Sätzen aus dem Angebot, und Sie entscheiden."',
          note: 'Bei Behauptung gegen Behauptung gewinnt, wer länger durchhält. Die Anforderungsliste ist ein Maßstab, dem beide zugestimmt haben. Wer sich ihr beugt, hat nicht verloren.',
        },
        {
          kind: 'text',
          heading: 'Woran du die alten Muster bei dir erkennst',
          body: 'Unter Druck fällt fast jeder in den harten oder weichen Stil zurück. Prüf dich an einer Verhandlung der letzten Wochen.',
        },
        {
          kind: 'table',
          headers: ['Gewohnheit', 'Daran erkennst du sie', 'Gegenmittel'],
          rows: [
            [
              'Zahl gegen Zahl',
              'Auf jede Forderung nennst du sofort eine Gegenforderung. Am Ende steht ein Mittelwert.',
              'Vor der nächsten Zahl eine Frage stellen: „Wofür brauchen Sie das?"',
            ],
            [
              'Nachgeben für die Stimmung',
              'Du sagst im Termin zu und ärgerst dich auf dem Heimweg. „Aus Kulanz" kommt bei dir oft vor.',
              'Wertschätzung aussprechen und in der Sache bei deinem Punkt bleiben.',
            ],
            [
              'Hart werden, wenn der Ton rau wird',
              'Du antwortest auf den Seitenhieb statt auf die Forderung. Danach geht es ums Rechthaben.',
              'Den Seitenhieb überhören und das Sachproblem benennen, das ihr beide lösen müsst.',
            ],
            [
              'Druck statt Maßstab',
              'Du sagst „mehr geht nicht" oder „das machen wir immer so" und kannst es nicht belegen.',
              'Einen Maßstab vorschlagen: Angebot, Anforderungsliste, Vergleichsaufwand.',
            ],
          ],
        },
        {
          kind: 'text',
          heading: 'Im Gespräch: fünf Schritte',
          body: 'Wenn dir jemand eine Forderung hinstellt:\n\n1. Die Forderung in eigenen Worten wiederholen, ohne ja oder nein zu sagen. Das verschafft dir Zeit.\n2. Nach dem Wofür fragen und dein eigenes Interesse dazusagen.\n3. Mindestens zwei Optionen sammeln, bevor ihr eine davon bewertet.\n4. Einen Maßstab vorschlagen, an dem ihr die Optionen messt.\n5. Das Ergebnis festhalten: wer was bis wann tut und wann ihr prüft, ob es trägt.',
        },
        {
          kind: 'phrases',
          title: 'Sätze zum Mitnehmen',
          items: [
            {
              situation: 'Jemand stellt eine Forderung als nicht verhandelbar hin',
              phrase: 'Bevor wir über das Datum reden: Was muss an dem Tag funktionieren?',
            },
            {
              situation: 'Du willst in der Sache fest bleiben, ohne die Beziehung zu belasten',
              phrase:
                'Ich arbeite gern mit Ihnen zusammen. Genau deshalb will ich eine Lösung, die auch in drei Monaten noch trägt.',
            },
            {
              situation: 'Du fragst nach dem Interesse und willst nicht nach Verhör klingen',
              phrase:
                'Mir geht es darum, dass wir nichts ungetestet live nehmen. Worum geht es Ihnen vor allem?',
            },
            {
              situation: 'Das Gespräch hängt an einer einzigen Zahl fest',
              phrase:
                'Lassen Sie uns kurz sammeln, was außer dem Preis noch beweglich ist. Bewerten können wir danach.',
            },
            {
              situation: 'Es steht Behauptung gegen Behauptung',
              phrase: 'Woran könnten wir beide erkennen, was hier fair ist?',
            },
            {
              situation: 'Der andere wird persönlich',
              phrase:
                'Ich höre, dass Sie verärgert sind. Lassen Sie uns klären, was Sie bis wann brauchen.',
            },
          ],
        },
        {
          kind: 'keypoints',
          title: 'Das Wichtigste in Kürze',
          points: [
            'Harvard-Konzept (Fisher/Ury): sachgerecht verhandeln statt hart oder weich – hart in der Sache, weich zu den Menschen.',
            'Menschen und Probleme trennen: Sachkonflikt und Beziehung nie vermischen.',
            'Interessen statt Positionen: Das „Warum" hinter der Forderung eröffnet Lösungsräume.',
            'Erst Optionen sammeln (ohne Bewertung), dann entscheiden – mehr Variablen, bessere Pakete.',
            'Mit objektiven Kriterien entscheiden: Man beugt sich dem Argument, nicht dem Druck.',
          ],
        },
      ],
      exercises: [
        {
          kind: 'quiz',
          id: 'negotiation-harvard-q1',
          question: 'Was ist der Unterschied zwischen einer Position und einem Interesse?',
          options: [
            {
              text: 'Die Position ist die konkrete Forderung („Was ich will"), das Interesse ist das Bedürfnis dahinter („Warum ich es will").',
              correct: true,
              explanation:
                'Richtig. Positionen stehen sich oft unvereinbar gegenüber, während die Interessen dahinter meist mehrere Lösungswege zulassen – deshalb fragt der Harvard-Stil konsequent nach dem Warum.',
            },
            {
              text: 'Die Position ist der offizielle Standpunkt des Unternehmens, das Interesse der private Standpunkt des Verhandlers.',
              correct: false,
              explanation:
                'Nein – die Unterscheidung läuft nicht zwischen offiziell und privat. Auch ein Unternehmen hat hinter seiner Position (z.B. „maximal 50.000 Euro") Interessen (Budgetgrenzen, Planungssicherheit, interne Vergleichbarkeit).',
            },
            {
              text: 'Es gibt keinen echten Unterschied – beide Begriffe bezeichnen das Verhandlungsziel.',
              correct: false,
              explanation:
                'Doch, und er ist der Kern des Harvard-Konzepts: Wer nur Positionen austauscht, feilscht. Wer Interessen versteht, kann Lösungen entwickeln, die beiden Seiten mehr bringen als der Kompromiss in der Mitte.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'negotiation-harvard-q2',
          question:
            'Warum fordert das Harvard-Konzept, Entscheidungen an objektiven Kriterien auszurichten?',
          options: [
            {
              text: 'Weil dann das bessere Argument gewinnt statt der größere Druck – und beide Seiten nachgeben können, ohne das Gesicht zu verlieren.',
              correct: true,
              explanation:
                'Genau. Wer sich einem Marktpreis, Benchmark oder Gutachten beugt, beugt sich einem fairen Maßstab – nicht der Sturheit des anderen. Das schützt das Ergebnis und die Beziehung.',
            },
            {
              text: 'Weil objektive Kriterien immer eindeutig sind und damit jede Diskussion überflüssig machen.',
              correct: false,
              explanation:
                'Leider nein – oft gibt es mehrere mögliche Maßstäbe (verschiedene Benchmarks, Vergleichszeiträume), und auch über das passende Kriterium wird verhandelt. Der Gewinn liegt darin, DASS nach Maßstäben statt nach Macht entschieden wird.',
            },
            {
              text: 'Weil man mit Zahlen und Statistiken den Verhandlungspartner leichter unter Druck setzen kann.',
              correct: false,
              explanation:
                'Das wäre die Logik des harten Feilschens im neuen Gewand. Im Harvard-Konzept dienen Kriterien gerade nicht als Druckmittel, sondern als gemeinsamer, fairer Bezugspunkt für beide Seiten.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'negotiation-harvard-q3',
          question:
            'Was bedeutet das Harvard-Prinzip „Menschen und Probleme getrennt behandeln" in der Praxis?',
          options: [
            {
              text: 'In der Sache darf man hartnäckig bleiben, der Person gegenüber bleibt man respektvoll – Sachkonflikt und Beziehung werden nie vermischt.',
              correct: true,
              explanation:
                'Richtig. „Hart in der Sache, weich zu den Menschen": Eine klare Forderung ist kein persönlicher Angriff, und Wertschätzung ist kein Zugeständnis. Wer beides trennt, kann konsequent verhandeln, ohne die Beziehung zu beschädigen.',
            },
            {
              text: 'Man verhandelt Sachthemen grundsätzlich schriftlich, damit keine persönliche Ebene entsteht.',
              correct: false,
              explanation:
                'Das Prinzip verlangt keine Distanz über Kanäle – im Gegenteil, die Beziehungsebene wird aktiv gepflegt („Ich schätze unsere Zusammenarbeit sehr …"). Getrennt werden die Ebenen im Kopf und in der Sprache, nicht durch Vermeidung des Gesprächs.',
            },
            {
              text: 'Man gibt in der Sache lieber nach, um die persönliche Beziehung nicht zu gefährden.',
              correct: false,
              explanation:
                'Das wäre der weiche Verhandlungsstil, den das Harvard-Konzept gerade überwinden will: Er schont kurzfristig die Beziehung, führt aber zu schlechten Ergebnissen und wachsendem Frust. Die Trennung erlaubt beides – gute Beziehung UND hartes Verhandeln in der Sache.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'negotiation-harvard-q4',
          question:
            'Warum fordert das Harvard-Konzept eine eigene Kreativphase, in der Optionen gesammelt, aber noch nicht bewertet werden?',
          options: [
            {
              text: 'Weil Verhandlungen sonst um eine einzige Stellschraube (meist den Preis) kreisen und zum Nullsummenspiel werden – mehr Variablen ermöglichen Pakete, die beiden Seiten mehr bringen.',
              correct: true,
              explanation:
                'Genau. Wer früh bewertet, verwirft Ideen zu schnell und landet beim Feilschen um die Mitte. Liegen erst Laufzeit, Umfang, Zahlungsziele oder Pilotphasen mit auf dem Tisch, findet sich oft ein Paket, das für beide besser ist als der simple Kompromiss.',
            },
            {
              text: 'Weil die Kreativphase die Verhandlung verlängert und man so Zeit gewinnt, die Gegenseite zu ermüden.',
              correct: false,
              explanation:
                'Zermürbung ist die Logik des harten Feilschens, nicht des Harvard-Konzepts. Die Kreativphase dient der Qualität der Lösung – sie vergrößert den Lösungsraum, statt die Gegenseite kleinzukriegen.',
            },
            {
              text: 'Weil man in dieser Phase herausfindet, welche Optionen die Gegenseite bevorzugt, um sie später gezielt zu blockieren.',
              correct: false,
              explanation:
                'Das würde das gemeinsame Sammeln sofort vergiften – niemand bringt mehr ehrliche Ideen ein. Die Phase lebt davon, dass beide Seiten ohne Taktik Optionen zum beiderseitigen Vorteil entwickeln.',
            },
          ],
        },
        {
          kind: 'scenario',
          id: 'negotiation-harvard-s1',
          situation:
            'Du verhandelst mit dem Leiter einer Nachbarabteilung über die Verteilung des gemeinsamen Weiterbildungsbudgets. Er eröffnet aggressiv: „70 Prozent gehen an mein Team, das steht fest – wir haben die größeren Skill-Lücken. Dein Team kann ja Youtube-Tutorials schauen."',
          choices: [
            {
              text: 'Du bleibst ruhig: „Bevor wir über Prozente reden – lass uns anschauen, welche Kompetenzen beide Teams in den nächsten zwölf Monaten brauchen. Dann finden wir einen Verteilungsschlüssel, den wir beide vor unseren Teams begründen können."',
              quality: 'best',
              feedback:
                'Stark: Du steigst nicht auf das Positionsgefeilsche ein, sondern lenkst auf Interessen (Kompetenzbedarf) und ein objektives Kriterium (begründbarer Verteilungsschlüssel). Die spitze Bemerkung ignorierst du souverän – Menschen und Probleme getrennt.',
            },
            {
              text: 'Du konterst mit einer Gegenposition: „70 Prozent? Niemals. Wenn überhaupt, dann fifty-fifty – das war schon immer so."',
              quality: 'ok',
              feedback:
                'Verständlich, und fifty-fifty klingt fair – aber „das war schon immer so" ist kein objektives Kriterium, sondern nur eine Gewohnheit. Ihr feilscht jetzt um Prozentzahlen, statt über den tatsächlichen Bedarf zu sprechen. Das Ergebnis wird ein Mittelwert sein, der womöglich an beiden Bedarfen vorbeigeht.',
            },
            {
              text: 'Du wirst persönlich: „Typisch du – immer schön zuerst die eigenen Schäfchen ins Trockene bringen. Mit dir kann man einfach nicht vernünftig verhandeln."',
              quality: 'bad',
              feedback:
                'Jetzt hast du Menschen und Problem endgültig vermischt: Aus der Budgetfrage wird ein Beziehungskonflikt. Selbst wenn du am Ende Prozente gewinnst – die nächste Zusammenarbeit mit ihm hast du gerade deutlich teurer gemacht.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'negotiation-harvard-f1',
          task: 'Ein Kunde fordert: „Wir brauchen 20 Prozent Rabatt, sonst können wir den Vertrag nicht verlängern." Notiere: (1) mindestens zwei mögliche Interessen hinter dieser Position, (2) drei Optionen jenseits des reinen Preisnachlasses, die diese Interessen bedienen könnten, und (3) eine Frage, mit der du die Interessen im Gespräch herausfindest.',
          placeholder: 'Mögliche Interessen: …\nOptionen: …\nMeine Frage: …',
          sampleSolution:
            'Mögliche Interessen: 1. Das Budget des Kunden wurde gekürzt und er muss intern Einsparungen vorweisen. 2. Er fühlt sich gegenüber einem Konkurrenzangebot im Nachteil und braucht ein Argument gegenüber seinem Einkauf. 3. Er ist mit einer Teilleistung unzufrieden und drückt das über den Preis aus.\nOptionen: 1. Längere Vertragslaufzeit (24 statt 12 Monate) gegen moderaten Nachlass – gibt ihm Einsparung, uns Planungssicherheit. 2. Leistungspaket anpassen: selten genutzte Module herausnehmen, dadurch sinkt der Preis ohne Margenverlust. 3. Gleicher Preis, aber Mehrwert: zusätzliches Schulungskontingent oder bevorzugter Support, den er intern als Gewinn verkaufen kann.\nMeine Frage: „Damit ich eine Lösung finden kann, die für Sie wirklich funktioniert: Was ist der Hintergrund der 20 Prozent – geht es um eine Budgetvorgabe, um ein Vergleichsangebot oder um etwas an unserer Leistung?"',
          checklist: [
            'Ich habe mindestens zwei plausible, unterschiedliche Interessen hinter der Rabattforderung benannt.',
            'Ich habe drei Optionen entwickelt, die nicht nur am Preis drehen (z.B. Laufzeit, Umfang, Zusatzleistungen).',
            'Meine Optionen bedienen erkennbar die vermuteten Interessen.',
            'Meine Frage ist offen formuliert und erfragt das „Warum" hinter der Position, ohne zu werten.',
          ],
        },
        {
          kind: 'scenario',
          id: 'negotiation-harvard-s2',
          situation:
            'Sprint-Review beim Kunden. Frau Kolb, Leiterin des Fachbereichs, sagt nach der Demo: „Die Freigabe muss auch auf dem Handy laufen, sonst nehmen wir das Release nicht ab." In der abgenommenen Anforderungsliste steht davon nichts.',
          choices: [
            {
              text: '„Gut, dann bauen wir die mobile Freigabe noch mit ein. Hauptsache, das Release wird abgenommen und wir halten den Go-live-Termin."',
              quality: 'bad',
              feedback:
                'Das ist der weiche Stil: Du gibst nach, um die Stimmung zu retten. Du weißt nicht, wofür Frau Kolb die mobile Freigabe braucht, und der Mehraufwand fehlt jetzt im Sprint. Den Ärger darüber hast du später, nicht sie.',
            },
            {
              text: '„Wer muss unterwegs freigeben, und wie oft? Wenn es um wenige Eilfälle geht, reicht vielleicht eine einfache mobile Ansicht. Ob die zum Umfang gehört, klären wir an der Anforderungsliste."',
              quality: 'best',
              feedback:
                'Du fragst nach dem Interesse hinter der Forderung, bringst eine Option ins Spiel und schlägst einen Maßstab vor, dem beide zugestimmt haben. Frau Kolb kann zustimmen, ohne ihre Drohung zurücknehmen zu müssen.',
            },
            {
              text: '„Die mobile Freigabe steht nicht in der Anforderungsliste. Ich schicke Ihnen dafür gern einen Change Request mit einer Aufwandsschätzung bis Freitag."',
              quality: 'ok',
              feedback:
                'Der Verweis auf die Anforderungsliste ist ein fairer Maßstab, und ein Change Request ist ein sauberer Weg. Aber du antwortest auf die Position, ohne das Interesse zu kennen. Vielleicht reicht eine kleine Lösung, und Frau Kolb fühlt sich mit ihrem Anliegen abgewiesen.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'negotiation-harvard-f2',
          task: 'Transfer auf deinen Alltag: Denk an eine Forderung, die dir in den letzten Wochen gestellt wurde oder die du in den nächsten Tagen erwartest – von einem Kunden, der Projektleitung oder einem Kollegen. Bereite das Gespräch nach den vier Prinzipien vor: die Position, mindestens zwei mögliche Interessen dahinter, dein eigenes Interesse, drei Optionen und einen Maßstab, an dem ihr sie messen könnt. Schreib dazu deinen ersten Satz im Gespräch auf.',
          placeholder:
            'Die Forderung (Position): „…"\nMögliche Interessen dahinter: …\nMein eigenes Interesse: …\nOptionen: …\nMaßstab: …\nMein erster Satz: „…"',
          sampleSolution:
            'Für deine eigene Situation gibt es keine einzig richtige Lösung. So kann eine vollständige Vorbereitung aussehen:\n\nDie Forderung (Position): „Ich brauche Deniz ab nächster Woche in meinem Projekt." (Projektleiter eines anderen Teams)\nMögliche Interessen dahinter: Sein Kunde hat den Go-live vorgezogen. Oder ihm fehlt jemand, der die SAP-Anbindung kennt, und das ist bei uns nur Deniz.\nMein eigenes Interesse: Unser Sprint-Review in drei Wochen darf nicht platzen, die Demo für den Lenkungsausschuss hängt daran.\nOptionen: 1. Deniz arbeitet zwei Tage pro Woche drüben. 2. Er gibt sein Wissen zur Anbindung in zwei Workshops an das andere Team weiter. 3. Er wechselt nach unserem Review ganz hinüber.\nMaßstab: Die Termine, die beiden Kunden zugesagt sind, und der Restaufwand laut Backlog.\nMein erster Satz: „Bevor wir über Tage reden: Wofür genau brauchst du ihn, und ab wann wird es kritisch? Mir geht es darum, dass unser Review in drei Wochen hält."',
          checklist: [
            'Ich habe die Position wörtlich festgehalten und getrennt davon nach Interessen gesucht.',
            'Ich habe mindestens zwei plausible Interessen der anderen Seite und mein eigenes Interesse benannt.',
            'Meine Optionen drehen nicht nur an einer Stellschraube.',
            'Ich habe einen Maßstab gefunden, den auch die andere Seite als fair akzeptieren kann.',
            'Mein erster Satz fragt nach dem Wofür und sagt, worum es mir geht.',
          ],
        },
      ],
    },
    {
      id: 'negotiation-batna',
      title: 'BATNA, Anker & ZOPA',
      theory: [
        {
          kind: 'text',
          heading: 'Der Tagessatz im Angebotsgespräch',
          body: 'Angebotsgespräch für die zweite Ausbaustufe einer Mendix-App. Frau Petersen aus dem Einkauf des Kunden legt das Angebot zur Seite: „1.150 Euro Tagessatz? Unser Rahmen liegt bei 950. Mehr gibt die Freigabe nicht her." Du willst den Auftrag nicht verlieren und bietest 1.050 an. Am Ende stehen 1.000 Euro im Vertrag, und auf dem Rückweg rechnest du nach: So trägt sich das Projekt kaum.\n\nDabei hattest du gute Karten: Ein anderer Kunde wartet auf eine Zusage zu 1.100 Euro, und Frau Petersens Haus hat niemanden, der Mendix kann, aber einen festen Go-live-Termin. Du kanntest weder deine eigene Alternative noch ihre und hast an ihrer Zahl entlang verhandelt. Diese Lektion gibt dir drei Werkzeuge, mit denen dir das nicht mehr passiert: BATNA, ZOPA und den Anker.',
        },
        {
          kind: 'text',
          heading: 'Deine Macht liegt außerhalb des Raums',
          body: 'Die wichtigste Verhandlungsvorbereitung findet statt, bevor du den Raum betrittst: Du klärst deine Alternativen. Deine Verhandlungsmacht hängt weniger von deinen Argumenten ab als davon, wie gut du ohne diesen Abschluss dastehst. Mit drei Begriffen verhandelst du mit klarem Kopf und merkst sofort, wenn ein Deal schlechter wäre als gar keiner.',
        },
        {
          kind: 'table',
          headers: ['Begriff', 'Bedeutung', 'Praktische Konsequenz'],
          rows: [
            [
              'BATNA',
              'Beste Alternative zum Verhandlungsabschluss',
              'Vorab klären und aktiv verbessern; nie schlechter abschließen als die eigene BATNA',
            ],
            [
              'ZOPA',
              'Überlappungsbereich, in dem Einigung für beide besser ist als ihre Alternativen',
              'Eigene Grenze und vermutete Grenze der Gegenseite abschätzen; ohne ZOPA ist Scheitern das richtige Ergebnis',
            ],
            [
              'Anker',
              'Das erste konkrete Angebot, das den Verhandlungsrahmen setzt',
              'Bei guter Marktkenntnis selbst zuerst ankern – ambitioniert, aber begründet; fremde Anker benennen und neu rahmen',
            ],
            [
              'Verhandlungsmacht',
              'Ergebnis des Vergleichs beider BATNAs',
              'Nicht an der Lautstärke festmachen – an den realen Alternativen beider Seiten',
            ],
          ],
        },
        {
          kind: 'text',
          heading: 'BATNA: deine beste Alternative kennen und verbessern',
          body: 'BATNA steht für „Best Alternative To a Negotiated Agreement": die beste Alternative, die du hast, falls die Verhandlung scheitert. Der Begriff stammt von Roger Fisher und William Ury, den Autoren des Harvard-Konzepts. Verhandelst du mit einem Lieferanten, ist deine BATNA vielleicht das Angebot eines Wettbewerbers. Verhandelst du über dein Gehalt, ist es ein anderes Jobangebot oder schlicht dein aktueller Vertrag.\n\nDie BATNA ist dein Maßstab: Jedes Ergebnis, das schlechter ist als deine BATNA, lehnst du ab. Jedes bessere kannst du annehmen. Ohne klare BATNA verhandelst du blind: Du akzeptierst aus Angst zu viel oder lehnst aus Trotz zu viel ab.\n\nDie BATNA ist kein fester Zustand, du kannst an ihr arbeiten: ein zweites Angebot einholen, eine interne Alternative prüfen, einen Plan B konkret machen. Jede Verbesserung erhöht deine Verhandlungsmacht, oft mehr als jedes Argument am Tisch. Schätze auch die BATNA der Gegenseite ein: Wie dringend braucht sie den Abschluss? Welche Alternativen hat sie wirklich? Erst der Vergleich beider Alternativen zeigt das reale Machtverhältnis, nicht Rang oder Lautstärke.',
        },
        {
          kind: 'text',
          heading: 'ZOPA: wo eine Einigung möglich ist',
          body: 'Aus deiner BATNA ergibt sich deine Schmerzgrenze, der schlechteste Wert, den du gerade noch annimmst. Die ZOPA („Zone Of Possible Agreement") ist der Bereich zwischen den Schmerzgrenzen beider Seiten: Dort ist eine Einigung für beide besser als ihre jeweilige Alternative. Beispiel: Du würdest einen Dienstleister bis höchstens 80.000 Euro beauftragen, der Dienstleister macht den Auftrag ab 65.000 Euro. Die ZOPA liegt zwischen 65.000 und 80.000.\n\nIm Angebotsgespräch mit Frau Petersen: Dein Ziel sind 1.150 Euro. Unter 980 lohnt sich der Auftrag gegenüber dem anderen Projekt nicht. Der Kunde hofft auf 900 und könnte bis 1.080 gehen, weil ein neuer Anbieter mit Einarbeitung teurer wäre.',
        },
        {
          kind: 'zopa',
          title: 'Tagessatz: Wo liegt der Einigungsbereich?',
          scale: { min: 850, max: 1200, unit: '€' },
          parties: [
            { label: 'Du (Anbieter)', goal: 1150, walkAway: 980 },
            { label: 'Kunde', goal: 900, walkAway: 1080 },
          ],
          caption:
            'Jede Zahl zwischen 980 und 1.080 Euro ist für beide besser als kein Abschluss. Wo genau ihr landet, entscheidet vor allem der erste Anker.',
        },
        {
          kind: 'text',
          heading: 'Wenn sich nichts überschneidet',
          body: 'Gibt es keine Überlappung, gibt es keine ZOPA. Dann ist Scheitern das richtige Ergebnis, kein Verhandlungsversagen: Jede Seite geht zu ihrer BATNA. Prüfe vorher, ob sich außer der Zahl etwas bewegen lässt, etwa Umfang, Laufzeit oder Termin. Damit verschieben sich die Grenzen.',
        },
        {
          kind: 'zopa',
          title: 'Festpreis für Phase 1: keine Überlappung',
          scale: { min: 50000, max: 90000, unit: '€' },
          parties: [
            { label: 'Du (Anbieter)', goal: 85000, walkAway: 72000 },
            { label: 'Kunde', goal: 55000, walkAway: 64000 },
          ],
          caption:
            'Zwischen 64.000 und 72.000 Euro klafft eine Lücke. Die Mitte wäre für beide schlechter als ihre Alternative.',
        },
        {
          kind: 'example',
          title: 'Die Projektleiterin des Kunden: „Mehr als 60.000 sind für Phase 1 nicht drin."',
          bad: '„Gut, dann machen wir es für 64.000. Irgendwie kriegen wir das hin."',
          good: '„Für 60.000 kann ich den Umfang aus dem Workshop nicht seriös liefern, wir würden draufzahlen. Was ich anbieten kann: Phase 1 ohne Auswertungen und Archiv. Das kommt auf etwa 58.000. Die beiden Teile schätzen wir für Phase 2 neu. Passt das zu Ihrem Budget?"',
          note: 'Ohne ZOPA abzuschließen heißt, mit Verlust und unter Druck zu liefern. Der kleinere Umfang senkt deine Schmerzgrenze und schafft einen Einigungsbereich.',
        },
        {
          kind: 'text',
          heading: 'Der Anker: wer den Rahmen setzt',
          body: 'Wo innerhalb der ZOPA ihr landet, beeinflusst vor allem der Anker: das erste konkrete Angebot. Der Ankereffekt ist in der Forschung gut belegt. Die zuerst genannte Zahl zieht das Ergebnis in ihre Richtung, selbst wenn alle Beteiligten wissen, dass sie taktisch gewählt ist. Wenn du den Markt gut kennst, setze den ersten Anker deshalb selbst, ambitioniert, aber begründbar. Ein Anker ohne Begründung wirkt unseriös. Ein Anker mit nachvollziehbarer Herleitung („auf Basis der Marktpreise für vergleichbare Projekte") verschiebt den Rahmen zu deinen Gunsten.\n\nWirst du selbst geankert, verhandelst du nicht an der fremden Zahl entlang: Jedes Gegenangebot in ihrer Nähe bestätigt ihren Rahmen. Ignorieren hilft auch nicht, die Zahl steht im Raum und wirkt weiter. Benenne den Anker und rahme neu: „Die Zahl überrascht mich. Lassen Sie uns erst klären, welcher Leistungsumfang dahintersteckt, bevor wir über Preise sprechen." Dann setzt du einen begründeten Gegenanker. Auch das scheinbar faire Treffen in der Mitte hängt ganz davon ab, wo der erste Anker lag.',
        },
        {
          kind: 'flow',
          title: 'Die andere Seite ankert zuerst: drei Schritte statt Gegenangebot',
          steps: [
            {
              label: 'Benennen',
              text: '„Die Zahl überrascht mich."',
            },
            {
              label: 'Neu rahmen',
              text: 'Erst den Leistungsumfang klären, dann über Preise sprechen.',
            },
            {
              label: 'Gegenanker setzen',
              text: 'Die eigene Zahl nennen, mit Begründung.',
            },
          ],
          caption:
            'Ein Gegenangebot in der Nähe der fremden Zahl kommt in keinem Schritt vor: Es würde ihren Rahmen bestätigen.',
        },
        {
          kind: 'example',
          title: 'Frau Petersen im Angebotsgespräch: „Unser Rahmen liegt bei 950 Euro."',
          bad: '„950 ist schwierig für uns. Könnten wir uns bei 1.050 treffen?"',
          good: '„950 liegt deutlich unter unserer Kalkulation. Bevor wir über Zahlen reden: Ist in Ihrem Rahmen ein Team vorgesehen, das Ihre App und die SAP-Anbindung schon kennt? Genau dafür stehen die 1.150 Euro. Das ist auch der Satz, zu dem wir die erste Ausbaustufe geliefert haben."',
          note: 'Die erste Antwort nimmt 950 als Ausgangspunkt, und jede Mitte liegt nun dicht an deiner Schmerzgrenze von 980 Euro statt an deinem Ziel. Die zweite benennt den Anker, klärt den Umfang und setzt einen Gegenanker mit einem Maßstab, den der Kunde selbst kennt.',
        },
        {
          kind: 'example',
          title: 'E-Mail mit dem Angebot',
          bad: '„Anbei unser Angebot. Der Tagessatz liegt bei 1.150 Euro, da sind wir aber flexibel. Sprechen Sie uns gern an."',
          good: '„Anbei unser Angebot für die zweite Ausbaustufe. Wir kalkulieren mit 1.150 Euro pro Personentag, dem Satz aus der ersten Ausbaustufe. Sie bekommen dieselben zwei Entwickler, die Ihre SAP-Anbindung gebaut haben, ohne Einarbeitung. Gehen wir das Angebot am Donnerstag zusammen durch?"',
          note: '„Da sind wir flexibel" gibt den eigenen Anker auf, bevor jemand verhandelt hat. Die zweite Fassung begründet die Zahl und erinnert nebenbei daran, was ein anderer Anbieter erst aufbauen müsste.',
        },
        {
          kind: 'text',
          heading: 'Woran du schwache Vorbereitung bei dir erkennst',
          body: 'Die meisten Fehler passieren vor dem Termin oder in den ersten Minuten. Geh die Tabelle mit deinem letzten Angebot im Kopf durch.',
        },
        {
          kind: 'table',
          headers: ['Gewohnheit', 'Daran erkennst du sie', 'Gegenmittel'],
          rows: [
            [
              'Ohne Plan B in den Termin',
              'Jede Zahl der Gegenseite setzt dich unter Druck, weil du nicht weißt, was du bei einem Scheitern tust.',
              'Vorher die BATNA aufschreiben und daraus eine Schmerzgrenze als Zahl ableiten.',
            ],
            [
              'Am fremden Anker entlang',
              'Deine Gegenangebote liegen alle in der Nähe der ersten Zahl der anderen Seite.',
              'Anker benennen, Umfang klären, begründeten Gegenanker setzen.',
            ],
            [
              'Abschluss um jeden Preis',
              'Du sagst unter deiner Schmerzgrenze zu, weil sich Scheitern wie eine Niederlage anfühlt.',
              'Ohne ZOPA ist Scheitern richtig. Vorher prüfen, ob Umfang oder Termin beweglich sind.',
            ],
            [
              'Bluff mit schwacher BATNA',
              'Du drohst mit Abbruch, obwohl du keine Alternative hast.',
              'Die BATNA nur offenlegen, wenn sie belastbar ist. Als plumpe Drohung vergiftet sie das Klima.',
            ],
          ],
        },
        {
          kind: 'example',
          title: 'Gehaltsverhandlung vorbereiten',
          bad: 'Jonas geht unvorbereitet ins Gespräch und wartet ab, was die Chefin anbietet. Sie ankert bei 62.000 Euro, er verhandelt mühsam auf 64.000 hoch – ohne zu wissen, dass vergleichbare Stellen bei 75.000 liegen und seine Chefin intern bis 72.000 freigegeben bekommen hatte.',
          good: 'Vor dem Gespräch recherchiert Mara Gehaltsbenchmarks für ihre Rolle, führt zwei Gespräche mit anderen Arbeitgebern (eins davon mündet in einem konkreten Angebot – ihre BATNA) und legt ihre Zielzahl fest. Im Gespräch ankert sie zuerst: „Auf Basis der Marktdaten für vergleichbare Positionen und meiner Ergebnisse im letzten Jahr halte ich 78.000 Euro für angemessen."',
          note: 'Jonas verhandelt ohne Alternative am Anker der Chefin entlang und endet 8.000 Euro unter ihrem Spielraum. Mara kennt BATNA, Markt und Ziel und ankert zuerst.',
        },
        {
          kind: 'text',
          heading: 'Vor und in der Verhandlung',
          body: 'Vor dem Termin:\n1. BATNA aufschreiben: Was tust du konkret, wenn es keine Einigung gibt?\n2. Daraus Schmerzgrenze und Ziel als Zahlen ableiten.\n3. Die BATNA der Gegenseite schätzen: Wie dringend braucht sie den Abschluss?\n4. Den eigenen Anker mit Begründung vorbereiten.\n\nIm Termin:\n5. Fremde Anker sofort benennen und den Umfang klären.\n6. Unter deiner Schmerzgrenze sagst du nicht zu: Bedenkzeit erbitten oder Umfang und Termin ins Spiel bringen.',
        },
        {
          kind: 'phrases',
          title: 'Sätze zum Mitnehmen',
          items: [
            {
              situation: 'Du setzt den ersten Anker',
              phrase:
                'Wir kalkulieren mit 1.150 Euro pro Tag. Das ist der Satz, zu dem wir die erste Ausbaustufe geliefert haben.',
            },
            {
              situation: 'Die Gegenseite nennt eine überraschende Zahl',
              phrase: 'Die Zahl überrascht mich. Welcher Umfang steckt für Sie dahinter?',
            },
            {
              situation: 'Das Angebot liegt unter deiner Schmerzgrenze',
              phrase:
                'Zu diesem Preis kann ich den Umfang nicht seriös liefern. Was davon brauchen Sie zum Start?',
            },
            {
              situation: 'Du brauchst Zeit, bevor du zusagst',
              phrase: 'Das will ich durchrechnen. Sie hören morgen bis zwölf Uhr von mir.',
            },
            {
              situation: 'Du willst die Lage der Gegenseite verstehen',
              phrase: 'Was passiert bei Ihnen, wenn wir uns heute nicht einigen?',
            },
          ],
        },
        {
          kind: 'keypoints',
          title: 'Das Wichtigste in Kürze',
          points: [
            'BATNA = beste Alternative, falls die Verhandlung scheitert – sie ist deine Untergrenze für jeden Deal.',
            'Verhandlungsmacht entsteht aus Alternativen: Wer die bessere BATNA hat, verhandelt gelassener.',
            'Die eigene BATNA vor der Verhandlung aktiv verbessern (zweites Angebot, Plan B) – und die BATNA der Gegenseite realistisch einschätzen.',
            'ZOPA = Bereich zwischen den Grenzwerten beider Seiten; ohne Überlappung ist kein Abschluss sinnvoll.',
            'Der erste begründete Anker zieht das Ergebnis in seine Richtung – fremde Anker benennen und mit Gegenanker neu rahmen.',
          ],
        },
      ],
      exercises: [
        {
          kind: 'quiz',
          id: 'negotiation-batna-q1',
          question: 'Welche Rolle spielt die BATNA in einer Verhandlung?',
          options: [
            {
              text: 'Sie ist die beste Alternative zum Abschluss und damit die Untergrenze: Jedes Ergebnis unterhalb der eigenen BATNA sollte man ablehnen.',
              correct: true,
              explanation:
                'Richtig. Die BATNA macht den Wert eines Angebots messbar: besser als die Alternative – annehmen möglich; schlechter – ablehnen und zur Alternative gehen. Das schützt vor Abschlüssen aus Angst oder Zeitdruck.',
            },
            {
              text: 'Sie ist das Maximalziel, das man zu Beginn der Verhandlung als Forderung nennt.',
              correct: false,
              explanation:
                'Das beschreibt eher den Anker bzw. das Eröffnungsangebot. Die BATNA ist kein Verhandlungsziel, sondern dein Plan B außerhalb der Verhandlung – und damit deine Untergrenze, nicht deine Eröffnung.',
            },
            {
              text: 'Sie ist eine Taktik, mit der man die Gegenseite einschüchtert, indem man mit dem Abbruch droht.',
              correct: false,
              explanation:
                'Die BATNA ist zunächst ein internes Vorbereitungsinstrument. Man kann sie situativ offenlegen – aber als plumpe Drohung eingesetzt vergiftet sie das Klima, besonders wenn sie in Wahrheit schwach ist.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'negotiation-batna-q2',
          question:
            'Dein maximales Budget für eine Agentur liegt bei 50.000 Euro. Die Agentur würde das Projekt ab 55.000 Euro übernehmen; keine Seite bewegt sich bei Leistungsumfang oder Grenzen. Was liegt vor?',
          options: [
            {
              text: 'Es gibt keine ZOPA – eine Einigung wäre für mindestens eine Seite schlechter als ihre Alternative, Scheitern ist hier das richtige Ergebnis.',
              correct: true,
              explanation:
                'Genau: Die Bereiche überlappen nicht (du bis 50.000, die Agentur ab 55.000). Solange sich an Umfang oder Grenzen nichts ändert, ist der Gang zur jeweiligen BATNA für beide die bessere Wahl – das ist kein Verhandlungsversagen.',
            },
            {
              text: 'Die ZOPA liegt zwischen 50.000 und 55.000 Euro – dort sollte man sich in der Mitte treffen.',
              correct: false,
              explanation:
                'Vorsicht: Der Bereich zwischen den Grenzen ist hier gerade die Lücke, nicht die Überlappung. Ein Abschluss bei 52.500 läge über deinem Maximum und unter dem Minimum der Agentur – schlecht für beide.',
            },
            {
              text: 'Man sollte trotzdem abschließen, denn eine gescheiterte Verhandlung ist immer das schlechteste Ergebnis.',
              correct: false,
              explanation:
                'Nein – das ist einer der teuersten Verhandlungsirrtümer. Ein Abschluss unterhalb der eigenen BATNA bzw. außerhalb des eigenen Limits ist schlechter als keiner. Genau davor schützt die saubere Vorbereitung.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'negotiation-batna-q3',
          question:
            'Die Gegenseite eröffnet mit einer überraschend hohen Forderung. Wie gehst du mit diesem Anker professionell um?',
          options: [
            {
              text: 'Den Anker benennen und neu rahmen („Die Zahl überrascht mich – klären wir erst den Leistungsumfang"), dann einen eigenen, begründeten Gegenanker setzen.',
              correct: true,
              explanation:
                'Richtig. Wer entlang des fremden Ankers verhandelt, bestätigt dessen Rahmen – jedes Gegenangebot in seiner Nähe arbeitet für die Gegenseite. Benennen, neu rahmen, begründet gegenankern holt die Verhandlung in deinen Bereich zurück.',
            },
            {
              text: 'Den Anker ignorieren und einfach weiterreden, als wäre keine Zahl genannt worden.',
              correct: false,
              explanation:
                'Der Ankereffekt wirkt leider auch dann, wenn man die Zahl nicht kommentiert – sie steht im Raum und zieht das Ergebnis in ihre Richtung. Deshalb muss der Anker aktiv entkräftet und durch einen Gegenanker ersetzt werden.',
            },
            {
              text: 'Sofort in der Mitte zwischen der Forderung und der eigenen Vorstellung abschließen – das ist fair für beide.',
              correct: false,
              explanation:
                'Die „Mitte" ist nur scheinbar fair: Sie hängt vollständig davon ab, wo der erste Anker lag. Wer extrem ankert, bekommt bei dieser Logik automatisch mehr – genau deshalb ist das Entlangverhandeln am fremden Anker so teuer.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'negotiation-batna-q4',
          question: 'Woraus entsteht Verhandlungsmacht nach dem BATNA-Konzept?',
          options: [
            {
              text: 'Aus dem Vergleich der Alternativen beider Seiten: Wer die bessere BATNA hat und die der Gegenseite realistisch einschätzt, verhandelt aus der stärkeren Position.',
              correct: true,
              explanation:
                'Genau. Macht am Verhandlungstisch ist keine Frage von Lautstärke oder Titel, sondern von Alternativen: Wie gut stehe ich ohne diesen Abschluss da – und wie dringend braucht ihn die Gegenseite? Deshalb lohnt es sich, die eigene BATNA vor der Verhandlung aktiv zu verbessern.',
            },
            {
              text: 'Aus dem souveränen Auftreten: Wer selbstbewusster wirkt, hat automatisch die stärkere Position.',
              correct: false,
              explanation:
                'Auftreten kann Wirkung unterstützen, ersetzt aber keine Alternativen. Wer selbstbewusst auftritt, aber keinen Plan B hat, muss am Ende doch jedes Angebot akzeptieren – die reale Macht liegt in den BATNAs, nicht in der Körperhaltung.',
            },
            {
              text: 'Aus der Hierarchie: Die ranghöhere Partei hat immer die größere Verhandlungsmacht.',
              correct: false,
              explanation:
                'Rang schafft keine Verhandlungsmacht, Alternativen tun es. Ein kleiner Lieferant mit vollen Auftragsbüchern verhandelt stärker als ein Konzern, der kurzfristig keinen Ersatz findet – entscheidend ist, wer den Abschluss dringender braucht.',
            },
          ],
        },
        {
          kind: 'scenario',
          id: 'negotiation-batna-s1',
          situation:
            'Du verhandelst für dein Unternehmen die Verlängerung eines Softwarevertrags. Der Account Manager eröffnet: „Die neue Lizenz kostet 120.000 Euro pro Jahr – das ist der Listenpreis, da ist kaum Spielraum." Du weißt aus deiner Vorbereitung: Ein Wettbewerbsprodukt würde euch inklusive Migration etwa 85.000 Euro im ersten Jahr kosten, und ihr habt es bereits erfolgreich getestet.',
          choices: [
            {
              text: 'Du benennst den Anker und rahmst neu: „120.000 liegt deutlich über dem Markt. Wir haben eine getestete Alternative bei 85.000 inklusive Migration. Wenn Sie im Bereich von 80.000 landen, reden wir über eine Verlängerung – sonst wechseln wir."',
              quality: 'best',
              feedback:
                'Sehr gut: Du lässt den Listenpreis-Anker nicht stehen, sondern setzt einen begründeten Gegenanker – gestützt auf eine echte, geprüfte BATNA. Genau dafür hast du sie aufgebaut. Dass du sie offenlegst, ist hier legitim, weil sie belastbar ist.',
            },
            {
              text: 'Du verhandelst vom genannten Preis aus: „120.000 ist zu viel – was geht denn noch? 110.000 vielleicht?"',
              quality: 'ok',
              feedback:
                'Du verhandelst – aber entlang seines Ankers. Mit jedem Gegenangebot in dieser Spanne bestätigst du den Rahmen von 120.000, obwohl deine BATNA bei 85.000 liegt. Du verschenkst damit voraussichtlich einen fünfstelligen Betrag pro Jahr.',
            },
            {
              text: 'Du stimmst zähneknirschend zu: Die Migration wäre eh anstrengend, und der Account Manager sagt ja, dass kaum Spielraum ist.',
              quality: 'bad',
              feedback:
                'Du schließt deutlich schlechter ab als deine BATNA – der Kardinalfehler. „Kaum Spielraum" ist eine Behauptung, kein Fakt, und Wechselaufwand hast du in den 85.000 bereits eingerechnet. Ohne den Vergleich zu nutzen, war deine ganze Vorbereitung umsonst.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'negotiation-batna-f1',
          task: 'Du willst in drei Monaten dein Gehalt neu verhandeln. Erstelle schriftlich deine Vorbereitung: (1) Was ist deine aktuelle BATNA? (2) Mit welchen zwei konkreten Schritten könntest du sie bis zum Gespräch verbessern? (3) Mit welchem begründeten Anker eröffnest du?',
          placeholder:
            'Meine BATNA heute: …\nSchritte zur Verbesserung: …\nMein Anker (mit Begründung): …',
          sampleSolution:
            'Meine BATNA heute: Im aktuellen Vertrag bleiben – solide, aber ohne Entwicklungsperspektive; kein externes Angebot in der Hand.\nSchritte zur Verbesserung: 1. In den nächsten sechs Wochen zwei Gespräche mit anderen Unternehmen führen, um mindestens ein konkretes Vergleichsangebot zu bekommen. 2. Intern prüfen, ob ein Rollenwechsel ins Nachbarteam möglich wäre (dort ist eine Senior-Stelle ausgeschrieben) – das wäre eine zweite Alternative ohne Arbeitgeberwechsel.\nMein Anker (mit Begründung): „Ich habe mir Marktdaten für meine Rolle und Region angesehen – vergleichbare Positionen liegen zwischen 70.000 und 80.000 Euro. Angesichts meiner Verantwortung für das Kundenportal und der Übernahme der Teamkoordination seit Januar halte ich 78.000 Euro für angemessen." (Ambitioniert, aber durch Marktdaten und Leistungen begründet – oberhalb meiner Zielzahl von 74.000, um Verhandlungsspielraum zu haben.)',
          checklist: [
            'Ich habe meine aktuelle BATNA ehrlich benannt (nicht schöngerechnet).',
            'Ich habe zwei konkrete, terminierbare Schritte zur Verbesserung meiner BATNA formuliert.',
            'Mein Anker ist ambitioniert, liegt aber in einem begründbaren Bereich.',
            'Ich habe den Anker mit nachvollziehbaren Kriterien hergeleitet (Marktdaten, Leistungen), nicht nur mit Wünschen.',
            'Ich habe eine Zielzahl und eine Untergrenze unterschieden.',
          ],
        },
        {
          kind: 'scenario',
          id: 'negotiation-batna-s2',
          situation:
            'Der Rahmenvertrag für die Weiterentwicklung einer Mendix-App läuft aus. Herr Kaiser aus dem Einkauf sagt: „Ein anderer Anbieter macht uns die Weiterentwicklung für 900 Euro am Tag. Sie liegen bei 1.100." Du weißt: Dein Team hat die App gebaut und kennt die SAP-Anbindung, ein neuer Anbieter bräuchte Wochen Einarbeitung. Und deine Firma hat genug andere Anfragen.',
          choices: [
            {
              text: '„Wir kommen Ihnen entgegen: 1.000 Euro, wenn Sie den Vertrag auf zwei Jahre verlängern. Dann haben Sie Planungssicherheit, und der Abstand zum anderen Angebot wird kleiner."',
              quality: 'ok',
              feedback:
                'Laufzeit gegen Preis zu tauschen ist eine gute Idee. Aber du nimmst die 900 Euro ungeprüft als Maßstab und bewegst dich schon in der ersten Runde auf seinen Anker zu. Ob das andere Angebot überhaupt vergleichbar ist, weißt du nicht.',
            },
            {
              text: '„Dann nehmen Sie doch den anderen Anbieter. Mal sehen, wie weit der ohne Kenntnis Ihrer App kommt. Wir haben genug andere Projekte."',
              quality: 'bad',
              feedback:
                'Deine BATNA ist stark, aber du setzt sie als Drohung ein. Herr Kaiser kann jetzt kaum noch nachgeben, ohne das Gesicht zu verlieren. Selbst wenn er bleibt, hast du die Zusammenarbeit beschädigt.',
            },
            {
              text: '„Danke, dass Sie das offen sagen. Enthalten die 900 Euro auch die Einarbeitung in Ihre App? Wir arbeiten ab dem ersten Tag weiter. Deshalb bleiben wir bei 1.100."',
              quality: 'best',
              feedback:
                'Du benennst den Anker, prüfst, ob er vergleichbar ist, und begründest deinen Satz mit dem, was der Kunde ohne dich erst aufbauen müsste. Deine eigene BATNA gibt dir die Ruhe, nicht nachzugeben. Du musst sie nicht als Drohung aussprechen.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'negotiation-batna-f2',
          task: 'Transfer auf deinen Alltag: Welche Verhandlung steht in den nächsten Wochen an oder liegt kurz zurück – ein Angebot, ein Change Request, ein Termin, Personal für dein Projekt, dein Gehalt? Bereite sie schriftlich vor: deine BATNA, deine Schmerzgrenze und dein Ziel, die vermutete BATNA der Gegenseite, deinen Anker mit Begründung und deine Antwort, falls die andere Seite zuerst eine Zahl nennt.',
          placeholder:
            'Verhandlung: …\nMeine BATNA: …\nSchmerzgrenze / Ziel: …\nBATNA der Gegenseite: …\nMein Anker mit Begründung: „…"\nWenn sie zuerst ankern: „…"',
          sampleSolution:
            'Für deine eigene Verhandlung gibt es keine einzig richtige Lösung. So kann eine vollständige Vorbereitung aussehen:\n\nVerhandlung: Change Request für ein Genehmigungs-Dashboard, Gespräch mit der Projektleiterin des Kunden am Dienstag.\nMeine BATNA: Ohne Einigung bleibt das Dashboard draußen, und das Team arbeitet wie geplant am Backlog weiter. Kein Verlust, aber auch kein Zusatzumsatz.\nSchmerzgrenze / Ziel: Unter 10 Tagen könnten wir nur ohne ausreichenden Test liefern, das ist meine Grenze. Ziel sind die geschätzten 14 Tage.\nBATNA der Gegenseite: Sie hat das Dashboard ihrem Bereichsleiter zum Quartalsende versprochen. Ein anderer Dienstleister müsste sich erst einarbeiten. Sie braucht die Einigung dringender als wir.\nMein Anker mit Begründung: „Wir schätzen 14 Tage. Die Aufschlüsselung nach Masken, Rechten und Test hänge ich an. Sie folgt denselben Sätzen wie die letzten drei Change Requests."\nWenn sie zuerst ankern: „Acht Tage überraschen mich. Welchen Umfang haben Sie dabei im Kopf? Dann zeige ich Ihnen, wo unsere Schätzung herkommt."',
          checklist: [
            'Ich habe meine BATNA konkret und ehrlich benannt, nicht schöngerechnet.',
            'Ich habe Schmerzgrenze und Ziel als zwei getrennte Werte festgelegt.',
            'Ich habe die BATNA der Gegenseite eingeschätzt und weiß, wer den Abschluss dringender braucht.',
            'Mein Anker ist ambitioniert und mit einem nachvollziehbaren Maßstab begründet.',
            'Ich habe eine Antwort vorbereitet, falls die andere Seite zuerst eine Zahl nennt.',
          ],
        },
      ],
    },
    {
      id: 'negotiation-objections',
      title: 'Einwandbehandlung & Überzeugen',
      theory: [
        {
          kind: 'text',
          heading: 'Die Demo, die mit „Wir melden uns" endet',
          body: 'Pre-Sales-Demo beim Kunden. Du zeigst eine Mendix-App für den Monatsabschluss, und Herr Vogt, Leiter Controlling, unterbricht: „Das ist uns zu teuer. Excel funktioniert doch auch." Du hältst sofort dagegen: Rollen und Rechte, Freigabe-Workflow, Audit-Trail, Schnittstelle zu SAP. Herr Vogt nickt, wird immer stiller und verabschiedet sich mit „Wir melden uns". Er meldet sich nicht.\n\nSpäter erfährst du, was los war: Herr Vogt hatte vor zwei Jahren ein Tool eingeführt, das gescheitert ist, und will kein zweites Mal vor der Geschäftsführung stehen. Der Preis war nicht das Hindernis, und deine Funktionsliste hat seine Sorge nicht einmal berührt. Diese Lektion zeigt dir, wie du einen Einwand erst verstehst und dann so beantwortest, dass dein Gegenüber seinen Nutzen erkennt.',
        },
        {
          kind: 'text',
          heading: 'Ein Einwand ist eine Information',
          body: '„Zu teuer." – „Dafür haben wir keine Zeit." – „Das haben wir schon mal probiert." Einwände gehören zu jedem Überzeugungsprozess, beim Kunden wie im Team. Die meisten Menschen argumentieren sofort dagegen und erzeugen damit Gegendruck, der den anderen nur tiefer in seine Ablehnung treibt.\n\nVerstehe einen Einwand zuerst als Information. Er zeigt, dass sich der andere mit deinem Vorschlag beschäftigt: Desinteresse äußert sich in Schweigen, nicht in Widerspruch. Die Kunst liegt darin, den Einwand ernst zu nehmen, seinen Kern zu verstehen und dann passgenau zu antworten. Daraus ergibt sich eine feste Reihenfolge.',
        },
        {
          kind: 'flow',
          title: 'Vom Einwand zur Antwort',
          steps: [
            { label: 'Annehmen', text: 'Ausreden lassen, nicht sofort widersprechen.' },
            { label: 'Präzisieren', text: 'Nachfragen, was genau gemeint ist.' },
            { label: 'Prüfen', text: 'Klären, ob es der wirkliche Grund ist.' },
            { label: 'Beantworten', text: 'Den wahren Kern anerkennen, mit Nutzen antworten.' },
          ],
          caption:
            'Erst verstehen, dann überzeugen. Wer bei Schritt 4 anfängt, antwortet oft auf den falschen Einwand.',
        },
        {
          kind: 'text',
          heading: 'Rückfrage: den Einwand präzisieren lassen',
          body: 'Die Rückfragetechnik dreht den Spieß um: Statt sofort zu antworten, lässt du den Einwand präzisieren. „Zu teuer – im Vergleich wozu?" oder „Was genau meinen Sie mit zu aufwendig – die Einführung oder den laufenden Betrieb?" Das hat drei Effekte: Du gewinnst Zeit, du zwingst Pauschalkritik zur Konkretisierung, und oft entkräftet sich der Einwand beim Präzisieren von selbst. Außerdem signalisiert die Rückfrage echtes Interesse statt Verteidigungsreflex.\n\nEine Rückfrage ist kein Verhör. Ein, zwei Fragen genügen, dann antwortest du. Einen Einwand auf später zu verschieben, hilft dagegen nicht: Unbeantwortet arbeitet er im Hintergrund weiter.',
        },
        {
          kind: 'example',
          title: 'Reaktion auf „Das ist uns zu teuer"',
          bad: '„Teuer? Also unsere Lösung hat immerhin eine KI-gestützte Analyse, ein konfigurierbares Dashboard, Single Sign-on, eine REST-API und über 40 Integrationen – das ist der Preis absolut wert, das kann sonst keiner am Markt."',
          good: '„Verstehe ich – zu teuer im Vergleich zu Ihrem Budget oder zu einem anderen Angebot? (Kunde: Zum Budget, wir haben 40.000 eingeplant.) Danke, das hilft. Dann lassen Sie uns schauen, welcher Leistungsumfang in die 40.000 passt – die Module für die Jahresabschlüsse, die Ihr Team die meiste Zeit kosten, bekommen wir darin unter."',
          note: 'Die erste Antwort verteidigt den Preis mit Funktionen, nach denen niemand gefragt hat. Die zweite findet mit einer Rückfrage heraus, dass es um eine Budgetgrenze geht, und macht daraus eine lösbare Aufgabe.',
        },
        {
          kind: 'text',
          heading: 'Einwand oder Vorwand?',
          body: 'Ein Einwand ist ein echtes sachliches Bedenken: Der andere hat ein reales Problem mit deinem Vorschlag (Budget, Risiko, Aufwand) und ist bei einer guten Antwort gesprächsbereit. Ein Vorwand ist ein vorgeschobener Grund: Die wahre Ablehnung liegt woanders (keine Entscheidungsbefugnis, kein Vertrauen, kein Interesse, eine schlechte Erfahrung), wird aber nicht ausgesprochen. Am Thema erkennst du den Unterschied nicht und am Tonfall auch nicht: Ein Preiseinwand kann eine echte Budgetgrenze sein oder fehlendes Vertrauen verdecken.\n\nGegen Vorwände kannst du nicht anargumentieren. Widerlegst du einen, taucht sofort der nächste auf. Der klassische Test ist die hypothetische Frage: „Angenommen, wir lösen das Budgetthema – würden Sie dann starten?" Kommt ein klares Ja, war es ein echter Einwand, und du weißt, woran du arbeiten musst. Kommt ein Zögern oder ein „Na ja, da wäre auch noch …", liegt das eigentliche Hindernis woanders. Das erfragst du dann behutsam.',
        },
        {
          kind: 'iceberg',
          title: 'Herr Vogt in der Demo: der Vorwand und der Grund dahinter',
          above: {
            label: 'Ausgesprochen: der Vorwand',
            items: ['„Das ist uns zu teuer."', '„Excel funktioniert doch auch."'],
          },
          below: {
            label: 'Nicht ausgesprochen: das Hindernis',
            items: [
              'Vor zwei Jahren ist ein Tool gescheitert, das er eingeführt hatte',
              'Er will kein zweites Mal vor der Geschäftsführung stehen',
            ],
          },
          caption:
            'Jedes Argument zum Preis trifft nur den Teil über der Wasserlinie. Die hypothetische Frage zeigt, ob darunter noch etwas liegt.',
        },
        {
          kind: 'example',
          title: 'Angebotsgespräch: „Für so ein Projekt haben wir gerade keine Zeit."',
          bad: '„Das ist kaum Aufwand für Sie. Wir brauchen nur zwei Workshops mit Ihren Key-Usern, den Rest machen wir."',
          good: '„Angenommen, wir legen den Start so, dass Ihr Team in den nächsten acht Wochen nur zwei Workshops hat – würden Sie dann starten? (Zögern.) Ich habe den Eindruck, es geht um mehr als die Zeit. Was müsste passieren, damit Sie sich mit dem Projekt sicher fühlen?"',
          note: 'Die erste Antwort widerlegt den Zeiteinwand und erfährt nichts. Die zweite prüft mit der hypothetischen Frage, ob er echt ist. Das Zögern zeigt, dass das Hindernis woanders liegt. Die offene Frage lädt ein, es zu nennen.',
        },
        {
          kind: 'text',
          heading: 'Bedingte Zustimmung: den wahren Kern anerkennen',
          body: 'Die bedingte Zustimmung (auch Ja-aber-Technik, besser: Ja-und-Technik) nimmt dem Gespräch die Konfrontation: Du erkennst den berechtigten Kern des Einwands an, bevor du deine Sicht ergänzt. „Sie haben recht, die Umstellung kostet zunächst Zeit – gerade deshalb lohnt der Blick auf die Monate danach: Ab dem zweiten Quartal spart das Team pro Woche etwa einen Tag Handarbeit."\n\nDie Zustimmung muss ehrlich sein. Ein gespieltes „Da haben Sie völlig recht, ABER …" durchschaut jeder, und das „aber" entwertet die Zustimmung. Setze deshalb mit „und" oder „gerade deshalb" fort. Du versteckst deine Meinung nicht, du schließt sie an den anerkannten Kern an, statt sie dagegenzusetzen.',
        },
        {
          kind: 'example',
          title:
            'E-Mail der Projektleiterin: „Die Key-User-Schulung können wir uns sparen. Die App ist doch selbsterklärend."',
          bad: '„Da haben Sie völlig recht, aber ohne Schulung wird es nach dem Go-live Probleme geben."',
          good: '„Die App ist tatsächlich einfach zu bedienen, das hat die Demo gezeigt. Gerade deshalb reicht eine kurze Schulung: zwei Stunden pro Standort statt eines ganzen Tages. Für Sie heißt das: Ihre Key-User beantworten die Fragen der Kollegen in der ersten Woche selbst, und es landet nicht alles bei Ihnen."',
          note: 'Das „aber" nimmt die Zustimmung sofort zurück, übrig bleibt eine Warnung. Die zweite Fassung erkennt den wahren Kern an, baut mit „gerade deshalb" darauf auf und endet mit einem Nutzen für die Projektleiterin.',
        },
        {
          kind: 'text',
          heading: 'Nutzenargumentation: Merkmal – Vorteil – Nutzen',
          body: 'Überzeugen scheitert oft nicht an schwachen Argumenten, sondern an falsch gebauten. Viele zählen Merkmale auf („Das Tool hat eine automatische Berichtsfunktion und eine API") und hoffen, dass der andere sich den Nutzen selbst zusammenreimt. Das tut er meist nicht, und lange Listen ermüden. Drei präzise Nutzenargumente schlagen zehn aufgezählte Funktionen.\n\nDie Nutzenargumentation baut jedes Argument in drei Stufen. Das Merkmal ist der Fakt und bleibt die Basis. Der Vorteil ist das, was er allgemein bringt. Der Nutzen ist das, was er für genau diesen Gesprächspartner bedeutet. Dafür musst du seine Interessen kennen, und hier schließt sich der Kreis zum Harvard-Konzept: Wer erst fragt und zuhört, kann danach Nutzen statt Merkmale argumentieren.',
        },
        {
          kind: 'flow',
          title: 'Ein Argument in drei Stufen',
          steps: [
            {
              marker: 'M',
              label: 'Merkmal',
              text: 'Das Tool erstellt die Monatsberichte automatisch.',
            },
            { marker: 'V', label: 'Vorteil', text: 'Die manuelle Auswertung entfällt.' },
            {
              marker: 'N',
              label: 'Nutzen',
              text: 'Die zwei Tage Excel zu Monatsbeginn fallen für dein Team weg.',
            },
          ],
          caption:
            'Derselbe Vorteil bedeutet für einen Controller etwas anderes als für eine Teamleiterin. Der Nutzen gehört immer zu einer Person.',
        },
        {
          kind: 'example',
          title: 'Herr Vogt in der Demo: „Excel funktioniert doch auch."',
          bad: '„Die App kann viel mehr als Excel: Rollen und Rechte, Freigabe-Workflow, Audit-Trail und eine Schnittstelle zu SAP."',
          good: '„Excel funktioniert, da haben Sie recht. Die App sammelt die Zahlen aller Standorte an einer Stelle, statt dass zwölf Dateien per Mail kommen. Für Sie heißt das: Der Abschluss steht am dritten Arbeitstag statt am sechsten, und niemand muss Versionen abgleichen. Wie lange dauert das bei Ihnen heute?"',
          note: 'Die Funktionsliste überlässt Herrn Vogt die Übersetzung. Die zweite Antwort erkennt den Kern an, führt ein Merkmal bis zum Nutzen für ihn und fragt nach, ob der Nutzen trifft.',
        },
        {
          kind: 'text',
          heading: 'Woran du die alten Reflexe bei dir erkennst',
          body: 'Einwände kommen, wenn du etwas durchsetzen willst. Genau dann springen diese Reflexe an:',
        },
        {
          kind: 'table',
          headers: ['Gewohnheit', 'Daran erkennst du sie', 'Gegenmittel'],
          rows: [
            [
              'Sofort dagegenhalten',
              'Du sagst „Das stimmt so nicht", bevor der andere fertig ist.',
              'Ausreden lassen und eine Rückfrage stellen.',
            ],
            [
              'Funktionen aufzählen',
              'Deine Antwort auf einen Einwand ist eine Liste von Funktionen.',
              'Ein Merkmal bis zum Nutzen für diese Person führen.',
            ],
            [
              'Gegen Vorwände argumentieren',
              'Du hast drei Einwände widerlegt, und ein vierter kommt.',
              'Die hypothetische Frage stellen, dann nach dem eigentlichen Grund fragen.',
            ],
            [
              'Gespielte Zustimmung',
              'Auf „Sie haben recht" folgt bei dir fast immer „aber".',
              'Nur zustimmen, wo du es meinst, und mit „gerade deshalb" weitermachen.',
            ],
            [
              'Einwand vertagen',
              '„Dazu kommen wir später", und später kommt nie.',
              'Jetzt aufnehmen oder sichtbar notieren und sagen, wann du antwortest.',
            ],
          ],
        },
        {
          kind: 'text',
          heading: 'Was du im Moment tun kannst',
          body: '1. Ausreden lassen, kurz Pause machen.\n2. Eine Rückfrage stellen: „Im Vergleich wozu?" oder „Was genau …?"\n3. Wenn du einen Vorwand vermutest: die hypothetische Frage.\n4. Den wahren Kern ehrlich anerkennen und mit „gerade deshalb" weitermachen.\n5. Mit einem Nutzen antworten, der an das Interesse deines Gegenübers anknüpft.\n6. Nachfragen, ob der Punkt damit geklärt ist.',
        },
        {
          kind: 'phrases',
          title: 'Sätze zum Mitnehmen',
          items: [
            {
              situation: 'Der Kunde sagt „zu teuer"',
              phrase: 'Zu teuer im Vergleich wozu: zu Ihrem Budget oder zu einem anderen Angebot?',
            },
            {
              situation: 'Ein Einwand bleibt pauschal',
              phrase: 'Was meinen Sie mit aufwendig: die Einführung oder den laufenden Betrieb?',
            },
            {
              situation: 'Du vermutest einen Vorwand',
              phrase: 'Angenommen, wir lösen das Budgetthema. Würden Sie dann starten?',
            },
            {
              situation: 'Nach der hypothetischen Frage zögert dein Gegenüber',
              phrase:
                'Ich habe den Eindruck, es geht noch um etwas anderes. Was müsste passieren, damit Sie sich sicher fühlen?',
            },
            {
              situation: 'Der Einwand hat einen wahren Kern',
              phrase:
                'Sie haben recht, die Umstellung kostet erst einmal Zeit. Gerade deshalb lohnt der Blick auf die Monate danach.',
            },
            {
              situation: 'Jemand sagt: „Das haben wir schon mal probiert"',
              phrase:
                'Was hat den Versuch damals scheitern lassen? Ich will verstehen, ob das heute noch gilt.',
            },
            {
              situation: 'Du willst wissen, ob der Einwand ausgeräumt ist',
              phrase: 'Ist der Punkt damit für Sie geklärt, oder fehlt noch etwas?',
            },
          ],
        },
        {
          kind: 'keypoints',
          title: 'Das Wichtigste in Kürze',
          points: [
            'Einwände sind Beschäftigung mit dem Vorschlag – Desinteresse schweigt. Nie sofort dagegenhalten.',
            'Einwand (echtes Bedenken) vom Vorwand (vorgeschobener Grund) trennen – Test: die hypothetische Frage „Angenommen, das wäre gelöst …?"',
            'Bedingte Zustimmung: berechtigten Kern ehrlich anerkennen, dann mit „und"/„gerade deshalb" ergänzen – nicht mit einem entwertenden „aber".',
            'Rückfragetechnik: Einwände präzisieren lassen („Zu teuer im Vergleich wozu?") statt reflexhaft zu verteidigen.',
            'Nutzenargumentation statt Merkmalsliste: Merkmal – Vorteil – konkreter Nutzen für genau diesen Gesprächspartner.',
          ],
        },
      ],
      exercises: [
        {
          kind: 'quiz',
          id: 'negotiation-objections-q1',
          question: 'Wie unterscheidest du einen echten Einwand von einem Vorwand?',
          options: [
            {
              text: 'Mit der hypothetischen Frage: „Angenommen, dieser Punkt wäre gelöst – würden Sie dann zustimmen?" Ein klares Ja deutet auf einen echten Einwand hin, Ausweichen auf einen Vorwand.',
              correct: true,
              explanation:
                'Richtig. Der echte Einwand ist das tatsächliche Hindernis – ist er ausgeräumt, steht der Zustimmung nichts im Weg. Beim Vorwand taucht nach der Lösung sofort das nächste „Problem" auf, weil der wahre Grund woanders liegt.',
            },
            {
              text: 'Einwände werden ruhig vorgetragen, Vorwände emotional und laut.',
              correct: false,
              explanation:
                'Tonfall ist kein verlässliches Kriterium – ein echtes Budgetproblem kann sehr emotional vorgetragen werden, ein Vorwand ganz ruhig. Entscheidend ist, ob hinter dem genannten Grund das wirkliche Hindernis steckt.',
            },
            {
              text: 'Vorwände erkennt man daran, dass sie sich auf den Preis beziehen – Preiseinwände sind immer vorgeschoben.',
              correct: false,
              explanation:
                'Nein: Preiseinwände können völlig echt sein (reale Budgetgrenzen) oder vorgeschoben (eigentlich fehlt das Vertrauen). Die Kategorie des Einwands sagt nichts über seine Echtheit – das klärt nur die hypothetische Frage oder behutsames Nachfragen.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'negotiation-objections-q2',
          question: 'Was unterscheidet eine Nutzenargumentation von einer Merkmalsliste?',
          options: [
            {
              text: 'Sie übersetzt jedes Merkmal über den allgemeinen Vorteil in einen konkreten Nutzen für genau diesen Gesprächspartner und dessen Interessen.',
              correct: true,
              explanation:
                'Genau – die Kette Merkmal → Vorteil → Nutzen. Der entscheidende letzte Schritt gelingt nur, wenn du die Interessen des anderen vorher erfragt hast: Derselbe Vorteil bedeutet für einen Controller etwas anderes als für eine Teamleiterin.',
            },
            {
              text: 'Sie nennt mehr Merkmale als eine normale Liste und wirkt dadurch überzeugender.',
              correct: false,
              explanation:
                'Eher das Gegenteil: Lange Merkmalslisten ermüden und überlassen dem Zuhörer die Übersetzungsarbeit. Drei präzise Nutzenargumente schlagen zehn aufgezählte Features.',
            },
            {
              text: 'Sie verzichtet ganz auf Fakten und argumentiert ausschließlich emotional.',
              correct: false,
              explanation:
                'Nein – das Merkmal (der Fakt) bleibt die Basis jedes Arguments. Die Nutzenargumentation ersetzt Fakten nicht, sie macht ihre Bedeutung für den konkreten Gesprächspartner sichtbar.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'negotiation-objections-q3',
          question:
            'Warum sollte die bedingte Zustimmung mit „und" oder „gerade deshalb" fortgesetzt werden statt mit „aber"?',
          options: [
            {
              text: 'Ein „aber" entwertet die vorausgegangene Zustimmung – das Gegenüber hört nur noch den Widerspruch und fühlt sich nicht ernst genommen.',
              correct: true,
              explanation:
                'Richtig. „Da haben Sie recht, ABER …" durchschaut jeder als rhetorisches Manöver: Die Zustimmung wirkt gespielt. „Gerade deshalb" oder „und" bauen dagegen auf dem anerkannten Kern auf, statt ihn wieder einzureißen.',
            },
            {
              text: 'Weil „aber" grammatikalisch nach einer Zustimmung nicht erlaubt ist.',
              correct: false,
              explanation:
                'Grammatikalisch ist das „aber" völlig korrekt – das Problem ist die Wirkung: Es signalisiert, dass die Zustimmung nur Taktik war, und erzeugt genau den Gegendruck, den die Technik vermeiden soll.',
            },
            {
              text: 'Damit das Gegenüber nicht merkt, dass man anderer Meinung ist.',
              correct: false,
              explanation:
                'Verschleierung ist nicht das Ziel – du ergänzt deine Sicht ja ausdrücklich. Es geht darum, den berechtigten Kern des Einwands ehrlich stehen zu lassen und die eigene Perspektive daran anzuschließen statt dagegenzusetzen.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'negotiation-objections-q4',
          question:
            'Was leistet die Rückfragetechnik bei einem Einwand wie „Das ist zu aufwendig"?',
          options: [
            {
              text: 'Sie lässt den Einwand präzisieren („Zu aufwendig – die Einführung oder der Betrieb?"), gewinnt Zeit, zwingt Pauschalkritik zur Konkretisierung und signalisiert echtes Interesse.',
              correct: true,
              explanation:
                'Genau – drei Effekte in einem Zug. Und oft entkräftet sich der Einwand beim Präzisieren von selbst, weil hinter der Pauschale nur ein einzelner, lösbarer Punkt steckt.',
            },
            {
              text: 'Sie bringt das Gegenüber durch gezielte Gegenfragen in Erklärungsnot, bis es den Einwand zurückzieht.',
              correct: false,
              explanation:
                'Das wäre ein Verhör, keine Rückfrage – und erzeugt Abwehr statt Gesprächsbereitschaft. Die Rückfrage dient dem Verstehen des Einwands, nicht dem Vorführen des Gegenübers.',
            },
            {
              text: 'Sie verschiebt die Antwort auf später, damit der Einwand im Gesprächsverlauf in Vergessenheit gerät.',
              correct: false,
              explanation:
                'Unbeantwortete Einwände verschwinden nicht – sie arbeiten im Hintergrund weiter und verhindern die Zustimmung. Die Rückfrage holt den Einwand gerade ins Zentrum, um ihn passgenau beantworten zu können.',
            },
          ],
        },
        {
          kind: 'scenario',
          id: 'negotiation-objections-s1',
          situation:
            'Du schlägst im Teammeeting vor, das manuelle Reporting durch ein automatisiertes Dashboard zu ersetzen. Dein Kollege Frank winkt ab: „Haben wir vor drei Jahren schon mal probiert, hat nicht funktioniert. Reine Zeitverschwendung."',
          choices: [
            {
              text: '„Guter Punkt – du warst damals ja dabei. Was genau hat den Versuch damals scheitern lassen? Ich will verstehen, ob die Gründe heute noch gelten."',
              quality: 'best',
              feedback:
                'Stark: Du erkennst den berechtigten Kern an (es gab einen gescheiterten Versuch, Frank hat Erfahrung damit) und nutzt die Rückfragetechnik. Entweder liefern seine Antworten echte Risiken, die du einplanen musst – oder es zeigt sich, dass die damaligen Gründe (z.B. fehlende Schnittstellen) heute weggefallen sind. Beides bringt dich weiter, und Frank wird vom Blockierer zum Experten.',
            },
            {
              text: '„Das war vor drei Jahren – die Tools sind heute viel besser. Schau mal, das neue Dashboard hat Echtzeitdaten, konfigurierbare Widgets und einen Export nach PowerPoint."',
              quality: 'ok',
              feedback:
                'Inhaltlich möglicherweise richtig, aber du überspringst Franks Erfahrung und antwortest mit einer Merkmalsliste statt mit Nutzen. Frank fühlt sich nicht ernst genommen und wird nachlegen („Das haben die damals auch versprochen") – du argumentierst jetzt gegen eine Wand.',
            },
            {
              text: '„Ach Frank, du bist doch grundsätzlich gegen alles Neue. Lass uns einfach abstimmen, dann sehen wir ja, was das Team denkt."',
              quality: 'bad',
              feedback:
                'Du machst aus dem Sacheinwand einen Angriff auf die Person und überrollst ihn per Abstimmung. Selbst wenn du die Abstimmung gewinnst: Frank wird die Einführung passiv ausbremsen – und sein womöglich berechtigtes Wissen über die damaligen Stolpersteine bekommst du nie zu hören.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'negotiation-objections-f1',
          task: 'Du willst deine Chefin überzeugen, eine Projektmanagement-Software einzuführen. Ihr wichtigstes Interesse: Sie verliert viel Zeit damit, sich Statusinformationen aus E-Mails und Zurufen zusammenzusuchen. Baue ein vollständiges Nutzenargument (Merkmal – Vorteil – Nutzen) und formuliere zusätzlich eine bedingte Zustimmung auf ihren erwarteten Einwand: „Noch ein Tool? Das Team ertrinkt jetzt schon in Software."',
          placeholder: 'Merkmal: …\nVorteil: …\nNutzen: …\nBedingte Zustimmung auf den Einwand: …',
          sampleSolution:
            'Merkmal: „Die Software hat ein zentrales Statusboard, auf dem jede Aufgabe mit Stand und Verantwortlichem sichtbar ist."\nVorteil: „Damit sind alle Projektinformationen an einem Ort, ohne dass jemand sie einsammeln muss."\nNutzen: „Für dich heißt das konkret: Statt dir vor dem Montagsmeeting die Stände aus zwölf E-Mails und drei Fluren zusammenzusuchen, öffnest du ein Board und siehst in zwei Minuten, wo jedes Projekt steht – und wo du eingreifen musst."\nBedingte Zustimmung: „Da sprichst du einen wichtigen Punkt an – wir haben wirklich schon viele Tools, und noch eins obendrauf wäre das Falsche. Gerade deshalb schlage ich vor, dass das neue Board zwei davon ersetzt: die Excel-Projektliste und den Status-Mailverteiler. Unterm Strich hätten wir danach ein Werkzeug weniger, nicht mehr."',
          checklist: [
            'Ich habe Merkmal, Vorteil und Nutzen sauber getrennt und alle drei Stufen formuliert.',
            'Mein Nutzen dockt konkret am genannten Interesse der Chefin an (Zeitverlust bei der Statussuche).',
            'Meine bedingte Zustimmung erkennt den berechtigten Kern des Einwands ehrlich an.',
            'Ich habe mit „gerade deshalb" oder „und" fortgesetzt statt mit einem entwertenden „aber".',
            'Ich habe auf eine reine Feature-Aufzählung verzichtet.',
          ],
        },
        {
          kind: 'scenario',
          id: 'negotiation-objections-s2',
          situation:
            'Anforderungs-Workshop beim Kunden. Du schlägst vor, das neue Reklamationsportal mit Mendix zu bauen. Herr Lange, Architekt des Kunden, verschränkt die Arme: „Low-Code ist doch was für Prototypen. Für unsere Kernprozesse ist das nichts."',
          choices: [
            {
              text: '„Das ist ein veraltetes Vorurteil. Mendix läuft heute bei großen Unternehmen mit Tausenden Nutzern, mit CI/CD und voller Skalierbarkeit."',
              quality: 'bad',
              feedback:
                'Du hältst sofort dagegen und nennst seine Erfahrung ein Vorurteil. Herr Lange muss jetzt sein Urteil verteidigen, und die Funktionsliste beantwortet keine Sorge, die du kennst.',
            },
            {
              text: '„Was macht Sie da skeptisch: Performance, Wartbarkeit oder etwas, das Sie erlebt haben? Dann zeige ich Ihnen gezielt, wie wir genau das lösen."',
              quality: 'best',
              feedback:
                'Die Rückfrage macht aus dem Pauschalurteil einen konkreten Punkt, auf den du passgenau antworten kannst. Herr Lange wird als Fachmann ernst genommen, und du erfährst, ob hinter dem Einwand eine schlechte Erfahrung steckt.',
            },
            {
              text: '„Die Sorge höre ich öfter. Wir haben schon mehrere Kernprozesse mit Mendix umgesetzt. Ich schicke Ihnen gern zwei Referenzprojekte dazu."',
              quality: 'ok',
              feedback:
                'Ruhig und mit Belegen, das ist besser als Widerspruch. Aber du antwortest auf einen Einwand, den du noch nicht verstanden hast. Geht es Herrn Lange um Wartbarkeit, helfen ihm Referenzen über Nutzerzahlen wenig.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'negotiation-objections-f2',
          task: 'Transfer auf deinen Alltag: Welcher Einwand begegnet dir immer wieder, oder welchen erwartest du im nächsten Termin – in einer Demo, einem Angebotsgespräch, einem Sprint-Review oder im Team? Schreib ihn wörtlich auf und bereite deine Antwort vor: eine Rückfrage, die hypothetische Frage für den Fall eines Vorwands, eine bedingte Zustimmung und ein Nutzenargument, das an das Interesse deines Gegenübers anknüpft.',
          placeholder:
            'Der Einwand: „…"\nWer sagt ihn, und was ist ihm wichtig: …\nMeine Rückfrage: „…"\nHypothetische Frage: „…"\nBedingte Zustimmung: „…"\nNutzen: „…"',
          sampleSolution:
            'Für deinen eigenen Einwand gibt es keine einzig richtige Lösung. So kann eine vollständige Vorbereitung aussehen:\n\nDer Einwand: „Automatisierte Tests? Dafür haben wir kein Budget." (Projektleiterin des Kunden, nächster Jour fixe)\nWer sagt ihn, und was ist ihr wichtig: Sie muss dem Lenkungsausschuss einen stabilen Go-live melden und hat ein festes Budget.\nMeine Rückfrage: „Kein Budget im Vergleich wozu – im aktuellen Sprint oder im Gesamtprojekt?"\nHypothetische Frage: „Angenommen, die Tests kosten im Gesamtprojekt nichts extra, weil dafür weniger manuell getestet wird – wären Sie dann dabei?"\nBedingte Zustimmung: „Sie haben recht, die Tests aufzusetzen kostet erst einmal drei Tage. Gerade deshalb schlage ich es jetzt vor, solange die App noch klein ist."\nNutzen: „Für Sie heißt das: Vor jedem Release läuft der Regressionstest in zehn Minuten statt an zwei Tagen mit Ihren Key-Usern. Ihr Go-live-Termin hängt dann nicht mehr an der Testphase."',
          checklist: [
            'Ich habe den Einwand wörtlich aufgeschrieben, nicht meine Deutung davon.',
            'Meine Rückfrage lässt den Einwand präzisieren, ohne zu verhören.',
            'Ich habe eine hypothetische Frage, mit der ich Einwand und Vorwand unterscheiden kann.',
            'Meine bedingte Zustimmung erkennt einen echten Kern an und geht mit „und" oder „gerade deshalb" weiter.',
            'Mein Nutzen knüpft an das an, was meinem Gegenüber wichtig ist, nicht an eine Funktion.',
          ],
        },
      ],
    },
  ],
}
