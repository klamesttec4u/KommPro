import type { Module } from '@/types/content'

export const everydayMindset: Module = {
  id: 'everyday-mindset',
  title: 'Mindset im Berufsalltag',
  description:
    'Was du dir selbst sagst, bestimmt, wie du auftrittst: den inneren Kritiker prüfen statt ihm zu gehorchen, im eigenen Einflussbereich handeln statt zu klagen, Fehler und Kritik verarbeiten, ohne dich kleinzumachen oder zu verteidigen – und Grenzen setzen gegenüber Anfragen, dem eigenen Perfektionismus und dem Vergleich mit anderen.',
  category: 'communication',
  lessons: [
    {
      id: 'everyday-inner-critic',
      title: 'Der innere Kritiker: wie Selbstgespräche deine Wirkung steuern',
      theory: [
        {
          kind: 'text',
          heading: 'Nina sieht das Problem – und schweigt',
          body: 'Dienstag, Architektur-Runde. Das Team stellt das Datenmodell für das neue Kundenportal vor. Nina, Entwicklerin im dritten Jahr, sieht sofort: Die geplante Verknüpfung zwischen Verträgen und Dokumenten wird bei zwei Millionen Datensätzen langsam. Sie holt Luft – und in ihrem Kopf läuft ein anderer Text: „Wenn das ein Problem wäre, hätte es der Architekt längst gesagt. Ich blamiere mich nur." Sie schreibt den Punkt in ihr Notizbuch und sagt nichts.\n\nDrei Wochen später scheitert der Lasttest an genau dieser Stelle. In der Nachbesprechung sagt der Projektleiter: „Das hätten wir früher sehen müssen." Nina hat es früher gesehen. Ihr hat kein Fachwissen gefehlt und keine Formulierung. Zwischen ihrer Beobachtung und ihrem Beitrag stand ein einziger Satz, den sie sich selbst gesagt hat. Diese Lektion zeigt, wie solche Sätze entstehen, woran du sie erkennst und wie du sie prüfst, statt ihnen zu gehorchen.',
        },
        {
          kind: 'text',
          heading: 'Nicht die Situation entscheidet, sondern deine Bewertung',
          body: 'Der Psychologe Albert Ellis hat den Zusammenhang in den 1950er-Jahren als ABC-Modell beschrieben:\n\nA – Auslöser: was tatsächlich passiert. Das Datenmodell wird vorgestellt, Nina sieht ein Risiko.\nB – Bewertung: was du dir dazu sagst. „Ich blamiere mich nur."\nC – Konsequenz: was du daraufhin fühlst und tust. Unsicherheit, Schweigen.\n\nWir erleben es so, als würde A direkt zu C führen: „Die Runde hat mich eingeschüchtert." Tatsächlich liegt B dazwischen, und B ist der einzige Teil, den du selbst geschrieben hast. Ein Kollege mit derselben Beobachtung und der Bewertung „Das spart uns später Ärger" hätte in derselben Runde gesprochen.\n\nDie Bewertung läuft schnell und leise ab. Meist bemerkst du nur das Ergebnis: ein flaues Gefühl, ein Stocken, den Impuls, lieber nichts zu sagen. Deshalb hält man sie leicht für eine Tatsache.',
        },
        {
          kind: 'cycle',
          title: 'Wie sich ein Gedanke selbst bestätigt',
          steps: [
            {
              label: 'Gedanke',
              text: '„Wenn ich das sage, blamiere ich mich."',
            },
            {
              label: 'Gefühl',
              text: 'Unsicherheit, Herzklopfen, Enge im Hals.',
            },
            {
              label: 'Verhalten',
              text: 'Du schweigst oder sprichst leise und mit Vorbehalt.',
            },
            {
              label: 'Ergebnis',
              text: 'Niemand greift deinen Punkt auf. Du wirkst unbeteiligt.',
            },
          ],
          center: '„Siehst du – ich habe nichts beizutragen."',
          caption:
            'Das Ergebnis wirkt wie ein Beweis für den Gedanken. Entstanden ist es aber durch das Verhalten, das der Gedanke ausgelöst hat. Unterbrechen kannst du den Kreislauf an zwei Stellen: beim Gedanken und beim Verhalten.',
        },
        {
          kind: 'text',
          heading: 'Der innere Kritiker will dich schützen',
          body: 'Die Stimme, die Nina zum Schweigen gebracht hat, wird oft „innerer Kritiker" genannt. Sie ist kein Feind. Ihre Aufgabe ist es, dich vor Blamage, Ablehnung und Fehlern zu bewahren – und sie erledigt diese Aufgabe mit den Regeln, die du irgendwann gelernt hast: in der Schule, im ersten Job, bei einem Chef, der Fehler vor versammelter Mannschaft kommentiert hat.\n\nSolche Regeln heißen Glaubenssätze: Überzeugungen über dich und die Welt, die du nicht mehr überprüfst, weil sie sich wie Wissen anfühlen. Typische Glaubenssätze im Berufsalltag:\n\n„Wer fragt, zeigt, dass er es nicht kann."\n„Ich darf erst etwas sagen, wenn ich hundertprozentig sicher bin."\n„Die anderen sind weiter als ich."\n„Wenn ich widerspreche, mag man mich nicht mehr."\n\nJeder dieser Sätze war einmal nützlich. Das Problem ist, dass der Kritiker sie auf jede Situation anwendet, auch auf solche, in denen sie dir schaden. Du musst ihn deshalb nicht bekämpfen oder zum Schweigen bringen. Es genügt, ihn wie einen übervorsichtigen Kollegen zu behandeln: anhören, prüfen, selbst entscheiden.',
        },
        {
          kind: 'text',
          heading: 'Fünf Denkfallen, in denen der Kritiker spricht',
          body: 'Der innere Kritiker argumentiert nicht sauber. Die kognitive Verhaltenstherapie nach Aaron Beck beschreibt typische Denkfehler, die immer wieder auftauchen. Wer sie beim Namen kennt, erkennt sie schneller – und ein erkannter Denkfehler verliert einen großen Teil seiner Kraft. Zu jeder Falle gehört eine Prüffrage, die den Gedanken wieder an die Tatsachen bindet.',
        },
        {
          kind: 'table',
          headers: ['Denkfalle', 'So klingt sie', 'Prüffrage'],
          rows: [
            [
              'Gedankenlesen',
              '„Der Kunde schaut aufs Handy – er findet meine Demo langweilig."',
              'Woher weiß ich das? Welche anderen Erklärungen gibt es?',
            ],
            [
              'Katastrophisieren',
              '„Wenn ich die Frage nicht beantworten kann, bin ich das Projekt los."',
              'Was passiert realistisch? Was wäre der wahrscheinlichste Verlauf?',
            ],
            [
              'Schwarz-Weiß-Denken',
              '„Die Präsentation war eine Katastrophe." (wegen eines Versprechers)',
              'Was genau lief schlecht, was lief gut? In Prozent?',
            ],
            [
              'Verallgemeinern',
              '„Ich kann einfach nicht vor Gruppen sprechen."',
              'Immer? Wann hat es zuletzt funktioniert?',
            ],
            [
              'Sollte-Sätze',
              '„Nach drei Jahren müsste ich das längst wissen."',
              'Wer sagt das? Würde ich das von einer Kollegin verlangen?',
            ],
          ],
        },
        {
          kind: 'example',
          title: 'Selbstgespräch vor dem Einwand in der Architektur-Runde',
          bad: '„Wenn das ein Problem wäre, hätte es längst jemand gesagt. Ich blamiere mich nur."',
          good: '„Ich sehe ein Risiko, das bisher niemand genannt hat. Ob es trägt, klärt sich in zwei Minuten, wenn ich es ausspreche – und nicht, wenn ich schweige."',
          note: 'Der erste Gedanke liest die Gedanken der anderen und sagt die Zukunft voraus. Der zweite hält sich an das, was Nina tatsächlich weiß: Sie hat etwas gesehen. Er verspricht nicht, dass sie recht hat – das macht ihn glaubwürdig.',
        },
        {
          kind: 'example',
          title: 'Der erste Satz des Redebeitrags',
          bad: '„Ist vielleicht eine dumme Frage, und ihr habt das sicher schon bedacht, aber … könnte das bei vielen Daten nicht irgendwie langsam werden?"',
          good: '„Ich sehe beim Datenmodell ein Risiko für den Lasttest: Die Verknüpfung zwischen Verträgen und Dokumenten wird bei zwei Millionen Datensätzen langsam. Haben wir dafür schon eine Lösung?"',
          note: 'Die Vorab-Entschuldigung ist der Kritiker, der laut mitspricht. Sie fordert die Runde auf, den Punkt nicht ernst zu nehmen. Die zweite Fassung nennt Beobachtung, Folge und eine offene Frage – ist der Punkt schon gelöst, kostet das niemanden das Gesicht.',
        },
        {
          kind: 'text',
          heading: 'Abstand gewinnen: „Ich habe den Gedanken, dass …"',
          body: 'Du kannst einem Gedanken nicht verbieten aufzutauchen. Du kannst aber verändern, wie nah er dir kommt. Eine einfache Technik aus der Akzeptanz- und Commitment-Therapie: Setze vor den Satz des Kritikers die Worte „Ich habe den Gedanken, dass …".\n\n„Ich blamiere mich" ist eine Aussage über die Wirklichkeit. „Ich habe den Gedanken, dass ich mich blamiere" ist eine Aussage über deinen Kopf. Der Inhalt bleibt gleich, aber du stehst jetzt neben dem Gedanken und nicht mehr in ihm – und von dort aus kannst du ihn prüfen.\n\nWas dagegen kaum hilft, sind Jubel-Parolen wie „Ich bin großartig, ich schaffe alles". Der Kritiker glaubt sie nicht, und du auch nicht. Wirksam ist ein Satz, der nüchtern und überprüfbar ist: „Ich habe dieses Thema zwei Tage lang analysiert. Ich darf dazu etwas sagen."',
        },
        {
          kind: 'flow',
          title: 'Vier Schritte, wenn der Kritiker sich meldet',
          steps: [
            {
              label: 'Bemerken',
              text: 'Das Signal erkennen: Stocken, flaues Gefühl, der Impuls zu schweigen.',
            },
            {
              label: 'Benennen',
              text: '„Ich habe den Gedanken, dass …" – den Satz wörtlich fassen.',
            },
            {
              label: 'Prüfen',
              text: 'Welche Denkfalle ist es? Was weiß ich wirklich?',
            },
            {
              label: 'Handeln',
              text: 'Den kleinsten Schritt tun: einen Satz sagen, eine Frage stellen.',
            },
          ],
          caption:
            'Im Meeting dauert das wenige Sekunden. Der vierte Schritt ist der wichtigste: Erst das neue Verhalten liefert dem Kreislauf ein anderes Ergebnis.',
        },
        {
          kind: 'example',
          title: 'Abends nach einem holprigen Status-Update',
          bad: '„Das war peinlich. Ich kann einfach nicht präsentieren."',
          good: '„Der Einstieg war zu lang, und die wichtigste Zahl kam erst nach drei Minuten. Die Rückfragen habe ich sicher beantwortet. Nächstes Mal: Zahl zuerst."',
          note: 'Der erste Satz verallgemeinert und urteilt über die ganze Person – daraus folgt nichts, was du ändern könntest. Der zweite beschreibt Verhalten, trennt Gelungenes von Misslungenem und endet mit einem Vorsatz für das nächste Mal.',
        },
        {
          kind: 'example',
          title: 'In der Demo: Der Fachbereichsleiter schaut aufs Handy',
          bad: 'Du denkst: „Er findet es langweilig." Du sprichst schneller, überspringst zwei Funktionen und bist nach der halben Zeit fertig.',
          good: 'Du denkst: „Ich weiß nicht, warum er aufs Handy schaut." Du fragst: „Passt das Tempo für Sie, oder soll ich direkt zu den Auswertungen springen?"',
          note: 'Gedankenlesen ersetzt eine Frage durch eine Vermutung – und du richtest dein Verhalten nach der Vermutung. Die Rückfrage kostet fünf Sekunden und liefert die einzige Information, die zählt: was dein Gegenüber wirklich braucht.',
        },
        {
          kind: 'text',
          heading: 'Typische Muster – und wie du sie bei dir findest',
          body: 'Der Kritiker zeigt sich selten als ausformulierter Satz. Du erkennst ihn eher an dem, was du tust oder lässt. Geh die Tabelle mit den Meetings der letzten zwei Wochen im Kopf durch: Welches Muster kommt dir bekannt vor?',
        },
        {
          kind: 'table',
          headers: ['Gewohnheit', 'Daran erkennst du sie', 'Gegenmittel'],
          rows: [
            [
              'Schweigen aus Vorsicht',
              'Du hast im Meeting einen Punkt im Kopf und sagst ihn erst danach dem Kollegen auf dem Flur.',
              'Vor dem Termin einen Beitrag festlegen und ihn in den ersten zehn Minuten bringen.',
            ],
            [
              'Vorab-Entschuldigung',
              'Deine Beiträge beginnen mit „Vielleicht ist das Quatsch, aber …" oder „Nur ganz kurz …".',
              'Den ersten Satz mit der Sache beginnen: „Ich sehe ein Risiko bei …".',
            ],
            [
              'Nachträgliches Grübeln',
              'Du spielst abends einen einzelnen Satz aus dem Termin immer wieder durch.',
              'Einmal aufschreiben: Was lief gut, was ändere ich? Dann ist das Thema abgeschlossen.',
            ],
            [
              'Lob wegerklären',
              'Auf Anerkennung antwortest du mit „Das war nichts Besonderes" oder „Da hatte ich Glück".',
              '„Danke" sagen und einen Satz dazu, was du dafür getan hast.',
            ],
            [
              'Jubel-Parolen',
              'Du redest dir vor dem Termin ein, alles werde perfekt – und bist beim ersten Stolperer doppelt verunsichert.',
              'Einen nüchternen, überprüfbaren Satz wählen: „Ich bin vorbereitet und kann nachfragen."',
            ],
          ],
        },
        {
          kind: 'phrases',
          title: 'Sätze zum Mitnehmen',
          items: [
            {
              situation:
                'Der Kritiker meldet sich, und du willst Abstand gewinnen (Selbstgespräch)',
              phrase:
                'Ich habe den Gedanken, dass ich mich blamiere. Das ist ein Gedanke, kein Befund.',
            },
            {
              situation: 'Du bist unsicher, ob dein Punkt schon bedacht wurde',
              phrase: 'Ich sehe hier ein Risiko – haben wir dafür schon eine Lösung?',
            },
            {
              situation: 'Du willst eine Frage stellen, ohne dich kleinzumachen',
              phrase:
                'Damit ich es richtig einordne: Wie hängt das mit dem Freigabeprozess zusammen?',
            },
            {
              situation: 'Du deutest das Verhalten deines Gegenübers und merkst es',
              phrase: 'Passt das Tempo für Sie, oder soll ich an eine andere Stelle springen?',
            },
            {
              situation: 'Jemand lobt deine Arbeit',
              phrase: 'Danke, das freut mich. Ich habe viel Zeit in die Fehlerfälle gesteckt.',
            },
            {
              situation: 'Nach einem Termin, der nicht rund lief (Selbstgespräch)',
              phrase:
                'Was genau lief schlecht, was lief gut – und was mache ich nächstes Mal anders?',
            },
          ],
        },
        {
          kind: 'keypoints',
          title: 'Das Wichtigste in Kürze',
          points: [
            'Zwischen Situation und Reaktion liegt deine Bewertung (ABC-Modell). Sie ist der Teil, den du verändern kannst.',
            'Gedanke, Gefühl, Verhalten und Ergebnis bilden einen Kreislauf: Wer aus Angst vor Blamage schweigt, erzeugt den „Beweis", dass er nichts beizutragen hat.',
            'Der innere Kritiker will dich schützen und wendet dafür alte Glaubenssätze an. Du musst ihn nicht bekämpfen, sondern prüfen.',
            'Fünf Denkfallen erkennst du am Klang: Gedankenlesen, Katastrophisieren, Schwarz-Weiß-Denken, Verallgemeinern, Sollte-Sätze.',
            '„Ich habe den Gedanken, dass …" schafft Abstand. Nüchterne, überprüfbare Sätze wirken, Jubel-Parolen nicht.',
            'Entscheidend ist der kleinste nächste Schritt: ein Satz, eine Frage. Erst neues Verhalten liefert ein neues Ergebnis.',
          ],
        },
      ],
      exercises: [
        {
          kind: 'quiz',
          id: 'everyday-inner-critic-q1',
          question:
            'Zwei Entwickler bekommen im Review dieselbe kritische Rückfrage. Der eine ist danach verunsichert, der andere neugierig. Wie erklärt das ABC-Modell den Unterschied?',
          options: [
            {
              text: 'Der Auslöser ist gleich, aber die Bewertung dazwischen ist verschieden – und sie bestimmt Gefühl und Verhalten.',
              correct: true,
              explanation:
                'Genau. A (die Rückfrage) ist identisch. B („Er hält mich für unfähig" gegen „Gut, dass er genau hinschaut") führt zu unterschiedlichen Konsequenzen.',
            },
            {
              text: 'Der eine ist von Natur aus selbstbewusster, daran lässt sich nichts ändern.',
              correct: false,
              explanation:
                'Das Modell sagt gerade das Gegenteil: Die Reaktion hängt an der Bewertung, und Bewertungen lassen sich bemerken, prüfen und verändern.',
            },
            {
              text: 'Die Rückfrage war beim einen schärfer formuliert als beim anderen.',
              correct: false,
              explanation:
                'In der Aufgabe ist die Rückfrage dieselbe. Der Unterschied entsteht nicht im Auslöser, sondern in dem, was jeder sich dazu sagt.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'everyday-inner-critic-q2',
          question:
            'Du hast dem Kunden vor zwei Tagen ein Konzept geschickt und noch keine Antwort. Du denkst: „Er ist bestimmt unzufrieden und überlegt, wie er es mir sagt." Welche Denkfalle ist das?',
          options: [
            {
              text: 'Gedankenlesen',
              correct: true,
              explanation:
                'Richtig. Du kennst nur die Tatsache „keine Antwort". Was der Kunde denkt, hast du dazuerfunden. Urlaub, volle Woche oder interne Abstimmung sind genauso möglich.',
            },
            {
              text: 'Sollte-Sätze',
              correct: false,
              explanation:
                'Ein Sollte-Satz wäre: „Ich hätte ein besseres Konzept schreiben müssen." Hier unterstellst du dem Kunden einen Gedanken – das ist Gedankenlesen.',
            },
            {
              text: 'Schwarz-Weiß-Denken',
              correct: false,
              explanation:
                'Schwarz-Weiß-Denken kennt nur „perfekt" oder „Katastrophe". Hier geht es darum, dass du zu wissen glaubst, was im Kopf des anderen vorgeht.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'everyday-inner-critic-q3',
          question:
            'Vor einer Präsentation willst du dem inneren Kritiker etwas entgegensetzen. Welcher Satz hilft am ehesten?',
          options: [
            {
              text: '„Ich habe die Zahlen zweimal geprüft und kenne das Thema besser als jeder im Raum. Wenn ich etwas nicht weiß, reiche ich es nach."',
              correct: true,
              explanation:
                'Der Satz ist nüchtern und überprüfbar, und er hat einen Plan für den Fall, dass etwas schiefgeht. Genau deshalb kannst du ihn dir glauben.',
            },
            {
              text: '„Ich bin der beste Präsentator der Firma, das wird perfekt."',
              correct: false,
              explanation:
                'Jubel-Parolen glaubt dir dein eigener Kopf nicht – und beim ersten Versprecher bricht die Behauptung zusammen und verunsichert dich doppelt.',
            },
            {
              text: '„Ich darf jetzt einfach nicht nervös sein."',
              correct: false,
              explanation:
                'Das ist ein Sollte-Satz und ein Verbot zugleich. Er erhöht den Druck, statt ihn zu senken, und gibt dir nichts, woran du dich halten kannst.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'everyday-inner-critic-q4',
          question: 'Wozu dient die Formulierung „Ich habe den Gedanken, dass …"?',
          options: [
            {
              text: 'Sie schafft Abstand: Aus einer scheinbaren Tatsache wird ein Gedanke, den du prüfen kannst.',
              correct: true,
              explanation:
                'Genau. Der Inhalt bleibt gleich, aber du stehst neben dem Gedanken statt in ihm – das ist die Voraussetzung, um ihn zu prüfen.',
            },
            {
              text: 'Sie sorgt dafür, dass der Gedanke verschwindet.',
              correct: false,
              explanation:
                'Gedanken lassen sich nicht abschalten, und das ist auch nicht das Ziel. Es geht darum, dass du nicht mehr automatisch nach ihnen handelst.',
            },
            {
              text: 'Sie ersetzt den negativen Gedanken durch einen positiven.',
              correct: false,
              explanation:
                'Ersetzt wird nichts. Die Formulierung verändert nur dein Verhältnis zum Gedanken: Du behandelst ihn als Gedanken, nicht als Befund.',
            },
          ],
        },
        {
          kind: 'scenario',
          id: 'everyday-inner-critic-s1',
          situation:
            'Großes Projekt-Kick-off mit zwanzig Personen. Der Programmleiter verwendet zum dritten Mal eine Abkürzung, die du nicht kennst, und sie scheint für deine Aufgabe wichtig zu sein. In deinem Kopf: „Alle anderen wissen das. Wenn ich frage, bin ich der Einzige, der es nicht verstanden hat."',
          choices: [
            {
              text: 'Du meldest dich an einer passenden Stelle: „Kurze Verständnisfrage, damit ich es für mein Arbeitspaket richtig einordne: Wofür steht die Abkürzung genau?"',
              quality: 'best',
              feedback:
                'Du hast den Gedanken als Gedankenlesen erkannt und trotzdem gehandelt. Die Frage ist ohne Entschuldigung gestellt und nennt den Grund. Erfahrungsgemäß sind mehrere im Raum froh, dass jemand fragt.',
            },
            {
              text: 'Du schreibst die Abkürzung auf und fragst nach dem Termin einen Kollegen, dem du vertraust.',
              quality: 'ok',
              feedback:
                'Du bekommst die Information, das ist besser als nichts. Aber du folgst dem Rest des Termins mit einer Lücke, und der Kritiker hat gelernt, dass Schweigen funktioniert. Beim nächsten Mal wird es nicht leichter.',
            },
            {
              text: 'Du fragst nicht und suchst abends im Intranet, bis du eine Erklärung findest, die ungefähr passen könnte.',
              quality: 'bad',
              feedback:
                'Du arbeitest mit einer Vermutung weiter und riskierst, dein Arbeitspaket falsch zu verstehen. Der Kreislauf läuft durch: Der Gedanke hat dein Verhalten bestimmt, und das Ergebnis – du weißt es immer noch nicht sicher – bestätigt ihn.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'everyday-inner-critic-f1',
          task: 'Formuliere drei Sätze des inneren Kritikers um. Benenne zu jedem die Denkfalle und schreibe einen nüchternen, überprüfbaren Satz, den du dir stattdessen sagen kannst:\n\n1. „Der Architekt hat die Stirn gerunzelt – mein Vorschlag ist Unsinn."\n2. „Ich habe mich einmal verhaspelt, die ganze Präsentation war schlecht."\n3. „Nach zwei Jahren im Projekt müsste ich das längst wissen."',
          placeholder:
            '1. Denkfalle: …\n   Neuer Satz: „…"\n2. Denkfalle: …\n   Neuer Satz: „…"\n3. Denkfalle: …\n   Neuer Satz: „…"',
          sampleSolution:
            '1. Denkfalle: Gedankenlesen.\n   Neuer Satz: „Er hat die Stirn gerunzelt. Ich weiß nicht, warum – ich frage ihn, wo er Bedenken hat."\n2. Denkfalle: Schwarz-Weiß-Denken.\n   Neuer Satz: „Ein Versprecher in zwanzig Minuten. Die Struktur hat getragen, und die Rückfragen konnte ich beantworten."\n3. Denkfalle: Sollte-Satz.\n   Neuer Satz: „Dieses Thema kam in meinen Aufgaben bisher nicht vor. Ich frage heute nach und weiß es dann."',
          checklist: [
            'Ich habe zu jedem Satz die passende Denkfalle benannt.',
            'Meine neuen Sätze enthalten nur, was ich tatsächlich weiß oder überprüfen kann.',
            'Keiner meiner Sätze ist eine Jubel-Parole („Ich bin super").',
            'Mindestens zwei Sätze enden mit etwas, das ich tun kann.',
          ],
        },
        {
          kind: 'scenario',
          id: 'everyday-inner-critic-s2',
          situation:
            'Anforderungs-Workshop beim Kunden. Vor einer halben Stunde hast du gesagt, der Excel-Export sei im Standard enthalten. Jetzt fällt dir ein: Das stimmt nur für einfache Listen, nicht für die verschachtelte Auswertung, um die es hier geht. Der Kunde plant gerade mit deiner Aussage weiter. In deinem Kopf: „Wenn ich das jetzt korrigiere, halten mich alle für inkompetent."',
          choices: [
            {
              text: 'Du korrigierst bei der nächsten Gelegenheit in zwei Sätzen: „Ich muss eine Aussage von vorhin korrigieren: Der Standard-Export deckt einfache Listen ab, die verschachtelte Auswertung nicht. Dafür schätze ich den Aufwand und bringe ihn morgen mit."',
              quality: 'best',
              feedback:
                'Kurz, sachlich, mit nächstem Schritt. Der Kunde plant auf richtiger Grundlage weiter, und du zeigst, dass man sich auf deine Aussagen verlassen kann – gerade weil du sie korrigierst. Der Gedanke „alle halten mich für inkompetent" war Katastrophisieren.',
            },
            {
              text: 'Du korrigierst sofort und entschuldigst dich ausführlich: wie unangenehm dir das sei, dass dir so etwas sonst nie passiere und dass du hoffst, der Kunde habe jetzt keinen falschen Eindruck.',
              quality: 'ok',
              feedback:
                'Die Korrektur ist richtig und rechtzeitig. Die lange Entschuldigung macht aus einer Kleinigkeit ein Thema und lenkt die Aufmerksamkeit von der Sache auf dich. Hier spricht der Kritiker laut mit – zwei Sätze hätten genügt.',
            },
            {
              text: 'Du sagst nichts und nimmst dir vor, das Thema nach dem Workshop intern zu klären. Vielleicht lässt sich der Export ja doch irgendwie mit dem Standard lösen.',
              quality: 'bad',
              feedback:
                'Der Kunde plant mit einer falschen Annahme weiter, und der Fehler wird mit jedem Tag teurer. Fällt er später auf, steht nicht mehr ein kleiner Irrtum im Raum, sondern die Frage, warum du nichts gesagt hast.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'everyday-inner-critic-f2',
          task: 'Transfer auf deinen Alltag: Nimm eine Situation der letzten vier Wochen, in der du etwas nicht gesagt, nicht gefragt oder nicht gezeigt hast, obwohl du es wolltest. Analysiere sie mit dem ABC-Modell: Was war der Auslöser, was hast du dir gesagt, was war die Folge? Benenne die Denkfalle, prüfe den Gedanken und schreibe auf, was du beim nächsten Mal konkret tust.',
          placeholder:
            'A – Auslöser: …\nB – mein Gedanke, wörtlich: „…"\nC – Gefühl und Verhalten: …\nDenkfalle: …\nWas ich wirklich weiß: …\nMein kleinster Schritt beim nächsten Mal: …',
          sampleSolution:
            'Für deine eigene Situation gibt es keine einzig richtige Lösung. So kann eine vollständige Analyse aussehen:\n\nA – Auslöser: Im Sprint-Planning wurde meine Aufgabe auf drei Tage geschätzt. Ich hielt fünf für realistisch.\nB – mein Gedanke, wörtlich: „Wenn ich widerspreche, denken alle, ich bin langsam."\nC – Gefühl und Verhalten: Unbehagen. Ich habe genickt und die Aufgabe am Ende mit zwei Abenden Mehrarbeit geliefert.\nDenkfalle: Gedankenlesen.\nWas ich wirklich weiß: Die Schnittstelle hat vier Fehlerfälle, die in der Schätzung fehlten. Niemand hat gesagt, dass ich langsam bin.\nMein kleinster Schritt beim nächsten Mal: Ein Satz im Planning: „Ich sehe fünf Tage, weil die vier Fehlerfälle noch nicht enthalten sind."',
          checklist: [
            'Ich habe Auslöser und Bewertung getrennt aufgeschrieben.',
            'Mein Gedanke steht wörtlich da, nicht als Zusammenfassung.',
            'Ich habe die Denkfalle benannt.',
            'Unter „Was ich wirklich weiß" stehen nur Tatsachen.',
            'Mein nächster Schritt ist so klein, dass ich ihn im nächsten Termin tun kann.',
          ],
        },
      ],
    },
    {
      id: 'everyday-influence',
      title: 'Einflussbereich statt Opferhaltung: handeln, wenn andere Druck machen',
      theory: [
        {
          kind: 'text',
          heading: 'Eine E-Mail am Freitagnachmittag',
          body: 'Freitag, 16:40 Uhr. Der Kunde schreibt: Der Go-live wird um drei Wochen vorgezogen, der Vorstand will das Portal zur Hausmesse zeigen. Felix und Aylin arbeiten im selben Team und lesen dieselbe E-Mail.\n\nFelix verbringt den Montag in der Teeküche: „Die haben keine Ahnung, was das bedeutet. Typisch. Da kann man jetzt eh nichts machen." Dann arbeitet er drei Wochen lang jeden Abend länger, streicht stillschweigend Tests und liefert zum Termin ein Release mit Fehlern. Aylin ärgert sich genauso. Am Montagmorgen nimmt sie sich eine halbe Stunde und schreibt drei Listen: was sie selbst entscheidet, wo sie mitreden kann und was feststeht. Mittags hat sie einen Vorschlag für die Projektleiterin: drei Kernfunktionen zum neuen Termin, Export und Archiv zwei Wochen später. Der Kunde stimmt zu.\n\nBeide hatten denselben Druck und dieselben Rechte. Der Unterschied lag darin, wohin sie ihre Aufmerksamkeit gerichtet haben. Darum geht es in dieser Lektion.',
        },
        {
          kind: 'text',
          heading: 'Drei Kreise: Kontrolle, Einfluss, Interesse',
          body: 'Stephen Covey unterscheidet in „Die 7 Wege zur Effektivität" (1989) zwei Bereiche: den Interessenbereich – alles, was dich betrifft und beschäftigt – und darin den kleineren Einflussbereich – alles, woran du etwas ändern kannst. In der Praxis hat sich eine Fassung mit drei Kreisen durchgesetzt, weil sie eine wichtige Unterscheidung ergänzt:\n\nKontrolle: Was du allein entscheidest. Deine Vorbereitung, deine Schätzung, deine Wortwahl, dein nächster Schritt.\nEinfluss: Was andere entscheiden, du aber mitgestalten kannst – durch Vorschläge, Informationen, Fragen, deine Beziehung zu den Entscheidern.\nInteresse: Was dich betrifft, ohne dass du etwas daran ändern kannst. Die Budgetlage des Kunden, eine Umorganisation, eine Entscheidung von gestern.\n\nDer Vorstandsbeschluss zur Hausmesse liegt im äußeren Kreis. Der Umfang zum neuen Termin liegt im mittleren. Ob Aylin einen Vorschlag schreibt, liegt im inneren.',
        },
        {
          kind: 'circles',
          title: 'Wohin gehört das, was dich gerade ärgert?',
          rings: [
            {
              label: 'Kontrolle – das entscheidest du',
              items: [
                'deine Vorbereitung',
                'deine Schätzung',
                'deine Wortwahl',
                'dein nächster Schritt',
              ],
            },
            {
              label: 'Einfluss – das kannst du mitgestalten',
              items: ['Umfang zum Termin', 'Prioritäten im Team', 'Erwartungen des Kunden'],
            },
            {
              label: 'Interesse – das betrifft dich nur',
              items: [
                'Vorstandsbeschluss',
                'Budget des Kunden',
                'Umorganisation',
                'was gestern war',
              ],
            },
          ],
          caption:
            'Deine Energie wirkt von innen nach außen: Was du im inneren Kreis tust, verschiebt etwas im mittleren. Am äußeren Kreis ändert Ärger nichts.',
        },
        {
          kind: 'text',
          heading: 'Wohin die Energie geht, dort wächst etwas',
          body: 'Coveys Beobachtung: Wer seine Energie im Einflussbereich einsetzt, dessen Einfluss wächst. Aylin wird nach ihrem Vorschlag bei der nächsten Terminfrage vorher gefragt. Wer seine Energie in den äußeren Kreis steckt – in Klagen über Kunden, Vorstände und Umstände –, dessen Einfluss schrumpft: Man hört ihm zu, aber man fragt ihn nicht mehr.\n\nDie Psychologie kennt dazu den Begriff der Kontrollüberzeugung (Julian Rotter, 1966): die Erwartung, ob das, was dir passiert, eher von deinem Handeln abhängt oder von äußeren Umständen. Sie ist keine feste Eigenschaft. Sie bildet sich aus Erfahrungen – und jede Situation, in der du handelst und etwas bewegst, verschiebt sie ein Stück.\n\nWichtig ist die Grenze nach der anderen Seite. Proaktiv heißt nicht, alles zu schultern. Felix hat drei Wochen lang Abende investiert und damit ein Problem getragen, das er nie besprochen hat. Das ist keine Verantwortung, sondern Opferhaltung mit Überstunden: Er hat den äußeren Kreis für unveränderlich erklärt und den mittleren gar nicht betreten.',
        },
        {
          kind: 'text',
          heading: 'Du hörst es an der Sprache',
          body: 'Ob jemand gerade im äußeren oder im inneren Kreis unterwegs ist, erkennst du an seinen Sätzen – auch an deinen eigenen. Reaktive Sprache beschreibt dich als jemanden, dem etwas geschieht. Proaktive Sprache beschreibt dich als jemanden, der wählt. Der Unterschied ist keine Kosmetik: Wer „Ich muss" sagt, sucht nicht mehr nach Alternativen. Wer „Ich entscheide mich dafür, weil …" sagt, hat sie geprüft.',
        },
        {
          kind: 'table',
          headers: ['Reaktiv', 'Proaktiv', 'Was sich dadurch ändert'],
          rows: [
            [
              '„Da kann man nichts machen."',
              '„Den Termin entscheiden wir nicht. Den Umfang können wir vorschlagen."',
              'Aus einem Urteil wird eine Sortierung in fest und beweglich.',
            ],
            [
              '„Ich muss das jetzt auch noch machen."',
              '„Ich übernehme das. Dafür rückt das Testkonzept auf nächste Woche."',
              'Die Folge wird ausgesprochen und damit verhandelbar.',
            ],
            [
              '„Mir hat das keiner gesagt."',
              '„Mir fehlt die Information. Ich frage heute nach."',
              'Aus einem Vorwurf wird ein nächster Schritt.',
            ],
            [
              '„Der Kunde liefert nie rechtzeitig."',
              '„Die Testdaten fehlen zum dritten Mal. Ich schlage ihm einen festen Liefertermin vor."',
              'Aus einer Eigenschaft des anderen wird ein lösbares Problem.',
            ],
            [
              '„Wenn die endlich entscheiden würden …"',
              '„Was brauchen Sie von mir, um bis Freitag entscheiden zu können?"',
              'Du wartest nicht auf die Entscheidung, du bereitest sie vor.',
            ],
          ],
        },
        {
          kind: 'example',
          title: 'Montag im Team-Call: Der Kunde hat den Go-live vorgezogen',
          bad: '„Das ist völlig unrealistisch. Die haben keine Ahnung, was das für uns bedeutet. Da können wir jetzt eh nichts machen."',
          good: '„Der Termin steht, den entscheiden wir nicht. Was wir vorschlagen können, ist der Umfang: Antrag, Freigabe und Übersicht schaffen wir bis dahin, Export und Archiv zwei Wochen später. Soll ich das für den Kunden auf einer Seite aufbereiten?"',
          note: 'Die erste Reaktion ist verständlich und folgenlos. Die zweite trennt das Feste vom Beweglichen und endet mit einem Angebot. Der Ärger ist derselbe – aber er wird in einen Vorschlag übersetzt, über den jemand entscheiden kann.',
        },
        {
          kind: 'example',
          title: 'Die Teamleiterin gibt dir eine Zusatzaufgabe',
          bad: 'Du sagst: „Okay." Am Abend sagst du zu Hause: „Ich muss jetzt auch noch die Schulungsunterlagen machen, obwohl ich keine Zeit habe."',
          good: '„Die Schulungsunterlagen kann ich übernehmen. Dann wird das Testkonzept nicht bis Freitag fertig, sondern bis Mittwoch darauf. Passt das, oder hat das Testkonzept Vorrang?"',
          note: 'Ob du die Aufgabe bekommst, entscheidet die Teamleiterin. Dass sie die Folgen kennt, liegt bei dir. Die zweite Antwort ist kein Widerstand: Sie liefert die Information, die für eine gute Entscheidung fehlt.',
        },
        {
          kind: 'text',
          heading: 'Einfluss nehmen ohne Weisungsbefugnis',
          body: 'Als Entwickler oder Consultant entscheidest du selten über Termine, Budget oder Prioritäten. Dein Einfluss entsteht anders – über das, was du den Entscheidern lieferst:\n\n1. Folgen sichtbar machen. Entscheider sehen oft nur die Entscheidung, nicht ihren Preis. „Wenn wir den Termin halten, entfallen die Lasttests" ist eine Information, keine Beschwerde.\n2. Optionen statt Probleme bringen. Zwei oder drei Wege, jeweils mit Folge, und eine Empfehlung. Wer nur das Problem meldet, gibt die Arbeit ab. Wer Optionen bringt, gestaltet die Entscheidung mit.\n3. Früh kommen. Einfluss ist am größten, bevor etwas beschlossen ist. Eine Woche später kannst du nur noch umsetzen.\n4. Fragen, was der andere braucht. „Was brauchen Sie, um das entscheiden zu können?" bringt blockierte Themen schneller in Bewegung als jede Mahnung.\n\nUnd wenn die Entscheidung trotzdem anders ausfällt als dein Vorschlag? Dann lag sie im mittleren Kreis und ist jetzt im äußeren. Du hast deinen Einfluss genutzt. Was bleibt, ist wieder der innere Kreis: die Entscheidung gut umsetzen und die Risiken, die du siehst, schriftlich festhalten.',
        },
        {
          kind: 'flow',
          title: 'Vom Ärger zum Vorschlag: fünf Schritte',
          steps: [
            {
              label: 'Dampf ablassen – begrenzt',
              text: 'Zwei Minuten ärgern ist erlaubt. Dann ist Schluss.',
            },
            {
              label: 'Sortieren',
              text: 'Drei Listen: Was entscheide ich, wo rede ich mit, was steht fest?',
            },
            {
              label: 'Innerer Kreis',
              text: 'Einen Schritt tun, für den du niemanden brauchst.',
            },
            {
              label: 'Mittlerer Kreis',
              text: 'Einen Vorschlag mit Optionen, Folgen und Empfehlung machen.',
            },
            {
              label: 'Äußerer Kreis',
              text: 'Bewusst loslassen, was feststeht – und nicht weiter füttern.',
            },
          ],
          caption:
            'Die Reihenfolge zählt: erst sortieren, dann handeln. Wer sofort losarbeitet, schultert leicht, was eigentlich in den mittleren Kreis gehört.',
        },
        {
          kind: 'example',
          title: 'Im Daily: Du wartest seit einer Woche auf einen Systemzugang',
          bad: '„Ich warte immer noch auf den Zugang von der IT. Solange der fehlt, kann ich nichts machen."',
          good: '„Der Zugang fehlt seit einer Woche. Ich habe heute den Teamleiter der IT direkt angerufen, er sagt Donnerstag zu. Bis dahin baue ich gegen die Testdaten, damit wir keinen Tag verlieren."',
          note: 'Der erste Satz stimmt sachlich und beschreibt dich als Wartenden. Der zweite zeigt beide Kreise: einen Schritt im Einflussbereich (der Anruf) und einen im Kontrollbereich (die Arbeit gegen Testdaten).',
        },
        {
          kind: 'example',
          title: 'Selbstgespräch: Der Lenkungsausschuss entscheidet gegen deinen Vorschlag',
          bad: '„Auf mich hört ja sowieso keiner. Dann mache ich eben Dienst nach Vorschrift."',
          good: '„Die Entscheidung lag nie bei mir. Mein Teil war der Vorschlag, und den habe ich gut begründet. Jetzt setze ich die Entscheidung sauber um und halte die zwei Risiken im Protokoll fest."',
          note: 'Der erste Gedanke verallgemeinert eine einzelne Entscheidung zu einem Urteil über deine Wirkung – und gibt den inneren Kreis gleich mit auf. Der zweite hält auseinander, was deine Aufgabe war und was nicht.',
        },
        {
          kind: 'text',
          heading: 'Typische Muster – und wie du sie bei dir findest',
          body: 'Opferhaltung klingt nach einem großen Wort für kleine Gewohnheiten. Meist zeigt sie sich in unauffälligen Mustern, die sich jede Woche wiederholen. Prüfe an deinen letzten zwei Wochen, welches du kennst.',
        },
        {
          kind: 'table',
          headers: ['Gewohnheit', 'Daran erkennst du sie', 'Gegenmittel'],
          rows: [
            [
              'Klagen in Dauerschleife',
              'Du erzählst denselben Ärger zum dritten Mal, und es hat sich nichts geändert.',
              'Nach der zweiten Wiederholung fragen: Was davon kann ich beeinflussen?',
            ],
            [
              'Warten auf Anweisung',
              'Du siehst das Problem kommen und denkst: „Das muss die Projektleitung regeln."',
              'Das Problem mit einem Vorschlag melden, nicht nur zur Kenntnis geben.',
            ],
            [
              'Stilles Schultern',
              'Du gleichst Fehlplanung mit Abenden und Wochenenden aus, ohne dass es jemand weiß.',
              'Die Folge aussprechen, bevor du sie trägst: „Dafür verschiebt sich …".',
            ],
            [
              'Schuldige suchen',
              'In der Nachbesprechung geht es dir zuerst darum, wer es verursacht hat.',
              'Zuerst fragen: Was tun wir jetzt? Die Ursache klärt ihr danach.',
            ],
            [
              '„Ja, aber …"',
              'Auf jeden Lösungsvorschlag fällt dir ein Grund ein, warum er nicht geht.',
              '„Ja, und dafür bräuchten wir …" – die Hürde als Bedingung formulieren.',
            ],
          ],
        },
        {
          kind: 'phrases',
          title: 'Sätze zum Mitnehmen',
          items: [
            {
              situation: 'Eine Entscheidung von oben ärgert das ganze Team',
              phrase: 'Den Termin entscheiden wir nicht. Was können wir beim Umfang vorschlagen?',
            },
            {
              situation: 'Du bekommst eine Zusatzaufgabe und hast keine freie Zeit',
              phrase:
                'Das kann ich übernehmen. Dafür rückt das Testkonzept auf nächste Woche – passt das?',
            },
            {
              situation: 'Du meldest ein Problem an die Projektleitung',
              phrase:
                'Ich sehe zwei Wege: A kostet uns eine Woche, B kostet den Export. Ich empfehle B.',
            },
            {
              situation: 'Eine Entscheidung hängt seit Wochen',
              phrase: 'Was brauchen Sie von mir, um das bis Freitag entscheiden zu können?',
            },
            {
              situation: 'Ein Kollege klagt zum dritten Mal über dasselbe',
              phrase: 'Das ärgert mich auch. Was davon können wir beide beeinflussen?',
            },
            {
              situation: 'Eine Entscheidung ist gegen deinen Vorschlag gefallen',
              phrase: 'Ich setze das so um. Die beiden Risiken halte ich im Protokoll fest.',
            },
            {
              situation: 'Du merkst, dass du dich im Kreis ärgerst (Selbstgespräch)',
              phrase: 'In welchem Kreis liegt das – und was ist mein nächster Schritt im inneren?',
            },
          ],
        },
        {
          kind: 'keypoints',
          title: 'Das Wichtigste in Kürze',
          points: [
            'Sortiere, was dich ärgert, in drei Kreise: Kontrolle (entscheidest du), Einfluss (gestaltest du mit), Interesse (betrifft dich nur).',
            'Energie im Einflussbereich lässt deinen Einfluss wachsen. Klagen über den äußeren Kreis lässt ihn schrumpfen.',
            'Reaktive Sprache („Ich muss", „Da kann man nichts machen") beendet die Suche nach Alternativen. Proaktive Sprache trennt Festes von Beweglichem.',
            'Einfluss ohne Weisungsbefugnis entsteht durch Folgen, Optionen mit Empfehlung, frühes Kommen und die Frage, was der Entscheider braucht.',
            'Proaktiv heißt nicht, alles zu schultern. Wer Fehlplanung still mit Überstunden ausgleicht, hat den mittleren Kreis nicht betreten.',
            'Ist eine Entscheidung gefallen, bleibt der innere Kreis: gut umsetzen, Risiken festhalten, loslassen.',
          ],
        },
      ],
      exercises: [
        {
          kind: 'quiz',
          id: 'everyday-influence-q1',
          question:
            'Der Kunde kürzt das Projektbudget um zwanzig Prozent. Was davon liegt in deinem Kontrollbereich, also im innersten Kreis?',
          options: [
            {
              text: 'Wie gründlich du bis morgen aufbereitest, welche Funktionen mit dem neuen Budget möglich sind.',
              correct: true,
              explanation:
                'Richtig. Deine Vorbereitung entscheidest du allein. Sie ist zugleich dein Hebel in den mittleren Kreis: Mit dieser Aufbereitung beeinflusst du, was gestrichen wird.',
            },
            {
              text: 'Ob der Kunde die Kürzung zurücknimmt.',
              correct: false,
              explanation:
                'Das entscheidet der Kunde. Du kannst es höchstens beeinflussen – meist liegt eine solche Budgetentscheidung sogar im äußeren Kreis.',
            },
            {
              text: 'Welche Funktionen am Ende gestrichen werden.',
              correct: false,
              explanation:
                'Darüber entscheiden Kunde und Projektleitung. Du kannst mit Vorschlägen und Folgenabschätzung mitgestalten – das ist der mittlere Kreis, nicht der innere.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'everyday-influence-q2',
          question:
            'Was passiert nach Stephen Covey, wenn du deine Energie dauerhaft auf Dinge richtest, die du nicht ändern kannst?',
          options: [
            {
              text: 'Dein Einflussbereich schrumpft: Du wirst als jemand wahrgenommen, der klagt, und seltener einbezogen.',
              correct: true,
              explanation:
                'Genau. Aufmerksamkeit ist begrenzt. Was in den äußeren Kreis fließt, fehlt im mittleren – und andere merken, ob von dir Klagen oder Vorschläge kommen.',
            },
            {
              text: 'Dein Einflussbereich wächst, weil du die Probleme besonders gut kennst.',
              correct: false,
              explanation:
                'Problemkenntnis allein bewegt nichts. Einfluss wächst durch Schritte und Vorschläge im mittleren Kreis, nicht durch die Beschäftigung mit dem äußeren.',
            },
            {
              text: 'Nichts – Ärger ist folgenlos, solange die Arbeit erledigt wird.',
              correct: false,
              explanation:
                'Die Arbeit mag erledigt werden, aber die Zeit und Aufmerksamkeit für Vorschläge fehlt, und dein Ruf im Team verschiebt sich. Beides kostet Einfluss.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'everyday-influence-q3',
          question:
            'Eine Kollegin sagt im Daily: „Ich muss jetzt auch noch die Migration machen, da kann man nichts machen." Welche Fassung ist proaktiv?',
          options: [
            {
              text: '„Ich übernehme die Migration. Dafür wird das Reporting erst nächste Woche fertig – ist das in Ordnung?"',
              correct: true,
              explanation:
                'Sie nimmt die Aufgabe an, nennt die Folge und macht sie verhandelbar. Die Entscheidung liegt weiter bei der Projektleitung – aber jetzt mit vollständiger Information.',
            },
            {
              text: '„Ich mache die Migration, aber nur, weil ich muss."',
              correct: false,
              explanation:
                'Das ist dieselbe reaktive Haltung, nur deutlicher. Es gibt keine Information über Folgen und keinen Vorschlag.',
            },
            {
              text: '„Die Migration mache ich nicht, ich habe genug zu tun."',
              correct: false,
              explanation:
                'Das ist eine Weigerung ohne Angebot. Proaktiv wäre, die Folgen zu benennen und eine Priorisierung vorzuschlagen, statt die Aufgabe einfach abzulehnen.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'everyday-influence-q4',
          question:
            'Ein Entwickler gleicht eine unrealistische Planung drei Wochen lang mit Abendarbeit aus und sagt niemandem etwas. Wie ordnet die Lektion das ein?',
          options: [
            {
              text: 'Als stilles Schultern: Er trägt die Folgen, statt sie auszusprechen und damit Einfluss auf die Planung zu nehmen.',
              correct: true,
              explanation:
                'Richtig. Er behandelt die Planung als unveränderlich und betritt den mittleren Kreis gar nicht. Die Projektleitung erfährt nie, dass die Planung nicht trägt – und plant beim nächsten Mal genauso.',
            },
            {
              text: 'Als vorbildlich proaktiv: Er übernimmt Verantwortung und löst das Problem selbst.',
              correct: false,
              explanation:
                'Proaktiv heißt nicht, alles zu schultern. Er löst das Problem nicht, er versteckt es – auf eigene Kosten und ohne dass jemand daraus lernen kann.',
            },
            {
              text: 'Als reaktiv, weil er die Aufgabe überhaupt angenommen hat.',
              correct: false,
              explanation:
                'Die Aufgabe anzunehmen ist nicht das Problem. Reaktiv ist, die Folgen zu verschweigen und keinen Vorschlag zu machen.',
            },
          ],
        },
        {
          kind: 'scenario',
          id: 'everyday-influence-s1',
          situation:
            'Dein Kollege Marc beschwert sich seit zwei Wochen täglich in der Kaffeepause über den Kunden: zu viele Änderungswünsche, niemand entscheide etwas, das Projekt gehe den Bach runter. Heute beginnt er wieder und schaut dich erwartungsvoll an.',
          choices: [
            {
              text: 'Du hörst kurz zu und fragst dann: „Die Änderungswünsche nerven mich auch. Was davon können wir zwei beeinflussen – sollen wir der Projektleiterin eine feste Änderungsrunde pro Woche vorschlagen?"',
              quality: 'best',
              feedback:
                'Du nimmst den Ärger ernst und lenkst ihn in den mittleren Kreis. Der konkrete Vorschlag macht aus der Klage eine Aufgabe, und Marc kann vom Zuschauer zum Mitgestalter werden.',
            },
            {
              text: 'Du sagst: „Jammern bringt doch nichts, Marc. Mach lieber deine Arbeit."',
              quality: 'ok',
              feedback:
                'In der Sache hast du recht, und die Dauerschleife endet vermutlich. Aber Marc fühlt sich abgekanzelt, und der Ärger sucht sich einen anderen Zuhörer. Eine Richtung für den Ärger wäre wirksamer als ein Verbot.',
            },
            {
              text: 'Du stimmst ein: „Absolut. Letzte Woche wieder drei neue Wünsche, und keiner sagt Stopp. Mit diesem Kunden wird das nichts mehr."',
              quality: 'bad',
              feedback:
                'Gemeinsam klagen verbindet für fünf Minuten und kostet euch beide Einfluss. Ihr bestätigt euch gegenseitig, dass nichts zu machen ist – und der mittlere Kreis bleibt leer.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'everyday-influence-f1',
          task: 'Sortiere in die drei Kreise. Situation: Dein Projekt bekommt einen neuen Projektleiter beim Kunden, der alle bisherigen Absprachen infrage stellt.\n\nSortiere diese acht Punkte in Kontrolle, Einfluss und Interesse:\n(a) dass der Kunde den Projektleiter gewechselt hat\n(b) wie gut du die bisherigen Absprachen dokumentiert vorlegen kannst\n(c) welchen ersten Eindruck er von eurem Team bekommt\n(d) welche Absprachen er am Ende bestätigt\n(e) ob du ihm ein Kennenlerngespräch anbietest\n(f) sein Führungsstil\n(g) wie du auf seine erste kritische Rückfrage reagierst\n(h) die interne Politik beim Kunden, die zum Wechsel geführt hat',
          placeholder: 'Kontrolle: …\nEinfluss: …\nInteresse: …',
          sampleSolution:
            'Kontrolle: (b) Dokumentation der Absprachen, (e) das Angebot eines Kennenlerngesprächs, (g) deine Reaktion auf seine Rückfrage.\nEinfluss: (c) sein erster Eindruck vom Team, (d) welche Absprachen er bestätigt.\nInteresse: (a) der Wechsel selbst, (f) sein Führungsstil, (h) die interne Politik beim Kunden.\n\nAuffällig: Die drei Punkte im inneren Kreis sind genau die Hebel für die zwei Punkte im mittleren. Gute Dokumentation und ein frühes Gespräch beeinflussen, welchen Eindruck er bekommt und was er bestätigt.',
          checklist: [
            'Ich habe alle acht Punkte zugeordnet.',
            'Im Kontrollbereich steht nur, was ich allein entscheide.',
            'Im Einflussbereich steht, was ein anderer entscheidet, ich aber mitgestalten kann.',
            'Ich habe erkannt, welche Punkte aus dem inneren Kreis auf den mittleren wirken.',
          ],
        },
        {
          kind: 'scenario',
          id: 'everyday-influence-s2',
          situation:
            'Der Fachbereich des Kunden liefert die Testdaten zum dritten Mal nicht zum zugesagten Termin. Ohne die Daten kannst du die Schnittstelle nicht fertig testen, die Abnahme am Freitag ist gefährdet. Dein Ansprechpartner Herr Brandt schreibt: „Tut mir leid, hier brennt es gerade überall."',
          choices: [
            {
              text: 'Du rufst ihn an: „Ohne die Daten bis Mittwoch verschiebt sich die Abnahme um eine Woche. Ich kann Ihnen eine Vorlage schicken und sie in einer halben Stunde mit Ihrem Kollegen füllen. Was hilft Ihnen am meisten?"',
              quality: 'best',
              feedback:
                'Du machst die Folge sichtbar, bietest einen konkreten Schritt aus deinem eigenen Kreis an und fragst, was er braucht. Herr Brandt kann entscheiden, und du hast alles getan, was in deinem Einfluss liegt.',
            },
            {
              text: 'Du setzt die Ampel im Statusbericht auf Rot und schreibst: „Blockiert durch fehlende Testdaten des Kunden."',
              quality: 'ok',
              feedback:
                'Die Meldung ist korrekt und sichert dich ab. Aber sie beschreibt nur, wer schuld ist, und bewegt nichts. Bis jemand den Bericht liest und reagiert, ist der Freitag vorbei.',
            },
            {
              text: 'Du baust dir am Abend selbst Testdaten zusammen, so gut du die Fachlichkeit kennst, und testest damit durch. Dem Kunden sagst du nichts, er hat ja genug Stress.',
              quality: 'bad',
              feedback:
                'Stilles Schultern: Du trägst die Folge eines Problems, das nicht deins ist, und testest mit Daten, die die echten Fälle vielleicht gar nicht abdecken. Der Kunde glaubt, die Abnahme sei gesichert – und das Problem kommt beim Go-live zurück.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'everyday-influence-f2',
          task: 'Transfer auf deinen Alltag: Nimm ein Thema, über das du dich in den letzten zwei Wochen mehr als einmal geärgert hast – eine Entscheidung, ein Kunde, eine Planung. Sortiere es in die drei Kreise. Lege dann einen Schritt im Kontrollbereich und einen Vorschlag im Einflussbereich fest, und schreibe auf, was du bewusst loslässt.',
          placeholder:
            'Mein Ärger in einem Satz: …\nKontrolle (entscheide ich): …\nEinfluss (gestalte ich mit): …\nInteresse (steht fest): …\nMein Schritt im inneren Kreis, bis wann: …\nMein Vorschlag im mittleren Kreis, an wen: „…"\nDas lasse ich los: …',
          sampleSolution:
            'Für dein eigenes Thema gibt es keine einzig richtige Lösung. So kann eine vollständige Sortierung aussehen:\n\nMein Ärger in einem Satz: Unsere Sprint-Ziele werden jede Woche durch dringende Supportfälle zerschossen.\nKontrolle: wie ich Supportfälle dokumentiere; ob ich die Störungen eine Woche lang mitzähle.\nEinfluss: wie das Team Support einplant; was die Projektleiterin dem Kunden zusagt.\nInteresse: dass der Altbestand fehleranfällig ist; dass der Kunde keinen eigenen Support hat.\nMein Schritt im inneren Kreis, bis wann: Ich zähle bis Freitag jede Unterbrechung mit Dauer.\nMein Vorschlag im mittleren Kreis, an wen: An die Projektleiterin: „In der letzten Woche gingen elf Stunden in Support. Ich schlage vor, wir planen pro Sprint einen festen Puffer von zwei Tagen ein oder benennen reihum eine Person für den Support."\nDas lasse ich los: den Ärger über den Altbestand. Der ist, wie er ist.',
          checklist: [
            'Ich habe mein Thema in alle drei Kreise zerlegt.',
            'Mein Schritt im inneren Kreis braucht niemandes Zustimmung und hat ein Datum.',
            'Mein Vorschlag nennt eine Folge oder Zahl und mindestens eine Option.',
            'Ich habe benannt, was feststeht und was ich nicht weiter füttere.',
            'Mein Vorschlag richtet sich an die Person, die tatsächlich entscheidet.',
          ],
        },
      ],
    },
    {
      id: 'everyday-setbacks',
      title: 'Fehler, Kritik und Rückschläge: verarbeiten, ohne dich kleinzumachen',
      theory: [
        {
          kind: 'text',
          heading: 'Vierzig Minuten, zwei mögliche Anrufe',
          body: 'Donnerstag, 18:30 Uhr. Ben hat am Nachmittag eine Rollenänderung produktiv gesetzt. Vierzig Minuten lang konnten Mitarbeiter aus dem Vertrieb Anträge der Personalabteilung sehen. Jetzt ruft Frau Keller an, die Projektleiterin des Kunden. Stell dir zwei Fassungen dieses Telefonats vor.\n\nIn der ersten sagt Ben: „Im Testsystem waren die Rollen anders eingerichtet, das konnte ich gar nicht sehen. Und das Review hat es ja auch nicht gefunden." In der zweiten sagt er: „Es tut mir so leid, ich weiß nicht, wie mir das passieren konnte. Vielleicht bin ich für solche Änderungen einfach nicht der Richtige."\n\nDie beiden Antworten klingen gegensätzlich und haben dasselbe Ergebnis: Frau Keller weiß nach dem Gespräch nicht, was genau passiert ist, ob es behoben ist und was eine Wiederholung verhindert. In beiden Fassungen hat Ben über sich gesprochen und nicht über den Vorfall. Diese Lektion zeigt den dritten Weg – nach Fehlern, bei Kritik und bei Rückschlägen.',
        },
        {
          kind: 'text',
          heading: 'Zwei Schutzreaktionen und die Mitte dazwischen',
          body: 'Ein Fehler oder eine Kritik trifft zuerst das Selbstbild. Der Kopf reagiert darauf mit einer von zwei Schutzreaktionen, lange bevor du nachdenkst:\n\nVerteidigen: Die Ursache wird nach außen geschoben – auf das Testsystem, die Anforderung, den Zeitdruck, die anderen. Das schützt das Selbstbild, indem es den Fehler verkleinert.\n\nKleinmachen: Du verurteilst dich selbst, bevor es jemand anderes tun kann. Das schützt ebenfalls: Wer sich schon bestraft hat, hofft auf Milde. Nebenbei lädt es dem Gegenüber eine zweite Aufgabe auf – es soll dich jetzt auch noch trösten.\n\nBeide Reaktionen beschäftigen sich mit dir. Die Mitte dazwischen beschäftigt sich mit der Sache: Du benennst, was passiert ist und was dein Anteil war, ohne ihn kleiner oder größer zu machen, als er ist. Diese Mitte ist kein Kompromiss zwischen den beiden Polen, sondern eine andere Blickrichtung.',
        },
        {
          kind: 'spectrum',
          title: 'Drei Reaktionen auf einen Fehler oder eine Kritik',
          lowPole: 'Kleinmachen',
          highPole: 'Verteidigen',
          zones: [
            {
              label: 'Selbstabwertung',
              text: '„Ich bin dafür nicht gemacht." Lange Entschuldigungen. Der andere muss trösten.',
            },
            {
              label: 'Verantwortung',
              text: '„Das war meine Änderung. Stand ist …, als Nächstes …" Der Blick liegt auf der Sache.',
              highlight: true,
            },
            {
              label: 'Abwehr',
              text: '„Das lag am Testsystem." Erklärungen und Gegenvorwürfe. Der andere muss nachbohren.',
            },
          ],
          caption:
            'Beide Pole schützen dein Selbstbild und lassen dein Gegenüber ohne Antwort. Nur in der Mitte erfährt es, was es wissen muss.',
        },
        {
          kind: 'text',
          heading: 'Ein Fehler ist ein Ereignis, kein Urteil über dich',
          body: 'Die Psychologie unterscheidet zwei Gefühle, die sich ähnlich anfühlen und Gegensätzliches bewirken. Schuld sagt: „Ich habe etwas falsch gemacht." Scham sagt: „Ich bin falsch." Schuld richtet sich auf ein Verhalten und führt meist dazu, dass Menschen den Schaden beheben wollen. Scham richtet sich auf die ganze Person und führt eher zu Rückzug, Verstecken oder Angriff.\n\nSprachlich ist der Unterschied ein einziges Wort. „Ich habe die Rolle falsch konfiguriert" beschreibt ein Ereignis mit Datum und Ursache. „Ich bin unzuverlässig" beschreibt eine Eigenschaft – und Eigenschaften kann man nicht reparieren. Achte nach einem Fehler darauf, mit welchem Verb dein Selbstgespräch arbeitet: „habe gemacht" hält die Tür zum Lernen offen, „bin" schließt sie.',
        },
        {
          kind: 'text',
          heading: 'Wie du dir einen Rückschlag erklärst',
          body: 'Der Psychologe Martin Seligman hat untersucht, wie Menschen sich Misserfolge erklären. Drei Fragen entscheiden darüber, ob ein Rückschlag dich für Tage lähmt oder ob du am nächsten Morgen weiterarbeitest: Liegt es nur an mir? Bleibt es für immer so? Betrifft es alles? Ein pessimistischer Erklärungsstil beantwortet alle drei mit Ja. Ein realistischer prüft jede einzeln.\n\nRealistisch heißt nicht schönreden. „Das lag nur am Kunden" ist genauso ungenau wie „Das lag nur an mir". Gemeint ist eine saubere Buchführung: mein Anteil, der Anteil der Umstände, und was davon sich ändern lässt.',
        },
        {
          kind: 'table',
          headers: ['Frage', 'Pessimistische Erklärung', 'Realistische Erklärung'],
          rows: [
            [
              'Persönlich: Liegt es nur an mir?',
              '„Ich habe den Pitch verloren."',
              '„Meine Aufwandsfolie war zu detailliert. Und der Wettbewerber war dreißig Prozent günstiger."',
            ],
            [
              'Dauerhaft: Bleibt es so?',
              '„Ich werde nie gut präsentieren."',
              '„Dieser Termin lief schlecht. Der Einstieg lässt sich üben."',
            ],
            [
              'Allumfassend: Betrifft es alles?',
              '„Ich bin für die Beratung nicht geeignet."',
              '„Preisverhandlungen liegen mir noch nicht. Workshops laufen gut."',
            ],
          ],
        },
        {
          kind: 'example',
          title: 'Frau Keller ruft an: der Fehler vom Nachmittag',
          bad: '„Im Testsystem waren die Rollen anders eingerichtet, das konnte ich gar nicht sehen. Und das Review hat es ja auch nicht gefunden."',
          good: '„Das war meine Rollenänderung von 15:20 Uhr. Vierzig Minuten lang konnte der Vertrieb die HR-Anträge sehen, seit 16:00 Uhr ist das behoben. Ich prüfe gerade im Protokoll, wer in der Zeit zugegriffen hat, und schicke Ihnen die Liste bis 19 Uhr."',
          note: 'Die erste Antwort mag in jedem Punkt stimmen und beantwortet keine von Frau Kellers Fragen. Die zweite nennt Ursache, Dauer, Stand und nächsten Schritt mit Uhrzeit. Die Verantwortung steckt in einem halben Satz – „meine Rollenänderung" – und braucht keine weitere Entschuldigung.',
        },
        {
          kind: 'example',
          title: 'Am nächsten Morgen im Daily',
          bad: '„Ich wollte mich noch mal bei allen entschuldigen, das war echt dumm von mir. Ich verstehe, wenn ihr mir Rollenänderungen erst mal nicht mehr geben wollt."',
          good: '„Kurz zu gestern: Durch meine Rollenänderung waren HR-Anträge vierzig Minuten für den Vertrieb sichtbar. Ursache: Im Testsystem fehlte die zweite Rolle. Ab heute teste ich Rollenänderungen mit zwei Testnutzern, und sie gehen nur noch im Vier-Augen-Prinzip live. Fragen dazu?"',
          note: 'Die erste Fassung bittet das Team um ein Urteil über Ben. Die zweite informiert das Team über einen Vorfall und über die Vorkehrung. Wer nach einem Fehler die Lehre gleich mitliefert, gewinnt Vertrauen zurück – oft mehr, als er verloren hat.',
        },
        {
          kind: 'text',
          heading: 'Mit dir selbst reden wie mit einer geschätzten Kollegin',
          body: 'Viele glauben, Härte gegen sich selbst sei der Preis für gute Arbeit: Wer sich nach einem Fehler schont, lerne nichts. Die Forschung zum Selbstmitgefühl, vor allem von Kristin Neff, deutet in die andere Richtung. Wer nach einem Fehler freundlich mit sich umgeht, sieht eher genau hin und ist eher bereit, etwas zu ändern. Wer sich beschimpft, ist damit beschäftigt, die Beschimpfung auszuhalten.\n\nNeff beschreibt drei Bestandteile:\n\nFreundlichkeit: mit dir so sprechen, wie du mit einer geschätzten Kollegin sprechen würdest, der dasselbe passiert ist.\nGemeinsames Menschsein: Fehler passieren allen, die etwas tun. Du bist damit nicht allein und nicht der Einzige.\nAchtsamkeit: das unangenehme Gefühl wahrnehmen, ohne es wegzudrücken und ohne dich darin zu verlieren.\n\nSelbstmitgefühl ist keine Ausrede. Der Satz lautet nicht „War doch nicht so schlimm", sondern „Das war ein ernster Fehler, und ich bin trotzdem jemand, der gute Arbeit macht und daraus lernt". Der schnellste Test: Würdest du den Satz, den du dir gerade sagst, auch zu einer Kollegin sagen?',
        },
        {
          kind: 'text',
          heading: 'Kritik: erst den Inhalt sichern, dann den Ton klären',
          body: 'Wie du Feedback im Gespräch annimmst, kennst du aus dem Modul „Feedback & Gesprächsführung". Schwieriger ist Kritik, die hart, pauschal oder zum Teil unfair ist. Hier hilft eine Trennung:\n\nInhalt und Ton sind zwei verschiedene Dinge. Ein unfreundlicher Satz kann einen berechtigten Kern haben. Wenn du auf den Ton reagierst, geht der Kern verloren – und dein Gegenüber fühlt sich bestätigt.\n\nPauschale Kritik ist unbrauchbar, bis sie konkret wird. Auf „Das ist völlig am Standard vorbei" kannst du weder zustimmen noch widersprechen. Frag nach der Stelle: „Wo am stärksten?"\n\nSuche den Teil, der stimmt. Auch in überzogener Kritik stecken oft zehn Prozent, die zutreffen. Diese zehn Prozent anzuerkennen, kostet dich nichts und nimmt dem Rest die Schärfe.\n\nÜber den Ton kannst du danach sprechen, wenn es nötig ist – in Ruhe und unter vier Augen: „Die Kritik am Datenmodell nehme ich an. Die Art, wie sie vor dem Kunden kam, möchte ich ansprechen."',
        },
        {
          kind: 'example',
          title: 'Im Review sagt der Architekt: „Das ist ja völlig am Standard vorbei gebaut."',
          bad: '„Das stand so in der Anforderung. Und für mehr war in dem Sprint auch keine Zeit."',
          good: '„Das will ich verstehen. Wo weiche ich am stärksten ab – beim Datenmodell oder bei den Microflows?"',
          note: 'Die Rechtfertigung beantwortet einen Vorwurf, der noch gar nicht konkret war. Die Rückfrage macht aus dem Pauschalurteil eine prüfbare Aussage. Erst danach kannst du entscheiden, was du annimmst und wo du begründet anderer Meinung bist.',
        },
        {
          kind: 'flow',
          title: 'Nach einem Fehler: fünf Schritte',
          steps: [
            {
              label: 'Schaden begrenzen',
              text: 'Erst stoppen oder zurücknehmen, was noch läuft.',
            },
            {
              label: 'Fakten melden',
              text: 'Was ist passiert, seit wann, wie ist der Stand? Früh und ungefragt.',
            },
            {
              label: 'Verantwortung in einem Satz',
              text: '„Das war meine Änderung." Ohne Erklärungskette, ohne Selbstanklage.',
            },
            {
              label: 'Ursache und Vorkehrung',
              text: 'Warum konnte es passieren, und was verhindert es künftig?',
            },
            {
              label: 'Abschließen',
              text: 'Eine Lehre aufschreiben. Danach ist der Vorfall erledigt.',
            },
          ],
          caption:
            'Die Reihenfolge schützt dich: Solange du mit dem Schaden und den Fakten beschäftigt bist, haben Verteidigen und Kleinmachen keinen Platz.',
        },
        {
          kind: 'example',
          title: 'Selbstgespräch am Abend: Ihr habt den Pitch verloren',
          bad: '„Ich bin für Kundentermine einfach nicht gemacht. Das wird nie etwas."',
          good: '„Dieser Pitch ging verloren, und das ärgert mich. Mein Teil: Die Aufwandsfolie war zu detailliert, der Nutzen kam zu spät. Nicht mein Teil: Der Wettbewerber war dreißig Prozent günstiger. Beim nächsten Pitch steht der Nutzen auf Folie zwei."',
          note: 'Der erste Gedanke ist persönlich, dauerhaft und allumfassend zugleich. Der zweite lässt die Enttäuschung zu, trennt den eigenen Anteil von den Umständen und zieht genau eine Lehre. Mehr als eine brauchst du pro Rückschlag selten.',
        },
        {
          kind: 'text',
          heading: 'Typische Muster – und wie du sie bei dir findest',
          body: 'Die meisten Menschen haben eine Lieblingsseite auf der Skala. Welche es bei dir ist, erkennst du am besten an deinem ersten Satz nach einer Kritik – nicht an dem, was du später darüber denkst.',
        },
        {
          kind: 'table',
          headers: ['Gewohnheit', 'Daran erkennst du sie', 'Gegenmittel'],
          rows: [
            [
              'Rechtfertigungs-Reflex',
              'Dein erster Satz nach einer Kritik beginnt mit „Ja, aber", „Das lag daran, dass" oder „Eigentlich".',
              'Erst eine Rückfrage stellen. Erklären darfst du danach – wenn es noch nötig ist.',
            ],
            [
              'Über-Entschuldigung',
              'Du entschuldigst dich mehrfach für dieselbe Sache, und der andere beginnt, dich zu beruhigen.',
              'Einmal Verantwortung nennen, dann Stand und nächster Schritt.',
            ],
            [
              'Fehler verstecken',
              'Du hoffst, dass es niemand merkt, und korrigierst still.',
              'Selbst melden, bevor es jemand findet. Das kostet einmal Überwindung und spart Vertrauen.',
            ],
            [
              'Grübel-Schleife',
              'Du gehst den Fehler nachts zum zehnten Mal durch, ohne dass etwas Neues herauskommt.',
              'Aufschreiben: Was war mein Anteil, was ist die eine Lehre? Dann abschließen.',
            ],
            [
              'Am Ton abprallen lassen',
              'Du denkst: „So lasse ich nicht mit mir reden" – und prüfst den Inhalt gar nicht mehr.',
              'Inhalt und Ton trennen: erst den Kern sichern, den Ton später unter vier Augen ansprechen.',
            ],
          ],
        },
        {
          kind: 'phrases',
          title: 'Sätze zum Mitnehmen',
          items: [
            {
              situation: 'Du meldest einen eigenen Fehler',
              phrase:
                'Das war meine Änderung. Stand jetzt: behoben seit 16 Uhr. Als Nächstes prüfe ich …',
            },
            {
              situation: 'Du bekommst pauschale Kritik',
              phrase: 'Das will ich verstehen. An welcher Stelle am stärksten?',
            },
            {
              situation: 'Die Kritik ist zum Teil berechtigt und zum Teil überzogen',
              phrase:
                'Beim Zeitplan haben Sie recht, das hätte ich früher melden müssen. Beim Umfang sehe ich es anders.',
            },
            {
              situation: 'Du brauchst nach einer harten Kritik einen Moment',
              phrase:
                'Das muss ich kurz sortieren. Ich komme heute Nachmittag mit einer Antwort auf Sie zu.',
            },
            {
              situation: 'Der Inhalt war richtig, der Ton nicht (unter vier Augen)',
              phrase:
                'Die Kritik am Datenmodell nehme ich an. Die Art, wie sie vor dem Kunden kam, möchte ich ansprechen.',
            },
            {
              situation: 'Du berichtest dem Team nach einem Vorfall',
              phrase: 'Ursache war …, ab heute gilt deshalb …. Fragen dazu?',
            },
            {
              situation: 'Nach einem Rückschlag (Selbstgespräch)',
              phrase: 'Was war mein Teil, was nicht – und was ist die eine Lehre?',
            },
          ],
        },
        {
          kind: 'keypoints',
          title: 'Das Wichtigste in Kürze',
          points: [
            'Verteidigen und Kleinmachen sind beides Schutzreaktionen. Sie handeln von dir – dein Gegenüber braucht Antworten zur Sache.',
            'Verantwortung liegt in der Mitte: Ursache, Stand, nächster Schritt. Ein Satz „Das war meine Änderung" genügt als Eingeständnis.',
            '„Ich habe einen Fehler gemacht" hält das Lernen offen. „Ich bin unfähig" schließt es.',
            'Prüfe deine Erklärung für einen Rückschlag an drei Fragen: Liegt es nur an mir? Bleibt es so? Betrifft es alles?',
            'Selbstmitgefühl ist keine Ausrede: Sprich mit dir wie mit einer geschätzten Kollegin – ehrlich in der Sache, freundlich im Ton.',
            'Bei harter Kritik: Inhalt und Ton trennen, nach der konkreten Stelle fragen, den berechtigten Teil anerkennen.',
            'Eine Lehre pro Fehler aufschreiben, dann abschließen.',
          ],
        },
      ],
      exercises: [
        {
          kind: 'quiz',
          id: 'everyday-setbacks-q1',
          question:
            'Was haben „sich verteidigen" und „sich kleinmachen" nach einem Fehler gemeinsam?',
          options: [
            {
              text: 'Beide schützen das eigene Selbstbild und lassen das Gegenüber ohne die Informationen, die es braucht.',
              correct: true,
              explanation:
                'Genau. Die eine Reaktion schiebt die Ursache weg, die andere nimmt die Strafe vorweg. In beiden Fällen geht es um dich und nicht um den Vorfall.',
            },
            {
              text: 'Beide zeigen, dass man den Fehler ernst nimmt.',
              correct: false,
              explanation:
                'Ernst nehmen zeigt sich an Ursache, Stand und Vorkehrung. Verteidigen verkleinert den Fehler, Kleinmachen verlagert das Gespräch auf deine Person.',
            },
            {
              text: 'Nichts – Kleinmachen ist die verantwortungsvolle Reaktion, Verteidigen die unreife.',
              correct: false,
              explanation:
                'Kleinmachen wirkt bescheiden, ist aber ebenfalls eine Schutzreaktion. Es lädt dem Gegenüber obendrein die Aufgabe auf, dich zu beruhigen.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'everyday-setbacks-q2',
          question:
            'Nach einer misslungenen Preisverhandlung denkst du: „Ich bin für die Beratung insgesamt nicht geeignet." Welche der drei Erklärungs-Fragen ist hier pessimistisch beantwortet?',
          options: [
            {
              text: 'Allumfassend: Aus einem Teilbereich wird ein Urteil über den ganzen Beruf.',
              correct: true,
              explanation:
                'Richtig. Eine Preisverhandlung ist ein kleiner Ausschnitt der Beratung. Realistisch wäre: „Preisverhandlungen liegen mir noch nicht. Workshops laufen gut."',
            },
            {
              text: 'Dauerhaft: Der Satz sagt, dass es immer so bleiben wird.',
              correct: false,
              explanation:
                'Über die Zeit sagt der Satz nichts – das wäre „Ich werde das nie lernen". Hier wird der Misserfolg auf alle Bereiche ausgedehnt.',
            },
            {
              text: 'Keine – der Satz ist eine realistische Einschätzung.',
              correct: false,
              explanation:
                'Ein einzelnes Gespräch trägt kein Urteil über einen ganzen Beruf. Das ist die Denkfalle des Verallgemeinerns, bei Seligman die Dimension „allumfassend".',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'everyday-setbacks-q3',
          question:
            'Dir ist ein Fehler mit Auswirkung auf den Kunden passiert. Was braucht dein Ansprechpartner im ersten Gespräch am dringendsten?',
          options: [
            {
              text: 'Was passiert ist, wie der Stand ist und was als Nächstes geschieht.',
              correct: true,
              explanation:
                'Er muss die Lage einschätzen und vielleicht selbst jemanden informieren. Dafür braucht er Fakten mit Uhrzeiten – alles andere kann warten.',
            },
            {
              text: 'Eine ausführliche Erklärung, warum der Fehler unter den Umständen kaum zu vermeiden war.',
              correct: false,
              explanation:
                'Das ist Verteidigung. Die Ursache gehört in den Bericht, aber erst nach Stand und nächstem Schritt – und als Grundlage für die Vorkehrung, nicht als Entlastung.',
            },
            {
              text: 'Eine aufrichtige, ausführliche Entschuldigung, damit er sieht, wie sehr dich der Fehler trifft.',
              correct: false,
              explanation:
                'Ein Satz der Verantwortung genügt. Eine lange Entschuldigung verschiebt das Gespräch auf deine Gefühle und lässt seine Fragen offen.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'everyday-setbacks-q4',
          question: 'Was bedeutet Selbstmitgefühl nach einem Fehler – im Sinne der Lektion?',
          options: [
            {
              text: 'Mit dir so zu sprechen wie mit einer geschätzten Kollegin: ehrlich über den Fehler, freundlich im Ton.',
              correct: true,
              explanation:
                'Genau. Der Fehler wird nicht kleingeredet. Aber du sparst dir die Beschimpfung – und hast dadurch den Kopf frei, genau hinzusehen und etwas zu ändern.',
            },
            {
              text: 'Dir zu sagen, dass der Fehler nicht so schlimm war.',
              correct: false,
              explanation:
                'Das wäre Schönreden. Selbstmitgefühl lässt den Fehler so groß, wie er ist, und verzichtet nur auf das Urteil über deine ganze Person.',
            },
            {
              text: 'Die Verantwortung bei den Umständen zu suchen, um dich zu entlasten.',
              correct: false,
              explanation:
                'Das ist Abwehr, nicht Selbstmitgefühl. Wer freundlich mit sich umgeht, kann den eigenen Anteil leichter anerkennen, nicht schwerer.',
            },
          ],
        },
        {
          kind: 'scenario',
          id: 'everyday-setbacks-s1',
          situation:
            'Du hast deiner Teamleiterin gestern die Aufwandsschätzung für ein Angebot geschickt. Heute Morgen siehst du: In deiner Tabelle fehlt eine Zeile, die Schätzung ist um acht Tage zu niedrig. Bisher hat es niemand bemerkt, das Angebot geht übermorgen an den Kunden.',
          choices: [
            {
              text: 'Du schreibst ihr sofort: „In meiner Schätzung von gestern fehlt die Zeile für die Datenmigration, acht Tage. Die korrigierte Fassung hängt an. Ich habe die Summen jetzt gegen die Einzelposten geprüft."',
              quality: 'best',
              feedback:
                'Früh, ungefragt, mit Korrektur und mit der Vorkehrung. Die Teamleiterin hat zwei Tage Zeit und weiß, dass sie sich auf deine Zahlen verlassen kann – gerade weil du den Fehler selbst gemeldet hast.',
            },
            {
              text: 'Du meldest den Fehler in einer langen Nachricht: wie unangenehm es dir ist, dass du gestern unter Zeitdruck standest und dass du verstehst, wenn sie die Schätzung künftig lieber selbst prüft.',
              quality: 'ok',
              feedback:
                'Der Fehler ist gemeldet, das ist das Wichtigste. Aber die Nachricht handelt mehr von dir als von der Zahl, und der letzte Satz lädt sie ein, dir weniger zuzutrauen. Drei sachliche Sätze hätten mehr Vertrauen geschaffen.',
            },
            {
              text: 'Du tauschst die Datei im gemeinsamen Ordner stillschweigend gegen die korrigierte Fassung aus. Wenn sie die neue Zahl sieht, ist es ja richtig.',
              quality: 'bad',
              feedback:
                'Vielleicht arbeitet sie bereits mit der alten Zahl aus deiner E-Mail. Und wenn sie die Differenz später bemerkt, stellt sich nicht mehr die Frage nach acht Tagen, sondern die Frage, warum du nichts gesagt hast.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'everyday-setbacks-f1',
          task: 'Schreibe eine Fehlermeldung an deinen Projektleiter. Situation: Du hast heute um 14 Uhr auf dem gemeinsamen Testsystem versehentlich die Testdaten gelöscht, die für die Kundendemo morgen um 10 Uhr vorbereitet waren. Die Sicherung von gestern Abend ist vorhanden, die Wiederherstellung dauert etwa zwei Stunden, die Änderungen von heute Vormittag (drei neue Testfälle der Kollegin) gehen dabei verloren.\n\nNutze die Schritte der Lektion: Fakten, Verantwortung in einem Satz, Stand, nächster Schritt, Vorkehrung.',
          placeholder:
            'Was ist passiert: …\nMein Anteil in einem Satz: …\nStand: …\nNächster Schritt, mit Uhrzeit: …\nVorkehrung: …',
          sampleSolution:
            '„Kurze Meldung zur Demo morgen: Ich habe heute um 14 Uhr auf dem Testsystem versehentlich die vorbereiteten Demodaten gelöscht – das war mein Fehler beim Aufräumen. Die Sicherung von gestern Abend ist vorhanden, ich spiele sie jetzt ein und bin gegen 16:30 Uhr fertig. Dabei gehen die drei Testfälle verloren, die Jana heute Vormittag angelegt hat. Ich habe mit ihr gesprochen und lege sie bis 17:30 Uhr mit ihr gemeinsam neu an. Um 18 Uhr mache ich einen kompletten Durchlauf der Demo und melde dir das Ergebnis. Künftig lösche ich auf dem Testsystem nur noch nach einer frischen Sicherung."',
          checklist: [
            'Meine Meldung nennt, was passiert ist, mit Uhrzeit.',
            'Die Verantwortung steht in einem Satz, ohne Erklärungskette und ohne Selbstanklage.',
            'Der Projektleiter erfährt, was das für die Demo bedeutet.',
            'Der nächste Schritt hat eine Uhrzeit.',
            'Ich nenne eine Vorkehrung für die Zukunft.',
          ],
        },
        {
          kind: 'scenario',
          id: 'everyday-setbacks-s2',
          situation:
            'Lenkungsausschuss beim Kunden. Der Bereichsleiter, Herr Sommer, sagt vor der ganzen Runde: „Seit Ihr Team das Projekt übernommen hat, läuft hier nichts mehr rund." Du weißt: Zwei Termine habt ihr tatsächlich gerissen. Drei weitere Verzögerungen lagen an fehlenden Entscheidungen des Kunden.',
          choices: [
            {
              text: '„Bei zwei Terminen haben Sie recht, die haben wir nicht gehalten – das hätte ich früher melden müssen. Damit ich nichts übersehe: Woran machen Sie es außerdem fest? Dann gehe ich die Punkte einzeln mit Ihnen durch."',
              quality: 'best',
              feedback:
                'Du erkennst den berechtigten Teil an, ohne den Rest zu unterschreiben, und machst aus dem Pauschalurteil eine Liste. Erst wenn die Punkte einzeln auf dem Tisch liegen, kannst du die fehlenden Entscheidungen sachlich einbringen.',
            },
            {
              text: '„Das sehe ich anders. Drei der fünf Verzögerungen gehen auf Entscheidungen zurück, die auf Ihrer Seite seit Wochen offen sind. Ich habe die Liste dabei."',
              quality: 'ok',
              feedback:
                'Die Fakten stimmen, und die Liste wirst du brauchen. Als erste Antwort vor der Runde ist es aber ein Gegenangriff: Herr Sommer muss sein Gesicht wahren und wird nachlegen. Wer zuerst den eigenen Anteil nennt, wird mit dem Rest eher gehört.',
            },
            {
              text: '„Das tut mir sehr leid, Herr Sommer. Sie haben völlig recht, wir werden alles tun, um das wieder in Ordnung zu bringen."',
              quality: 'bad',
              feedback:
                'Du übernimmst die Verantwortung für alle fünf Verzögerungen, auch für die drei, die nicht bei euch lagen. Das steht jetzt im Protokoll – und die offenen Entscheidungen des Kunden bleiben offen.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'everyday-setbacks-f2',
          task: 'Transfer auf deinen Alltag: Nimm einen Fehler, eine Kritik oder einen Rückschlag aus den letzten Monaten, der dich länger beschäftigt hat. Ordne deine erste Reaktion auf der Skala ein, prüfe deine Erklärung an den drei Fragen und schreibe auf, was du einer geschätzten Kollegin in derselben Lage sagen würdest. Ziehe am Ende genau eine Lehre.',
          placeholder:
            'Was war: …\nMeine erste Reaktion (Kleinmachen / Verantwortung / Verteidigen): …\nLiegt es nur an mir? …\nBleibt es so? …\nBetrifft es alles? …\nDas würde ich einer Kollegin sagen: „…"\nMeine eine Lehre: …',
          sampleSolution:
            'Für deinen eigenen Fall gibt es keine einzig richtige Lösung. So kann eine vollständige Auswertung aussehen:\n\nWas war: Mein Konzept wurde im Architektur-Board abgelehnt, mit dem Kommentar „nicht zu Ende gedacht".\nMeine erste Reaktion: Verteidigen – ich habe aufgezählt, wie wenig Zeit ich hatte.\nLiegt es nur an mir? Zum Teil: Das Kapitel zum Betrieb fehlte wirklich. Die Anforderung wurde aber zwei Tage vorher noch geändert.\nBleibt es so? Nein. Das Board will eine überarbeitete Fassung sehen.\nBetrifft es alles? Nein. Das Datenmodell wurde ausdrücklich gelobt.\nDas würde ich einer Kollegin sagen: „Ein abgelehntes Konzept ist normal, die meisten gehen zweimal ins Board. Du weißt jetzt genau, was fehlt."\nMeine eine Lehre: Vor der Abgabe frage ich ein Board-Mitglied, welche Kapitel erwartet werden.',
          checklist: [
            'Ich habe meine erste Reaktion ehrlich eingeordnet.',
            'Ich habe alle drei Fragen einzeln beantwortet, mit Tatsachen.',
            'Mein eigener Anteil ist benannt – nicht größer und nicht kleiner, als er war.',
            'Der Satz an die Kollegin ist freundlich und redet den Fehler nicht klein.',
            'Ich habe genau eine Lehre gezogen, die ich umsetzen kann.',
          ],
        },
      ],
    },
    {
      id: 'everyday-boundaries',
      title: 'Grenzen setzen: Perfektionismus, Vergleichen und Nein-Sagen',
      theory: [
        {
          kind: 'text',
          heading: 'Donnerstag, 17 Uhr: dreimal Ja',
          body: 'Lea ist Consultant im zweiten Jahr. Ihr Konzept für die Archivlösung ist am Freitag fällig und zu neunzig Prozent fertig. Um 17 Uhr fragt ein Kollege: „Kannst du kurz über meine Präsentation schauen?" – „Klar." Um 17:20 Uhr schreibt der Kunde: „Könnten Sie mir bis morgen noch schnell eine Auswertung bauen?" – „Kriege ich hin." Danach sitzt sie bis 23 Uhr an ihrem Konzept und überarbeitet zum dritten Mal die Diagramme, weil das Konzept von Tobias im letzten Monat so viel runder aussah.\n\nAm Freitag ist die Bilanz: Die Präsentation des Kollegen hat sie um Mitternacht nur überflogen. In der Auswertung für den Kunden steckt ein Summenfehler. Ihr eigenes Konzept kommt einen Tag zu spät. Lea hat an diesem Abend nichts falsch gemacht, was mit Können zu tun hätte. Sie hat drei Grenzen nicht gesetzt: gegenüber anderen, gegenüber ihrem eigenen Anspruch und gegenüber dem Vergleich. Um diese drei geht es in dieser Lektion.',
        },
        {
          kind: 'text',
          heading: 'Innere Antreiber: „Sei perfekt" und „Mach es allen recht"',
          body: 'Der Psychologe Taibi Kahler hat in den 1970er-Jahren fünf innere Antreiber beschrieben: verinnerlichte Gebote, denen wir folgen, ohne sie zu prüfen. Sie heißen „Sei perfekt", „Mach es allen recht", „Sei stark", „Streng dich an" und „Beeil dich". Jeder Antreiber hat eine nützliche Seite – „Sei perfekt" bringt Sorgfalt, „Mach es allen recht" bringt Hilfsbereitschaft. Zum Problem wird er, wenn er zur Bedingung wird: Ich bin nur in Ordnung, wenn ich fehlerfrei bin. Ich bin nur in Ordnung, wenn niemand enttäuscht ist.\n\nBei Lea arbeiten zwei Antreiber zusammen. „Mach es allen recht" sagt zweimal Ja. „Sei perfekt" poliert bis 23 Uhr. Das Ergebnis ist das Gegenteil dessen, was beide versprechen: drei mittelmäßige Ergebnisse und zwei enttäuschte Menschen.\n\nGegen einen Antreiber hilft kein Verbot, sondern eine Erlaubnis – ein Satz, der die Bedingung aufhebt. Für „Sei perfekt": „Gut genug für den Zweck ist gut genug." Für „Mach es allen recht": „Ich darf Nein sagen und bleibe trotzdem eine gute Kollegin."',
        },
        {
          kind: 'text',
          heading: 'Jedes Ja ist ein Nein zu etwas anderem',
          body: 'Deine Zeit ist verplant, bevor die Anfrage kommt. Wer Ja zur Präsentation des Kollegen sagt, sagt damit Nein zu einer Stunde am eigenen Konzept – nur spricht er dieses Nein nicht aus und entscheidet es nicht bewusst. Die Frage ist deshalb nie, ob du Nein sagst, sondern wozu.\n\nFür die Art, wie Menschen mit Anfragen umgehen, unterscheidet das Selbstsicherheitstraining drei Verhaltensweisen. Passiv: Du stellst die Wünsche der anderen über deine und sagst Ja, obwohl du Nein meinst. Aggressiv: Du stellst deine Wünsche über die der anderen und wehrst die Anfrage ab, oft mit einem Vorwurf. Selbstsicher: Du nimmst beide ernst – du sagst klar, was geht und was nicht, und bleibst dabei freundlich.\n\nViele pendeln zwischen den Polen: wochenlang Ja sagen, bis der Ärger groß genug ist für ein Nein, das dann viel zu scharf ausfällt. Die Mitte fühlt sich anfangs unhöflich an, wenn du das Passive gewohnt bist. Für dein Gegenüber ist sie die angenehmste Variante: Es weiß, woran es ist.',
        },
        {
          kind: 'spectrum',
          title: 'Drei Antworten auf „Kannst du kurz …?"',
          lowPole: 'Passiv',
          highPole: 'Aggressiv',
          zones: [
            {
              label: 'Passiv',
              text: '„Klar, schick rüber." Dein Bedarf verliert. Der Ärger kommt später – bei dir.',
            },
            {
              label: 'Selbstsicher',
              text: '„Heute nicht, das Konzept geht vor. Morgen um neun habe ich eine halbe Stunde." Beide Seiten zählen.',
              highlight: true,
            },
            {
              label: 'Aggressiv',
              text: '„Sehe ich aus, als hätte ich Zeit?" Der Bedarf des anderen verliert. Die Beziehung leidet.',
            },
          ],
          caption:
            'Selbstsicher ist nicht die halbe Strecke zwischen nett und schroff. Es ist die einzige Antwort, die sagt, was geht.',
        },
        {
          kind: 'text',
          heading: 'Das positive Nein: Ja – Nein – Ja',
          body: 'Der Verhandlungsforscher William Ury beschreibt in „The Power of a Positive No" (2007) einen Aufbau, der ein Nein klar macht und die Beziehung schützt. Er besteht aus drei Teilen:\n\nJa zu dem, was dir wichtig ist. Du nennst, wofür du dich entscheidest: das Konzept, die Qualität der Auswertung, den zugesagten Termin. Das ist der Grund für dein Nein – und er ist etwas Positives.\n\nNein zur Anfrage. Ein Satz, klar, ohne „eigentlich" und „leider irgendwie". Keine Kette von Rechtfertigungen: Jede zusätzliche Begründung lädt dazu ein, sie zu widerlegen.\n\nJa zu einer Alternative. Was du stattdessen anbieten kannst: ein späterer Zeitpunkt, ein kleinerer Umfang, eine andere Person. Dieses zweite Ja zeigt, dass du die Anfrage ablehnst und nicht den Menschen.\n\nVor dem Ja – Nein – Ja steht oft eine Rückfrage. Hinter „kurz" und „schnell" verbergen sich Aufgaben von zehn Minuten und von einem halben Tag. Frag erst, was genau gebraucht wird und bis wann. Und wenn du es nicht sofort einschätzen kannst: „Ich schaue in meinen Plan und melde mich in zehn Minuten" ist immer erlaubt.',
        },
        {
          kind: 'flow',
          title: 'Das positive Nein in drei Teilen',
          steps: [
            {
              marker: 'Ja',
              label: 'Zu dem, was dir wichtig ist',
              text: '„Ich sitze heute am Konzept für Freitag, das hat Vorrang."',
            },
            {
              marker: 'Nein',
              label: 'Zur Anfrage',
              text: '„Deshalb schaffe ich deine Präsentation heute nicht."',
            },
            {
              marker: 'Ja',
              label: 'Zu einer Alternative',
              text: '„Morgen um neun habe ich eine halbe Stunde. Reicht dir das?"',
            },
          ],
          caption: 'Aufbau nach William Ury. Das erste Ja ist der Grund, das zweite das Angebot.',
        },
        {
          kind: 'example',
          title: 'Der Kollege fragt: „Kannst du kurz über meine Präsentation schauen?"',
          bad: '„Klar, schick rüber." (Du schaust um Mitternacht zehn Minuten hinein und schreibst: „Sieht gut aus.")',
          good: '„Heute sitze ich bis abends am Konzept für Freitag, das geht vor. Morgen um neun habe ich eine halbe Stunde und schaue dann richtig hinein. Reicht dir das, oder brauchst du vorher jemand anderen?"',
          note: 'Das schnelle Ja klingt hilfsbereit und liefert dem Kollegen eine Rückmeldung, auf die er sich nicht verlassen kann. Das positive Nein gibt ihm weniger, als er wollte – aber etwas Verlässliches und die Möglichkeit, rechtzeitig jemand anderen zu fragen.',
        },
        {
          kind: 'example',
          title:
            'Der Kunde schreibt: „Könnten Sie mir bis morgen noch schnell eine Auswertung bauen?"',
          bad: '„Ja, kriege ich hin."',
          good: '„Ich möchte, dass die Auswertung stimmt, wenn Sie sie dem Vorstand zeigen. Bis morgen schaffe ich das nicht geprüft. Ich kann Ihnen morgen früh die Rohzahlen als Tabelle schicken und die fertige Auswertung am Dienstag. Hilft Ihnen das für Ihren Termin?"',
          note: 'Das erste Ja gilt hier dem Interesse des Kunden selbst: einer Zahl, die stimmt. So gehört klingt das Nein nicht nach Dienstverweigerung, sondern nach Sorgfalt. Die Rückfrage am Ende klärt, was er für seinen Termin tatsächlich braucht – oft genügt die kleinere Lösung.',
        },
        {
          kind: 'text',
          heading: 'Perfektionismus: „gut genug" vorher festlegen',
          body: 'Hohe Ansprüche und Perfektionismus sehen von außen ähnlich aus und haben verschiedene Motoren. Wer hohe Ansprüche hat, will ein gutes Ergebnis erreichen. Wer perfektionistisch arbeitet, will einen Fehler vermeiden – und weil sich Fehler nie ganz ausschließen lassen, findet die Arbeit kein Ende. Du erkennst den Unterschied an der Frage, wann Schluss ist: Der hohe Anspruch hat ein Ziel, der Perfektionismus nur eine Befürchtung.\n\nDazu kommt eine einfache Rechnung. Die letzten Verbesserungen an einem Dokument kosten oft so viel Zeit wie der gesamte Rest und werden von den Lesern kaum bemerkt. Leas dritte Runde an den Diagrammen hat das Konzept nicht besser entscheidbar gemacht – nur einen Tag später.\n\nDas Gegenmittel ist, „gut genug" festzulegen, bevor du anfängst, und nicht, wenn du müde bist:\n\n1. Wozu dient das Ergebnis? (Eine Entscheidung ermöglichen, eine Frage beantworten, einen Stand zeigen.)\n2. Wer nutzt es, und was braucht diese Person dafür?\n3. Woran erkenne ich, dass es reicht? Zwei oder drei Kriterien, aufgeschrieben.\n\nSind die Kriterien erfüllt, gibst du ab. Was dir danach noch einfällt, ist eine Idee für die nächste Fassung und kein Mangel an dieser.',
        },
        {
          kind: 'example',
          title: 'Selbstgespräch um 21 Uhr vor der Abgabe',
          bad: '„Die Diagramme sind noch nicht einheitlich. So kann ich das nicht abgeben."',
          good: '„Das Konzept soll am Freitag eine Entscheidung ermöglichen. Dafür müssen die drei Optionen vergleichbar sein und die Empfehlung begründet – beides ist der Fall. Die Diagramme sind lesbar. Ich gebe ab."',
          note: 'Der erste Gedanke misst das Konzept an einem Ideal ohne Ende. Der zweite misst es an seinem Zweck und an Kriterien, die sich abhaken lassen. Die Uneinheitlichkeit der Diagramme ist nicht verschwunden – sie ist nur nicht entscheidend.',
        },
        {
          kind: 'text',
          heading: 'Vergleichen: dein Entwurf gegen das Schaufenster der anderen',
          body: 'Dass Menschen sich vergleichen, ist normal und nützlich. Der Psychologe Leon Festinger hat 1954 beschrieben, dass wir unsere Fähigkeiten vor allem über den Vergleich mit anderen einschätzen. Der Vergleich wird aber unfair, sobald du zwei verschiedene Dinge nebeneinanderlegst: dein Inneres und das Äußere der anderen.\n\nVon dir kennst du die Zweifel, die verworfenen Entwürfe und den Abend bis 23 Uhr. Von Tobias kennst du das fertige Dokument. Du vergleichst deine Baustelle mit seinem Schaufenster – und verlierst jedes Mal.\n\nDrei Dinge machen aus dem Vergleich wieder ein Werkzeug:\n\nAus dem Urteil eine Frage machen. Nicht „Er ist besser", sondern „Was genau macht er anders?" Meist ist es etwas Konkretes und Lernbares: eine Gliederung, eine Vorlage, die Empfehlung auf der ersten Seite.\n\nFragen statt raten. „Dein Konzept las sich sehr gut. Wie gehst du an die Gliederung heran?" Die meisten Kollegen antworten gern, und du erfährst nebenbei, wie viele Entwürfe auch er gebraucht hat.\n\nMit dir selbst vergleichen. Was konntest du vor einem Jahr nicht, was heute selbstverständlich ist? Dieser Vergleich ist der einzige, bei dem beide Seiten vollständig bekannt sind.',
        },
        {
          kind: 'example',
          title: 'Selbstgespräch: Das Konzept von Tobias liegt neben deinem',
          bad: '„Seine Konzepte sehen immer so viel besser aus. Ich kann das einfach nicht."',
          good: '„Sein Konzept liest sich leichter als meins. Woran liegt das? Er stellt die Empfehlung an den Anfang und hat pro Option nur eine Seite. Ich frage ihn morgen nach seiner Gliederung."',
          note: 'Der erste Gedanke macht aus einer Beobachtung ein Urteil über dich. Der zweite bleibt bei der Beobachtung, bis sie etwas Konkretes hergibt – und endet mit einem Schritt, den du morgen tun kannst.',
        },
        {
          kind: 'text',
          heading: 'Typische Muster – und wie du sie bei dir findest',
          body: 'Grenzen gehen selten in einem großen Moment verloren. Sie verschwinden in kleinen Sätzen, die du dutzendfach am Tag sagst. Achte eine Woche lang auf deine ersten zwei Sekunden nach einer Anfrage und auf den Moment, in dem du eine Arbeit eigentlich abgeben könntest.',
        },
        {
          kind: 'table',
          headers: ['Gewohnheit', 'Daran erkennst du sie', 'Gegenmittel'],
          rows: [
            [
              'Automatisches Ja',
              'Du sagst zu, bevor du weißt, wie groß die Aufgabe ist – und ärgerst dich zehn Minuten später.',
              'Erst fragen: Was genau, bis wann? Im Zweifel zehn Minuten Bedenkzeit nehmen.',
            ],
            [
              'Nein mit Roman',
              'Dein Nein kommt mit fünf Begründungen und zwei Entschuldigungen. Der andere beginnt, sie zu widerlegen.',
              'Ein Grund, ein Satz Nein, eine Alternative.',
            ],
            [
              'Aufgestautes Nein',
              'Du sagst wochenlang Ja und reagierst dann bei einer Kleinigkeit scharf.',
              'Früh und klein Nein sagen, solange es noch freundlich geht.',
            ],
            [
              'Endloses Polieren',
              'Du änderst kurz vor der Abgabe Dinge, die kein Leser bemerken wird.',
              'Kriterien für „gut genug" vor dem Start aufschreiben und bei Erfüllung abgeben.',
            ],
            [
              'Schaufenster-Vergleich',
              'Nach dem Blick auf die Arbeit eines Kollegen fühlst du dich kleiner, ohne sagen zu können, was genau er besser macht.',
              'Benennen, was konkret anders ist – und ihn danach fragen.',
            ],
          ],
        },
        {
          kind: 'phrases',
          title: 'Sätze zum Mitnehmen',
          items: [
            {
              situation: 'Jemand bittet dich „kurz" um etwas',
              phrase: 'Was genau brauchst du, und bis wann?',
            },
            {
              situation: 'Du kannst die Anfrage nicht sofort einschätzen',
              phrase: 'Ich schaue in meinen Plan und melde mich in zehn Minuten.',
            },
            {
              situation: 'Du lehnst die Bitte eines Kollegen ab',
              phrase:
                'Heute geht das Konzept vor, deshalb schaffe ich es nicht. Morgen um neun habe ich eine halbe Stunde.',
            },
            {
              situation: 'Der Kunde möchte etwas kurzfristig',
              phrase:
                'Ich möchte, dass die Zahlen stimmen. Bis morgen schaffe ich die Rohdaten, die fertige Auswertung am Dienstag.',
            },
            {
              situation: 'Jemand hakt nach deinem Nein nach',
              phrase: 'Ich verstehe, dass es eilt. Heute geht es bei mir trotzdem nicht.',
            },
            {
              situation: 'Du willst von einem Kollegen lernen, statt dich zu vergleichen',
              phrase: 'Dein Konzept las sich sehr gut. Wie gehst du an die Gliederung heran?',
            },
            {
              situation: 'Kurz vor der Abgabe (Selbstgespräch)',
              phrase: 'Wozu dient es, und sind meine Kriterien erfüllt? Dann gebe ich ab.',
            },
          ],
        },
        {
          kind: 'keypoints',
          title: 'Das Wichtigste in Kürze',
          points: [
            'Innere Antreiber wie „Sei perfekt" und „Mach es allen recht" sind nützlich, bis sie zur Bedingung werden. Dagegen hilft eine Erlaubnis, kein Verbot.',
            'Jedes Ja ist ein Nein zu etwas anderem. Entscheide bewusst, wozu.',
            'Zwischen passiv und aggressiv liegt selbstsicher: klar sagen, was geht und was nicht, und dabei freundlich bleiben.',
            'Das positive Nein hat drei Teile: Ja zu dem, was dir wichtig ist – Nein zur Anfrage – Ja zu einer Alternative.',
            'Hinter „kurz" steckt alles zwischen zehn Minuten und einem halben Tag: erst nachfragen, im Zweifel Bedenkzeit nehmen.',
            'Lege „gut genug" vor dem Start fest: Wozu dient das Ergebnis, wer nutzt es, woran erkenne ich, dass es reicht?',
            'Vergleiche nicht deine Baustelle mit dem Schaufenster der anderen. Mach aus dem Urteil eine Frage – und stelle sie.',
          ],
        },
      ],
      exercises: [
        {
          kind: 'quiz',
          id: 'everyday-boundaries-q1',
          question: 'Womit beginnt ein positives Nein nach dem Aufbau „Ja – Nein – Ja"?',
          options: [
            {
              text: 'Mit dem, wofür du dich entscheidest: deiner Priorität oder dem Interesse, das du schützt.',
              correct: true,
              explanation:
                'Genau. Das erste Ja ist der Grund für dein Nein, positiv formuliert: „Das Konzept für Freitag hat Vorrang." So lehnst du die Anfrage ab und nicht den Menschen.',
            },
            {
              text: 'Mit einer Entschuldigung, damit das Nein nicht so hart wirkt.',
              correct: false,
              explanation:
                'Eine Entschuldigung signalisiert, dass dein Nein etwas Unrechtes ist, und lädt zum Nachverhandeln ein. Das erste Ja nennt stattdessen, was dir wichtig ist.',
            },
            {
              text: 'Mit einem vorläufigen Ja zur Anfrage, das du dann einschränkst.',
              correct: false,
              explanation:
                'Ein „Ja, aber" hört dein Gegenüber als Zusage. Das erste Ja im Aufbau gilt nicht der Anfrage, sondern deiner eigenen Priorität.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'everyday-boundaries-q2',
          question:
            'Eine Kollegin bittet dich, ihren Bereitschaftsdienst zu übernehmen. Du antwortest: „Na gut, meinetwegen, ich mach es halt – auch wenn ich an dem Abend eigentlich etwas vorhatte." Wie ist diese Antwort einzuordnen?',
          options: [
            {
              text: 'Passiv: Du sagst Ja, obwohl du Nein meinst, und lässt den Unmut nur durchklingen.',
              correct: true,
              explanation:
                'Richtig. Der Nachsatz ist kein Nein, sondern ein Vorwurf im Kleingedruckten. Die Kollegin hat ihre Zusage und ein schlechtes Gewissen, du hast den Dienst und den Ärger.',
            },
            {
              text: 'Selbstsicher: Du hilfst und sagst ehrlich, dass es dir schwerfällt.',
              correct: false,
              explanation:
                'Selbstsicher wäre eine klare Aussage, was geht: „An dem Abend kann ich nicht. Den Donnerstag könnte ich übernehmen." Hier bleibt offen, ob du wirklich willst.',
            },
            {
              text: 'Aggressiv: Der Nachsatz greift die Kollegin an.',
              correct: false,
              explanation:
                'Aggressiv wäre eine Abwehr auf ihre Kosten, etwa: „Immer kommst du damit zu mir." Hier gibst du nach und zeigst nur, dass du es ungern tust.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'everyday-boundaries-q3',
          question: 'Wie legst du nach der Lektion fest, wann eine Arbeit „gut genug" ist?',
          options: [
            {
              text: 'Vor dem Start: am Zweck des Ergebnisses und an zwei oder drei aufgeschriebenen Kriterien.',
              correct: true,
              explanation:
                'Genau. Wer die Kriterien vorher festlegt, hat am Abend etwas zum Abhaken. Ohne sie entscheidet die Befürchtung – und die ist nie zufrieden.',
            },
            {
              text: 'Wenn dir beim Durchlesen nichts mehr auffällt, was man verbessern könnte.',
              correct: false,
              explanation:
                'Dieser Punkt kommt nie: Bei jedem Durchlesen fällt dir etwas auf. Genau so entsteht das endlose Polieren.',
            },
            {
              text: 'Wenn sie mindestens so gut aussieht wie die Arbeit der besten Kollegin.',
              correct: false,
              explanation:
                'Das ist der Schaufenster-Vergleich als Maßstab. Entscheidend ist, ob das Ergebnis seinen Zweck erfüllt – nicht, wie es neben einem anderen wirkt.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'everyday-boundaries-q4',
          question:
            'Warum ist der Vergleich mit dem fertigen Konzept eines Kollegen nach der Lektion oft unfair?',
          options: [
            {
              text: 'Du vergleichst dein Inneres – Zweifel, Entwürfe, Aufwand – mit seinem fertigen Ergebnis.',
              correct: true,
              explanation:
                'Richtig. Von ihm siehst du das Schaufenster, von dir die Baustelle. Fair wird der Vergleich erst, wenn du fragst, wie sein Ergebnis entstanden ist.',
            },
            {
              text: 'Weil man sich grundsätzlich nicht mit anderen vergleichen sollte.',
              correct: false,
              explanation:
                'Vergleichen ist normal und kann nützlich sein. Die Lektion empfiehlt nicht, es zu lassen, sondern aus dem Urteil eine konkrete Frage zu machen.',
            },
            {
              text: 'Weil der Kollege vermutlich mehr Zeit für sein Konzept hatte.',
              correct: false,
              explanation:
                'Das wäre wieder eine Vermutung. Der Punkt ist: Du kennst von ihm nur das Ergebnis und von dir den ganzen Weg dorthin.',
            },
          ],
        },
        {
          kind: 'scenario',
          id: 'everyday-boundaries-s1',
          situation:
            'Wöchentliches Teammeeting. Die Teamleiterin fragt in die Runde, wer das Protokoll schreibt. Stille. Dann sagt ein Kollege: „Das kannst doch wieder du machen, du machst das immer so gut." Alle schauen dich an. Du hast das Protokoll die letzten vier Male geschrieben und konntest dadurch kaum mitdiskutieren.',
          choices: [
            {
              text: '„Ich will heute mitdiskutieren, beim Thema Testkonzept habe ich einiges beizutragen. Deshalb schreibe ich diesmal nicht. Ich schlage vor, wir wechseln ab jetzt reihum – ich schicke gern meine Vorlage herum."',
              quality: 'best',
              feedback:
                'Ein vollständiges positives Nein: Ja zu deinem Beitrag, Nein zum Protokoll, Ja zu einer Lösung für alle. Der Vorschlag reihum löst das Problem dauerhaft und nicht nur für heute.',
            },
            {
              text: '„Na gut, ich mache es noch einmal. Aber nächstes Mal ist wirklich jemand anderes dran."',
              quality: 'ok',
              feedback:
                'Du hast angedeutet, dass es dir zu viel wird – immerhin. Aber „nächstes Mal" ist ohne Regel schnell vergessen, und heute sitzt du wieder am Protokoll. Das Lob des Kollegen hat funktioniert.',
            },
            {
              text: '„Immer ich! Hat hier sonst niemand schreiben gelernt?"',
              quality: 'bad',
              feedback:
                'Das ist das aufgestaute Nein: vier Wochen geschwiegen, jetzt zu scharf. Der berechtigte Punkt geht im Ton unter, und in Erinnerung bleibt dein Ausbruch und nicht die ungleiche Verteilung.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'everyday-boundaries-f1',
          task: 'Formuliere ein positives Nein. Situation: Freitag, 15 Uhr. Dein Projektleiter bittet dich, bis Montag 9 Uhr die Folien für den Kundenworkshop zu erstellen – etwa sechs Stunden Arbeit. Du musst heute noch eine zugesagte Lieferung abschließen und hast am Wochenende eine Familienfeier. Die Folien könntest du am Montagvormittag erstellen, der Workshop ist am Montag um 14 Uhr.\n\nSchreibe deine Antwort im Aufbau Ja – Nein – Ja.',
          placeholder:
            'Ja (was mir wichtig ist): „…"\nNein (zur Anfrage): „…"\nJa (Alternative): „…"',
          sampleSolution:
            'Ja: „Ich will, dass die Lieferung für heute sauber rausgeht, die habe ich dem Kunden für 17 Uhr zugesagt."\nNein: „Deshalb schaffe ich die Folien bis Montag um neun nicht – am Wochenende bin ich nicht verfügbar."\nJa: „Ich kann sie am Montagvormittag erstellen und dir bis 12 Uhr schicken, dann bleiben dir zwei Stunden bis zum Workshop. Wenn du sie zwingend um neun brauchst: Kann Jonas die Gliederung heute noch vorbereiten? Dann fülle ich sie am Montag ab acht."',
          checklist: [
            'Mein erstes Ja nennt, wofür ich mich entscheide, und ist positiv formuliert.',
            'Mein Nein steht in einem Satz, ohne „eigentlich" und ohne Kette von Begründungen.',
            'Ich biete mindestens eine konkrete Alternative mit Zeitpunkt an.',
            'Ich habe mich nicht für das Wochenende entschuldigt oder gerechtfertigt.',
            'Der Projektleiter weiß nach meiner Antwort, woran er ist.',
          ],
        },
        {
          kind: 'scenario',
          id: 'everyday-boundaries-s2',
          situation:
            'Jour fixe mit dem Kunden. Frau Albrecht aus dem Fachbereich sagt: „Ach, und könnten Sie in der Übersicht noch schnell eine Spalte für die Kostenstelle ergänzen? Das ist ja nur eine Kleinigkeit." Es ist der vierte „kleine" Zusatzwunsch in diesem Sprint. Jeder kostet etwa einen halben Tag, der Sprint ist voll, und die Wünsche stehen nicht im vereinbarten Umfang.',
          choices: [
            {
              text: '„Die Spalte ist sinnvoll, das sehe ich. Ich will, dass wir den Sprint zum Freitag halten, deshalb nehme ich sie jetzt nicht dazu. Ich schreibe sie auf die Liste für die nächste Planung – mit den drei anderen Wünschen. Dann entscheiden Sie, was davon zuerst kommt."',
              quality: 'best',
              feedback:
                'Du würdigst den Wunsch, schützt die Zusage für Freitag und gibst Frau Albrecht die Entscheidung über die Reihenfolge zurück. Die Liste macht außerdem sichtbar, dass aus vier Kleinigkeiten zwei Tage geworden sind.',
            },
            {
              text: '„Das bekomme ich noch unter. Aber das ist jetzt wirklich die letzte Änderung in diesem Sprint."',
              quality: 'ok',
              feedback:
                'Du hast eine Grenze angekündigt – nach dem vierten Ja. Der Sprint wird trotzdem eng, und Frau Albrecht hat gelernt, dass „die letzte" verhandelbar ist. Das Nein wäre heute leichter gewesen als beim fünften Wunsch.',
            },
            {
              text: '„Klar, das ist schnell gemacht." Am Donnerstagabend arbeitest du länger, damit der Sprint trotzdem fertig wird.',
              quality: 'bad',
              feedback:
                'Automatisches Ja und stilles Schultern in einem. Der Kunde erfährt nie, was seine Wünsche kosten, und wird weiter „Kleinigkeiten" bestellen. Den Preis zahlst du am Abend – und irgendwann die Qualität.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'everyday-boundaries-f2',
          task: 'Transfer auf deinen Alltag, in zwei Teilen.\n\nTeil 1: Nimm eine Anfrage der letzten vier Wochen, zu der du Ja gesagt hast, obwohl du Nein meintest. Schreibe auf, wozu du damit Nein gesagt hast, und formuliere das positive Nein, das du heute geben würdest.\n\nTeil 2: Nimm eine Aufgabe, an der du gerade arbeitest, und lege fest, wann sie gut genug ist: Zweck, Nutzer, zwei bis drei Kriterien.',
          placeholder:
            'Teil 1\nDie Anfrage: …\nMein Ja war ein Nein zu: …\nJa: „…"\nNein: „…"\nJa: „…"\n\nTeil 2\nDie Aufgabe: …\nWozu dient das Ergebnis: …\nWer nutzt es: …\nGut genug, wenn: 1. … 2. … 3. …',
          sampleSolution:
            'Für deine eigenen Fälle gibt es keine einzig richtige Lösung. So kann eine vollständige Antwort aussehen:\n\nTeil 1\nDie Anfrage: Eine Kollegin bat mich, kurzfristig ihre Schulung für die Key-User zu übernehmen.\nMein Ja war ein Nein zu: zwei Tagen an meinem eigenen Migrationskonzept – es wurde eine Woche später fertig.\nJa: „Mein Migrationskonzept muss bis Donnerstag stehen, darauf wartet das ganze Team."\nNein: „Deshalb kann ich die Schulung am Mittwoch nicht übernehmen."\nJa: „Ich kann dir heute eine Stunde lang helfen, die Übungen vorzubereiten, und in der Woche darauf einen Termin komplett übernehmen."\n\nTeil 2\nDie Aufgabe: Statusbericht für den Lenkungsausschuss.\nWozu dient das Ergebnis: Der Ausschuss soll über die Budgeterhöhung entscheiden.\nWer nutzt es: vier Bereichsleiter, zehn Minuten Lesezeit.\nGut genug, wenn: 1. Stand, Risiko und Entscheidungsbedarf stehen auf der ersten Seite. 2. Die Zahlen sind mit dem Controlling abgestimmt. 3. Es sind höchstens drei Seiten.',
          checklist: [
            'Ich habe benannt, wozu mein damaliges Ja ein Nein war.',
            'Mein positives Nein hat alle drei Teile und eine konkrete Alternative.',
            'Für meine aktuelle Aufgabe stehen Zweck und Nutzer in je einem Satz.',
            'Meine Kriterien für „gut genug" lassen sich abhaken.',
            'Ich weiß, bei welchem Kriterium ich sonst weiterpolieren würde.',
          ],
        },
      ],
    },
  ],
}
