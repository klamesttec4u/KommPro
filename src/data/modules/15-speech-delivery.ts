import type { Module } from '@/types/content'

export const speechDelivery: Module = {
  id: 'speech-delivery',
  title: 'Sprechwirkung: Tempo, Tonfall & Dynamik',
  description:
    'Wie du mit Stimme, Satzmelodie und bewussten Wechseln begeisterst statt einzuschläfern – vom Pausen-Handwerk über den Tonfall bis zum Prinzip gegen jede Langeweile.',
  category: 'presentation',
  lessons: [
    {
      id: 'rhetoric-voice',
      title: 'Stimme: Pausen, Betonung, Tempo',
      theory: [
        {
          kind: 'text',
          heading: 'Zwölf Minuten Sprint-Review in einem Tempo',
          body: 'Donnerstag, Sprint-Review beim Kunden. Du stellst in zwölf Minuten vor, was das Team geliefert hat: die neue Freigabestrecke, drei behobene Fehler und, als wichtigsten Punkt, dass der Go-live zwei Wochen nach hinten rückt, wenn der Fachbereich die Testdaten nicht bis Freitag liefert. Du sprichst zügig und gleichmäßig, um in der Zeit zu bleiben. Am Ende fragt die Fachbereichsleiterin Frau Demir: „Und der Termin steht, ja?"\n\nDer Satz zum Termin war gesagt. Er klang aber wie alle Sätze davor und danach, und so hat ihn niemand als wichtig erkannt. Derselbe Satz kann begeistern oder einschläfern – je nachdem, wie er gesprochen wird. Die Stimme ist dein wichtigstes Instrument beim Präsentieren, und wie jedes Instrument lässt sie sich trainieren. In dieser Lektion lernst du ihre vier Stellschrauben kennen und übst, einen Kernsatz so zu sprechen, dass er ankommt.',
        },
        {
          kind: 'text',
          heading: 'Vier Stellschrauben und ein Fundament',
          body: 'Die vier Stellschrauben der Stimme sind Pausen, Betonung, Tempo und Lautstärke. Darunter liegt die Atmung: Ohne Luft funktioniert keine der vier.\n\nDie meisten Redner nutzen keine davon bewusst. Sie sprechen durchgehend im selben Tempo, in derselben Lautstärke, ohne Pausen – und wundern sich, dass das Publikum nach fünf Minuten auf die Handys schaut. Monotonie ist das akustische Signal für „nichts Wichtiges, du kannst abschalten".\n\nIn den Beispielen dieser Lektion steht (Pause) für ein bis zwei Sekunden Stille, das betonte Wort ist in GROSSBUCHSTABEN geschrieben. Genauso kannst du deinen eigenen Sprechzettel markieren.',
        },
        {
          kind: 'circles',
          title: 'Die Stimme: vier Stellschrauben um ein Fundament',
          rings: [
            {
              label: 'Atmung',
              items: ['tief in den Bauch', 'jede Pause ein Atemzug'],
            },
            {
              label: 'Vier Stellschrauben',
              items: ['Pausen', 'Betonung', 'Tempo', 'Lautstärke'],
            },
          ],
          caption:
            'Die Atmung sitzt in der Mitte: Ohne Luft funktioniert keine der vier Stellschrauben außen.',
        },
        {
          kind: 'flow',
          title: 'Ein Kernsatz, hörbar gemacht',
          steps: [
            {
              label: 'Pause davor',
              text: 'Ausatmen, einatmen, kurz still sein. Der Raum schaut auf.',
            },
            { label: 'Langsam sprechen', text: 'Deutlich langsamer als die Sätze davor.' },
            { label: 'Ein Wort betonen', text: 'Das Wort, das die Nachricht trägt.' },
            { label: 'Pause danach', text: 'Stimme runter, still bleiben. Der Satz wirkt.' },
          ],
          caption:
            'Die Stellschrauben wirken zusammen. Was vor und nach dem Kernsatz kommt, darfst du zügiger sprechen: Der Unterschied macht ihn hörbar.',
        },
        {
          kind: 'text',
          heading: 'Die Pause – das stärkste Mittel der Rhetorik',
          body: 'Nichts wirkt stärker als Stille. Eine Pause vor der Kernbotschaft erzeugt Spannung: Das Publikum schaut auf, jetzt kommt etwas Wichtiges. Eine Pause nach der Kernbotschaft gibt Zeit zum Verarbeiten: Der Satz kann wirken, statt vom nächsten überrollt zu werden.\n\nDas Problem: Für den Redner fühlen sich zwei Sekunden Stille wie eine Ewigkeit an – für das Publikum sind sie angenehm und souverän. Diese Diskrepanz musst du einmal bewusst erleben, dann verliert die Pause ihren Schrecken. Faustregel: Wenn dir die Pause schon fast unangenehm lang vorkommt, ist sie für das Publikum genau richtig. Pausen signalisieren außerdem Status: Wer schweigen kann, ohne nervös zu werden, strahlt Ruhe und Kontrolle aus.',
        },
        {
          kind: 'example',
          title: 'Die Kernbotschaft im Vortrag platzieren',
          bad: '„Wir-haben-drei-Monate-geprüft-das-Ergebnis-ist-eindeutig-wir-müssen-wechseln-und-zwar-aus-folgenden-Gründen-erstens…" – in einem Atemzug, im Dauertempo, ohne dass die Botschaft je landen kann.',
          good: '„Wir haben drei Monate lang jede Alternative geprüft. (Pause) Das Ergebnis ist eindeutig. (Pause) Wir müssen den Anbieter wechseln. (Pause) Und ich zeige Ihnen jetzt, warum."',
          note: 'Vier kurze Sätze, nach jedem eine Pause: Jeder kann ankommen, bevor der nächste beginnt. Die erste Fassung enthält dieselben Informationen, aber „Wir müssen wechseln" geht zwischen Vorgeschichte und Begründung unter.',
        },
        {
          kind: 'text',
          heading: 'Betonung: Ein Wort trägt die Last',
          body: 'Betonung lenkt Bedeutung: „WIR schaffen das" (nicht die anderen), „Wir SCHAFFEN das" (trotz aller Zweifel), „Wir schaffen DAS" (genau dieses Ziel). Entscheide bewusst, welches Wort im Satz die Last trägt – meist ist es genau eines. Wer mehrere Wörter betont, betont am Ende keines.\n\nIm Alltagsgespräch ergibt sich die Betonung oft von selbst. Unter Vortragsdruck verflacht sie zum Einheitston. Lege deshalb für deine Kernsätze vorher fest, welches Wort den Nachdruck bekommt, und probiere es laut aus.',
        },
        {
          kind: 'example',
          title: 'Im Sprint-Review: Der Go-live hängt an einer Bedingung',
          bad: '„Der Go-live am dritten März ist aus unserer Sicht haltbar, wenn die Testdaten bis Freitag vorliegen, ansonsten müssten wir über eine Verschiebung sprechen." – alles in einem Ton, die Bedingung rutscht durch.',
          good: '„Der Go-live am dritten März hält. (Pause) WENN die Testdaten bis Freitag da sind. (Pause) Kommen sie später, reden wir über Mitte März."',
          note: 'Die Nachricht für Frau Demir steckt in einem einzigen Wort: „wenn". Es bekommt die Betonung, und die Pausen trennen die Zusage von der Bedingung. So nimmt niemand nur „der Termin hält" mit.',
        },
        {
          kind: 'text',
          heading: 'Tempo und Lautstärke: Der Wechsel wirkt',
          body: 'Beim Tempo gilt: Variation schlägt Geschwindigkeit. Schneller sprechen darfst du bei Beispielen und Bekanntem, langsamer wirst du bei Kernbotschaften, Zahlen und allem Neuen. Wer dauerhaft schnell spricht, wirkt gehetzt; wer dauerhaft langsam spricht, wirkt zäh. Der Wechsel hält wach. Zahlen brauchen besonders viel Zeit: Du kennst sie seit Tagen, dein Publikum hört sie zum ersten Mal.\n\nLautstärke funktioniert genauso – und der wirksamste Trick ist kontraintuitiv: Leiser werden zieht Aufmerksamkeit an, weil alle genauer hinhören müssen. Wer dagegen laut wird und laut bleibt, erzeugt nur eine neue Monotonie auf höherem Pegel.',
        },
        {
          kind: 'example',
          title: 'Auf dem Sprechzettel: Zahlen für den Lenkungsausschuss',
          bad: 'Auf dem Zettel steht: „Budgetverbrauch 62 %, Fertigstellungsgrad 55 %, Prognose Mehrbedarf 18.000 €". Du liest die Zeile im selben Tempo ab wie alles andere.',
          good: 'Auf dem Zettel steht: „Vom Budget sind 62 Prozent verbraucht. (Pause) FERTIG sind wir zu 55 Prozent. (Pause) Wenn wir nichts ändern, fehlen am Ende ACHTZEHNTAUSEND Euro. (Pause)" Die Sätze davor sprichst du zügig, diese drei deutlich langsamer.',
          note: 'Eine Zahl ist schneller gesagt als verstanden. Auf dem markierten Zettel steht nicht nur, was du sagst, sondern auch wie: wo Stille ist und welches Wort den Nachdruck bekommt. Das entscheidest du am Schreibtisch, nicht unter Druck im Termin.',
        },
        {
          kind: 'example',
          title: 'Der Anforderungs-Workshop wird unruhig',
          bad: '(lauter) „So, bitte noch einmal alle herhören, wir haben noch drei Punkte auf der Agenda und nur noch zwanzig Minuten!"',
          good: '(Pause, bis es ruhiger wird, dann leiser und langsamer) „Eine Antwort brauche ich heute noch von Ihnen. (Pause) Wer gibt künftig Bestellungen über zehntausend Euro FREI?"',
          note: 'Lauter werden übertönt die Unruhe nur und klingt nach Ermahnung. Pause und leiserer Ton sind ein hörbarer Wechsel: Die Gruppe merkt, dass etwas anders ist, und hört wieder hin.',
        },
        {
          kind: 'text',
          heading: 'Die Atmung trägt alles – und woran es meist hakt',
          body: 'Das Fundament für all das ist die Atmung: Wer flach und hektisch atmet, hat keine Luft für Pausen und Betonung. Tiefe Bauchatmung vor und während des Vortrags gibt der Stimme Volumen und dir Ruhe. Jede Pause ist zugleich dein Atemzug.\n\nDie folgenden Gewohnheiten hört fast jeder in seiner ersten Aufnahme. Suche dir die eine heraus, die bei dir am deutlichsten ist.',
        },
        {
          kind: 'table',
          headers: ['Gewohnheit', 'Daran erkennst du sie', 'Gegenmittel'],
          rows: [
            [
              'Dauertempo',
              'Du bist früher fertig als geplant. In der Aufnahme klingt jeder Satz gleich schnell.',
              'Kernsätze und Zahlen im Sprechzettel markieren und dort bewusst langsamer werden.',
            ],
            [
              'Gefüllte Pausen',
              'Zwischen zwei Gedanken steht „ähm", „genau" oder „und". Stille kommt nicht vor.',
              'Mund schließen, einatmen, erst dann weitersprechen.',
            ],
            [
              'Alles betonen',
              'Fast jedes Hauptwort bekommt Nachdruck. Nach kurzer Zeit klingt es angestrengt.',
              'Pro Satz ein Wort wählen, den Rest ruhig sprechen.',
            ],
            [
              'Verschluckte Satzenden',
              'Die letzten Wörter werden leise und schnell. Zuhörer fragen nach.',
              'Kürzere Sätze bilden und vor jedem Satz einatmen.',
            ],
            [
              'Flache Atmung',
              'Beim Einatmen heben sich die Schultern, mitten im Satz wird die Luft knapp.',
              'Vor dem Start lang ausatmen, dann in den Bauch einatmen.',
            ],
          ],
        },
        {
          kind: 'text',
          heading: 'Üben mit Aufnahme: der ehrlichste Coach',
          body: 'Niemand hört sich selbst beim Sprechen objektiv. Die Lösung kostet nichts: Nimm dich mit dem Smartphone auf – zwei, drei Minuten deines nächsten Vortrags reichen. Beim Anhören wirst du Dinge bemerken, die dir live nie auffallen: verschluckte Satzenden, Dauertempo, fehlende Pausen, immer gleiche Betonungsmuster.\n\nKonzentriere dich pro Übungsrunde auf genau eine Stellschraube: einmal nur auf Pausen achten, einmal nur auf Betonung, einmal nur aufs Tempo. Wer alles gleichzeitig verbessern will, verbessert nichts. Regelmäßigkeit schlägt Umfang: Drei kurze Aufnahme-Übungen pro Woche bringen dich weiter als ein Rhetorikseminar im Jahr, nach dem du nicht mehr übst.\n\nIn dieser App übst du das im Trainingscenter: Im Pitch-Timer wählst du Aufgabe und Dauer und setzt den Haken bei „Aufnahme aktivieren". Nach der Runde hörst du dich an. Die Aufnahme bleibt in deinem Browser und wird danach verworfen. Willst du Fassungen über mehrere Tage vergleichen, nimm zusätzlich das Smartphone.',
        },
        {
          kind: 'text',
          heading: 'Im Termin: wenn du merkst, dass du rennst',
          body: 'Auch mit Übung passiert es: Mitten im Vortrag merkst du, dass du zu schnell und im Einheitston sprichst. Dann hilft eine feste Abfolge:\n\n1. Den laufenden Satz beenden und die Stimme senken.\n2. Mund schließen, ausatmen, in den Bauch einatmen. Das ist deine Pause.\n3. Den nächsten Satz bewusst leiser und langsamer beginnen.\n4. Beim nächsten Kernsatz wieder: Pause, ein betontes Wort, Pause.\n\nIm Raum bemerkt niemand diese zwei Sekunden als Panne. Für die Zuhörer sieht es aus, als würdest du nachdenken.',
        },
        {
          kind: 'phrases',
          title: 'Sätze zum Mitnehmen',
          items: [
            {
              situation: 'Du kündigst deine Kernbotschaft an',
              phrase: 'Wenn Sie heute nur EINEN Satz mitnehmen, (Pause) dann diesen.',
            },
            {
              situation: 'Du nennst eine wichtige Zahl',
              phrase: 'Die Anmeldung dauert jetzt ZWEI Sekunden. (Pause) Vorher waren es vierzig.',
            },
            {
              situation: 'Du wechselst vom Bekannten zum Neuen',
              phrase: 'So weit kennen Sie das. (Pause) NEU ist Folgendes.',
            },
            {
              situation: 'Du brauchst eine Entscheidung',
              phrase: 'Dafür brauche ich heute Ihre ENTSCHEIDUNG. (Pause)',
            },
            {
              situation: 'Du hast gemerkt, dass du zu schnell warst',
              phrase:
                'Das ging schnell. (Pause) Den wichtigsten Punkt sage ich noch einmal in Ruhe.',
            },
            {
              situation: 'Du brauchst einen Moment zum Nachdenken und willst kein „ähm" sagen',
              phrase: 'Dazu überlege ich einen Moment. (Pause)',
            },
          ],
        },
        {
          kind: 'keypoints',
          title: 'Das Wichtigste in Kürze',
          points: [
            'Die Pause ist das stärkste rhetorische Mittel: vor der Kernbotschaft Spannung, danach Wirkung.',
            'Was sich für dich wie eine Ewigkeit anfühlt, ist für das Publikum souverän – halte die Stille aus.',
            'Betonung bewusst setzen: Meist trägt genau ein Wort im Satz die Bedeutung.',
            'Tempo und Lautstärke variieren: Wechsel hält wach, Monotonie schläfert ein. Leiser werden erzeugt Aufmerksamkeit.',
            'Markiere Pausen und betonte Wörter im Sprechzettel: Entschieden wird am Schreibtisch, nicht im Termin.',
            'Tiefe Bauchatmung ist das Fundament – und Üben mit Aufnahme der schnellste Weg zur Verbesserung.',
          ],
        },
      ],
      exercises: [
        {
          kind: 'quiz',
          id: 'rhetoric-voice-q1',
          question: 'Warum gilt die Pause als das stärkste Mittel der Rhetorik?',
          options: [
            {
              text: 'Sie erzeugt vor der Kernbotschaft Spannung, gibt ihr danach Raum zum Wirken und signalisiert Souveränität.',
              correct: true,
              explanation:
                'Richtig. Stille lenkt Aufmerksamkeit, lässt Botschaften landen und strahlt Ruhe aus – und sie kostet nichts außer dem Mut, sie auszuhalten.',
            },
            {
              text: 'Sie verkürzt den Vortrag, und kurze Vorträge sind immer besser.',
              correct: false,
              explanation:
                'Pausen verlängern den Vortrag sogar minimal. Ihre Wirkung liegt nicht in der Zeitersparnis, sondern in Spannung, Verarbeitungszeit und Souveränität.',
            },
            {
              text: 'Sie gibt dem Redner Zeit, heimlich auf seine Notizen zu schauen.',
              correct: false,
              explanation:
                'Das kann ein netter Nebeneffekt sein, ist aber nicht der Kern: Die Pause wirkt auf das Publikum – als Spannungsbogen und Verarbeitungsraum für das Gesagte.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'rhetoric-voice-q2',
          question:
            'Du merkst mitten im Vortrag, dass das Publikum unruhig wird und abschaltet. Welcher Stimm-Trick holt die Aufmerksamkeit am wirksamsten zurück?',
          options: [
            {
              text: 'Bewusst leiser werden und das Tempo senken – der Kontrast lässt alle aufhorchen und genauer hinhören.',
              correct: true,
              explanation:
                'Genau, so kontraintuitiv es klingt: Ein plötzlicher Wechsel – gerade nach unten – durchbricht die Monotonie. Das Publikum muss aktiv hinhören und ist wieder bei dir.',
            },
            {
              text: 'Deutlich lauter werden und lauter bleiben, bis alle wieder zuhören.',
              correct: false,
              explanation:
                'Kurzzeitig fällt das auf – aber wer laut bleibt, erzeugt nur eine neue Monotonie auf höherem Pegel und wirkt schnell angestrengt. Der Wechsel wirkt, nicht der Dauerpegel.',
            },
            {
              text: 'Schneller sprechen, um den Rest zügig hinter sich zu bringen.',
              correct: false,
              explanation:
                'Damit verlierst du das Publikum endgültig: Hohes Dauertempo wirkt gehetzt und macht das Zuhören anstrengender – genau das Gegenteil von dem, was du brauchst.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'rhetoric-voice-q3',
          question: 'Wie setzt du Betonung in einem Satz richtig ein?',
          options: [
            {
              text: 'Bewusst entscheiden, welches EINE Wort die Bedeutung trägt – denn je nachdem, ob du „WIR schaffen das", „Wir SCHAFFEN das" oder „Wir schaffen DAS" sagst, ändert sich die Botschaft.',
              correct: true,
              explanation:
                'Richtig. Betonung lenkt Bedeutung, und meist trägt genau ein Wort pro Satz die Last. Wer mehrere Wörter betont, betont am Ende keines – und überlässt die Deutung dem Zufall.',
            },
            {
              text: 'Möglichst viele Wörter betonen, damit der ganze Satz wichtig klingt.',
              correct: false,
              explanation:
                'Wenn alles betont ist, ist nichts betont – Dauerbetonung ist nur eine andere Form von Monotonie. Die Wirkung entsteht durch den Kontrast zwischen dem einen betonten Wort und dem Rest.',
            },
            {
              text: 'Betonung dem Zufall überlassen – sie ergibt sich beim freien Sprechen von selbst richtig.',
              correct: false,
              explanation:
                'Beim Alltagssprechen oft ja – unter Vortragsdruck verflacht die Betonung aber zum Einheitston. Gerade Kernbotschaften brauchen die bewusste Entscheidung, welches Wort die Last trägt.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'rhetoric-voice-q4',
          question: 'Welche Regel gilt für das Sprechtempo im Vortrag?',
          options: [
            {
              text: 'Variation schlägt Geschwindigkeit: schneller bei Beispielen und Bekanntem, langsamer bei Kernbotschaften, Zahlen und allem Neuen.',
              correct: true,
              explanation:
                'Richtig. Der Wechsel hält wach und gibt dem Wichtigen Gewicht. Dauerhaft schnell wirkt gehetzt, dauerhaft langsam wirkt zäh – beides ist Monotonie, nur in verschiedene Richtungen.',
            },
            {
              text: 'Grundsätzlich so langsam wie möglich sprechen – dann kommt garantiert jeder mit.',
              correct: false,
              explanation:
                'Durchgehend langsames Sprechen wirkt zäh und einschläfernd – das Publikum denkt schneller, als du redest, und schweift ab. Nicht das Tempo an sich wirkt, sondern sein Wechsel.',
            },
            {
              text: 'Ein konstantes, mittleres Tempo halten – Schwankungen verwirren das Publikum.',
              correct: false,
              explanation:
                'Das konstante Tempo ist genau das Problem: Gleichmaß wird vom Gehirn ausgeblendet wie das Ticken einer Uhr. Tempowechsel verwirren nicht – sie strukturieren und halten wach.',
            },
          ],
        },
        {
          kind: 'scenario',
          id: 'rhetoric-voice-s1',
          situation:
            'In zwei Wochen hältst du die wichtigste Präsentation des Jahres vor der Geschäftsleitung. Inhaltlich steht alles. Eine Kollegin, die dich gut kennt, sagt dir ehrlich: „Dein Inhalt ist top, aber du sprichst alles im gleichen Ton runter – da geht viel verloren." Wie gehst du vor?',
          choices: [
            {
              text: 'Du nimmst deinen Probedurchlauf mit dem Smartphone auf, hörst ihn kritisch an und übst dann gezielt in Runden: erst nur Pausen an den Kernbotschaften, dann Betonung, dann Tempowechsel. Vor dem Termin machst du eine finale Aufnahme zum Vergleich.',
              quality: 'best',
              feedback:
                'Sehr gut: Die Aufnahme zeigt dir ungeschönt, was die Kollegin meint – und das Üben in fokussierten Runden (eine Stellschraube pro Durchlauf) ist genau die Methode, mit der Stimmarbeit wirklich vorankommt. Zwei Wochen reichen dafür gut.',
            },
            {
              text: 'Du markierst dir im Skript die drei Kernbotschaften und schreibst dir dort „PAUSE!" und „langsam!" an den Rand – üben wirst du es dann live im Termin.',
              quality: 'ok',
              feedback:
                'Die Markierungen sind ein guter Anfang und besser als nichts. Aber unter Druck fällst du in alte Muster zurück, wenn du das neue Verhalten nie geprobt hast – Regieanweisungen auf dem Papier ersetzen keine Übung. Mindestens zwei laute Probedurchläufe solltest du einplanen.',
            },
            {
              text: 'Du beschließt, dass Inhalt wichtiger ist als Vortragsstil – die Geschäftsleitung besteht aus Profis, die auf die Fakten schauen, nicht auf die Stimme.',
              quality: 'bad',
              feedback:
                'Ein teurer Irrtum: Auch Profis können nur aufnehmen, was akustisch bei ihnen ankommt – und Monotonie signalisiert dem Gehirn „nichts Wichtiges". Deine besten Fakten wirken nicht, wenn sie im Einheitston untergehen. Die Kollegin hat dir ein Geschenk gemacht; nutze es.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'rhetoric-voice-f1',
          task: 'Bereite diesen Satz für den mündlichen Vortrag auf: „Wir haben im letzten Quartal zum ersten Mal mehr Neukunden gewonnen als unser größter Wettbewerber." Markiere mit (PAUSE), wo du Pausen setzt, und schreibe das betonte Wort pro Sinnabschnitt in GROSSBUCHSTABEN. Begründe kurz deine Entscheidungen.',
          placeholder: 'Dein Satz mit (PAUSE) und BETONUNG …\nBegründung: …',
          sampleSolution:
            '„Wir haben im letzten Quartal (PAUSE) zum ERSTEN Mal (PAUSE) mehr Neukunden gewonnen als unser GRÖSSTER Wettbewerber." (PAUSE)\nBegründung: Die Pause nach „Quartal" baut Spannung auf, bevor die eigentliche Nachricht kommt. „ERSTEN" ist betont, weil die Premiere die Kernbotschaft ist – das gab es noch nie. „GRÖSSTER" ist betont, weil es die Leistung einordnet: nicht irgendein Wettbewerber. Die Schlusspause lässt die Nachricht wirken, bevor es weitergeht.',
          checklist: [
            'Ich habe mindestens zwei bewusste Pausen gesetzt, davon eine vor oder nach der Kernaussage.',
            'Ich habe pro Sinnabschnitt genau ein Wort betont, nicht mehrere.',
            'Ich kann jede Pause und Betonung begründen.',
            'Ich habe den Satz laut gesprochen (idealerweise aufgenommen) und geprüft, ob er natürlich klingt.',
          ],
        },
        {
          kind: 'scenario',
          id: 'rhetoric-voice-s2',
          situation:
            'Lenkungsausschuss beim Kunden, du hast zehn Minuten für den Projektstatus. Nach sechs Minuten bist du erst bei Folie vier von acht. Auf Folie sieben steht der Punkt, für den du heute eine Entscheidung brauchst: 18.000 Euro Mehrbudget oder zwei Funktionen weniger. Wie sprichst du die restlichen vier Minuten?',
          choices: [
            {
              text: 'Du gehst alle Folien wie geplant durch und wiederholst die Entscheidungsfrage am Schluss zweimal mit lauter Stimme, damit sie niemand überhört.',
              quality: 'ok',
              feedback:
                'Die Wiederholung hilft, die Frage kommt an. Aber du überziehst oder hetzt durch die Folien davor, und Lautstärke allein wirkt eher drängend als sicher. Eine Pause vor der Frage und ein langsam gesprochener Satz erreichen mehr als zweimal laut.',
            },
            {
              text: 'Du fasst die Folien fünf und sechs in je einem Satz zusammen, machst vor der Entscheidungsfrage eine Pause und stellst sie langsam.',
              quality: 'best',
              feedback:
                'Du sparst die Zeit dort, wo Bekanntes steht, und gibst sie dem einen Punkt, der heute zählt. Pause und langsames Tempo zeigen dem Gremium hörbar: Hier wird etwas von uns verlangt. Das ist „Variation schlägt Geschwindigkeit" in der Praxis.',
            },
            {
              text: 'Du sprichst ab jetzt durchgehend schneller, damit alle acht Folien drankommen, und nennst die Entscheidungsfrage im selben Zug wie den Rest.',
              quality: 'bad',
              feedback:
                'So bleibt die Tagesordnung vollständig und das Ergebnis leer: Im Dauertempo klingt die Entscheidungsfrage wie jede andere Zeile. Das Gremium nickt den Status ab, und du gehst ohne Entscheidung aus dem Termin.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'rhetoric-voice-f2',
          task: 'Transfer auf deinen Alltag: Such dir einen Termin der kommenden Tage aus (Daily, Jour fixe, Sprint-Review, Demo), in dem du einen wichtigen Satz sagen musst – eine Zusage, eine Bedingung, eine Zahl oder eine Bitte um Entscheidung. Schreibe den Kernsatz mit dem Satz davor und danach auf und markiere (PAUSE) und das betonte Wort in GROSSBUCHSTABEN. Sprich die Stelle dann laut und nimm dich auf: im Trainingscenter mit dem Pitch-Timer (Haken bei „Aufnahme aktivieren", 60 Sekunden reichen) oder mit dem Smartphone. Höre dich an, achte nur auf eine Stellschraube und notiere, was du in der zweiten Runde änderst.',
          placeholder:
            'Termin und Zuhörer: …\nMeine Stelle, markiert: „…"\nBeim Anhören geachtet auf: …\nGehört habe ich: …\nIn Runde zwei ändere ich: …',
          sampleSolution:
            'Für deinen eigenen Satz gibt es keine einzig richtige Lösung. So kann eine vollständige Bearbeitung aussehen:\n\nTermin und Zuhörer: Jour fixe am Dienstag, Projektleiterin und zwei Key-User des Kunden.\nMeine Stelle, markiert: „Die Kernfunktionen sind fertig. (PAUSE) Der Excel-Export kommt NICHT mehr in diesen Sprint. (PAUSE) Er ist für den übernächsten eingeplant."\nBeim Anhören geachtet auf: nur die Pausen.\nGehört habe ich: Die erste Pause war kaum da, ich habe sie mit „und" überbrückt. Die zweite hat sich beim Sprechen viel länger angefühlt, als sie in der Aufnahme klingt.\nIn Runde zwei ändere ich: Nach „fertig" schließe ich den Mund und atme ein, bevor ich weiterspreche.',
          checklist: [
            'Ich habe einen echten Satz aus einem anstehenden Termin gewählt, keinen ausgedachten.',
            'Vor oder nach dem Kernsatz steht mindestens eine Pause, und pro Satz ist höchstens ein Wort betont.',
            'Ich habe die Stelle laut gesprochen und aufgenommen, nicht nur still gelesen.',
            'Beim Anhören habe ich auf genau eine Stellschraube geachtet.',
            'Ich habe einen konkreten Punkt notiert, den ich in der nächsten Runde ändere.',
          ],
        },
      ],
    },
    {
      id: 'delivery-melody',
      title: 'Tonfall & Stimmmelodie: begeistern statt einschläfern',
      theory: [
        {
          kind: 'text',
          heading: 'Ein bestandener Lasttest, der wie eine Frage klingt',
          body: 'Dienstag, Jour fixe mit dem Kunden per Videocall. Du hast eine gute Nachricht: Der Lasttest ist bestanden, 400 gleichzeitige Nutzer, kein Ausfall. Du sagst: „Also, der Lasttest ist jetzt durch? Und es gab eigentlich keine Ausfälle? Und damit wären wir dann so weit …" Der Projektleiter des Kunden, Herr Albrecht, runzelt die Stirn: „Sind Sie sicher, oder sollen wir das noch einmal prüfen lassen?"\n\nAm Ergebnis gab es nichts zu zweifeln. Gezweifelt hat Herr Albrecht wegen deines Tonfalls: Jede Aussage ging am Ende nach oben wie eine Frage, und kein Satz kam zum Schluss. Diese Lektion zeigt dir, wie eine Aussage klingen muss, damit sie als Aussage ankommt – und wie deine eigene Überzeugung hörbar wird, ohne dass du sie spielst.',
        },
        {
          kind: 'text',
          heading: 'Tonfall: Melodie und Energie',
          body: 'Sag einmal laut „Das ist ein großartiges Ergebnis" – erst gelangweilt, dann wirklich begeistert. Gleiche Wörter, völlig andere Botschaft. Was den Unterschied macht, ist der Tonfall: die Melodie, mit der deine Stimme durch den Satz steigt und fällt, und die Energie, die dabei mitschwingt.\n\nDas Entscheidende: Dein Publikum übernimmt deinen Zustand. Dieses Phänomen heißt emotionale Ansteckung – wer hörbar hinter seinem Thema steht, steckt den Raum an; wer klingt, als läse er die Steuererklärung vor, erzeugt exakt diese Stimmung beim Publikum. Begeisterung ist keine Frage des Talents, sondern der Entscheidung, sie hörbar zu machen.\n\nMelodie und Energie sind zwei getrennte Fragen. Du kannst wach klingen und trotzdem jeden Satz offen lassen, und du kannst saubere Satzenden sprechen und dabei unbeteiligt klingen. Erst beides zusammen überzeugt.',
        },
        {
          kind: 'matrix',
          title: 'Zwei Fragen an deinen Tonfall',
          xAxis: { label: 'Satzende', low: 'bleibt oben', high: 'geht nach unten' },
          yAxis: { label: 'Energie', low: 'gedämpft', high: 'wach' },
          cells: {
            topLeft: {
              label: 'Engagiert, aber fragend',
              text: 'Man hört dein Interesse und zweifelt trotzdem, ob du sicher bist.',
            },
            topRight: {
              label: 'Überzeugt',
              text: 'Wacher Ton, hörbarer Punkt. Hier willst du hin.',
              highlight: true,
            },
            bottomLeft: {
              label: 'Bitte um Erlaubnis',
              text: 'Leise, offen, endlos verkettet. Auch gute Nachrichten klingen wie eine Entschuldigung.',
            },
            bottomRight: {
              label: 'Vorlese-Modus',
              text: 'Die Sätze sind fertig, aber niemand hört, dass dir das Thema wichtig ist.',
            },
          },
          caption:
            'Höre eine Aufnahme von dir zweimal an: einmal nur auf die Satzenden, einmal nur auf die Energie.',
        },
        {
          kind: 'text',
          heading: 'Die Satzmelodie: Aussagen müssen wie Aussagen klingen',
          body: 'Im Deutschen fällt die Stimme am Ende einer Aussage ab – dieser kleine Schlusspunkt nach unten signalisiert: Ich bin sicher, der Gedanke ist fertig. Zwei Muster zerstören diese Wirkung.\n\nDas erste ist die Frage-Melodie bei Aussagen (im Englischen „Uptalk" genannt): Die Stimme geht am Satzende nach oben, als stünde ein Fragezeichen dort. „Wir haben das Projekt erfolgreich abgeschlossen?" – gesprochen mit steigender Melodie klingt die stärkste Leistung wie eine Bitte um Erlaubnis. Das Publikum hört Unsicherheit, wo keine ist.\n\nDas zweite Muster sind hängende Satzenden: Die Stimme bleibt oben in der Schwebe, und die Sätze reihen sich mit „und … und … wobei …" endlos aneinander. Das Publikum wartet vergeblich auf den Punkt – und schaltet ab, weil nie ein Gedanke abgeschlossen wird. Die Lösung ist in beiden Fällen dieselbe: Sprich in Sätzen mit hörbarem Punkt. Stimme runter, kurze Pause, nächster Gedanke.',
        },
        {
          kind: 'spectrum',
          title: 'Was die Stimme am Satzende macht',
          lowPole: 'Stimme steigt',
          highPole: 'Stimme fällt',
          zones: [
            {
              label: 'Frage-Melodie',
              text: 'Die Aussage klingt wie eine Bitte um Erlaubnis.',
            },
            {
              label: 'Hängendes Satzende',
              text: 'Die Stimme bleibt in der Schwebe, kein Gedanke wird fertig.',
            },
            {
              label: 'Hörbarer Punkt',
              text: 'Stimme runter, kurze Pause: Ich bin sicher, der Gedanke ist fertig.',
              highlight: true,
            },
          ],
          caption:
            'Nur rechts kommt eine Aussage als Aussage an. Bei den beiden anderen Mustern wartet das Publikum auf den Punkt.',
        },
        {
          kind: 'example',
          title: 'Projektergebnis im Lenkungskreis verkünden',
          bad: '„Ja, also wir sind jetzt mit der Migration durch? (Stimme oben) Und es gab eigentlich auch keine Datenverluste? Und wir waren auch irgendwie früher fertig und …" – jede Aussage klingt wie eine Frage, kein Satz wird fertig, und das beste Ergebnis des Jahres klingt wie eine Entschuldigung.',
          good: '„Die Migration ist abgeschlossen. (Stimme runter, Pause) Null Datenverlust, zwei Tage früher als geplant. (Pause) Ich will kurz zeigen, was das für den Betrieb bedeutet – denn das ist der eigentliche Gewinn." – feste Satzenden, hörbare Freude am Ergebnis, Energie im Raum.',
          note: 'Der Inhalt ist in beiden Fassungen derselbe. In der zweiten endet jede Aussage unten, danach ist kurz Stille, und das Gremium kann die Nachricht als Tatsache abhaken. In der ersten muss es selbst entscheiden, ob das ein Ergebnis war oder eine Vermutung.',
        },
        {
          kind: 'example',
          title: 'Im Qualifizierungsgespräch: „Haben Sie so etwas schon einmal gemacht?"',
          bad: '„Ja, also ich habe schon zwei Projekte in die Richtung gemacht? (Stimme oben) Und da war auch eine SAP-Anbindung dabei, wobei das ein bisschen anders aufgebaut war, und …"',
          good: '„Ja. (Stimme runter, Pause) Zwei Projekte mit SAP-Anbindung, beide sind produktiv. (Pause) Das jüngere beschreibe ich Ihnen kurz."',
          note: 'Wer nach Erfahrung fragt, hört zuerst auf das „Ja". Kommt es mit fallender Stimme und einer Pause danach, ist die Frage beantwortet, und alles Weitere ist Beleg. Das angehängte „wobei …" nimmt die Zusage im selben Atemzug wieder zurück.',
        },
        {
          kind: 'text',
          heading: 'Begeisterung ist hörbar – und sie beginnt vor dem Vortrag',
          body: 'Niemand kann dauerhaft Begeisterung spielen, die er nicht empfindet – das Publikum hat ein feines Ohr für aufgesetzten Enthusiasmus. Der Weg führt deshalb über die Vorbereitung: Such dir vor jedem Auftritt deine ehrliche Antwort auf die Frage „Was ist an diesem Thema wirklich bemerkenswert?". Auch am trockensten Migrationsprojekt gibt es etwas – die eingesparte Zeit, das abgewendete Risiko, der Moment, in dem es zum ersten Mal lief. Aus dieser Antwort sprichst du.\n\nDazu kommt das Energie-Level. Eine Faustregel aus dem Rhetoriktraining: Vor Publikum brauchst du etwa zwanzig Prozent mehr Energie als im normalen Gespräch – was sich für dich leicht übertrieben anfühlt, kommt vorne als normal und präsent an. Die Zahl ist eine Merkhilfe, kein Messwert. Gemeint ist: spürbar mehr, weil Distanz, Raumgröße und Mikrofon einen Teil schlucken, aber kein Dauer-Vollgas – für die wichtigen Momente brauchst du Spielraum nach oben.\n\nUnd ein einfacher Handgriff: Lächeln ist hörbar. Die Mundwinkel verändern den Klang der Stimme, selbst am Telefon. Wer freundlich klingt, dem hört man lieber zu.',
        },
        {
          kind: 'spectrum',
          title: 'Wie viel Energie vor Publikum?',
          lowPole: 'gedämpft',
          highPole: 'Dauer-Vollgas',
          zones: [
            {
              label: 'Gesprächslevel',
              text: 'Distanz, Raum und Mikrofon schlucken einen Teil. Vorne kommt es flach an.',
            },
            {
              label: 'Spürbar mehr',
              text: 'Rund 20 % über dem Gespräch. Fühlt sich für dich leicht übertrieben an und wirkt präsent.',
              highlight: true,
            },
            {
              label: 'Immer am Anschlag',
              text: 'Wirkt aufgesetzt, und für die wichtigen Momente fehlt der Spielraum nach oben.',
            },
          ],
          caption:
            'Die 20 Prozent sind eine Merkhilfe, kein Messwert. Gemeint ist die mittlere Zone mit Luft nach oben.',
        },
        {
          kind: 'example',
          title: 'Workshop-Begrüßung beim Kunden',
          bad: '„Ja … dann fangen wir halt mal an. (monotoner Gleichton) Auf der Agenda steht heute das Thema Freigabeprozesse, wie Sie wissen …" – der Vorlese-Modus erstickt die Energie im Raum, bevor der Workshop begonnen hat.',
          good: '„Guten Morgen! Ich habe mich auf diesen Termin wirklich gefreut – denn heute legen wir fest, wie Ihre Freigabeprozesse ab nächstem Quartal laufen. (Pause) Das wird ein produktiver Vormittag." – wacher Ton, hörbares Lächeln, klare Satzenden.',
          note: 'Die ersten Sätze legen die Stimmung des Vormittags fest. Die zweite Fassung nennt, was heute für die Teilnehmer auf dem Spiel steht; Lächeln und feste Satzenden übertragen sich auf den Raum. „Dann fangen wir halt mal an" überträgt sich genauso.',
        },
        {
          kind: 'example',
          title: 'In der Pre-Sales-Demo: der Klick, auf den es ankommt',
          bad: '(gleichförmig) „Hier sehen Sie die Übersicht. Hier können Sie filtern. Hier legen Sie einen Antrag an. Hier sehen Sie den Status."',
          good: '„Jetzt kommt der Schritt, der bei Ihnen heute drei Tage dauert. (Pause) Ein Klick – (langsamer) und der Antrag liegt beim Vorgesetzten. (Stimme runter, Pause) Keine Mappe, kein Hinterhertelefonieren."',
          note: 'Viermal „hier" im selben Auf und Ab ist der Singsang einer Führung durchs Menü. Für die zweite Fassung hast du vorher geklärt, was für diesen Kunden bemerkenswert ist, und hebst genau diese Stelle heraus.',
        },
        {
          kind: 'text',
          heading: 'Fünf Muster und wie du sie bei dir findest',
          body: 'Die eigene Satzmelodie hörst du beim Sprechen nicht. Du erkennst sie an den Reaktionen der anderen und in einer Aufnahme.',
        },
        {
          kind: 'table',
          headers: ['Tonfall-Muster', 'So erkennst du es, so wirkt es', 'Gegenmittel'],
          rows: [
            [
              'Frage-Melodie bei Aussagen (Stimme am Ende hoch)',
              'Zuhörer fragen „Sind Sie sicher?", obwohl du es bist. Wirkt unsicher, bittet um Erlaubnis statt festzustellen.',
              'Satzende bewusst nach unten sprechen – der hörbare Punkt',
            ],
            [
              'Hängende Satzenden, Endlos-Verkettung mit „und … wobei …"',
              'In der Aufnahme findest du kaum eine Stelle, an der ein Satz aufhört. Kein Gedanke wird fertig, das Publikum verliert den Faden.',
              'Kurze Sätze, Stimme runter, Pause – dann der nächste Gedanke',
            ],
            [
              'Durchgehend tiefer Gleichton („Vorlese-Modus")',
              'Du liest ab oder hakst Punkt für Punkt ab. Wirkt distanziert und unbeteiligt – Langeweile überträgt sich.',
              'Ehrliche Begeisterung suchen, Energie-Level um etwa 20 % anheben',
            ],
            [
              'Gepresste, hektische Höhe bei Nervosität',
              'In den ersten Sätzen klingt deine Stimme höher als sonst, die Luft wird knapp. Wirkt gehetzt und angespannt – überträgt Stress auf das Publikum.',
              'Tief in den Bauch atmen, bewusst tiefer und langsamer einsteigen',
            ],
            [
              'Auswendig-Singsang (immer gleiches Auf und Ab)',
              'Jeder Satz hat dieselbe Melodie, wie beim Aufsagen. Wirkt einstudiert und unpersönlich – wie ein abgespulter Text.',
              'In Gedanken sprechen statt in Sätzen: frei formulieren, nicht rezitieren',
            ],
          ],
        },
        {
          kind: 'text',
          heading: 'Im Gespräch: zurück zum hörbaren Punkt',
          body: 'Wenn du merkst, dass deine Sätze offen bleiben oder dein Ton flach wird:\n\n1. Den nächsten Satz kurz halten: ein Gedanke.\n2. Auf dem letzten Wort die Stimme senken, so wie du das Wort „Punkt" sagen würdest.\n3. Mund schließen, einatmen. Erst dann kommt der nächste Satz.\n4. Bei der wichtigsten Aussage: Mundwinkel hoch und etwas mehr Energie, als dir normal vorkommt.\n\nWillst du wirklich etwas wissen, trenne Aussage und Frage: erst der Satz mit Punkt, dann die Frage. Üben lässt sich das am besten mit Aufnahme. Im Trainingscenter setzt du im Pitch-Timer den Haken bei „Aufnahme aktivieren" und hörst dich nach 60 Sekunden an. Achte beim ersten Durchgang nur auf die Satzenden.',
        },
        {
          kind: 'phrases',
          title: 'Sätze zum Mitnehmen',
          items: [
            {
              situation: 'Du verkündest ein Ergebnis',
              phrase:
                'Der Lasttest ist bestanden. (Stimme runter, Pause) 400 Nutzer, kein Ausfall.',
            },
            {
              situation: 'Jemand fragt, ob du etwas zusagen kannst',
              phrase: 'Ja. (Pause) Und ich sage Ihnen, worauf ich das stütze.',
            },
            {
              situation: 'Du musst eine schlechte Nachricht bringen',
              phrase:
                'Der Termin im Mai hält nicht. (Stimme runter, Pause) Realistisch ist Mitte Juni.',
            },
            {
              situation: 'Du hast dich in „und … wobei …" verloren',
              phrase: 'Ich mache hier einen Punkt. (Pause) Das Wichtigste in einem Satz: …',
            },
            {
              situation: 'Du willst eine echte Rückmeldung, keine Frage-Melodie',
              phrase: 'Das ist mein Vorschlag. (Pause) Was spricht aus Ihrer Sicht dagegen?',
            },
            {
              situation: 'Du eröffnest einen Workshop oder eine Demo',
              phrase:
                'Schön, dass Sie alle da sind. (Pause) Heute Mittag wissen wir, wie Ihr Bestellprozess künftig läuft.',
            },
          ],
        },
        {
          kind: 'keypoints',
          title: 'Das Wichtigste in Kürze',
          points: [
            'Emotionale Ansteckung: Das Publikum übernimmt deinen hörbaren Zustand – Begeisterung wie Langeweile.',
            'Aussagen enden mit der Stimme nach unten: Der hörbare Punkt signalisiert Sicherheit.',
            'Frage-Melodie bei Aussagen und hängende Satzenden lassen dich unsicher und endlos klingen.',
            'Begeisterung beginnt in der Vorbereitung: Finde, was am Thema ehrlich bemerkenswert ist – und sprich daraus.',
            'Vor Publikum gilt als Faustregel: rund 20 % mehr Energie als im Gespräch – und Lächeln ist hörbar.',
            'Echte Fragen stellst du getrennt: erst die Aussage mit Punkt, dann die Frage.',
          ],
        },
      ],
      exercises: [
        {
          kind: 'quiz',
          id: 'delivery-melody-q1',
          question:
            'Was passiert, wenn die Stimme am Ende von Aussagesätzen regelmäßig nach oben geht (Frage-Melodie)?',
          options: [
            {
              text: 'Aussagen klingen wie Bitten um Bestätigung – das Publikum hört Unsicherheit, selbst wenn der Inhalt stark ist.',
              correct: true,
              explanation:
                'Richtig. Die steigende Melodie ist das akustische Fragezeichen: Sie macht aus einer Feststellung eine Rückfrage. Der hörbare Punkt – Stimme am Satzende nach unten – signalisiert dagegen Sicherheit.',
            },
            {
              text: 'Nichts – die Satzmelodie ist reine Geschmackssache und hat keinen Einfluss auf die Wirkung.',
              correct: false,
              explanation:
                'Die Satzmelodie transportiert Bedeutung: Steigende Enden signalisieren im Deutschen Frage oder Unabgeschlossenheit. Das Publikum nimmt das unbewusst, aber zuverlässig als Unsicherheit wahr.',
            },
            {
              text: 'Das Publikum fühlt sich stärker einbezogen, weil jeder Satz wie eine Frage an den Raum wirkt.',
              correct: false,
              explanation:
                'Einbeziehen funktioniert über echte Fragen an das Publikum – nicht über Aussagen, die versehentlich wie Fragen klingen. Letzteres untergräbt nur die eigene Überzeugungskraft.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'delivery-melody-q2',
          question: 'Was besagt das Prinzip der emotionalen Ansteckung beim Präsentieren?',
          options: [
            {
              text: 'Das Publikum übernimmt den hörbaren Zustand des Sprechers – wer begeistert klingt, erzeugt Interesse; wer gelangweilt klingt, erzeugt Langeweile.',
              correct: true,
              explanation:
                'Genau. Stimmungen übertragen sich über Stimme und Körpersprache auf den Raum. Deshalb ist die ehrliche eigene Begeisterung – gefunden in der Vorbereitung – die Grundlage jeder mitreißenden Präsentation.',
            },
            {
              text: 'Emotionen haben in Business-Präsentationen nichts verloren und sollten komplett herausgehalten werden.',
              correct: false,
              explanation:
                'Das Gegenteil ist der Fall: Ohne hörbare Beteiligung wirkt auch der beste Inhalt leblos. Es geht nicht um Theatralik, sondern darum, dass echtes Interesse am Thema hörbar sein darf.',
            },
            {
              text: 'Man sollte Begeisterung immer spielen, auch wenn man sie nicht empfindet – Hauptsache laut und enthusiastisch.',
              correct: false,
              explanation:
                'Gespielter Enthusiasmus fliegt auf: Das Publikum hat ein feines Ohr für aufgesetzte Begeisterung. Der Weg führt über die Vorbereitung – finde, was am Thema ehrlich bemerkenswert ist, und sprich daraus.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'delivery-melody-q3',
          question:
            'Ein Redner reiht seine Sätze endlos aneinander: „… und dann … wobei … und außerdem …" – die Stimme bleibt am Satzende oben. Was bewirkt das?',
          options: [
            {
              text: 'Kein Gedanke wird hörbar abgeschlossen – das Publikum wartet vergeblich auf den Punkt und schaltet ab. Gegenmittel: kurze Sätze, Stimme runter, Pause.',
              correct: true,
              explanation:
                'Richtig. Hängende Satzenden sind das akustische Endlosband: Ohne hörbaren Punkt gibt es keine Verarbeitungsmomente. Der Schlusspunkt nach unten plus kurze Pause gibt jedem Gedanken ein Ende – und dem Publikum Halt.',
            },
            {
              text: 'Es wirkt besonders flüssig und eloquent, weil keine Unterbrechungen den Redefluss stören.',
              correct: false,
              explanation:
                'Was sich für den Redner flüssig anfühlt, ist für das Ohr anstrengend: Ohne Satzenden fehlen die Ankerpunkte, an denen das Gehirn Gedanken abschließt und ablegt. Flüssig ist nicht gleich verständlich.',
            },
            {
              text: 'Es erzeugt Spannung, weil das Publikum immer wissen will, wie es weitergeht.',
              correct: false,
              explanation:
                'Spannung entsteht durch bewusste Pausen vor Kernbotschaften – nicht durch Endlosigkeit. Die Dauer-Verkettung erzeugt das Gegenteil: Ermüdung, weil nie ein Gedanke fertig wird.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'delivery-melody-q4',
          question: 'Welches Energie-Level brauchst du beim Sprechen vor Publikum?',
          options: [
            {
              text: 'Etwa zwanzig Prozent mehr als im normalen Gespräch – was sich für dich leicht übertrieben anfühlt, kommt vorne als normal und präsent an.',
              correct: true,
              explanation:
                'Richtig. Distanz, Raumgröße und Mikrofon schlucken Energie – das normale Gesprächslevel wirkt auf der Bühne flach. Die leichte Übersteuerung gleicht das aus. Und: Lächeln ist hörbar, selbst am Telefon.',
            },
            {
              text: 'Exakt das gleiche wie im Alltagsgespräch – alles andere wirkt unauthentisch.',
              correct: false,
              explanation:
                'Verständlicher Gedanke, aber die Wirkung kehrt sich um: Normales Gesprächslevel kommt über Distanz gedämpft und müde an. Die 20 Prozent extra wirken beim Publikum nicht übertrieben, sondern einfach präsent.',
            },
            {
              text: 'So viel wie irgend möglich – maximale Lautstärke und Dauer-Enthusiasmus reißen jedes Publikum mit.',
              correct: false,
              explanation:
                'Dauer-Vollgas ist anstrengend und wirkt schnell aufgesetzt – außerdem fehlt dir dann der Spielraum nach oben für die wirklich wichtigen Momente. Leicht erhöhtes Grundlevel plus bewusste Spitzen ist die Formel.',
            },
          ],
        },
        {
          kind: 'scenario',
          id: 'delivery-melody-s1',
          situation:
            'Du musst nächste Woche die Quartalszahlen des Supports präsentieren – Ticketvolumen, Antwortzeiten, Auslastung. Du findest das Thema selbst ziemlich trocken und merkst schon beim Probelauf, dass du im Vorlese-Ton landest. Was tust du?',
          choices: [
            {
              text: 'Du suchst den Kern, der dich ehrlich interessiert: Hinter den Antwortzeiten steckt, dass das Team trotz 20 % mehr Tickets schneller geworden ist. Diese Geschichte stellst du an den Anfang – und baust die Zahlen drum herum.',
              quality: 'best',
              feedback:
                'Sehr gut: Begeisterung lässt sich nicht aufsetzen, aber finden. Wenn du den bemerkenswerten Kern des Themas für dich entdeckt hast, ändert sich dein Tonfall von selbst – und die emotionale Ansteckung arbeitet für dich statt gegen dich.',
            },
            {
              text: 'Du beschließt, einfach besonders laut und enthusiastisch zu sprechen – Begeisterung kann man ja schauspielern.',
              quality: 'bad',
              feedback:
                'Aufgesetzter Enthusiasmus wirkt schnell unecht und anstrengend – das Publikum spürt die Diskrepanz zwischen Ton und innerer Haltung. Ohne echten Anknüpfungspunkt kippt gespielte Energie ins Peinliche. Such zuerst, was dich am Thema ehrlich interessiert.',
            },
            {
              text: 'Du akzeptierst den Vorlese-Ton – bei Zahlenberichten erwartet ohnehin niemand Begeisterung, Hauptsache die Daten stimmen.',
              quality: 'ok',
              feedback:
                'Verständlich, und die Daten sind die Pflicht. Aber du verschenkst die Kür: Ein monotoner Zahlenbericht wird vergessen, bevor er zu Ende ist. Schon ein einziger lebendig erzählter Kernbefund („Wir sind trotz Mehrlast schneller geworden") würde hängen bleiben – der Rest darf sachlich sein.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'delivery-melody-f1',
          task: 'Nimm ein Thema, das du demnächst präsentieren musst (oder dein aktuelles Projekt), und beantworte schriftlich die Begeisterungs-Frage: „Was ist an diesem Thema wirklich bemerkenswert?" Formuliere anschließend deinen Eröffnungssatz so, dass diese Antwort hörbar werden kann – mit festem Satzende (hörbarer Punkt).',
          placeholder: 'Bemerkenswert ist: …\nMein Eröffnungssatz: …',
          sampleSolution:
            'Bemerkenswert ist: Wir haben die Freigabe-App in sechs Wochen produktiv gebracht – der alte Papierprozess hat das Team zehn Jahre begleitet, und jetzt ist er nach anderthalb Monaten Geschichte.\nMein Eröffnungssatz: „Vor sechs Wochen lief hier noch jeder Urlaubsantrag über drei Unterschriftenmappen. (Pause) Heute dauert die Freigabe vier Minuten. (Pause) Ich zeige Ihnen, wie wir das geschafft haben."',
          checklist: [
            'Ich habe einen Aspekt gefunden, der mich am Thema ehrlich interessiert – keinen gespielten.',
            'Mein Eröffnungssatz transportiert diesen Aspekt konkret (Zahl, Kontrast oder Bild).',
            'Die Sätze enden mit hörbarem Punkt – keine Frage-Melodie, keine Endlos-Verkettung.',
            'Ich habe den Einstieg laut gesprochen und geprüft, ob Begeisterung hörbar ist.',
          ],
        },
        {
          kind: 'scenario',
          id: 'delivery-melody-s2',
          situation:
            'Angebotspräsentation per Videocall. Der Einkaufsleiter des Kunden fragt: „Und Sie sind sicher, dass Sie den Go-live im Mai halten?" Du bist sicher: Im Plan stecken zwei Wochen Puffer. Dir fällt aber auf, dass du in den letzten Minuten viele Sätze mit fragender Melodie beendet hast. Wie antwortest du?',
          choices: [
            {
              text: '„Also, wir gehen eigentlich schon davon aus, dass das klappen sollte?" – freundlich und mit einem Lächeln, damit die Stimmung locker bleibt.',
              quality: 'bad',
              feedback:
                'Das Lächeln ist nicht das Problem. „Eigentlich", „sollte" und die steigende Melodie machen aus deiner sicheren Planung eine Hoffnung. Der Einkaufsleiter hört: Der Anbieter weiß es selbst nicht – und rechnet den Mai nicht mehr fest ein.',
            },
            {
              text: '„Ja." Stimme runter, kurze Pause. Dann ein einziger Satz als Beleg: „Im Plan stecken zwei Wochen Puffer."',
              quality: 'best',
              feedback:
                'Die Frage zielt auf deine Sicherheit, und die hört er am Satzende. Ein kurzes Ja mit fallender Stimme, eine Pause und ein Beleg beantworten sie vollständig. Will er mehr wissen, fragt er nach.',
            },
            {
              text: 'Du gehst den Projektplan Meilenstein für Meilenstein durch, damit er selbst sieht, wie gründlich der Termin abgesichert ist.',
              quality: 'ok',
              feedback:
                'Inhaltlich überzeugend, aber er hat eine Ja-Nein-Frage gestellt. Wer darauf mit einer langen Kette antwortet, lässt das Ja offen, und genau das klingt wieder nach Unsicherheit. Erst der hörbare Punkt, dann bei Bedarf die Meilensteine.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'delivery-melody-f2',
          task: 'Transfer auf deinen Alltag: Nimm eine Aussage, die du in den nächsten Tagen wirklich machen musst – ein Ergebnis im Jour fixe, eine Empfehlung im Lenkungsausschuss oder die Antwort auf „Haben Sie so etwas schon gemacht?" im Qualifizierungsgespräch. Sprich sie im Trainingscenter mit dem Pitch-Timer und eingeschalteter Aufnahme. Hör dir die Aufnahme zweimal an: einmal nur auf die Satzenden, einmal nur auf die Energie. Ordne dich in der Matrix ein, schreib die Aussage neu und nimm sie noch einmal auf.',
          placeholder:
            'Die Aussage und der Termin: …\nSatzenden in der Aufnahme: …\nEnergie in der Aufnahme: …\nMein Feld in der Matrix: …\nNeue Fassung: „…"\nZweite Aufnahme: …',
          sampleSolution:
            'Für deine eigene Aussage gibt es keine einzig richtige Lösung. So kann eine vollständige Auswertung aussehen:\n\nDie Aussage und der Termin: Im Jour fixe am Mittwoch muss ich sagen, dass die Datenübernahme fertig ist und der Test am Montag starten kann.\nSatzenden in der Aufnahme: Zwei von drei Sätzen gehen am Ende hoch. Der letzte endet mit „… dann können wir eigentlich starten, oder?"\nEnergie in der Aufnahme: wach, eher schnell. Man hört, dass ich mich freue.\nMein Feld in der Matrix: engagiert, aber fragend.\nNeue Fassung: „Die Datenübernahme ist fertig. (Stimme runter, Pause) Alle Kundendaten sind im neuen System. (Pause) Der Test startet am Montag."\nZweite Aufnahme: Alle drei Sätze enden unten. Das „oder?" ist weg, die Freude ist noch zu hören.',
          checklist: [
            'Ich habe eine echte Aussage für einen konkreten Termin gewählt.',
            'Ich habe die Aufnahme einmal nur auf die Satzenden und einmal nur auf die Energie angehört.',
            'Ich habe mich in einem Feld der Matrix eingeordnet und das begründet.',
            'In meiner neuen Fassung endet jede Aussage mit hörbarem Punkt; eine echte Frage steht getrennt danach.',
            'Ich habe die neue Fassung aufgenommen und mit der ersten verglichen.',
          ],
        },
      ],
    },
    {
      id: 'delivery-liveliness',
      title: 'Lebendig sprechen: so wird es nie langweilig',
      theory: [
        {
          kind: 'text',
          heading: 'Neun Storys im gleichen Takt',
          body: 'Freitag, 14 Uhr, Sprint-Review mit dem Kunden. Du stellst neun fertige User-Storys vor, jede nach demselben Muster: Ticketnummer, Titel, die Akzeptanzkriterien vom Board vorgelesen, kurz die Maske zeigen, nächste. Ab der vierten Story schaut die Fachbereichsleiterin auf ihr Handy, ein Key-User tippt Mails. Story sieben, die Sammelfreigabe, auf die das Lager seit Monaten wartet, geht unter. Eine Woche später fragt der Lagerleiter, wann sie endlich kommt.\n\nAm Inhalt lag es nicht: Für das Lager war Story sieben die wichtigste Nachricht des Quartals. Gelangweilt hat das Gleichmaß – neunmal derselbe Ablauf, dieselbe Stimme, Sätze aus dem Ticket statt gesprochener Sprache. Diese Lektion zeigt dir, wie du Wechsel in deinen Vortrag einplanst und so formulierst, dass man dir beim ersten Hören folgen kann.',
        },
        {
          kind: 'text',
          heading: 'Langeweile entsteht durch Gleichmaß',
          body: 'Langeweile entsteht fast nie durch trockene Themen, sondern durch vorhersehbares Sprechen. Ein Thema ist nie zu langweilig für einen guten Vortrag; ein Vortrag kann nur zu eintönig für sein Thema sein.\n\nAufmerksamkeit lässt im Lauf eines Vortrags nach, wenn sich nichts ändert – bei jedem Publikum und jedem Redner. Eine feste Minutenzahl, nach der alle abschalten, gibt es allerdings nicht; die oft zitierte Aufmerksamkeitsspanne von zehn Minuten ist nicht belegt. Gut belegt ist dagegen der Mechanismus dahinter: Das Gehirn gewöhnt sich an alles, was gleich bleibt, und blendet es aus wie das Ticken einer Uhr. Fachleute nennen das Habituation. Was sich ändert, holt die Aufmerksamkeit zurück. Gleich bleiben können Tempo, Tonhöhe, Satzbau und Folienrhythmus, und genau dort setzt du an.',
        },
        {
          kind: 'cycle',
          title: 'Warum Aufmerksamkeit kommt und geht',
          steps: [
            { label: 'Etwas ändert sich', text: 'Der Wechsel holt die Aufmerksamkeit zurück.' },
            {
              label: 'Es bleibt gleich',
              text: 'Tempo, Tonhöhe, Satzbau und Folienrhythmus ändern sich nicht mehr.',
            },
            {
              label: 'Das Gehirn gewöhnt sich',
              text: 'Habituation: Gleichbleibendes wird ausgeblendet wie das Ticken einer Uhr.',
            },
            { label: 'Der Raum schaltet ab', text: 'Bis sich wieder etwas ändert.' },
          ],
          center: 'Aufmerksamkeit folgt dem Wechsel',
          caption:
            'Der Kreislauf läuft bei jedem Publikum und jedem Redner. Planen kannst du die erste Station: den Wechsel.',
        },
        {
          kind: 'text',
          heading: 'Das Prinzip Wechsel: Aufmerksamkeits-Anker einplanen',
          body: 'Lebendigkeit ist planbar. Baue etwa alle drei bis fünf Minuten einen bewussten Wechsel ein, einen Aufmerksamkeits-Anker. Die Minutenzahl ist eine Faustregel aus der Trainingspraxis, kein Messwert: Wenn du fünf Minuten am Stück dasselbe tust – erklären, vorlesen, aufzählen –, ist der nächste Wechsel überfällig.\n\nDrei Arten von Wechsel stehen dir zur Verfügung:\nFormatwechsel: von der Erklärung zur Geschichte, von der Folie zur Frage ans Publikum, von der Zahl zum Beispiel, zur Live-Demo. Am stärksten wirkt Mitmachen.\nStimmwechsel: plötzlich leiser, deutlich langsamer, eine lange Pause vor der Kernaussage.\nPerspektivwechsel: „Stellen Sie sich vor, Sie wären der Kunde …" oder der Blick der Sachbearbeiterin am Montagmorgen.\n\nPlane diese Anker beim Vorbereiten genauso bewusst wie deine Inhalte. Markiere im Ablauf, wo nach einem dichten Theorieblock eine Geschichte kommt und wo nach drei Folien eine Frage an den Raum geht. Und entscheide vorher, welcher Punkt der wichtigste ist: Er bekommt einen eigenen Auftritt statt desselben Takts wie alle anderen.',
        },
        {
          kind: 'flow',
          title: 'Das Sprint-Review, mit Wechseln geplant',
          steps: [
            {
              label: 'Einstieg mit Frage',
              text: 'Was hat Ihr Team im letzten Sprint am meisten aufgehalten?',
            },
            {
              label: 'Zeigen statt vorlesen',
              text: 'Die kleinen Storys zügig hintereinander live in der App.',
            },
            {
              label: 'Perspektive',
              text: 'Der Montagmorgen am Wareneingang, aus Sicht der Key-Userin.',
            },
            { label: 'Stimme', text: 'Leiser, Pause: Jetzt kommt die Sammelfreigabe.' },
            { label: 'Mitmachen', text: 'Die Key-Userin gibt zwölf Wareneingänge selbst frei.' },
            {
              label: 'Abschluss mit Punkt',
              text: 'Was live geht, was offen ist, was Sie entscheiden.',
            },
          ],
          caption: 'Dieselben neun Storys wie im Einstieg, diesmal mit geplanten Wechseln.',
        },
        {
          kind: 'example',
          title: 'Die wichtigste Story im Sprint-Review',
          bad: '„Story 7: Als Lagermitarbeiter möchte ich mehrere Wareneingänge gemeinsam freigeben können, um Zeit zu sparen. Akzeptanzkriterien: …" – im selben Ton wie die sechs Storys davor, danach sofort Story 8.',
          good: '„Jetzt kommt die Story, auf die Ihr Lager seit Monaten wartet. (Pause, leiser) Bisher gibt Ihr Team jeden Wareneingang einzeln frei. Frau Yilmaz, übernehmen Sie mal die Maus? (Die Key-Userin markiert zwölf Eingänge und klickt einmal.) Das war eine Freigabe statt zwölf."',
          note: 'Ankündigung, Stimmwechsel, Mitmachen: Drei Wechsel auf einmal markieren die Story als besonders. Die Key-Userin erlebt den Nutzen selbst, statt ihn vorgelesen zu bekommen.',
        },
        {
          kind: 'example',
          title: 'Der dichte Theorieblock in der Kundenschulung',
          bad: '„Kommen wir nun zu Abschnitt 4.3, den erweiterten Berechtigungskonzepten. Auch hier gibt es wieder mehrere Unterpunkte, die ich der Reihe nach durchgehen werde …" – dritter Theorieblock in Folge, gleiches Tempo, gleiche Struktur: Der Raum ist akustisch anwesend, geistig im Wochenende.',
          good: '„Das waren jetzt zehn Minuten Berechtigungskonzept – ich weiß. (Pause, Lächeln) Deshalb machen wir es konkret: Frau Berger, Sie legen gleich selbst eine Rolle an, und wir schauen alle zu, was im Hintergrund passiert." – der Wechsel von Theorie zu Mitmachen holt den Raum zurück.',
          note: 'Die gute Fassung spricht das Gleichmaß offen an und wechselt dann das Format: Statt eines weiteren Abschnitts kommt eine Aufgabe für eine Teilnehmerin.',
        },
        {
          kind: 'text',
          heading: 'Sprich fürs Ohr, nicht fürs Auge',
          body: 'Der häufigste Lebendigkeits-Killer ist Schriftsprache im Mund. Geschriebene Sätze dürfen lang und verschachtelt sein, denn das Auge kann zurückspringen. Das Ohr kann das nicht: Was es beim ersten Hören nicht versteht, ist verloren.\n\nGesprochene Sprache braucht deshalb eigene Regeln:\nKurze Sätze: ein Gedanke, ein Satz, ein Punkt.\nVerben statt Nominalstil: „Wir stellen um" statt „Die Umstellung erfolgt". Der Nominalstil („die Durchführung der Implementierung der Maßnahme") ist das sprachliche Schlafmittel schlechthin.\nKonkret statt abstrakt: „Jeder Berater spart damit einen halben Tag pro Woche" schlägt „Es ergeben sich signifikante Effizienzpotenziale".\nAktiv statt passiv: „Das Team hat den Fehler gefunden" statt „Der Fehler wurde identifiziert".\nZahlen erlebbar machen: „60 % schneller" bleibt abstrakt, „statt fünf Tagen zwei" kann man sich vorstellen.\nDirekte Ansprache: „Sie kennen das aus Ihren Projekten …" holt jeden Zuhörer in seinem eigenen Alltag ab. Wer sich gemeint fühlt, hört eher zu. Als Floskel vor jedem dritten Satz nutzt sie sich allerdings schnell ab.',
        },
        {
          kind: 'table',
          headers: ['Langweilig (fürs Auge geschrieben)', 'Lebendig (fürs Ohr gesprochen)'],
          rows: [
            [
              '„Die Durchführung der Migration erfolgte unter Einhaltung sämtlicher definierter Qualitätskriterien."',
              '„Wir haben migriert – und alle Qualitätskriterien gehalten. Alle."',
            ],
            [
              '„Es ergeben sich signifikante Effizienzpotenziale im Bereich der Antragsbearbeitung."',
              '„Jeder Antrag dauert statt drei Tagen noch vier Minuten. Das ist das Potenzial."',
            ],
            [
              '„Der Fehler, welcher in der Schnittstelle, die das Altsystem anbindet, aufgetreten war, wurde behoben."',
              '„Die Schnittstelle zum Altsystem hatte einen Fehler. Das Team hat ihn gefunden und behoben."',
            ],
            [
              '„Im Folgenden werden die Projektergebnisse dargestellt."',
              '„Drei Ergebnisse nehmen Sie heute mit. Das erste überrascht Sie vermutlich."',
            ],
            [
              '„Diesbezüglich ist anzumerken, dass eine Priorisierung seitens des Fachbereichs aussteht."',
              '„Ein Punkt ist offen: Der Fachbereich muss noch priorisieren – das brauchen wir bis Freitag."',
            ],
          ],
        },
        {
          kind: 'example',
          title: 'Technisches Thema im Monats-Update erklären',
          bad: '„Im Berichtszeitraum wurde im Rahmen der Performance-Optimierung eine Analyse der systemseitigen Auslastungsspitzen durchgeführt, wobei festgestellt wurde, dass die Beeinträchtigung der Anmeldezeiten auf die zeitliche Überschneidung eines Batch-Prozesses mit dem Nutzungsmaximum zurückzuführen war, weshalb eine Verschiebung desselben vorgenommen wurde." – ein Satz, null Leben, und nach zwanzig Sekunden hört niemand mehr zu.',
          good: '„Sie kennen das: Montagmorgen, das System ist langsam, die ersten Tickets kommen rein. (Pause) Genau dieses Problem haben wir uns vorgenommen. Die Ursache war ein einziger Datenbank-Job – er lief jeden Montag zur Stoßzeit. Wir haben ihn auf die Nacht verlegt. Ergebnis: Die Anmeldung dauert statt 40 Sekunden noch zwei. (Pause) Zwei."',
          note: 'Dieselben Fakten in der Reihenfolge, in der man sie versteht: Problem, Ursache, Maßnahme, Ergebnis. Pause und Wiederholung machen die Zahl greifbar.',
        },
        {
          kind: 'example',
          title: 'Den schriftlichen Statusbericht im Jour fixe vortragen',
          bad: 'Tim liest den Abschnitt aus seinem Statusbericht vor: „Hinsichtlich der Datenmigration ist festzuhalten, dass die Übernahme der Stammdaten abgeschlossen ist, während die Bewegungsdaten aufgrund fehlender Freigaben seitens des Fachbereichs noch ausstehen."',
          good: '„Zur Migration: Die Stammdaten sind komplett übernommen. (Pause) Bei den Bewegungsdaten hängen wir. Uns fehlt die Freigabe aus Ihrem Fachbereich. Wenn wir sie bis Mittwoch haben, sind wir nächste Woche durch."',
          note: 'Im Bericht darf der Satz so stehen bleiben; zum Vorlesen ist er nicht gemacht. Gesprochen werden aus einem Satz vier, und der letzte sagt dem Kunden, was er tun kann.',
        },
        {
          kind: 'text',
          heading: 'Woran du merkst, dass du eintönig wirst',
          body: 'Eintönigkeit bemerkst du selbst am wenigsten. Hör dir eine Aufnahme an oder achte auf die Zeichen im Raum: Blicke aufs Handy, Tippen, höfliches Nicken ohne Rückfragen.',
        },
        {
          kind: 'table',
          headers: ['Gewohnheit', 'Daran erkennst du sie', 'Gegenmittel'],
          rows: [
            [
              'Gleicher Takt für alles',
              'Jeder Punkt beginnt mit denselben Worten („Hier sehen Sie …", „Als Nächstes …"). Der wichtigste Punkt klingt wie alle anderen.',
              'Vorher den wichtigsten Punkt bestimmen und ihm einen eigenen Auftritt geben: ankündigen, Pause, zeigen lassen.',
            ],
            [
              'Ticket- und Foliensprache',
              'Du sagst Sätze, die du am Kaffeeautomaten nie sagen würdest: „erfolgt", „seitens", „im Rahmen".',
              'Den Satz so sagen, wie du ihn einer Kollegin erklären würdest. Das Verb nach vorn.',
            ],
            [
              'Wechsel nur auf der Folie',
              'Du baust Animationen und Bilder ein, sprichst aber im selben Ton weiter.',
              'Den Wechsel im Format oder in der Stimme machen: Frage, Demo, Geschichte, Pause.',
            ],
            [
              'Tempo statt Wechsel',
              'Wenn der Raum abschaltet, sprichst du schneller, um fertig zu werden.',
              'Anhalten statt beschleunigen: Satz beenden, Pause, Format wechseln.',
            ],
          ],
        },
        {
          kind: 'text',
          heading: 'Was du tust, wenn der Raum abdriftet',
          body: 'Wenn im Termin die Blicke zu Handys wandern:\n1. Den Satz zu Ende sprechen und eine Pause machen.\n2. Das Format wechseln: eine Frage an eine Person oder an den Raum, ein Beispiel, die Demo.\n3. Den nächsten Satz kurz und konkret halten, mit einer Zahl, die man sich vorstellen kann, oder einem Fall aus dem Alltag der Zuhörer.\n4. Nach dem Termin notieren, wo der Raum abgedriftet ist, und dort beim nächsten Mal früher wechseln.',
        },
        {
          kind: 'phrases',
          title: 'Sätze zum Mitnehmen',
          items: [
            {
              situation: 'Du kündigst den wichtigsten Punkt an',
              phrase: 'Jetzt kommt der Teil, auf den Ihr Team gewartet hat.',
            },
            {
              situation: 'Nach einem dichten Theorieblock',
              phrase: 'Das war viel Theorie. Jetzt machen wir es konkret.',
            },
            {
              situation: 'Du wechselst zur Frage an den Raum',
              phrase: 'Bevor ich weitermache: Wo hakt es bei Ihnen heute am meisten?',
            },
            {
              situation: 'Du wechselst die Perspektive',
              phrase: 'Stellen Sie sich vor, Sie sitzen Montagmorgen am Wareneingang.',
            },
            {
              situation: 'Du lässt jemanden mitmachen',
              phrase: 'Frau Yilmaz, übernehmen Sie mal die Maus?',
            },
            {
              situation: 'Du leitest eine Geschichte ein',
              phrase: 'Ich erzähle Ihnen kurz, wie das letzte Woche im Lager gelaufen ist.',
            },
          ],
        },
        {
          kind: 'keypoints',
          title: 'Das Wichtigste in Kürze',
          points: [
            'Langeweile entsteht durch Vorhersehbarkeit, nicht durch das Thema – das Gehirn blendet alles Gleichbleibende aus.',
            'Das Prinzip Wechsel: etwa alle 3–5 Minuten ein bewusster Anker – Formatwechsel, Stimmwechsel oder Perspektivwechsel. Die Minutenzahl ist eine Faustregel.',
            'Der wichtigste Punkt bekommt einen eigenen Auftritt, nicht denselben Takt wie alle anderen.',
            'Sprich fürs Ohr: kurze Sätze, ein Gedanke pro Satz – das Ohr kann nicht zurückspringen.',
            'Verben statt Nominalstil, konkret statt abstrakt, aktiv statt passiv – und Zahlen in erlebbare Größen übersetzen.',
            'Direkte Ansprache („Sie kennen das …") holt die Zuhörer in ihrem Alltag ab – gezielt eingesetzt, nicht als Floskel.',
          ],
        },
      ],
      exercises: [
        {
          kind: 'quiz',
          id: 'delivery-liveliness-q1',
          question: 'Warum schaltet ein Publikum bei Vorträgen ab – was ist die häufigste Ursache?',
          options: [
            {
              text: 'Vorhersehbarkeit: Das Gehirn blendet alles aus, was gleich bleibt – Dauertempo, Einheitston, immer gleiche Struktur.',
              correct: true,
              explanation:
                'Richtig. Nicht das Thema langweilt, sondern das Gleichmaß. Das Gehirn reagiert auf Veränderung – deshalb holt jeder bewusste Wechsel (Format, Stimme, Perspektive) die Aufmerksamkeit zurück.',
            },
            {
              text: 'Trockene Themen: Bei Zahlen, Prozessen oder Technik ist Langeweile unvermeidbar.',
              correct: false,
              explanation:
                'Ein Thema ist nie zu langweilig für einen guten Vortrag – ein Vortrag kann nur zu eintönig für sein Thema sein. Auch Zahlen und Technik lassen sich mit Wechseln, Geschichten und konkreten Größen lebendig machen.',
            },
            {
              text: 'Zu kurze Vorträge: Das Publikum braucht mindestens 30 Minuten, um in ein Thema hineinzufinden.',
              correct: false,
              explanation:
                'Eher das Gegenteil: Die Aufmerksamkeit ist am Anfang am höchsten und sinkt dann. Länge schafft keine Aufmerksamkeit – Wechsel und Relevanz tun es.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'delivery-liveliness-q2',
          question:
            'Warum funktionieren lange Schachtelsätze im gesprochenen Vortrag nicht, obwohl sie geschrieben in Ordnung sein können?',
          options: [
            {
              text: 'Das Ohr kann nicht zurückspringen: Was beim ersten Hören nicht verstanden wird, ist verloren – gesprochene Sprache braucht kurze Sätze mit einem Gedanken pro Satz.',
              correct: true,
              explanation:
                'Genau. Das Auge kann im Text zurückspringen, das Ohr nicht. Deshalb gelten fürs Sprechen eigene Regeln: kurze Sätze, Verben statt Nominalstil, konkret statt abstrakt, aktiv statt passiv.',
            },
            {
              text: 'Lange Sätze sind grammatikalisch nur in der Schriftsprache erlaubt.',
              correct: false,
              explanation:
                'Grammatikalisch sind lange Sätze auch gesprochen korrekt – das Problem ist die Verarbeitung: Der Zuhörer muss den Satzanfang im Kopf behalten, bis endlich das Verb kommt, und steigt vorher aus.',
            },
            {
              text: 'Sie funktionieren durchaus – man muss sie nur langsamer vorlesen.',
              correct: false,
              explanation:
                'Langsames Vorlesen macht einen Schachtelsatz nicht verständlicher, nur länger quälend. Die Lösung ist, den Satz zu zerlegen: ein Gedanke, ein Satz, ein Punkt.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'delivery-liveliness-q3',
          question: 'Was besagt das Prinzip Wechsel für die Vortragsplanung?',
          options: [
            {
              text: 'Etwa alle drei bis fünf Minuten einen bewussten Aufmerksamkeits-Anker einplanen: Formatwechsel (Geschichte, Frage, Demo), Stimmwechsel oder Perspektivwechsel.',
              correct: true,
              explanation:
                'Richtig. Lebendigkeit ist planbar: Die Anker gehören beim Vorbereiten in den Ablauf wie die Inhalte selbst. Faustregel: Wer fünf Minuten am Stück dasselbe tut, ist mit dem nächsten Wechsel überfällig.',
            },
            {
              text: 'Aufmerksamkeit muss nur am Anfang gewonnen werden – wer stark einsteigt, hat das Publikum für den Rest des Vortrags sicher.',
              correct: false,
              explanation:
                'Die Aufmerksamkeit lässt nach, sobald sich eine Weile nichts verändert – bei jedem Publikum, egal wie stark der Einstieg war. Sie muss im Verlauf immer wieder aktiv zurückgeholt werden, genau dafür sind die Anker da.',
            },
            {
              text: 'Wechsel wirken unruhig – ein professioneller Vortrag hält Ton, Tempo und Format konstant durch.',
              correct: false,
              explanation:
                'Genau dieses Gleichmaß erzeugt die Langeweile: Das Gehirn blendet Konstantes aus wie das Ticken einer Uhr. Geplante Wechsel sind kein Stilbruch, sondern das wirksamste Mittel dagegen.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'delivery-liveliness-q4',
          question:
            'Warum ist die direkte Ansprache („Sie kennen das aus Ihren Projekten …") so wirksam gegen das Abschalten?',
          options: [
            {
              text: 'Sie holt jeden Zuhörer persönlich ab – wer sich selbst gemeint fühlt und seinen eigenen Alltag wiedererkennt, schaltet kaum ab.',
              correct: true,
              explanation:
                'Richtig. Die direkte Ansprache verwandelt Zuhörer von Zuschauern in Beteiligte: Das Gehirn reagiert auf persönliche Relevanz stärker als auf jede noch so gute Sachinformation.',
            },
            {
              text: 'Sie füllt elegant die Zeit, wenn einem der nächste inhaltliche Punkt nicht sofort einfällt.',
              correct: false,
              explanation:
                'Als Lückenfüller verschenkt du das Mittel: Die Ansprache wirkt, weil sie die Inhalte mit dem Alltag des Publikums verbindet – beiläufig eingestreut ohne Bezug wird sie zur Floskel.',
            },
            {
              text: 'Sie ist riskant und sollte vermieden werden – direkte Ansprache wirkt im Business-Kontext schnell anbiedernd.',
              correct: false,
              explanation:
                'Anbiedernd wird es nur bei gespielter Vertrautheit. Die sachliche Ansprache („Sie kennen das: Montagmorgen, das System ist langsam …") ist eines der legitimsten und wirksamsten Mittel gesprochener Sprache.',
            },
          ],
        },
        {
          kind: 'scenario',
          id: 'delivery-liveliness-s1',
          situation:
            'Du sollst eine 45-minütige Schulung zum neuen Freigabeprozess halten. Beim letzten Mal sind dir nach 15 Minuten die ersten Teilnehmer ins Laptop-Tippen abgewandert. Wie planst du die Schulung diesmal?',
          choices: [
            {
              text: 'Du planst Aufmerksamkeits-Anker in den Ablauf: Nach jedem Theorieblock von maximal fünf Minuten folgt ein Wechsel – eine Live-Demo, eine Frage an den Raum, ein Praxisfall aus dem Alltag der Teilnehmer oder eine kurze Mitmach-Aufgabe.',
              quality: 'best',
              feedback:
                'Sehr gut: Lebendigkeit ist planbar. Der regelmäßige Formatwechsel nutzt genau den Mechanismus, auf den das Gehirn anspringt – Veränderung. Und Mitmach-Elemente sind der stärkste Anker von allen: Wer selbst klickt, tippt nicht nebenbei.',
            },
            {
              text: 'Du kürzt die Schulung auf 20 Minuten und sprichst dafür schneller – dann ist sie vorbei, bevor jemand abschalten kann.',
              quality: 'bad',
              feedback:
                'Höheres Tempo ist keine Lebendigkeit, sondern Stress: Die Teilnehmer kommen nicht mehr mit und schalten noch früher ab – und am Ende können sie den Prozess nicht anwenden, was der Zweck der Schulung war. Kürzen kann sinnvoll sein, Hetzen nie.',
            },
            {
              text: 'Du baust mehr Folien mit Animationen und Bildern ein – visuelle Abwechslung sollte das Problem lösen.',
              quality: 'ok',
              feedback:
                'Visuelle Abwechslung hilft, greift aber zu kurz: Wenn du zu animierten Folien im selben Ton weitersprichst, bleibt der akustische Kanal monoton – und der entscheidet. Kombiniere die Folien mit echten Wechseln: Fragen an den Raum, Demos, Praxisfälle, Stimmvariation.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'delivery-liveliness-f1',
          task: 'Übersetze diesen Schriftsprache-Absatz in gesprochene, lebendige Sprache (kurze Sätze, Verben, konkret, direkte Ansprache): „Im Rahmen des Projekts wurde eine Reduzierung der Bearbeitungszeit von Kundenanfragen um 60 % realisiert, was auf die Implementierung einer automatisierten Vorqualifizierung der eingehenden Anfragen zurückzuführen ist."',
          placeholder: 'Deine gesprochene Version …',
          sampleSolution:
            '„Sie kennen das Problem: Eine Kundenanfrage kommt rein – und liegt erst mal zwei Tage, bis sie beim richtigen Team ist. (Pause) Genau da haben wir angesetzt. Das System sortiert die Anfragen jetzt automatisch vor. Das Ergebnis: Aus fünf Tagen Bearbeitungszeit wurden zwei. (Pause) 60 % schneller – ohne eine einzige zusätzliche Stelle."',
          checklist: [
            'Ich habe den Schachtelsatz in mehrere kurze Sätze zerlegt – ein Gedanke pro Satz.',
            'Ich habe Nominalstil und Passiv ersetzt („Reduzierung wurde realisiert" → „wir haben beschleunigt").',
            'Die Zahl ist in eine erlebbare Größe übersetzt (Tage, Minuten, Alltagsbild).',
            'Ich habe das Publikum direkt angesprochen oder abgeholt („Sie kennen das …").',
            'Laut gesprochen klingt die Version natürlich – wie erzählt, nicht wie vorgelesen.',
          ],
        },
        {
          kind: 'scenario',
          id: 'delivery-liveliness-s2',
          situation:
            'Angebotspräsentation beim Kunden, 45 Minuten sind angesetzt. Nach zwanzig Minuten Funktionsübersicht siehst du: Der Geschäftsführer liest auf dem Handy, die IT-Leiterin tippt auf dem Laptop. Vor dir liegen noch acht Folien mit Funktionen, danach Preis und nächste Schritte.',
          choices: [
            {
              text: 'Du machst eine Pause, fragst den Geschäftsführer nach seinem zeitraubendsten Ablauf und zeigst genau den live.',
              quality: 'best',
              feedback:
                'Die Pause unterbricht das Gleichmaß, die Frage holt den Entscheider in seinen eigenen Alltag, und die Demo wechselt das Format. Statt acht Folien zeigst du das, was für ihn zählt. Die übrigen Funktionen kannst du schriftlich nachreichen.',
            },
            {
              text: 'Du sagst „Ich fasse die restlichen Funktionen kurz zusammen" und gehst die acht Folien im Schnelldurchlauf durch.',
              quality: 'ok',
              feedback:
                'Kürzen ist richtig, wenn der Raum abdriftet. Ein Schnelldurchlauf bleibt aber dasselbe Format in höherem Tempo, und gehetzte Folien bleiben noch weniger hängen. Besser: einen Punkt auswählen, der für diese Runde zählt, und ihn anders zeigen.',
            },
            {
              text: 'Du sagst freundlich in die Runde: „Ich merke, einige sind gerade gedanklich woanders" und machst mit Folie 9 weiter.',
              quality: 'bad',
              feedback:
                'Du sprichst das Abschalten vor allen an und stellst damit den Geschäftsführer bloß. Danach geht es im selben Format weiter, an der Ursache ändert sich also nichts. Der Raum driftet nicht wegen schlechter Manieren ab, sondern wegen des Gleichmaßes.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'delivery-liveliness-f2',
          task: 'Transfer auf deinen Alltag: Nimm einen Termin der nächsten Tage, in dem du länger als fünf Minuten am Stück sprichst – Sprint-Review, Demo, Statusbericht, Schulung oder Angebot. Skizziere den Ablauf und plane mindestens zwei Wechsel ein. Bestimme deinen wichtigsten Punkt und wie er seinen eigenen Auftritt bekommt. Nimm dann zwei Sätze aus deinen Folien, Tickets oder deinem Bericht und schreibe sie fürs Ohr um. Sprich den Anfang im Trainingscenter mit dem Pitch-Timer und eingeschalteter Aufnahme und hör nach, wo du in den Gleichtakt fällst.',
          placeholder:
            'Der Termin: …\nAblauf mit Wechseln: …\nMein wichtigster Punkt und sein Auftritt: …\nSatz 1 vorher / nachher: …\nSatz 2 vorher / nachher: …\nDas habe ich in der Aufnahme gehört: …',
          sampleSolution:
            'Für deinen eigenen Termin gibt es keine einzig richtige Lösung. So kann eine vollständige Planung aussehen:\n\nDer Termin: Sprint-Review am Donnerstag, 30 Minuten, Fachbereich Einkauf mit zwei Key-Usern.\nAblauf mit Wechseln: Einstieg mit der Frage, was das Team im letzten Sprint am meisten aufgehalten hat. Drei kleine Storys zügig live. Dann die Lieferantensperre, erzählt aus Sicht der Sachbearbeiterin. Am Ende offene Punkte und eine Entscheidung.\nMein wichtigster Punkt und sein Auftritt: die Lieferantensperre. Ich kündige sie an („Jetzt kommt die Story, nach der Sie im Januar gefragt haben"), mache eine Pause, und Key-User Herr Lange sperrt einen Testlieferanten selbst.\nSatz 1 vorher: „Die Implementierung der Sperrlogik erfolgte gemäß den Akzeptanzkriterien." Nachher: „Sie können einen Lieferanten jetzt mit einem Klick sperren. Genau so, wie Sie es im Januar beschrieben haben."\nSatz 2 vorher: „Eine Reduzierung des manuellen Prüfaufwands ist zu erwarten." Nachher: „Ihre Leute müssen gesperrte Lieferanten nicht mehr in der Liste nachschlagen. Das System warnt sie."\nDas habe ich in der Aufnahme gehört: Bei den drei kleinen Storys klinge ich jedes Mal gleich und beginne immer mit „Hier sehen Sie". Ich fasse sie in einem Satz zusammen und zeige sie hintereinander, ohne jede einzeln anzukündigen.',
          checklist: [
            'Ich habe einen echten Termin der nächsten Tage gewählt.',
            'Mein Ablauf enthält mindestens zwei Wechsel unterschiedlicher Art (Format, Stimme, Perspektive).',
            'Mein wichtigster Punkt bekommt einen eigenen Auftritt.',
            'Meine umgeschriebenen Sätze sind kurz, haben ein Verb und kommen ohne Nominalstil aus.',
            'Ich habe den Anfang laut gesprochen, aufgenommen und angehört.',
          ],
        },
      ],
    },
  ],
}
