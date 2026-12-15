import type { Module } from '@/types/content'

export const presentationStructure: Module = {
  id: 'presentation-structure',
  title: 'Präsentation: Ziel & Struktur',
  description:
    'Bevor die erste Folie entsteht: Ziel und Publikum bestimmen, die Kernbotschaft schärfen und mit Pyramidenprinzip und Dramaturgie eine Struktur bauen, die trägt.',
  category: 'presentation',
  lessons: [
    {
      id: 'structure-audience',
      title: 'Ziel & Zielgruppe bestimmen',
      theory: [
        {
          kind: 'text',
          heading: 'Vierundzwanzig Folien im Lenkungsausschuss',
          body: 'Donnerstag, 16 Uhr, Lenkungsausschuss beim Kunden. Du hast 15 Minuten für den Projektstand und 24 Folien dabei: Sprint-Verlauf, Architektur, Testabdeckung, offene Punkte. Die Runde hört höflich zu. Als du fertig bist, fragt Bereichsleiter Herr Brandt: „Danke, sehr gründlich. Und was brauchen Sie jetzt von uns?" Du erwähnst, dass zwei zusätzliche Entwickler helfen würden. Die Zeit ist um, das Thema wandert auf die nächste Sitzung in sechs Wochen.\n\nAn den Folien lag es nicht. Die meisten schwachen Präsentationen scheitern lange vorher: Es wurde nie geklärt, was die Präsentation eigentlich erreichen soll. Du wolltest „über den Stand informieren", und genau das ist passiert – eine Faktensammlung, nach der das Publikum höflich nickt und nichts passiert. Profis beginnen deshalb nicht mit PowerPoint, sondern mit zwei Fragen: Was will ich bei diesem Publikum erreichen? Und wer sitzt da überhaupt? Erst wenn beides beantwortet ist, lohnt sich die Arbeit an Struktur und Folien – alles andere ist Dekoration ohne Richtung. Diese Lektion zeigt dir, wie du beide Fragen vor der ersten Folie klärst.',
        },
        {
          kind: 'text',
          heading: 'Das Ziel: Wissen, fühlen, tun',
          body: 'Ein tragfähiges Präsentationsziel beantwortet drei Fragen: Was soll das Publikum danach WISSEN (die zentrale Information oder Erkenntnis)? Was soll es FÜHLEN (Vertrauen, Dringlichkeit, Zuversicht, Neugier)? Und vor allem: Was soll es TUN (dem Budget zustimmen, den Piloten freigeben, das neue Tool ausprobieren)?\n\nDie Tun-Frage ist die wichtigste und wird am häufigsten vergessen. „Ich informiere über den Projektstand" ist kein Ziel, sondern eine Beschäftigung. Ein Ziel klingt so: „Der Lenkungsausschuss soll nach 15 Minuten die Zusatzressourcen für Phase 2 freigeben." Mit diesem Satz entscheidet sich automatisch, was in die Präsentation gehört – und was nicht: Alles, was der Freigabe dient, bleibt drin; alles andere fliegt raus, egal wie interessant es ist.\n\nWissen und Fühlen sind deshalb nicht unwichtig: Ohne die nötige Information und ohne Vertrauen oder Dringlichkeit handelt niemand. Du wählst beides aber danach aus, was das Publikum für das Tun braucht.',
        },
        {
          kind: 'flow',
          title: 'Das Ziel in drei Fragen',
          steps: [
            { marker: 'W', label: 'Wissen', text: 'Welche Erkenntnis soll hängen bleiben?' },
            {
              marker: 'F',
              label: 'Fühlen',
              text: 'Vertrauen, Dringlichkeit, Zuversicht oder Neugier?',
            },
            { marker: 'T', label: 'Tun', text: 'Welche Handlung soll danach folgen?' },
          ],
          caption:
            'Beim Planen fängst du hinten an: erst das Tun festlegen, dann fragen, was das Publikum dafür wissen und fühlen muss.',
        },
        {
          kind: 'example',
          title: 'Das Ziel für den Statusbericht im Lenkungsausschuss',
          bad: '„Ich informiere den Lenkungsausschuss über den Projektstand."',
          good: '„Der Lenkungsausschuss gibt nach meinen 15 Minuten zwei zusätzliche Entwickler für Phase 2 frei."',
          note: 'Am zweiten Satz kannst du nach dem Termin ablesen, ob du dein Ziel erreicht hast. Er sortiert außerdem das Material: Die Testabdeckung braucht für diese Entscheidung niemand, die Auslastung des Teams schon.',
        },
        {
          kind: 'text',
          heading: 'Die Kernbotschaft: ein Satz mit Standpunkt',
          body: 'Aus dem Ziel ergibt sich die Kernbotschaft: die eine Aussage, die hängen bleiben soll, formuliert als vollständiger Satz mit Standpunkt. Nicht „Projektstand Q3" (ein Thema), sondern „Das Projekt liegt im Plan – aber nur, wenn wir jetzt zwei zusätzliche Entwickler besetzen" (eine Botschaft). Den Unterschied erkennst du so: Einem Thema kann niemand widersprechen, einer Botschaft schon.\n\nDer Test: Wenn ein Zuhörer nach drei Tagen gefragt wird, worum es ging, sollte er genau diesen Satz sinngemäß wiedergeben können. Passt die Kernbotschaft nicht in einen Satz, ist sie noch nicht fertig gedacht. Und es ist genau eine: Wer drei Botschaften unterbringen will, erreicht meist, dass keine behalten wird.',
        },
        {
          kind: 'example',
          title: 'Kernbotschaft formulieren',
          bad: '„Agenda: 1. Einführung Chatbots, 2. Marktübersicht, 3. Technische Architektur, 4. Mögliche Anwendungsfälle, 5. Diskussion." – 35 Folien später weiß niemand, was der Vortragende eigentlich wollte.',
          good: '„Wir sollten den Support-Chatbot im ersten Quartal pilotieren, weil er 60 Prozent der Standardanfragen abfangen kann und unser Team damit endlich Zeit für die komplexen Fälle gewinnt."',
          note: 'Die Agenda zählt Themen auf und überlässt dem Publikum die Schlussfolgerung. Der zweite Satz sagt, was passieren soll, bis wann und warum. Jeder im Raum weiß, wozu er sich eine Meinung bilden muss.',
        },
        {
          kind: 'example',
          title: 'Sprint-Review beim Kunden: Thema oder Botschaft',
          bad: '„Heute zeigen wir Ihnen, was wir in Sprint 6 umgesetzt haben."',
          good: '„Die Auftragserfassung ist fertig und kann ab Montag von Ihren Key-Usern getestet werden. Dafür brauche ich heute von Ihnen drei Namen."',
          note: 'Auch ein Sprint-Review hat ein Tun-Ziel. Mit dem zweiten Einstieg weiß der Fachbereich sofort, worauf er achten soll und was am Ende von ihm erwartet wird.',
        },
        {
          kind: 'text',
          heading: 'Zielgruppenanalyse: Wer sitzt da – und was braucht er?',
          body: 'Dieselbe Botschaft braucht für verschiedene Zielgruppen völlig verschiedene Präsentationen. Vor der Strukturarbeit klärst du deshalb vier Fragen: Was weiß das Publikum schon über das Thema – muss ich Grundlagen legen oder kann ich einsteigen? Welche Interessen und Sorgen bringt es mit – was ist für diese Menschen ein Gewinn, was eine Bedrohung? Welche Haltung hat es zu meinem Anliegen – wohlwollend, neutral, skeptisch? Und: Wer entscheidet eigentlich, und wer beeinflusst die Entscheidung?',
        },
        {
          kind: 'table',
          headers: ['Analysefrage', 'Warum sie zählt', 'Konsequenz für die Präsentation'],
          rows: [
            [
              'Was weiß das Publikum schon?',
              'Entscheidet über Einstiegsniveau und Fachsprache',
              'Grundlagen legen oder direkt einsteigen; Fachbegriffe erklären oder nutzen',
            ],
            [
              'Was sind seine Interessen und Sorgen?',
              'Botschaften wirken nur, wenn sie andocken',
              'Nutzen in der Sprache des Publikums formulieren; Sorgen aktiv adressieren',
            ],
            [
              'Wie steht es zu meinem Anliegen?',
              'Skeptiker brauchen anderes Material als Unterstützer',
              'Bei Skepsis: Einwände vorwegnehmen, Belege verstärken, kleinere Schritte anbieten',
            ],
            [
              'Wer entscheidet?',
              'Die Präsentation muss die Entscheider erreichen',
              'Struktur und Flughöhe an den Entscheidern ausrichten, Details in den Anhang',
            ],
          ],
        },
        {
          kind: 'text',
          body: 'Für die Geschäftsführung zählen Wirkung aufs Geschäft, Risiken und die Entscheidungsfrage – in zehn Minuten, Ergebnis zuerst. Für das Fachteam zählen die Umsetzungsdetails, die Methodik, die offenen Punkte. Wer dem Vorstand Datenbankdetails präsentiert oder dem Fachteam nur Hochglanz-Visionen, verliert beide. Hierarchie bedeutet dabei nicht Fachtiefe: Wer weiter oben sitzt, ist vom Fachthema meist weiter weg.\n\nBei gemischtem Publikum gilt: Richte die Präsentation an den Entscheidern aus und halte die Detailtiefe für Rückfragen im Anhang bereit.',
        },
        {
          kind: 'matrix',
          title: 'Gemischtes Publikum: An wem richtest du dich aus?',
          xAxis: { label: 'Haltung zu deinem Anliegen', low: 'skeptisch', high: 'wohlwollend' },
          yAxis: { label: 'Einfluss auf die Entscheidung', low: 'gering', high: 'hoch' },
          cells: {
            topLeft: {
              label: 'Skeptische Entscheider',
              text: 'Auf sie baust du die Präsentation: Einwände vorwegnehmen, Belege verstärken.',
              highlight: true,
            },
            topRight: {
              label: 'Wohlwollende Entscheider',
              text: 'Vorab abstimmen und als Fürsprecher gewinnen.',
            },
            bottomLeft: {
              label: 'Skeptische Fachleute',
              text: 'Vorher einzeln sprechen, Details im Anhang bereithalten.',
            },
            bottomRight: {
              label: 'Unterstützer',
              text: 'Kurz einbinden. Sie brauchen keine Überzeugungsarbeit.',
            },
          },
          caption:
            'Wer Einfluss hat und skeptisch ist, bestimmt Flughöhe und Belege deiner Präsentation.',
        },
        {
          kind: 'example',
          title: 'Vor der Geschäftsführung des Kunden: warum sich der Go-live verschiebt',
          bad: '„Die Verzögerung liegt am OData-Service: Beim Delta-Abgleich wird die Entität Auftrag nicht sauber gemappt, deshalb laufen die Batch-Jobs in Timeouts."',
          good: '„Der Go-live verschiebt sich um zwei Wochen, weil Aufträge aus SAP noch nicht zuverlässig ankommen. Ohne die Korrektur müssten Ihre Sachbearbeiter jeden zehnten Auftrag von Hand nachtragen. Die Lösung steht, die zwei Wochen brauchen wir zum Testen."',
          note: 'Fachlich stimmt beides. Die erste Fassung gehört in die Runde mit den Entwicklern. Die Geschäftsführung braucht die Wirkung aufs Geschäft, das Risiko und die Aussage, wie es weitergeht.',
        },
        {
          kind: 'text',
          heading: 'Vier Gewohnheiten, die das Ziel kosten',
          body: 'Ein fehlendes Ziel fällt meist erst im Termin auf. An diesen vier Mustern erkennst du es schon bei der Vorbereitung:',
        },
        {
          kind: 'table',
          headers: ['Gewohnheit', 'Daran erkennst du sie', 'Gegenmittel'],
          rows: [
            [
              'Mit den Folien anfangen',
              'Du öffnest PowerPoint, bevor du dein Ziel in einem Satz sagen kannst.',
              'Erst Ziel und Kernbotschaft auf einen Zettel schreiben, dann die Folien bauen.',
            ],
            [
              '„Informieren" als Ziel',
              'In deinem Ziel kommt keine Handlung des Publikums vor. Am Ende fragt jemand: „Und was brauchen Sie von uns?"',
              'Die Tun-Frage beantworten: Wer soll was entscheiden oder tun?',
            ],
            [
              'Alles zeigen, was du weißt',
              'Du streichst nichts, weil in jeder Folie Arbeit steckt. Die Zeit reicht nie.',
              'Jede Folie am Ziel messen. Was ihm nicht dient, fliegt raus oder wandert in den Anhang.',
            ],
            [
              'Eine Präsentation für alle',
              'Du zeigst der Geschäftsführung dieselben Folien wie dem Entwicklerteam.',
              'Für jede Zielgruppe die vier Analysefragen neu beantworten.',
            ],
          ],
        },
        {
          kind: 'example',
          title: 'Im Chat: Die Projektleiterin bittet um „ein paar Folien zum Stand"',
          bad: '„Alles klar, ich stelle bis Mittwoch etwas zusammen."',
          good: '„Mache ich. Damit ich das Richtige vorbereite: Was soll die Runde am Ende entscheiden oder tun? Und sitzt jemand drin, der das Thema kritisch sieht?"',
          note: 'Hinter einem diffusen Auftrag steckt fast immer ein konkretes Anliegen. Zwei Fragen im Chat ersparen dir Stunden an Folien, die am Ziel vorbeigehen.',
        },
        {
          kind: 'text',
          heading: 'Vor der ersten Folie: fünf Schritte',
          body: 'Die Vorbereitung passt auf einen Zettel:\n\n1. Das Tun-Ziel in einem Satz aufschreiben: Wer soll nach der Präsentation was entscheiden oder tun?\n2. Ergänzen, was das Publikum dafür wissen und fühlen muss.\n3. Die vier Analysefragen beantworten: Vorwissen, Interessen und Sorgen, Haltung, Entscheider. Was du nicht weißt, erfragst du bei jemandem, der die Runde kennt.\n4. Die Kernbotschaft als einen Satz formulieren und einmal laut sagen.\n5. Das Material sortieren: Was dem Ziel dient, kommt in den Hauptteil. Was eine wahrscheinliche Rückfrage beantwortet, kommt in den Anhang. Der Rest fliegt raus.\n\nIst schon der Auftrag unklar („Zeig mal den Stand"), fragst du vor Schritt 1 beim Auftraggeber nach, was die Präsentation bewirken soll.',
        },
        {
          kind: 'phrases',
          title: 'Sätze zum Mitnehmen',
          items: [
            {
              situation: 'Du bekommst einen diffusen Präsentationsauftrag',
              phrase: 'Was soll die Runde am Ende entscheiden oder tun?',
            },
            {
              situation: 'Du kennst das Publikum nicht',
              phrase: 'Wer sitzt in dem Termin, und wer von ihnen entscheidet am Ende?',
            },
            {
              situation: 'Du willst Vorbehalte vorab kennen',
              phrase:
                'Gibt es jemanden in der Runde, der das Thema kritisch sieht? Was ist seine Sorge?',
            },
            {
              situation: 'Du eröffnest eine Präsentation mit ihrem Ziel',
              phrase: 'Am Ende dieser 15 Minuten bitte ich Sie um eine Entscheidung zu …',
            },
            {
              situation: 'Eine Fachfrage droht die Runde in Details zu ziehen',
              phrase: 'Dazu habe ich eine Folie im Anhang. Ich zeige sie gern am Ende.',
            },
            {
              situation: 'Ein Kollege will noch ein Thema in deine Präsentation packen',
              phrase:
                'Hilft das der Runde bei der Entscheidung? Wenn nicht, nehme ich es in den Anhang.',
            },
          ],
        },
        {
          kind: 'keypoints',
          title: 'Das Wichtigste in Kürze',
          points: [
            'Erst Ziel, dann Struktur, dann Folien – nie umgekehrt.',
            'Das Ziel in drei Dimensionen denken: Was soll das Publikum wissen, fühlen und TUN?',
            'Die Kernbotschaft ist ein vollständiger Satz mit Standpunkt – kein Themenname.',
            'Zielgruppenanalyse: Vorwissen, Interessen, Haltung und Entscheiderrolle klären.',
            'Bei gemischtem Publikum an den Entscheidern ausrichten, Details in den Anhang.',
            'Alles, was dem Ziel nicht dient, fliegt raus – egal wie interessant es ist.',
          ],
        },
      ],
      exercises: [
        {
          kind: 'quiz',
          id: 'structure-audience-q1',
          question: 'Woran erkennst du eine tragfähige Kernbotschaft für eine Präsentation?',
          options: [
            {
              text: 'Sie ist ein vollständiger Satz mit Standpunkt, den das Publikum auch Tage später noch sinngemäß wiedergeben können soll.',
              correct: true,
              explanation:
                'Richtig. „Projektstand Q3" ist ein Thema, keine Botschaft. Erst ein Satz mit Aussage und Standpunkt („Wir liegen im Plan, wenn wir jetzt nachbesetzen") gibt der Präsentation Richtung und bleibt hängen.',
            },
            {
              text: 'Sie fasst alle wichtigen Punkte der Präsentation in einer Aufzählung zusammen.',
              correct: false,
              explanation:
                'Eine Aufzählung ist eine Agenda, keine Kernbotschaft. Die Kernbotschaft ist genau EINE Aussage – wer sich drei Botschaften wünscht, bekommt erfahrungsgemäß null, die behalten werden.',
            },
            {
              text: 'Sie nennt das Thema möglichst präzise, zum Beispiel „Quartalszahlen Vertrieb Region Süd".',
              correct: false,
              explanation:
                'Das ist ein präziser Titel, aber eben nur ein Thema. Es fehlt der Standpunkt: WAS ist mit den Quartalszahlen – gut, schlecht, Handlungsbedarf? Erst die Antwort darauf ist die Kernbotschaft.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'structure-audience-q2',
          question:
            'Du präsentierst dasselbe Projekt erst dem Vorstand, dann dem Entwicklungsteam. Was folgt aus der Zielgruppenanalyse?',
          options: [
            {
              text: 'Zwei unterschiedliche Präsentationen: Für den Vorstand Geschäftswirkung, Risiken und Entscheidungsfrage kompakt zuerst – für das Team Umsetzungsdetails, Methodik und offene Punkte.',
              correct: true,
              explanation:
                'Genau. Vorwissen, Interessen und Entscheidungsrolle unterscheiden sich fundamental – dieselben Folien für beide Gruppen verfehlen zwangsläufig mindestens eine davon.',
            },
            {
              text: 'Eine einzige, besonders ausführliche Präsentation, die alle Details für beide Gruppen enthält – das spart Arbeit und ist fair.',
              correct: false,
              explanation:
                'Verlockend, aber wirkungslos: Der Vorstand steigt bei den Architekturdetails aus, das Team langweilt sich bei den Business-Grundlagen. Eine Präsentation für alle ist meist eine Präsentation für niemanden.',
            },
            {
              text: 'Die Vorstandspräsentation muss fachlich anspruchsvoller sein, weil der Vorstand hierarchisch höher steht.',
              correct: false,
              explanation:
                'Hierarchie bedeutet nicht Fachtiefe – im Gegenteil: Der Vorstand ist im Fachthema meist weiter weg und braucht Flughöhe, Geschäftsrelevanz und eine klare Entscheidungsvorlage statt technischer Details.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'structure-audience-q3',
          question:
            'Warum ist von den drei Zieldimensionen (wissen, fühlen, tun) die Tun-Frage die wichtigste?',
          options: [
            {
              text: 'Weil erst eine beobachtbare Handlung des Publikums aus der Präsentation ein Ergebnis macht – „informieren" ist eine Beschäftigung, kein Ziel.',
              correct: true,
              explanation:
                'Richtig. „Der Lenkungsausschuss soll die Ressourcen für Phase 2 freigeben" gibt der Präsentation Richtung: Alles, was dieser Handlung dient, bleibt drin – alles andere fliegt raus. Ohne Tun-Ziel bleibt es eine Faktensammlung, nach der nichts passiert.',
            },
            {
              text: 'Weil Wissen und Gefühle in Business-Präsentationen keine Rolle spielen dürfen.',
              correct: false,
              explanation:
                'Doch – beide Dimensionen gehören zum Ziel: Ohne die nötige Information und ohne Vertrauen oder Dringlichkeit handelt niemand. Die Tun-Frage ist die wichtigste, weil sie am häufigsten vergessen wird und über den Erfolg entscheidet – nicht weil die anderen unwichtig wären.',
            },
            {
              text: 'Weil das Publikum während der Präsentation aktiv mitarbeiten soll, etwa in Gruppenübungen.',
              correct: false,
              explanation:
                'Das Tun-Ziel meint nicht Interaktion während des Vortrags, sondern die Handlung danach: zustimmen, freigeben, ausprobieren, benennen. Es beantwortet die Frage, was sich durch die Präsentation real ändern soll.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'structure-audience-q4',
          question:
            'Im Publikum sitzen Entscheider und Fachleute gemischt. Wie gehst du mit den unterschiedlichen Informationsbedürfnissen um?',
          options: [
            {
              text: 'Die Präsentation an den Entscheidern ausrichten – und die Detailtiefe für Rückfragen der Fachleute im Anhang bereithalten.',
              correct: true,
              explanation:
                'Genau. Die Präsentation muss die erreichen, die entscheiden; die Fachtiefe beweist du bei Bedarf über einen gut vorbereiteten Anhang. So verlierst du weder die einen durch Details noch die anderen durch fehlende Substanz.',
            },
            {
              text: 'Beide Bedürfnisse abwechselnd bedienen: eine Folie Management-Sicht, eine Folie Fachdetails, im Wechsel durch die ganze Präsentation.',
              correct: false,
              explanation:
                'Der Wechsel klingt fair, strapaziert aber beide Gruppen: Jeder sitzt die Hälfte der Zeit vor Folien, die nicht für ihn gemacht sind, und der rote Faden zerreißt. Flughöhe halten und Details auslagern funktioniert besser.',
            },
            {
              text: 'Auf dem Niveau der Fachleute präsentieren – die Entscheider können ja nachfragen, wenn sie etwas nicht verstehen.',
              correct: false,
              explanation:
                'Riskant: Entscheider fragen selten nach, wenn sie aussteigen – sie schalten ab oder brechen den Termin ab. Wer die Entscheidung will, muss auf der Flughöhe der Entscheider präsentieren.',
            },
          ],
        },
        {
          kind: 'scenario',
          id: 'structure-audience-s1',
          situation:
            'Deine Chefin bittet dich, nächste Woche der Geschäftsführung „mal den Stand beim Thema Digitalisierung im Kundenservice" zu präsentieren – 15 Minuten. Mehr sagt sie nicht. Du setzt dich an die Vorbereitung.',
          choices: [
            {
              text: 'Du klärst zuerst mit deiner Chefin: „Was soll die Geschäftsführung danach idealerweise entscheiden oder tun? Und gibt es Vorbehalte, die ich kennen sollte?" – und baust die Präsentation dann auf dieses Ziel.',
              quality: 'best',
              feedback:
                'Genau richtig: Hinter einem diffusen Auftrag steckt fast immer ein konkretes Anliegen – vielleicht soll Budget für die nächste Phase gesichert werden. Wer das Ziel kennt, präsentiert in 15 Minuten eine Entscheidungsvorlage statt einer Faktensammlung.',
            },
            {
              text: 'Du nimmst die 60 Folien aus dem letzten internen Statusmeeting und kürzt sie auf die 20 wichtigsten.',
              quality: 'ok',
              feedback:
                'Immerhin kürzt du – aber du kürzt Material, das für ein anderes Publikum mit anderem Ziel gebaut wurde. 20 Folien in 15 Minuten sind zudem zu viel. Ohne geklärtes Ziel bleibt es eine verdichtete Statusschau, bei der die Geschäftsführung am Ende fragt: „Und was wollen Sie jetzt von uns?"',
            },
            {
              text: 'Du sammelst alles, was es zum Thema gibt – Marktstudien, Tool-Vergleiche, Prozessdiagramme –, damit du auf jede mögliche Frage vorbereitet bist.',
              quality: 'bad',
              feedback:
                'Vollständigkeit ersetzt kein Ziel: Du investierst Tage in Material, von dem 90 Prozent nie zur Sprache kommen, und die Präsentation wird ein Themenbuffet ohne Botschaft. Auf Rückfragen bereitest du dich besser gezielt vor – mit einem Anhang, nicht mit einem Rundumschlag im Hauptteil.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'structure-audience-f1',
          task: 'Du willst in der nächsten Teamleiterrunde erreichen, dass dein Vorschlag für ein vierteljährliches Kundenfeedback-Panel beschlossen wird. Formuliere deine Präsentationsvorbereitung: das Ziel in den drei Dimensionen (wissen/fühlen/tun) und die Kernbotschaft in genau einem Satz.',
          placeholder: 'Wissen: …\nFühlen: …\nTun: …\nKernbotschaft (1 Satz): …',
          sampleSolution:
            'Wissen: Die Teamleiter sollen wissen, dass wir Produktentscheidungen bisher ohne systematisches Kundenfeedback treffen – und dass ein Panel mit zwölf Kunden pro Quartal nur etwa zwei Personentage kostet.\nFühlen: Sie sollen die Lücke als echtes Risiko empfinden (zwei Fehlentwicklungen im letzten Jahr gingen genau darauf zurück) und zugleich Zuversicht spüren, dass der Aufwand überschaubar ist.\nTun: Sie sollen heute dem Start des Panels im nächsten Quartal zustimmen und je Team eine Ansprechperson benennen.\nKernbotschaft: „Mit einem vierteljährlichen Kundenpanel von nur zwei Personentagen Aufwand verhindern wir Fehlentwicklungen wie im letzten Jahr – deshalb bitte ich euch heute um die Zustimmung zum Start im nächsten Quartal."',
          checklist: [
            'Ich habe alle drei Zieldimensionen (wissen, fühlen, tun) konkret ausgefüllt.',
            'Mein Tun-Ziel ist eine beobachtbare Handlung des Publikums (Zustimmung, Benennung, Freigabe), kein vages „überzeugt sein".',
            'Meine Kernbotschaft ist genau ein vollständiger Satz mit klarem Standpunkt.',
            'Die Kernbotschaft enthält die Handlungsaufforderung oder führt direkt auf sie zu.',
          ],
        },
        {
          kind: 'scenario',
          id: 'structure-audience-s2',
          situation:
            'Der Vertrieb bittet dich, übermorgen bei einem Interessenten eine 45-Minuten-Demo zu halten. In der Einladung stehen sieben Namen, darunter der IT-Leiter, zwei Sachbearbeiterinnen aus dem Einkauf und die kaufmännische Geschäftsführerin. Dein Kollege Jonas rät: „Nimm die Standard-Demo, die kommt immer gut an."',
          choices: [
            {
              text: 'Du fragst den Vertrieb, wer von den sieben entscheidet und was diese Person noch zögern lässt, und baust die Demo um einen Ablauf aus dem Einkauf.',
              quality: 'best',
              feedback:
                'Du klärst vor der Vorbereitung, wer entscheidet und welche Sorge im Raum steht. Eine Demo entlang eines Ablaufs aus dem Einkauf spricht die Sprache des Publikums, und die Geschäftsführerin sieht einen Nutzen statt einer Funktionsliste. Die Fragen des IT-Leiters fängst du mit zwei Folien im Anhang auf.',
            },
            {
              text: 'Du nimmst die Standard-Demo und fragst zu Beginn in die Runde, was jeder sehen möchte, um die passenden Teile dann ausführlicher zeigen zu können.',
              quality: 'ok',
              feedback:
                'Die Frage in die Runde zeigt Interesse, kommt aber zu spät: Du hörst sieben Wünsche und musst im Stehen umbauen. Meist antworten außerdem die Lautesten und nicht die, die entscheiden. Die Zielgruppenanalyse gehört vor den Termin.',
            },
            {
              text: 'Du erweiterst die Standard-Demo um Architektur, Sicherheit und Schnittstellen, damit für den IT-Leiter und alle anderen in der Runde etwas dabei ist.',
              quality: 'bad',
              feedback:
                'Eine Demo für alle ist eine Demo für niemanden. Die Geschäftsführerin steigt bei der Architektur aus, der Einkauf erkennt seinen Alltag nicht wieder, und nach 45 Minuten weiß keiner, was er jetzt entscheiden soll. Technische Tiefe gehört in den Anhang oder in einen eigenen Termin mit der IT.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'structure-audience-f2',
          task: 'Transfer auf deinen Alltag: Nimm eine Präsentation, eine Demo oder einen Statusbericht, den du in den nächsten Tagen hältst (oder in den letzten Wochen gehalten hast). Schreibe auf: Wer sitzt da, und wer entscheidet? Was soll das Publikum wissen, fühlen und tun? Wie lautet deine Kernbotschaft in einem Satz? Und was fliegt deshalb raus oder wandert in den Anhang?',
          placeholder:
            'Anlass: …\nPublikum und Entscheider: …\nWissen: …\nFühlen: …\nTun: …\nKernbotschaft (1 Satz): „…"\nRaus oder in den Anhang: …',
          sampleSolution:
            'Für deine eigene Präsentation gibt es keine einzig richtige Lösung. So kann eine vollständige Vorbereitung aussehen:\n\nAnlass: Sprint-Review am Donnerstag beim Kunden, 30 Minuten.\nPublikum und Entscheider: Fünf Key-User aus dem Innendienst (kennen den alten Ablauf genau, sorgen sich um Mehrarbeit), der Product Owner (wohlwollend) und Abteilungsleiterin Frau Petersen. Sie entscheidet über den Pilotstart und bezweifelt bisher, dass die Key-User Zeit zum Testen haben.\nWissen: Die Angebotserstellung läuft jetzt durchgängig in der App. Ein Angebot dauert vier statt fünfzehn Minuten.\nFühlen: Zuversicht, dass der Pilot den Innendienst entlastet und nicht zusätzlich belastet.\nTun: Frau Petersen gibt den Pilot zum 1. des nächsten Monats frei und benennt zwei Key-User mit je zwei Stunden pro Woche.\nKernbotschaft: „Die Angebotserstellung ist reif für den Pilot – mit zwei Key-Usern und zwei Stunden pro Woche können wir am 1. starten."\nRaus oder in den Anhang: Die Umstellung der Schnittstelle (Anhang, falls die IT fragt), die drei kleinen Fehlerkorrekturen (raus), der Ausblick auf den nächsten Sprint (ein Satz statt drei Folien).',
          checklist: [
            'Mein Tun-Ziel beschreibt eine Handlung, die ich nach dem Termin beobachten kann.',
            'Ich habe benannt, wer entscheidet und welche Haltung diese Person hat.',
            'Wissen und Fühlen sind so gewählt, dass sie auf das Tun einzahlen.',
            'Meine Kernbotschaft ist ein einziger vollständiger Satz mit Standpunkt.',
            'Ich habe mindestens einen Inhalt gestrichen oder in den Anhang gelegt.',
          ],
        },
      ],
    },
    {
      id: 'structure-pyramid',
      title: 'Das Pyramidenprinzip',
      theory: [
        {
          kind: 'text',
          heading: 'Die Empfehlung stand auf Folie 14',
          body: 'Dienstag, 14 Uhr, beim Kunden. Du stellst der IT-Leiterin Frau Demir und zwei Bereichsleitern vor, wie die neue Lagerverwaltung an den fünf Standorten eingeführt werden soll. In deinen Folien stecken drei Wochen Analyse: Ausgangslage, Vorgehen, die Standorte im Vergleich, drei Varianten mit Vor- und Nachteilen. Bei Folie 9 schaut Frau Demir auf die Uhr: „Ich muss in den nächsten Termin. Schicken Sie mir die Folien, wir sprechen in zwei Wochen weiter." Deine Empfehlung stand auf Folie 14.\n\nDu hast deine Arbeit so erzählt, wie die meisten Präsentationen es tun – wie einen Forschungsbericht: erst die Ausgangslage, dann die Methode, dann die Analyse und ganz am Ende die Schlussfolgerung. Business-Publikum denkt aber nicht wie ein Forscher, sondern wie ein Entscheider. Es will zuerst wissen, worauf alles hinausläuft, und dann selbst entscheiden, wie tief es einsteigen will. Genau dafür hat Barbara Minto, ehemals Beraterin bei McKinsey, das Pyramidenprinzip entwickelt. Es gilt als Standard für entscheiderorientierte Kommunikation – in Präsentationen genauso wie in E-Mails und Management-Vorlagen.',
        },
        {
          kind: 'text',
          heading: 'So funktioniert die Pyramide',
          body: 'Das Pyramidenprinzip stellt die gewohnte Reihenfolge auf den Kopf: Die Hauptaussage kommt zuerst. An der Spitze der Pyramide steht deine Kernbotschaft als Antwort auf die zentrale Frage des Publikums. Darunter folgt die zweite Ebene: drei bis maximal fünf Schlüsselargumente, die die Hauptaussage stützen. Erst auf der dritten Ebene kommen Details, Daten und Belege, die wiederum die einzelnen Argumente untermauern.\n\nFür jede Ebene gelten zwei Regeln. Erstens: Jede Aussage muss durch die Punkte darunter begründet werden – wer zur Hauptaussage „Warum?" fragt, bekommt die Antwort auf der nächsten Ebene. Zweitens: Punkte auf derselben Ebene müssen von gleicher Art und überschneidungsfrei sein – jedes Argument steht für sich, zusammen decken sie die Begründung vollständig ab. In der Beratung heißt diese zweite Regel MECE (englisch: mutually exclusive, collectively exhaustive).',
        },
        {
          kind: 'pyramid',
          title: 'Die Empfehlung an Frau Demir als Pyramide',
          top: 'Wir starten mit Kassel als Pilot und führen die anderen vier Standorte danach in zwei Wellen ein.',
          branches: [
            {
              label: 'Geringeres Risiko',
              points: [
                'Fehler treffen 40 statt 600 Nutzer',
                'Altsystem läuft an vier Standorten weiter',
              ],
            },
            {
              label: 'Bessere Einführung',
              points: [
                'Key-User aus Kassel schulen die anderen',
                'Rückmeldungen fließen vor Welle 1 ein',
              ],
            },
            {
              label: 'Kaum später fertig',
              points: [
                'Letzter Standort nur sechs Wochen später',
                'Kein zusätzliches Budget nötig',
              ],
            },
          ],
          caption:
            'Dieselben Inhalte wie in der Szene oben, nur umgedreht: erst die Antwort, dann die Gründe, dann die Belege. Pyramidenprinzip nach Barbara Minto.',
        },
        {
          kind: 'text',
          heading: 'Von der Pyramide zum Vortrag',
          body: 'In der Präsentation heißt das konkret: Nach dem Einstieg nennst du deine Kernbotschaft und kündigst die drei Argumente an („Ich empfehle den Anbieter Nordwind – aus drei Gründen: Kosten, Integrationsfähigkeit und Referenzen"). Dann gehst du Argument für Argument durch, jeweils mit den nötigsten Belegen. Die Tiefe steuert das Publikum über Rückfragen – dafür hast du den Anhang.\n\nOb die Pyramide trägt, prüfst du mit dem Fünf-Minuten-Test: Würde der Termin nach fünf Minuten enden, wäre das Wichtigste gesagt? Bei Frau Demir hätten Empfehlung und Gründe nach zwei Minuten auf dem Tisch gelegen.',
        },
        {
          kind: 'example',
          title: 'Empfehlung an den Lenkungsausschuss',
          bad: '„Lassen Sie mich zunächst die Projekthistorie seit Januar aufrollen. Dann zeige ich Ihnen die Testprotokolle der letzten acht Wochen im Detail, danach die Urlaubsplanung des Teams – und am Ende würde ich gern über den Go-live-Termin sprechen."',
          good: '„Meine Empfehlung: Wir verschieben den Go-live um vier Wochen. Drei Gründe: Erstens sind zwei kritische Schnittstellen noch nicht abgenommen. Zweitens fällt der bisherige Termin mitten in die Inventur unseres größten Kunden. Drittens kostet die Verschiebung 40.000 Euro – ein Fehlstart würde uns ein Vielfaches kosten. Zu jedem Punkt habe ich Details, wo gewünscht."',
          note: 'Empfehlung, drei Gründe, Angebot zur Vertiefung: Nach zwanzig Sekunden kann der Ausschuss entscheiden oder gezielt nachfragen. Die Projekthistorie ist nicht falsch, sie beantwortet nur keine Frage, die jemand gestellt hat.',
        },
        {
          kind: 'text',
          heading: 'Woran Pyramiden scheitern',
          body: 'Zwei Fragen decken die Schwachstellen einer Pyramide auf. Von oben nach unten fragst du „Warum?": Die Antwort muss direkt darunter stehen. Von unten nach oben fragst du „Und was folgt daraus?": Ein Beleg, der auf kein Argument einzahlt, ist nur eine Information und gehört in den Anhang.\n\nDie häufigsten Fehler erkennst du an deinem eigenen Entwurf:',
        },
        {
          kind: 'table',
          headers: ['Gewohnheit', 'Daran erkennst du sie', 'Gegenmittel'],
          rows: [
            [
              'Thema an der Spitze',
              'Deine erste Folie heißt „Rollout-Varianten" oder „Ergebnisse der Analyse". Niemand könnte dem widersprechen.',
              'Einen Satz schreiben, dem man zustimmen oder widersprechen kann.',
            ],
            [
              'Vorgehen statt Gründe',
              'Deine Punkte auf der zweiten Ebene heißen „Ausgangslage, Analyse, Ergebnis". Sie beschreiben deine Arbeit, nicht deine Begründung.',
              'Jeden Punkt mit „weil" an die Spitze hängen. Was dann nicht passt, ist kein Argument.',
            ],
            [
              'Argumente überschneiden sich',
              'Beim zweiten Grund sagst du „wie eben schon erwähnt". Ein Beleg passt zu mehreren Gründen.',
              'Gründe zusammenlegen oder neu schneiden, bis jeder Beleg genau einen Platz hat.',
            ],
            [
              'Gründlichkeit vorzeigen',
              'Du stellst Methodik und Auswahlprozess nach vorn, damit niemand denkt, du hättest es dir leicht gemacht.',
              'Methodik in den Anhang. Sorgfalt zeigst du mit sicheren Antworten auf Rückfragen.',
            ],
          ],
        },
        {
          kind: 'example',
          title: 'Per E-Mail: Bitte um einen späteren Abnahmetermin',
          bad: '„Hallo Frau Albers, wir haben diese Woche den Stücklisten-Import weiter getestet. Am Dienstag sind dabei falsche Mengen aufgefallen, die wir am Mittwoch mit dem Hersteller analysiert haben. Die Korrektur soll am 14. kommen. Deshalb wollte ich fragen, ob wir beim Abnahmetermin vielleicht noch etwas Spielraum hätten."',
          good: '„Hallo Frau Albers, ich bitte Sie, die Abnahme vom 12. auf den 19. zu verschieben. Zwei Gründe: Der Stücklisten-Import liefert noch falsche Mengen, und der Hersteller liefert die Korrektur erst am 14. Alles andere ist getestet. Die Details stehen unten, falls Sie sie brauchen."',
          note: 'Die Bitte steht im ersten Satz. Wer nur diesen liest, kann schon antworten. In der ersten Fassung folgt auf vier Sätze Verlauf eine halbe Frage.',
        },
        {
          kind: 'text',
          heading: 'Pyramide oder Krimi – wann passt welche Struktur?',
          body: 'Die Alternative zur Pyramide ist die chronologische oder „Krimi"-Struktur: Spannung aufbauen, Indizien präsentieren, die Auflösung ans Ende. Sie hat ihren Platz – aber seltener, als viele denken.\n\nDie Pyramide passt fast immer im Business-Alltag: bei Entscheidungsvorlagen, Statusberichten, Empfehlungen, knappen Zeitfenstern. Ihre Stärken: Das Wichtigste ist gesagt, selbst wenn der Termin nach fünf Minuten abgebrochen wird; das Publikum kann jedem Argument folgen, weil es weiß, wohin die Reise geht; und Entscheider fühlen sich respektiert, weil niemand ihre Zeit mit Spannungsbögen füllt.\n\nDie Krimi-Struktur passt, wenn der Weg selbst die Botschaft ist: bei Keynotes und Impulsvorträgen, die inspirieren sollen, bei Change-Themen, bei denen das Publikum eine liebgewonnene Annahme erst selbst als Problem erkennen muss, bevor es die Lösung akzeptiert – oder wenn die Schlussfolgerung so unbequem ist, dass sie ohne vorherigen Problemaufbau sofort Abwehr auslöst. Der Preis: Sie braucht Zeit, Dramaturgie-Können und ein Publikum, das sie dir lässt. Vor einem ungeduldigen Lenkungsausschuss ist der Krimi ein Risiko – die gefürchtete Frage „Kommen Sie bitte zum Punkt" ist sein natürlicher Feind.',
        },
        {
          kind: 'table',
          headers: ['Kriterium', 'Pyramide (Ergebnis zuerst)', 'Krimi (Auflösung am Ende)'],
          rows: [
            [
              'Typische Anlässe',
              'Entscheidungsvorlage, Statusbericht, Empfehlung',
              'Keynote, Impulsvortrag, Change-Story',
            ],
            [
              'Publikum',
              'Entscheider, wenig Zeit, ergebnisorientiert',
              'Offenes Publikum mit Zeit und Interesse am Weg',
            ],
            [
              'Stärke',
              'Kernbotschaft kommt sicher an, auch bei Abbruch nach 5 Minuten',
              'Emotionale Wirkung, Publikum vollzieht die Erkenntnis selbst nach',
            ],
            [
              'Risiko',
              'Wirkt nüchtern; wenig Spannungsbogen',
              '„Kommen Sie zum Punkt!" – Botschaft fällt dem Zeitdruck zum Opfer',
            ],
          ],
        },
        {
          kind: 'text',
          heading: 'Der Mittelweg: drei Sätze Vorlauf',
          body: 'Im Projektalltag hast du selten Zeit für einen Krimi, aber manchmal eine Empfehlung, die jemandem im Raum wehtut. Dafür beschreibt Minto eine kurze Einleitung vor der Spitze: die Situation (was alle im Raum wissen und unterschreiben), die Komplikation (was sich geändert hat oder nicht mehr funktioniert) und die Frage, die sich daraus ergibt. Dann folgt die Antwort, also deine Kernbotschaft. Das sind drei, vier Sätze, keine zehn Folien. Sie holen das Publikum bei etwas ab, dem es zustimmt, bevor die unbequeme Antwort kommt.',
        },
        {
          kind: 'flow',
          title: 'Der Vorlauf vor der Spitze: von der Lage zur Antwort',
          steps: [
            {
              label: 'Situation',
              text: 'Was alle im Raum wissen und unterschreiben.',
            },
            {
              label: 'Komplikation',
              text: 'Was sich geändert hat oder nicht mehr funktioniert.',
            },
            {
              label: 'Frage',
              text: 'Die Frage, die sich daraus ergibt.',
            },
            {
              label: 'Antwort',
              text: 'Deine Kernbotschaft, die Spitze der Pyramide.',
            },
          ],
          caption:
            'Die ersten drei Schritte sind je ein Satz. Die Antwort fällt trotzdem in der ersten Minute, und danach geht es mit den Gründen weiter wie in jeder Pyramide.',
        },
        {
          kind: 'example',
          title: 'Unbequeme Empfehlung im Jour fixe: den Eigenbau stoppen',
          bad: '„Wir empfehlen, die Eigenentwicklung der Tourenplanung zu stoppen."',
          good: '„Sie haben vor einem Jahr entschieden, die Tourenplanung selbst zu entwickeln – damals gab es am Markt nichts Passendes. Seitdem hat sich der Umfang verdoppelt, und der Hersteller Ihrer Lagersoftware bietet inzwischen ein eigenes Modul an. Die Frage ist, ob sich der Eigenbau noch lohnt. Unsere Antwort: nein. Wir empfehlen den Umstieg auf das Modul, aus drei Gründen."',
          note: 'Die erste Fassung ist eine korrekte Spitze, trifft aber unvorbereitet die Leute, die den Eigenbau beschlossen haben. Sie verteidigen dann ihre Entscheidung, statt zuzuhören. Die zweite braucht drei Sätze mehr, und die Antwort fällt trotzdem in der ersten Minute.',
        },
        {
          kind: 'text',
          heading: 'So baust du deine Pyramide',
          body: 'Die Pyramide entsteht auf einem Blatt Papier, bevor du eine Folie anlegst:\n\n1. Schreib die Frage auf, die dein Publikum beantwortet haben will.\n2. Formuliere deine Antwort in einem Satz. Das ist die Spitze.\n3. Frag „Warum?" und sammle die Gründe. Schneide sie so, dass drei bis fünf übrig bleiben, die sich nicht überschneiden.\n4. Ordne jedem Grund die zwei, drei stärksten Belege zu. Alles Weitere wandert in den Anhang.\n5. Mach den Fünf-Minuten-Test: Sag Spitze und Gründe laut auf. Ist damit das Wichtigste gesagt?\n6. Entscheide, ob die Antwort einen kurzen Vorlauf braucht.',
        },
        {
          kind: 'phrases',
          title: 'Sätze zum Mitnehmen',
          items: [
            {
              situation: 'Du eröffnest eine Empfehlung',
              phrase: 'Meine Empfehlung vorweg: … Dafür gibt es drei Gründe.',
            },
            {
              situation: 'Du gibst einen Statusbericht',
              phrase:
                'Kurz vorweg: Wir liegen im Plan, mit einer Ausnahme. Zu der brauche ich heute Ihre Entscheidung.',
            },
            {
              situation: 'Dein Zeitfenster wird gekürzt',
              phrase: 'Dann in zwei Minuten das Wichtigste: Ich empfehle …, weil … und weil …',
            },
            {
              situation: 'Jemand fragt mitten im Vortrag nach Details',
              phrase: 'Dazu habe ich eine Folie im Anhang. Soll ich sie jetzt zeigen oder am Ende?',
            },
            {
              situation: 'Deine Empfehlung ist unbequem',
              phrase: 'Kurz zur Lage, bevor ich zur Empfehlung komme: …',
            },
            {
              situation: 'Ein Kollege holt im Daily weit aus',
              phrase: 'Was brauchst du von mir? Die Vorgeschichte gern danach.',
            },
          ],
        },
        {
          kind: 'keypoints',
          title: 'Das Wichtigste in Kürze',
          points: [
            'Pyramidenprinzip (Barbara Minto): Hauptaussage zuerst, dann 3–5 Schlüsselargumente, dann Details.',
            'Jede Ebene beantwortet das „Warum?" der Ebene darüber.',
            'Argumente derselben Ebene: überschneidungsfrei und zusammen vollständig.',
            'Pyramide ist der Standard für Entscheider-Kommunikation – der Krimi die Ausnahme für Inspiration und Change.',
            'Unbequeme Antwort: drei Sätze Vorlauf (Situation, Komplikation, Frage), dann die Spitze.',
            'Test für die Pyramide: Würde der Termin nach fünf Minuten enden – wäre das Wichtigste gesagt?',
          ],
        },
      ],
      exercises: [
        {
          kind: 'quiz',
          id: 'structure-pyramid-q1',
          question:
            'Wie ist eine Präsentation nach dem Pyramidenprinzip von Barbara Minto aufgebaut?',
          options: [
            {
              text: 'Hauptaussage zuerst, darunter drei bis fünf stützende Schlüsselargumente, darunter erst die Details und Belege.',
              correct: true,
              explanation:
                'Richtig. Die Spitze beantwortet die zentrale Frage des Publikums sofort; jede tiefere Ebene beantwortet das „Warum?" der Ebene darüber. Die Detailtiefe steuert das Publikum über Rückfragen.',
            },
            {
              text: 'Chronologisch: Ausgangslage, Vorgehen, Analyse und am Ende die Schlussfolgerung.',
              correct: false,
              explanation:
                'Das ist genau die Struktur, die das Pyramidenprinzip umdreht. Chronologie entspricht dem Arbeitsprozess des Erstellers – nicht dem Informationsbedürfnis eines Entscheiders.',
            },
            {
              text: 'Vom Detail zum Großen: erst Daten zeigen, daraus vor dem Publikum die Argumente entwickeln, zum Schluss die These.',
              correct: false,
              explanation:
                'Das ist eine induktive Krimi-Dramaturgie. Sie kann in Keynotes funktionieren, ist aber das Gegenteil der Pyramide – und vor ungeduldigen Entscheidern riskant.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'structure-pyramid-q2',
          question: 'In welcher Situation ist die „Krimi"-Struktur der Pyramide überlegen?',
          options: [
            {
              text: 'Bei einem Impulsvortrag zu einem Change-Thema, bei dem das Publikum eine vertraute Annahme erst selbst als Problem erkennen soll, bevor es die Lösung akzeptiert.',
              correct: true,
              explanation:
                'Genau. Wenn die Schlussfolgerung ohne Problemaufbau Abwehr auslösen würde, braucht es den Weg über die gemeinsam nachvollzogene Erkenntnis – das ist die Stärke der Dramaturgie mit später Auflösung.',
            },
            {
              text: 'Bei einer Budgetvorlage vor dem Vorstand, der nur zehn Minuten Zeit hat.',
              correct: false,
              explanation:
                'Das ist der klassische Fall FÜR die Pyramide: knappes Zeitfenster, Entscheidungsfrage, ergebnisorientiertes Publikum. Ein Spannungsbogen würde hier als Zeitverschwendung empfunden – und riskiert, dass die Botschaft dem Abbruch zum Opfer fällt.',
            },
            {
              text: 'Immer dann, wenn die eigenen Argumente schwach sind – die Spannung lenkt davon ab.',
              correct: false,
              explanation:
                'Keine Struktur rettet schwache Argumente – im Krimi fällt die dünne Auflösung sogar besonders unangenehm auf, weil die aufgebaute Erwartung enttäuscht wird. Erst Substanz, dann Dramaturgie.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'structure-pyramid-q3',
          question:
            'Welche zwei Regeln gelten für die Argumente auf derselben Ebene einer Minto-Pyramide?',
          options: [
            {
              text: 'Sie müssen überschneidungsfrei sein und zusammen die Begründung der Ebene darüber vollständig abdecken.',
              correct: true,
              explanation:
                'Richtig. Jedes Argument steht für sich (keine Doppelungen), und gemeinsam beantworten sie das „Warum?" der Aussage darüber lückenlos. Überlappende oder lückenhafte Argumente machen die Pyramide angreifbar.',
            },
            {
              text: 'Sie müssen chronologisch geordnet sein und jeweils mit einer Jahreszahl beginnen.',
              correct: false,
              explanation:
                'Chronologie ist gerade nicht das Ordnungsprinzip der Pyramide – sie entspricht dem Arbeitsprozess des Erstellers. Die Argumente ordnen sich nach ihrer Stützfunktion für die Hauptaussage, meist nach Gewicht.',
            },
            {
              text: 'Es müssen immer exakt drei sein, und jedes braucht mindestens fünf Belege.',
              correct: false,
              explanation:
                'Drei bis fünf Schlüsselargumente sind der Richtwert, keine starre Zahl – und die Beleganzahl richtet sich nach der Sache. Die eigentlichen Regeln betreffen Überschneidungsfreiheit und Vollständigkeit.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'structure-pyramid-q4',
          question:
            'Der Lenkungsausschuss bricht deinen 20-Minuten-Termin nach fünf Minuten ab. Warum übersteht eine Pyramiden-Präsentation diesen Fall besser als eine chronologische?',
          options: [
            {
              text: 'Weil Kernbotschaft und Schlüsselargumente ganz am Anfang stehen – das Entscheidbare ist nach fünf Minuten bereits gesagt.',
              correct: true,
              explanation:
                'Genau – das ist der Fünf-Minuten-Test der Pyramide: Empfehlung und die drei Gründe kommen zuerst, Details folgen nur bei Bedarf. Die chronologische Struktur hätte nach fünf Minuten erst die Projekthistorie erzählt.',
            },
            {
              text: 'Weil die Pyramide so kompakt ist, dass jede Präsentation ohnehin nur fünf Minuten dauert.',
              correct: false,
              explanation:
                'Die Pyramide begrenzt nicht die Dauer, sondern ordnet die Reihenfolge: Wichtiges zuerst, Tiefe nach Bedarf. Eine Pyramiden-Präsentation kann durchaus 20 Minuten füllen – sie überlebt nur den Abbruch besser.',
            },
            {
              text: 'Weil Entscheider bei Pyramiden-Präsentationen grundsätzlich nicht abbrechen.',
              correct: false,
              explanation:
                'Abbrüche und Verkürzungen passieren unabhängig von der Struktur – volle Kalender kennen keine Rücksicht. Der Unterschied liegt darin, was bis dahin gesagt wurde: bei der Pyramide das Wichtigste, bei der Chronologie der Vorspann.',
            },
          ],
        },
        {
          kind: 'scenario',
          id: 'structure-pyramid-s1',
          situation:
            'Du hast drei Wochen lang CRM-Anbieter evaluiert und präsentierst morgen dein Ergebnis der Bereichsleitung: 20 Minuten, danach soll entschieden werden. Dein Kollege rät dir: „Zeig erst mal den ganzen Auswahlprozess und alle zwölf Kriterien im Detail – sonst denken die, du hättest es dir leicht gemacht."',
          choices: [
            {
              text: 'Du eröffnest mit der Empfehlung und den drei wichtigsten Gründen, gehst diese dann einzeln durch – und packst die vollständige Kriterienmatrix und den Prozess in den Anhang für Rückfragen.',
              quality: 'best',
              feedback:
                'Genau nach Minto: Die Entscheidung steht im Zentrum, die Argumente stützen sie, die Gründlichkeit beweist du bei Bedarf über den Anhang. Dass du auf jede Detailfrage souverän antworten kannst, zeigt die Sorgfalt besser als 20 Prozessfolien.',
            },
            {
              text: 'Du folgst dem Rat halb: erst zehn Minuten Auswahlprozess und Methodik, dann die Empfehlung in der zweiten Hälfte.',
              quality: 'ok',
              feedback:
                'Besser als die Auflösung ganz am Ende – aber du verbrennst die erste Hälfte mit Methodik, bevor jemand weiß, wozu sie dient. Läuft die Diskussion früh los oder wird der Termin verkürzt, hast du noch nichts Entscheidbares gesagt. Dreh es um: Empfehlung zuerst, Methodik auf Nachfrage.',
            },
            {
              text: 'Du baust es als Spannungsbogen auf: Anbieter für Anbieter mit allen Stärken und Schwächen, und auf der letzten Folie enthüllst du den Gewinner.',
              quality: 'bad',
              feedback:
                'Ein Krimi vor Entscheidern mit 20-Minuten-Slot: Das Publikum rätselt die ganze Zeit, worauf du hinauswillst, diskutiert zwischendurch Nebensächlichkeiten der Verlierer-Anbieter – und wenn die Zeit knapp wird, fällt genau das weg, wofür alle gekommen sind: deine Empfehlung.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'structure-pyramid-f1',
          task: 'Strukturiere folgende ungeordnete Stichpunkte nach dem Pyramidenprinzip zu einer Empfehlung für die Einführung von Homeoffice-Regeln (Hauptaussage + 3 Schlüsselargumente + je 1–2 Belege): Bewerberzahlen sinken seit zwei Jahren; Konkurrenz bietet 3 Tage Homeoffice; interne Umfrage: 78 % wünschen sich hybrides Arbeiten; 2 Kündigungen nannten fehlende Flexibilität als Grund; Büroflächen kosten 400.000 Euro im Jahr; bei 2 Tagen Homeoffice ließen sich 2 Etagen einsparen; Pilotteam Vertrieb arbeitet seit 6 Monaten hybrid, Zielerreichung 104 %.',
          placeholder:
            'Hauptaussage: …\nArgument 1: … (Belege: …)\nArgument 2: … (Belege: …)\nArgument 3: … (Belege: …)',
          sampleSolution:
            'Hauptaussage: Wir sollten ab dem nächsten Quartal zwei feste Homeoffice-Tage pro Woche einführen – das stärkt unsere Position im Arbeitsmarkt, senkt Kosten und funktioniert nachweislich ohne Leistungsverlust.\nArgument 1: Wir verlieren ohne flexible Regelung Talente. (Belege: Bewerberzahlen sinken seit zwei Jahren, während die Konkurrenz drei Tage Homeoffice bietet; zwei Kündigungen nannten fehlende Flexibilität als Grund; 78 % der Belegschaft wünschen sich hybrides Arbeiten.)\nArgument 2: Die Regelung senkt unsere Fixkosten spürbar. (Belege: Büroflächen kosten 400.000 Euro jährlich; bei zwei Homeoffice-Tagen ließen sich zwei Etagen einsparen.)\nArgument 3: Das Modell funktioniert bei uns nachweislich. (Beleg: Das Pilotteam Vertrieb arbeitet seit sechs Monaten hybrid und erreicht 104 % seiner Ziele.)',
          checklist: [
            'Meine Hauptaussage ist eine Empfehlung mit Standpunkt, keine Themenbeschreibung.',
            'Ich habe genau drei überschneidungsfreie Schlüsselargumente gebildet.',
            'Jedes Argument beantwortet die Frage „Warum?" zur Hauptaussage.',
            'Jeder Beleg ist dem Argument zugeordnet, das er tatsächlich stützt.',
            'Kein Stichpunkt ist auf der obersten Ebene gelandet, der eigentlich ein Detail ist.',
          ],
        },
        {
          kind: 'scenario',
          id: 'structure-pyramid-s2',
          situation:
            'Jour fixe mit dem Kunden, 30 Minuten. Deine Analyse zeigt: Die Offline-Fähigkeit der Außendienst-App passt nicht mehr ins erste Release, wenn der Go-live im September halten soll. Du willst empfehlen, sie auf Release 2 zu verschieben. Die Funktion ist ein Herzenswunsch von Vertriebsleiter Herrn Kessler. Er sitzt mit am Tisch und entscheidet mit.',
          choices: [
            {
              text: 'Du beginnst mit zwei Sätzen zur Lage: Der September-Termin steht, der Umfang ist seit Mai gewachsen. Dann nennst du die Empfehlung und deine drei Gründe.',
              quality: 'best',
              feedback:
                'Lage und Komplikation holen Herrn Kessler bei etwas ab, dem er zustimmt: Der Termin ist auch ihm wichtig. Danach bleibt es eine Pyramide, denn die Empfehlung fällt in der ersten Minute, und die Gründe folgen geordnet. So hört er die unbequeme Antwort als Folge der Lage und nicht als Angriff auf seinen Wunsch.',
            },
            {
              text: 'Du eröffnest direkt mit der Empfehlung, die Offline-Fähigkeit auf Release 2 zu verschieben, und gehst danach deine drei Gründe der Reihe nach einzeln durch.',
              quality: 'ok',
              feedback:
                'Sauber nach dem Pyramidenprinzip und in den meisten Terminen genau richtig. Bei einer Antwort, die jemandem am Tisch wehtut, löst der kalte Einstieg aber leicht Abwehr aus: Herr Kessler verteidigt seine Funktion und hört deine Gründe nur noch mit halbem Ohr. Zwei Sätze Vorlauf hätten gereicht.',
            },
            {
              text: 'Du zeigst zuerst alle Aufwandsschätzungen im Detail, damit die Runde von selbst darauf kommt, dass die Offline-Fähigkeit nicht mehr ins erste Release passt.',
              quality: 'bad',
              feedback:
                'Ein Krimi im Jour fixe: Die 30 Minuten vergehen mit der Diskussion einzelner Schätzungen, und du gehst ohne Entscheidung hinaus. Außerdem wirkt es, als wolltest du die Empfehlung nicht selbst aussprechen. Die Schätzungen gehören in den Anhang, die Empfehlung an den Anfang.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'structure-pyramid-f2',
          task: 'Transfer auf deinen Alltag: Nimm eine Empfehlung, einen Statusbericht oder eine längere E-Mail, die in den nächsten Tagen ansteht (oder die du in den letzten Wochen abgegeben hast). Baue sie als Pyramide: die Frage deines Publikums, deine Antwort in einem Satz, zwei bis vier Gründe mit je ein bis zwei Belegen. Schreibe zum Schluss die ersten zwei, drei Sätze so auf, wie du sie sagen oder schreiben würdest.',
          placeholder:
            'Anlass und Publikum: …\nFrage des Publikums: …\nSpitze (1 Satz): …\nGrund 1: … (Belege: …)\nGrund 2: … (Belege: …)\nGrund 3: … (Belege: …)\nMeine ersten Sätze: „…"',
          sampleSolution:
            'Für deine eigene Pyramide gibt es keine einzig richtige Lösung. So kann ein vollständiges Beispiel aussehen:\n\nAnlass und Publikum: Statusbericht im Jour fixe am Montag, Projektleiterin und Product Owner des Kunden.\nFrage des Publikums: Schaffen wir den Go-live am 1. Oktober?\nSpitze: Den 1. Oktober halten wir, wenn der Fachbereich die Testfälle bis zum 12. September liefert.\nGrund 1: Die Entwicklung liegt im Plan. (Belege: 31 von 36 Stories sind abgenommen; die restlichen fünf sind in den nächsten zwei Sprints eingeplant.)\nGrund 2: Der Engpass liegt beim Abnahmetest. (Belege: Von 40 zugesagten Testfällen liegen acht vor; ohne Testfälle können die Key-User am 15. September nicht mit dem Testen beginnen.)\nGrund 3: Mit Testfällen bis zum 12. reicht der Puffer. (Beleg: Zwei Wochen Test und Korrekturen enden am 26. September, drei Arbeitstage vor dem Go-live.)\nMeine ersten Sätze: „Kurz vorweg: Den 1. Oktober halten wir – unter einer Bedingung. Wir brauchen die Testfälle aus dem Fachbereich bis zum 12. September. Ich zeige Ihnen in drei Punkten, warum es genau daran hängt."',
          checklist: [
            'Meine Spitze ist ein Satz, dem man zustimmen oder widersprechen kann.',
            'Jeder Grund beantwortet die Frage „Warum?" zur Spitze.',
            'Meine Gründe überschneiden sich nicht, und jeder Beleg hat genau einen Platz.',
            'Meine ersten Sätze nennen die Antwort, bevor die Herleitung kommt.',
            'Ich habe den Fünf-Minuten-Test gemacht: Spitze und Gründe allein würden reichen.',
          ],
        },
      ],
    },
    {
      id: 'structure-dramaturgy',
      title: 'Dramaturgie: Einstieg, roter Faden, Schluss',
      theory: [
        {
          kind: 'text',
          heading: 'Eine gute Demo ohne Anfang und Ende',
          body: 'Mittwoch, 10 Uhr, Pre-Sales-Demo bei einem Interessenten. Der Beamer braucht zwei Anläufe, dann legst du los: „Ja, äh, dann fang ich mal an. Ich hatte leider wenig Zeit für die Vorbereitung, aber ich zeige Ihnen einfach mal, was die Plattform kann." Die Demo selbst läuft gut, 35 Minuten Klick für Klick. Am Ende sagst du: „Ja, das war es eigentlich schon von meiner Seite. Gibt es Fragen?" Es kommt eine Frage zu den Lizenzen, dann bedankt sich der Einkaufsleiter. Eine Woche später meldet der Vertrieb: Der Interessent überlegt noch.\n\nInhaltlich hat nichts gefehlt. Gefehlt haben ein Einstieg, der sagt, warum sich die nächsten 40 Minuten lohnen, ein roter Faden durch die Klickstrecke und ein Schluss, der sagt, was als Nächstes passieren soll. Struktur ist das Skelett, Dramaturgie macht es lebendig. In dieser Lektion planst du die drei Stellen, an denen sie entsteht: Einstieg, Überleitungen und Schluss.',
        },
        {
          kind: 'text',
          heading: 'Anfang und Ende wiegen am meisten',
          body: 'Zwei Momente zählen überproportional: die ersten und die letzten 30 Sekunden. Am Anfang entscheidet das Publikum, ob es dir Aufmerksamkeit schenkt; am Ende formt sich, was es mitnimmt und tut. Dazu kommt ein Gedächtniseffekt: Was am Anfang und am Ende einer Reihe steht, wird besser behalten als die Mitte. Ausgerechnet diese beiden Momente überlassen viele dem Zufall.\n\nDabei sind Einstieg und Schluss am besten planbar: Sie sind kurz, du kannst sie wörtlich vorbereiten und sogar auswendig lernen – gerade bei Nervosität ein verlässlicher Anker. Den Hauptteil sprichst du frei entlang deiner Struktur; das wirkt lebendiger als Abgelesenes.',
        },
        {
          kind: 'flow',
          title: 'Der Bogen einer Präsentation',
          steps: [
            { label: 'Einstieg', text: 'Ein Hook, der zum Thema führt.' },
            {
              label: 'Kernbotschaft und Fahrplan',
              text: 'Was du willst und in welchen Schritten du es zeigst.',
            },
            { label: 'Hauptteil', text: 'Argument für Argument, verbunden durch Überleitungen.' },
            { label: 'Schluss', text: 'Zusammenfassung in einem Satz, dann der Call-to-Action.' },
            { label: 'Fragerunde', text: 'Fragen kurz beantworten, Randthemen parken.' },
            { label: 'Letzter Satz', text: 'Kernbotschaft und Bitte noch einmal wiederholen.' },
          ],
          caption:
            'Wörtlich vorbereitet werden nur der Einstieg, der Schluss und der letzte Satz nach den Fragen.',
        },
        {
          kind: 'text',
          heading: 'Der starke Einstieg: Hook-Varianten',
          body: 'Ein Hook ist ein Einstieg, der in Sekunden Aufmerksamkeit erzeugt – noch bevor du Agenda oder Vorstellungsrunde bringst. Fünf Varianten haben sich bewährt:',
        },
        {
          kind: 'table',
          headers: ['Hook', 'So klingt er', 'Passt, wenn …'],
          rows: [
            [
              'Überraschende Zahl',
              '„Jede dritte Supportanfrage bei uns betrifft dasselbe Problem – seit zwei Jahren."',
              'du eine belastbare Zahl hast, die das Publikum noch nicht kennt.',
            ],
            [
              'Provokante Frage',
              '„Wann haben Sie zuletzt einen unserer Monatsberichte wirklich gelesen?"',
              'das Publikum dich kennt und eine Zuspitzung verträgt.',
            ],
            [
              'Mini-Geschichte',
              '„Letzten Dienstag, 16:40 Uhr: Eine Kundin ruft zum vierten Mal an – und landet zum vierten Mal in einer anderen Abteilung."',
              'ein Problem spürbar werden soll, das bisher nur eine Kennzahl ist.',
            ],
            [
              'Zukunftsbild',
              '„Stellen Sie sich vor, kein Kunde wartet länger als eine Minute in der Hotline."',
              'du eine Lösung vorstellst, etwa in einer Demo oder einem Angebot.',
            ],
            [
              'Direkter Nutzen',
              '„In den nächsten 15 Minuten zeige ich Ihnen, wie wir 200.000 Euro im Jahr sparen können."',
              'Entscheider wenig Zeit haben, etwa im Lenkungsausschuss.',
            ],
          ],
        },
        {
          kind: 'text',
          body: 'Welcher Hook passt, hängt von Publikum und Anlass ab. Die Regel bleibt gleich: Der Einstieg führt zum Thema und gibt ein echtes Versprechen für den Rest. Ein Witz ohne Bezug oder eine Schockzahl, die nie wieder auftaucht, kostet mehr Glaubwürdigkeit, als sie nutzt. Entschuldigungen sind verbotene Einstiege („Ich hatte leider wenig Zeit zur Vorbereitung", „Ich bin kein guter Redner"): Sie senken die Erwartung, ohne etwas zu gewinnen, und das Publikum schaut mit genau dieser Brille auf den Rest.',
        },
        {
          kind: 'example',
          title: 'Die ersten 30 Sekunden',
          bad: '„Ja, äh, hallo zusammen, schön, dass es jetzt klappt mit der Technik. Ich bin übrigens Markus aus dem Serviceteam, falls mich jemand nicht kennt. Ich hatte leider nur zwei Tage für die Folien, also seht es mir nach. Hier erst mal die Agenda – das sind so die neun Punkte, die ich heute durchgehen will."',
          good: '„Letzten Dienstag, 16:40 Uhr: Eine Kundin ruft zum vierten Mal bei uns an – und landet zum vierten Mal in einer anderen Abteilung. Nach acht Minuten legt sie auf. Solche Anrufe haben wir jede Woche etwa 120 Mal. In den nächsten 15 Minuten zeige ich Ihnen, wie wir das abstellen – und warum sich die Lösung nach sieben Monaten selbst bezahlt."',
          note: 'Die zweite Fassung verbindet eine Mini-Geschichte, die das Problem spürbar macht, mit einem Nutzenversprechen für die nächsten 15 Minuten. Die erste verbraucht die wertvollsten Sekunden für Technik, Entschuldigung und eine Agenda mit neun Punkten.',
        },
        {
          kind: 'example',
          title: 'Einstieg in die Pre-Sales-Demo',
          bad: '„Ich zeige Ihnen heute einfach mal, was die Plattform alles kann. Wir fangen links oben im Menü an."',
          good: '„Frau Sommer, Sie haben im Vorgespräch erzählt, dass eine Reklamation bei Ihnen durch vier Excel-Listen wandert und im Schnitt neun Tage dauert. In den nächsten 30 Minuten sehen Sie denselben Fall in einer App, von der Meldung bis zur Gutschrift. Achten Sie besonders auf zwei Stellen: die Freigabe und die Rückmeldung an den Kunden."',
          note: 'Der Einstieg nimmt eine Geschichte, die die Kundin selbst erzählt hat, und verspricht genau das, was die Demo dann zeigt. Die zwei angekündigten Stellen geben der Klickstrecke ihren roten Faden.',
        },
        {
          kind: 'text',
          heading: 'Roter Faden und Überleitungen',
          body: 'Der rote Faden ist das Versprechen, dass jeder Teil der Präsentation auf die Kernbotschaft einzahlt – und dass das Publikum jederzeit weiß, wo es sich befindet. Das wichtigste Werkzeug dafür sind Überleitungen: ein, zwei Sätze zwischen den Abschnitten, die zurückblicken und vorausweisen. „So viel zu den Kosten – die zweite Frage ist, ob die Lösung technisch zu uns passt. Schauen wir auf die Integration."\n\nÜberleitungen wirken unscheinbar, sind aber das Rückgrat der Verständlichkeit, denn beim Zuhören kann niemand zurückblättern. Ohne Wegweiser reißt der Faden: Das Publikum weiß nicht mehr, warum die aktuelle Folie wichtig ist, und steigt aus. Zwei weitere Hilfen: eine Struktur-Ankündigung („drei Gründe – erstens, zweitens, drittens") und den Hook vom Anfang im Verlauf wieder aufgreifen. Die Zahl, Frage oder Geschichte wird so zur Klammer der Präsentation.',
        },
        {
          kind: 'example',
          title: 'Überleitung im Sprint-Review',
          bad: '„Okay, äh, dann kommen wir mal zum nächsten Punkt."',
          good: '„Damit ist die Erfassung fertig: Ein Auftrag ist in zwei Minuten angelegt. Offen ist, was passiert, wenn der Kunde ihn nachträglich ändert. Das ist der zweite Teil."',
          note: 'Ein Satz zurück, ein Satz nach vorn. Wer kurz abgelenkt war, findet hier wieder hinein und weiß, warum der nächste Teil wichtig ist.',
        },
        {
          kind: 'text',
          heading: 'Der Schluss: Zusammenfassung und Call-to-Action',
          body: 'Der Schluss ist kein Ausklingen: Hier entscheidet sich, ob aus dem Vortrag eine Handlung wird. Die bewährte Abfolge: Erst die Kernbotschaft und die zwei, drei wichtigsten Punkte in einem Satz zusammenfassen („Festzuhalten bleibt: Der Wechsel spart 200.000 Euro, das Risiko ist über die Pilotphase abgesichert."). Dann der Call-to-Action – die konkrete Aufforderung, was das Publikum jetzt tun soll: „Ich bitte Sie heute um die Freigabe der Pilotphase. Bis Freitag brauche ich dafür Ihre Rückmeldung zu den zwei Teams, die starten." Je konkreter (wer, was, bis wann), desto wahrscheinlicher passiert es.\n\nDie letzten 30 Sekunden gehören dieser Botschaft, nicht der Danksagungs-Folie. Deshalb: den Schlusssatz wörtlich vorbereiten, Blickkontakt halten, nach dem letzten Satz eine Pause aushalten. Wer danach noch „Ach ja, eine Sache noch"-Folien nachschiebt, verwässert alles, was er aufgebaut hat. Folgt eine Fragerunde, wiederholst du danach die Kernbotschaft in einem Satz – so endet der Termin mit deiner Botschaft statt mit der letzten Zuschauerfrage.',
        },
        {
          kind: 'example',
          title: 'Schluss der Pre-Sales-Demo',
          bad: '„Ja, das war es eigentlich schon von meiner Seite. Gibt es noch Fragen?"',
          good: '„Sie haben gesehen: Die Reklamation läuft in einer App statt durch vier Listen, und die Freigabe dauert Minuten statt Tage. Mein Vorschlag für den nächsten Schritt: ein Workshop mit Ihren zwei Key-Usern, in dem wir Ihren echten Ablauf als Prototyp bauen. Können wir dafür heute einen Termin in den nächsten zwei Wochen festlegen?"',
          note: 'Ein Satz Zusammenfassung, der den Einstieg wieder aufgreift, dann eine Bitte mit wer, was und bis wann. Der Einkaufsleiter muss nicht überlegen, wie es weitergeht – er muss nur noch Ja oder Nein sagen.',
        },
        {
          kind: 'example',
          title: 'Per E-Mail: Nachfassen nach der Demo',
          bad: '„Vielen Dank für Ihre Zeit heute. Anbei die Folien. Bei Fragen melden Sie sich gern."',
          good: '„Vielen Dank für den Termin heute. Das Wichtigste in einem Satz: Ihre Reklamation läuft in einer App statt durch vier Excel-Listen. Der nächste Schritt wäre der Prototyp-Workshop mit Ihren zwei Key-Usern. Passt Ihnen der 14. oder der 16.? Die Folien hängen an."',
          note: 'Auch eine E-Mail hat einen Schluss. Die zweite wiederholt die Kernbotschaft und endet mit einer Frage, die sich in einer Zeile beantworten lässt.',
        },
        {
          kind: 'text',
          heading: 'Fünf Gewohnheiten, die die Wirkung kosten',
          body: 'Diese Gewohnheiten fallen dir selbst kaum auf. Nimm dich einmal auf und hör nur auf deinen ersten und deinen letzten Satz.',
        },
        {
          kind: 'table',
          headers: ['Gewohnheit', 'Daran erkennst du sie', 'Gegenmittel'],
          rows: [
            [
              'Einstieg mit Entschuldigung oder Formalien',
              'Dein erster Satz handelt von der Technik, deiner Vorbereitungszeit oder der Agenda.',
              'Den ersten Satz wörtlich vorbereiten. Vorstellung und Agenda kommen nach dem Hook.',
            ],
            [
              'Hook ohne Anschluss',
              'Die Zahl oder Geschichte vom Anfang taucht später nie wieder auf.',
              'Den Hook im Hauptteil und im Schluss wieder aufgreifen.',
            ],
            [
              'Folienwechsel statt Überleitung',
              'Du sagst „Nächste Folie" oder „Dann kommen wir zu …".',
              'Für jeden Abschnittswechsel einen Satz vorbereiten: zurückblicken, vorausweisen.',
            ],
            [
              'Auslaufender Schluss',
              'Dein letzter Satz ist „Das war es schon" oder „Gibt es Fragen?".',
              'Den Schlusssatz wörtlich vorbereiten und danach die Pause aushalten.',
            ],
            [
              '„Eine Sache noch"',
              'Nach der Schlussbotschaft zeigst du weitere Folien.',
              'Nachträge streichen oder vor den Schluss ziehen.',
            ],
          ],
        },
        {
          kind: 'text',
          heading: 'Am Tag vorher: vier Sätze aufschreiben',
          body: '1. Schreib deinen Einstieg wörtlich auf, höchstens 30 Sekunden lang, und sprich ihn dreimal laut.\n2. Notiere für jeden Abschnittswechsel einen Überleitungssatz.\n3. Schreib deinen Schluss wörtlich auf: ein Satz Zusammenfassung, dann der Call-to-Action mit wer, was, bis wann.\n4. Leg den Satz bereit, mit dem du nach der Fragerunde schließt.\n\nIm Termin selbst bleibt dann nur eines zu tun: nach dem letzten Satz Blickkontakt halten, schweigen und nichts nachschieben.',
        },
        {
          kind: 'phrases',
          title: 'Sätze zum Mitnehmen',
          items: [
            {
              situation: 'Einstieg mit direktem Nutzen',
              phrase: 'In den nächsten 15 Minuten zeige ich Ihnen, wie …',
            },
            {
              situation: 'Du kündigst deinen Fahrplan an',
              phrase: 'Ich gehe in drei Schritten vor: erstens …, zweitens …, drittens …',
            },
            {
              situation: 'Überleitung zwischen zwei Abschnitten',
              phrase:
                'So viel zu den Kosten. Die zweite Frage ist, ob die Lösung technisch zu Ihnen passt.',
            },
            {
              situation: 'Du greifst deinen Einstieg wieder auf',
              phrase:
                'Erinnern Sie sich an die Kundin vom Anfang? So sieht ihr Anruf mit der neuen Lösung aus.',
            },
            {
              situation: 'Du leitest den Schluss ein',
              phrase: 'Festzuhalten bleibt: …',
            },
            {
              situation: 'Call-to-Action',
              phrase: 'Ich bitte Sie heute um … Bis Freitag brauche ich dafür …',
            },
            {
              situation: 'Ein Randthema zieht die Fragerunde in die Länge',
              phrase: 'Das kläre ich gern im Nachgang mit Ihnen.',
            },
            {
              situation: 'Die Fragerunde ist vorbei',
              phrase: 'Bevor wir auseinandergehen, noch einmal das Entscheidende: …',
            },
          ],
        },
        {
          kind: 'keypoints',
          title: 'Das Wichtigste in Kürze',
          points: [
            'Die ersten und letzten 30 Sekunden wirken überproportional – beide wörtlich vorbereiten.',
            'Hook-Varianten: überraschende Zahl, provokante Frage, Mini-Geschichte, Zukunftsbild, direkter Nutzen – immer mit echtem Bezug zum Thema.',
            'Nie mit Entschuldigungen oder Formalien einsteigen.',
            'Überleitungen halten den roten Faden: kurz zurückblicken, vorausweisen – das Publikum kann nicht zurückblättern.',
            'Schluss = Zusammenfassung + konkreter Call-to-Action (wer, was, bis wann), dann Pause statt „Das war es schon".',
            'Nach der Fragerunde die Kernbotschaft wiederholen – der Termin endet mit deiner Botschaft.',
          ],
        },
      ],
      exercises: [
        {
          kind: 'quiz',
          id: 'structure-dramaturgy-q1',
          question:
            'Warum sollte man Einstieg und Schluss einer Präsentation wörtlich vorbereiten?',
          options: [
            {
              text: 'Weil diese beiden Momente überproportional über Aufmerksamkeit und Handlungswirkung entscheiden – und weil sie kurz genug sind, um sie präzise zu planen, was gerade bei Nervosität Sicherheit gibt.',
              correct: true,
              explanation:
                'Richtig. Am Anfang entscheidet das Publikum, ob es zuhört; am Ende formt sich, was es mitnimmt und tut. Ein auswendig sitzender erster und letzter Satz ist zudem der beste Anker gegen Lampenfieber.',
            },
            {
              text: 'Weil man den Mittelteil dann gar nicht mehr vorbereiten muss – er ergibt sich von selbst.',
              correct: false,
              explanation:
                'Nein, der Mittelteil braucht die Strukturarbeit (etwa nach dem Pyramidenprinzip) genauso. Der Unterschied: Im Mittelteil ist freies Sprechen entlang der Struktur sinnvoll, Einstieg und Schluss profitieren von wörtlicher Präzision.',
            },
            {
              text: 'Weil es unprofessionell wirkt, irgendeinen Teil einer Präsentation frei zu sprechen.',
              correct: false,
              explanation:
                'Im Gegenteil – freies Sprechen wirkt im Hauptteil lebendiger als Abgelesenes. Die wörtliche Vorbereitung gilt gezielt den beiden wirkungskritischsten Momenten, nicht der ganzen Präsentation.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'structure-dramaturgy-q2',
          question: 'Was macht einen guten Call-to-Action am Ende einer Präsentation aus?',
          options: [
            {
              text: 'Er fordert eine konkrete, terminierte Handlung ein – wer soll was bis wann tun – und bildet zusammen mit der Kernbotschaft die letzten 30 Sekunden.',
              correct: true,
              explanation:
                'Genau. „Ich bitte Sie heute um die Freigabe der Pilotphase, Rückmeldung zu den Startteams bis Freitag" löst Handlung aus. Je konkreter die Aufforderung, desto wahrscheinlicher passiert nach dem Termin tatsächlich etwas.',
            },
            {
              text: 'Er bedankt sich herzlich für die Aufmerksamkeit und bietet an, bei Fragen jederzeit erreichbar zu sein.',
              correct: false,
              explanation:
                'Höflich, aber wirkungslos: „Danke für die Aufmerksamkeit" ist keine Handlungsaufforderung. Die letzten 30 Sekunden gehören der Kernbotschaft und der konkreten Bitte – nicht der Danksagungs-Folie.',
            },
            {
              text: 'Er fasst noch einmal alle Folien der Präsentation einzeln zusammen, damit nichts verloren geht.',
              correct: false,
              explanation:
                'Eine Komplettwiederholung verwässert die Wirkung – niemand behält zwölf zusammengefasste Folien. Der Schluss verdichtet auf die Kernbotschaft plus zwei, drei Hauptpunkte und mündet in die Handlungsaufforderung.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'structure-dramaturgy-q3',
          question:
            'Warum sind Entschuldigungen („Ich hatte leider wenig Zeit zur Vorbereitung") als Einstieg tabu?',
          options: [
            {
              text: 'Sie senken die Erwartung des Publikums, ohne irgendetwas zu gewinnen – die ersten Sekunden gehören der Aufmerksamkeit, nicht der Selbstverkleinerung.',
              correct: true,
              explanation:
                'Richtig. Das Publikum hört: „Was jetzt kommt, ist nicht gut geworden" – und genau mit dieser Brille schaut es auf den Rest. Wer wirklich wenig Zeit hatte, zeigt es besser nicht an; wer sie hatte, verschenkt grundlos Autorität.',
            },
            {
              text: 'Sie sind unhöflich gegenüber den Organisatoren des Termins.',
              correct: false,
              explanation:
                'Um Höflichkeit geht es dabei nicht – eine Entschuldigung ist ja formal höflich. Das Problem ist die Wirkung: Sie programmiert das Publikum auf niedrige Erwartungen und untergräbt die eigene Glaubwürdigkeit von der ersten Sekunde an.',
            },
            {
              text: 'Sie verlängern die Präsentation unnötig um mehrere Minuten.',
              correct: false,
              explanation:
                'Die paar Sekunden sind nicht das Problem – verlorene Zeit wäre verschmerzbar. Teuer ist der Erwartungsschaden: Der wertvollste Moment der Präsentation (die ersten 30 Sekunden) wird für eine Botschaft genutzt, die aktiv gegen dich arbeitet.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'structure-dramaturgy-q4',
          question:
            'Welche Aufgabe erfüllen Überleitungen zwischen den Abschnitten einer Präsentation?',
          options: [
            {
              text: 'Sie blicken kurz zurück und weisen voraus – so weiß das Publikum jederzeit, wo es sich befindet, denn beim Zuhören kann niemand zurückblättern.',
              correct: true,
              explanation:
                'Genau. „So viel zu den Kosten – die zweite Frage ist die Technik" ist unscheinbar, aber das Rückgrat der Verständlichkeit: Ohne solche Wegweiser reißt der rote Faden, und das Publikum weiß nicht mehr, warum die aktuelle Folie wichtig ist.',
            },
            {
              text: 'Sie füllen die Pausen, während die nächste Folie lädt.',
              correct: false,
              explanation:
                'Überleitungen sind keine Verlegenheitsfüller, sondern geplante Orientierungssätze. Wer sie dem Zufall überlässt, produziert genau die „Ja, äh, dann kommen wir mal zu …"-Momente, die den Faden reißen lassen.',
            },
            {
              text: 'Sie wiederholen jede vorherige Folie vollständig, damit Zuspätkommende den Anschluss finden.',
              correct: false,
              explanation:
                'Komplette Wiederholungen würden die Präsentation aufblähen und alle anderen langweilen. Eine Überleitung verdichtet das Vorherige auf einen Halbsatz und spannt den Bogen zum Nächsten – mehr braucht es nicht.',
            },
          ],
        },
        {
          kind: 'scenario',
          id: 'structure-dramaturgy-s1',
          situation:
            'Du hast deine Präsentation zur Einführung einer neuen Zeiterfassung stark beendet: Kernbotschaft, klare Bitte um Zustimmung, Pause. Es folgt eine lebhafte Fragerunde – die letzte Frage dreht sich zehn Minuten lang um ein Randthema: ob die Farben der Benutzeroberfläche anpassbar sind. Die Moderatorin schaut auf die Uhr: „So, wir müssen zum Ende kommen."',
          choices: [
            {
              text: 'Du schließt mit einem Satz: „Gern kläre ich die Farbfrage im Nachgang. Für heute das Entscheidende: Mit der neuen Zeiterfassung sparen wir pro Monat zwei Tage Verwaltungsaufwand – ich bitte euch bis Freitag um eure Zustimmung zum Start im März."',
              quality: 'best',
              feedback:
                'Genau der Profi-Abschluss: Du parkst das Randthema wertschätzend und nutzt die letzten Sekunden, um Kernbotschaft und Call-to-Action zu wiederholen. Der Termin endet mit deiner Botschaft – nicht mit einer Diskussion über Farbpaletten.',
            },
            {
              text: 'Du beantwortest die Farbfrage noch ausführlich zu Ende – wer fragt, hat ein Recht auf eine vollständige Antwort.',
              quality: 'ok',
              feedback:
                'Wertschätzend gegenüber dem Fragesteller, aber dramaturgisch teuer: Der Termin endet mit einem Nebenthema, und deine starke Schlussbotschaft liegt zehn Minuten zurück. Das Publikum verlässt den Raum mit „Farben" im Kopf statt mit deinem Call-to-Action. Besser: kurz beantworten oder in den Nachgang verlagern – und die Botschaft wiederholen.',
            },
            {
              text: 'Du sagst: „Okay, dann sind wir durch. Danke euch!" – die Zeit ist schließlich um.',
              quality: 'bad',
              feedback:
                'Du verschenkst den letzten Eindruck komplett: Nach zehn Minuten Farbdiskussion ist deine Kernbotschaft längst überlagert, und ohne Wiederholung des Call-to-Action weiß am Montag niemand mehr, dass bis Freitag eine Zustimmung fällig war.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'structure-dramaturgy-f1',
          task: 'Du präsentierst der Abteilungsrunde (15 Minuten) den Vorschlag, Meetings standardmäßig von 60 auf 45 Minuten zu verkürzen. Schreibe wörtlich: (1) deinen Einstieg (die ersten 30 Sekunden, mit einem Hook deiner Wahl) und (2) deinen Schluss (Zusammenfassung + Call-to-Action, die letzten 30 Sekunden).',
          placeholder: 'Einstieg: …\n\nSchluss: …',
          sampleSolution:
            'Einstieg: „Kurze Frage in die Runde: Wer von euch hatte diese Woche ein Meeting, das pünktlich geendet hat UND bei dem die letzten zehn Minuten noch etwas gebracht haben? – Eben. Wir verbringen als Abteilung rund 120 Stunden pro Woche in Meetings, und ein großer Teil der letzten Viertelstunde ist erfahrungsgemäß Wiederholung. In den nächsten 15 Minuten zeige ich euch, wie wir mit einer einzigen Änderung jede Woche umgerechnet drei volle Arbeitstage zurückgewinnen."\n\nSchluss: „Zusammengefasst: 45-Minuten-Meetings geben uns rund drei Arbeitstage pro Woche zurück, die Pufferzeit zwischen Terminen löst unser Dauerproblem mit Verspätungen, und andere Abteilungen zeigen, dass es funktioniert. Mein Vorschlag: Wir stellen ab dem Ersten des nächsten Monats alle Regelmeetings testweise auf 45 Minuten um und schauen nach acht Wochen gemeinsam auf das Ergebnis. Dafür brauche ich heute euer Okay – wer ist dabei?"',
          checklist: [
            'Mein Einstieg nutzt einen erkennbaren Hook (Zahl, Frage, Geschichte, Zukunftsbild oder Nutzenversprechen) mit echtem Bezug zum Thema.',
            'Mein Einstieg kommt ohne Entschuldigungen und Formalien aus und gibt ein Versprechen für die nächsten Minuten.',
            'Mein Schluss fasst die Kernbotschaft und die wichtigsten Punkte in wenigen Sätzen zusammen.',
            'Mein Call-to-Action benennt konkret, wer was bis wann tun soll.',
            'Einstieg und Schluss sind jeweils in etwa 30 Sekunden sprechbar.',
          ],
        },
        {
          kind: 'scenario',
          id: 'structure-dramaturgy-s2',
          situation:
            'Lenkungsausschuss beim Kunden. Du sollst zwei zusätzliche Sprints für das Lieferantenportal beantragen, geplant waren 15 Minuten. Der Tagesordnungspunkt davor hat überzogen, und der Bereichsleiter sagt: „Sie haben noch fünf Minuten." Deine Folien beginnen mit Agenda, Projekthistorie und Sprint-Statistik.',
          choices: [
            {
              text: 'Du beginnst mit Nutzen und Bitte: „Mit zwei weiteren Sprints ist das Portal vor der Saison live. Dafür bitte ich Sie heute um die Freigabe."',
              quality: 'best',
              feedback:
                'Der direkte Nutzen ist der Hook für Entscheider mit wenig Zeit. Kernbotschaft und Call-to-Action stehen in den ersten 30 Sekunden, also liegt die Entscheidung auf dem Tisch, selbst wenn du nach zwei Minuten unterbrochen wirst. Die restliche Zeit nutzt du für die zwei, drei Gründe, die Details reichst du schriftlich nach.',
            },
            {
              text: 'Du gehst alle vorbereiteten Folien in der geplanten Reihenfolge durch, nur in doppeltem Tempo, und kommst am Ende zur Bitte um Freigabe, sofern die Zeit reicht.',
              quality: 'ok',
              feedback:
                'Inhaltlich fehlt nichts, aber im doppelten Tempo folgt dir niemand, und die Bitte steht genau dort, wo dir die Zeit am wahrscheinlichsten ausgeht. Der wichtigste Satz trägt so das größte Risiko. Bei verkürzter Zeit stellst du um: Kernbotschaft und Bitte nach vorn, Historie und Statistik in den Anhang.',
            },
            {
              text: 'Du sagst: „Mit fünf Minuten wird das leider schwierig, aber ich versuche es", und beginnst wie geplant mit Agenda und Projekthistorie, damit alle denselben Stand haben.',
              quality: 'bad',
              feedback:
                'Die Entschuldigung senkt die Erwartung, bevor du etwas gesagt hast, und Agenda und Historie verbrauchen die wertvollsten Sekunden für Formalien. Am Ende der fünf Minuten hat der Ausschuss viel Vergangenheit gehört und keine Bitte, über die er entscheiden könnte.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'structure-dramaturgy-f2',
          task: 'Transfer auf deinen Alltag: Nimm deinen nächsten Auftritt in den kommenden Tagen oder Wochen – Sprint-Review, Demo, Statusbericht im Jour fixe oder Lenkungsausschuss. Schreibe die vier Sätze aus der Lektion wörtlich auf: deinen Einstieg (mit Angabe des Hooks), eine Überleitung zwischen zwei Abschnitten, deinen Schluss mit Call-to-Action und den Satz, mit dem du nach der Fragerunde schließt.',
          placeholder:
            'Anlass und Publikum: …\nEinstieg (Hook: …): „…"\nÜberleitung von … zu …: „…"\nSchluss mit Call-to-Action: „…"\nLetzter Satz nach der Fragerunde: „…"',
          sampleSolution:
            'Für deinen eigenen Auftritt gibt es keine einzig richtige Lösung. So kann eine vollständige Ausarbeitung aussehen:\n\nAnlass und Publikum: Sprint-Review am Donnerstag, Fachbereich Einkauf mit Frau Yilmaz als Product Owner und drei Key-Usern.\nEinstieg (Hook: Mini-Geschichte): „Vor drei Wochen hat Herr Brandt eine Bestellung über 40.000 Euro freigegeben – per Mail, aus dem Urlaub, ohne die Angebote zu sehen. Ab heute sieht er alle drei Angebote direkt in der Freigabe. Ich zeige Ihnen das in zwei Schritten: erst die Freigabe, dann die Benachrichtigung."\nÜberleitung: „Damit steht die Freigabe: drei Angebote, ein Klick. Offen ist, wie Herr Brandt überhaupt erfährt, dass etwas auf ihn wartet. Das ist der zweite Teil."\nSchluss mit Call-to-Action: „Zusammengefasst: Freigaben laufen jetzt mit allen Angeboten im Blick, und niemand muss mehr per Mail nachhaken. Damit wir im nächsten Sprint die Vertretungsregel bauen können, brauche ich von Ihnen, Frau Yilmaz, bis Dienstag die Liste der Vertreter je Kostenstelle."\nLetzter Satz nach der Fragerunde: „Danke für die Fragen. Noch einmal das Entscheidende: Die Freigabe ist fertig, und für den nächsten Sprint brauche ich bis Dienstag Ihre Vertreterliste."',
          checklist: [
            'Mein Einstieg nutzt einen benannten Hook mit Bezug zum Thema und kommt ohne Entschuldigung oder Formalien aus.',
            'Meine Überleitung blickt in einem Satz zurück und weist in einem Satz voraus.',
            'Mein Schluss fasst in einem Satz zusammen und enthält einen Call-to-Action mit wer, was und bis wann.',
            'Mein letzter Satz nach der Fragerunde wiederholt Kernbotschaft und Bitte.',
            'Ich habe Einstieg und Schluss einmal laut gesprochen, und beide passen in etwa 30 Sekunden.',
          ],
        },
      ],
    },
  ],
}
