import type { Module } from '@/types/content'

export const storytelling: Module = {
  id: 'storytelling',
  title: 'Storytelling im Business',
  description:
    'Warum Geschichten überzeugen, wo Fakten abprallen: bewährte Story-Muster für Pitch und Präsentation – und wie du Zahlen so erzählst, dass sie hängen bleiben.',
  category: 'presentation',
  lessons: [
    {
      id: 'story-why',
      title: 'Warum Geschichten wirken',
      theory: [
        {
          kind: 'text',
          heading: 'Zwölf Folien Kennzahlen, keine Entscheidung',
          body: 'Lenkungsausschuss, Punkt drei der Tagesordnung: Du willst das Budget für die zweite Ausbaustufe der Serviceplattform. Du hast gute Zahlen dabei, zwölf Folien lang: Durchlaufzeiten, Fehlerquoten, Nutzerzahlen. Der Ausschuss hört höflich zu, stellt zwei Detailfragen und vertagt die Entscheidung. Eine Woche später erzählt die Leiterin des Kundendienstes dem Geschäftsführer in zwei Minuten, wie ihr Disponent einem Kunden am Telefon nicht sagen konnte, wann der Techniker kommt – der Auftrag lag auf einem Zettel im Servicewagen. Am selben Nachmittag ist das Budget freigegeben.\n\nDeine Zahlen waren richtig, aber niemand im Raum konnte sich vorstellen, was sie im Alltag bedeuten. Die Geschichte hat ihnen eine Person gegeben und einen Moment, in dem etwas auf dem Spiel stand. In dieser Lektion lernst du, warum Geschichten so wirken, was eine Geschichte von einer Anekdote unterscheidet, wann sie passt und wie du in drei bis fünf Sätzen eine baust.',
        },
        {
          kind: 'text',
          heading: 'Fakten informieren, Geschichten bewegen',
          body: 'Stell dir zwei Präsentationen zum selben Thema vor. Die erste beginnt: „Unsere Kundenzufriedenheit liegt bei 73 %, der NPS bei 21." (NPS, Net Promoter Score: die Bereitschaft, ein Unternehmen weiterzuempfehlen.) Die zweite beginnt: „Letzte Woche rief Frau Berger an – seit acht Jahren Kundin. Sie sagte: ‚Ich überlege zu kündigen, und ich erzähle Ihnen, warum.‘" Welche Eröffnung bleibt im Kopf?\n\nBei reinen Fakten verarbeitet das Publikum vor allem Sprachinformation und muss sie selbst einordnen. Bei einer Geschichte stellt es sich die Szene vor, fühlt mit der Person mit und verbindet das Gehörte mit eigenem Erleben – die Zuhörer erleben mit, statt nur zuzuhören. Hirn- und Leseforschung stützen das: Beim Verstehen von Geschichten arbeiten neben den Sprachbereichen auch Bereiche mit, die für Vorstellung, Emotion und eigenes Erleben zuständig sind, und erzählende Texte werden im Schnitt besser verstanden und erinnert als rein sachliche.\n\nWie groß dieser Vorsprung ist, hängt von Thema, Publikum und Geschichte ab. Feste Faktoren wie „22-mal besser erinnert", die in Ratgebern kursieren, haben keine belastbare Quelle. Verwende sie nicht, auch nicht in deiner eigenen Präsentation über Storytelling.',
        },
        {
          kind: 'circles',
          title: 'Was beim Zuhören mitarbeitet: Fakten und Geschichte im Vergleich',
          rings: [
            {
              label: 'Reine Fakten',
              items: ['Sprache verarbeiten', 'selbst einordnen'],
            },
            {
              label: 'Geschichte: zusätzlich',
              items: ['Szene vorstellen', 'mitfühlen', 'eigenes Erleben'],
            },
          ],
          caption:
            'Die Geschichte ersetzt das Verstehen nicht. Sie legt einen zweiten Ring darum, und an dem bleibt das Gehörte hängen.',
        },
        {
          kind: 'text',
          heading: 'Was eine Geschichte ausmacht',
          body: 'Nicht jede Anekdote ist eine Geschichte. Eine Geschichte braucht drei Zutaten: einen Helden, einen Konflikt und eine Auflösung. Der Held ist eine konkrete Person, mit der sich das Publikum identifizieren kann – im Business oft ein Kunde, ein Kollege oder das Team selbst, fast nie das eigene Produkt. Der Konflikt ist das Hindernis, das Problem, der Moment, in dem etwas auf dem Spiel steht. Die Auflösung zeigt, wie der Konflikt überwunden wurde – und was sich dadurch verändert hat.\n\nOhne Konflikt keine Spannung: „Wir haben die Software eingeführt und alles lief gut" ist keine Geschichte, sondern ein Statusbericht. „Drei Wochen vor dem Go-live fiel der Datenimport komplett aus – und das Team hatte genau ein Wochenende Zeit" – jetzt will man wissen, wie es weitergeht.',
        },
        {
          kind: 'flow',
          title: 'Die drei Zutaten einer Geschichte',
          steps: [
            {
              label: 'Held',
              text: 'Eine konkrete Person, mit der sich das Publikum identifiziert.',
            },
            { label: 'Konflikt', text: 'Der Moment, in dem etwas auf dem Spiel steht.' },
            { label: 'Auflösung', text: 'Wie es ausging und was sich verändert hat.' },
          ],
          caption:
            'Fehlt der Konflikt, bleibt ein Statusbericht. Fehlt der Held, fehlt jemand, mit dem das Publikum mitfiebert.',
        },
        {
          kind: 'example',
          title: 'Einstieg in eine Präsentation zur Prozessverbesserung',
          good: '„Am Montag hat Herr Kaiser aus dem Vertrieb zum vierten Mal dieselben Kundendaten in drei Systeme getippt. Um 17:30 Uhr, nach seinem eigentlichen Feierabend. Er ist nicht allein: Genau das passiert bei uns jeden Tag, 40-mal. Heute zeige ich euch, wie wir das beenden."',
          bad: '„Herzlich willkommen zu meiner Präsentation über die Optimierung der Dateneingabeprozesse. Agenda: Erstens Ist-Analyse, zweitens Soll-Konzept, drittens Umsetzungsplanung, viertens nächste Schritte."',
          note: 'Die zweite Version hat alle drei Zutaten: einen Helden mit Namen, einen Konflikt, den jeder im Raum kennt, und eine Auflösung, die als Versprechen offenbleibt. Die Zahl kommt erst danach und wirkt, weil das Publikum Herrn Kaiser schon vor Augen hat.',
        },
        {
          kind: 'example',
          title: 'Einstieg in eine Demo beim Kunden',
          bad: '„Ich zeige Ihnen heute die neue Lösung. Wir beginnen mit dem Dashboard, dann kommen die Stammdaten, dann der Freigabeprozess und zum Schluss das Reporting."',
          good: '„Im Workshop hat uns Frau Lindner aus Ihrem Einkauf erzählt, wie eine Freigabe heute läuft: Bestellung ausdrucken, dem Chef ins Fach legen – und wenn der auf Dienstreise ist, eine Woche warten. Genau diese Bestellung spielen wir jetzt einmal durch."',
          note: 'Statt einer Featureliste bekommt die Demo eine Heldin aus dem eigenen Haus und ein Problem, das alle im Raum kennen. Jeder Klick beantwortet jetzt die Frage, ob Frau Lindner diesmal schneller ist. Frag vorher, ob du ihren Namen nennen darfst; sonst reicht „eine Kollegin aus dem Einkauf".',
        },
        {
          kind: 'text',
          heading: 'Wann Storytelling passt – und wann nicht',
          body: 'Storytelling ist ein Werkzeug, kein Allheilmittel. Es passt immer dann, wenn du überzeugen, motivieren oder Veränderung anstoßen willst: im Pitch, im Kickoff, bei der Vision für ein Projekt, beim Einstieg in eine Präsentation. Es passt nicht, wenn dein Publikum eine schnelle Entscheidung auf Faktenbasis erwartet: Im Statusmeeting will die Geschäftsführung die Ampelfarbe und die drei kritischen Punkte – keine Heldenreise.\n\nDie Faustregel: Geschichten öffnen Türen, Fakten schließen den Deal. Die beste Business-Kommunikation kombiniert beides – die Geschichte schafft Relevanz und Emotion, die Zahlen liefern die Absicherung für den Verstand.',
        },
        {
          kind: 'flow',
          title: 'Erst die Tür öffnen, dann absichern',
          steps: [
            {
              label: 'Geschichte',
              text: 'Ein echter Fall schafft Relevanz und Emotion.',
            },
            {
              label: 'Zahlen',
              text: 'Sie sichern ab, was die Geschichte gezeigt hat.',
            },
            {
              label: 'Anliegen',
              text: 'Jetzt kommst du zur Sache: deine Bitte oder dein Vorschlag.',
            },
          ],
          caption:
            'Im Statusmeeting dreht sich die Reihenfolge um: erst die Fakten, die Geschichte höchstens als ein Satz zur Begründung.',
        },
        {
          kind: 'example',
          title: 'Status im Jour fixe: Ampel statt Heldenreise',
          bad: '„Da muss ich ein bisschen ausholen. Als wir im Frühjahr mit der Schnittstelle zum Lager angefangen haben, ahnte noch niemand, was da auf uns zukommt …"',
          good: '„Ampel gelb. Die Schnittstelle zum Lager hängt eine Woche, weil die Testdaten fehlen. Ich brauche bis Mittwoch einen Ansprechpartner aus der Lagerlogistik. Alles andere liegt im Plan."',
          note: 'Im Jour fixe will die Projektleitung den Stand und ihre Aufgabe, nicht die Vorgeschichte. Wenn eine Geschichte hilft, dann als ein Satz zur Begründung – nach der Ampel, nicht davor.',
        },
        {
          kind: 'example',
          title: 'E-Mail an den Geschäftsführer des Kunden: Budget für die zweite Ausbaustufe',
          bad: '„Sehr geehrter Herr Brandt, anbei die Auswertung zur Serviceplattform. Die Durchlaufzeit pro Auftrag ist um 30 % gesunken, die Fehlerquote um 12 %. Wir empfehlen die Freigabe der zweiten Ausbaustufe."',
          good: '„Sehr geehrter Herr Brandt, letzte Woche konnte ein Disponent aus Ihrem Kundendienst einem Anrufer nicht sagen, wann der Techniker kommt – der Auftrag lag auf Papier im Servicewagen. Das passiert mehrmals pro Woche. Die zweite Ausbaustufe bringt diese Aufträge aufs Tablet; im ersten Bereich hat das die Durchlaufzeit um 30 % gesenkt. Ich bitte um Ihre Freigabe bis zum 15. Die Auswertung hängt an."',
          note: 'Die erste Mail ist korrekt und wird trotzdem vertagt, weil die Zahlen kein Bild erzeugen. Die zweite beginnt mit einem Fall aus dem eigenen Haus, belegt ihn mit einer Zahl und endet mit einer klaren Bitte. Geschichte und Fakten arbeiten zusammen.',
        },
        {
          kind: 'text',
          heading: 'Typische Fehler beim Erzählen',
          body: 'Die meisten Business-Geschichten scheitern nicht am fehlenden Talent, sondern an wenigen Gewohnheiten. Du erkennst sie, wenn du deine letzte Präsentation im Kopf durchgehst:',
        },
        {
          kind: 'table',
          headers: ['Gewohnheit', 'Daran erkennst du sie', 'Gegenmittel'],
          rows: [
            [
              'Das Produkt als Held',
              'Dein erster Satz handelt von der Software, der Firma oder einem Feature.',
              'Mit dem Menschen beginnen, dem die Lösung hilft.',
            ],
            [
              'Geschichte ohne Konflikt',
              'Alles lief glatt, niemand musste etwas riskieren oder entscheiden.',
              'Den Moment suchen, in dem es hätte schiefgehen können, und dort einsteigen.',
            ],
            [
              'Erfundener Max Mustermann',
              'Auf Nachfrage könntest du nicht sagen, wer das war und wann es passiert ist.',
              'Echte Fälle erzählen, bei Bedarf ohne Namen: „eine Disponentin bei einem Kunden".',
            ],
            [
              'Geschichte ohne Rückweg',
              'Nach zwei Minuten weiß noch niemand, worauf du hinauswillst.',
              'Drei bis fünf Sätze, dann die Brücke: „Sie ist kein Einzelfall."',
            ],
            [
              'Geschichte am falschen Ort',
              'Dein Publikum wartet auf einen Status oder eine Entscheidung und schaut auf die Uhr.',
              'Erst die Fakten, die Geschichte höchstens als ein Satz zur Begründung.',
            ],
          ],
        },
        {
          kind: 'text',
          heading: 'Eine Geschichte in fünf Schritten bauen',
          body: 'So kommst du vom Thema zur Geschichte, auch kurz vor dem Termin:\n\n1. Die Botschaft festlegen: Was sollen die Zuhörer danach denken oder tun?\n2. Einen echten Fall suchen: Wer hat das Problem zuletzt selbst erlebt? Ein Key-User, eine Disponentin, ein Kollege aus dem Fachbereich.\n3. Den Moment finden, in dem etwas auf dem Spiel stand: ein Kunde am Telefon, ein Termin, der platzt, eine Nachtschicht.\n4. In drei bis fünf Sätzen erzählen: Person, Konflikt, Auflösung oder offene Frage.\n5. Die Brücke zu den Fakten schlagen („Das ist kein Einzelfall: …") und dann zur Sache kommen.',
        },
        {
          kind: 'phrases',
          title: 'Sätze zum Mitnehmen',
          items: [
            {
              situation: 'Du steigst mit einem echten Fall in eine Präsentation ein',
              phrase: 'Letzte Woche ist etwas passiert, das unser Thema gut zeigt.',
            },
            {
              situation: 'Du leitest von der Geschichte zu den Zahlen über',
              phrase: 'Und das ist kein Einzelfall. Die Zahlen dazu: …',
            },
            {
              situation: 'Du greifst in der Demo eine Schilderung aus dem Workshop auf',
              phrase:
                'Im Workshop haben Sie uns erzählt, wie das heute läuft. Genau diesen Fall spielen wir jetzt durch.',
            },
            {
              situation: 'Du willst die Schilderung eines Key-Users in der Präsentation verwenden',
              phrase:
                'Darf ich im Lenkungsausschuss erzählen, was Sie mir im Workshop geschildert haben?',
            },
            {
              situation: 'Du erzählst einen Fall von einem anderen Kunden',
              phrase:
                'Bei einem Kunden aus dem Großhandel – den Namen lasse ich weg – lief das so: …',
            },
            {
              situation: 'Im Statusmeeting brauchst du eine Begründung in einem Satz',
              phrase: 'Ein Beispiel, warum das drängt: …',
            },
            {
              situation: 'Du merkst, dass deine Geschichte zu lang wird',
              phrase: 'Kurz gesagt: …',
            },
          ],
        },
        {
          kind: 'keypoints',
          title: 'Das Wichtigste in Kürze',
          points: [
            'Geschichten lassen das Publikum mitdenken und mitfühlen – deshalb bleiben sie besser hängen als eine Liste von Fakten. Feste Faktoren wie „22-mal besser" haben keine belastbare Quelle.',
            'Jede Geschichte braucht drei Elemente: Held, Konflikt, Auflösung – ohne Konflikt keine Spannung.',
            'Der Held ist eine Person (Kunde, Kollege, Team), nicht dein Produkt oder deine Firma.',
            'Storytelling passt zum Überzeugen und Motivieren – nicht ins Statusmeeting, wo schnelle Faktenentscheidungen gefragt sind.',
            'Die stärkste Wirkung entsteht aus der Kombination: Geschichte für das Herz, Zahlen für den Verstand.',
            'Echte Fälle statt erfundener Figuren: drei bis fünf Sätze, dann die Brücke zu den Fakten.',
          ],
        },
      ],
      exercises: [
        {
          kind: 'quiz',
          id: 'story-why-q1',
          question: 'Warum bleiben Geschichten besser im Gedächtnis als reine Fakten?',
          options: [
            {
              text: 'Geschichten aktivieren zusätzlich zu den Sprachzentren auch die Gehirnareale für Emotionen und eigenes Erleben – die Zuhörer erleben mit.',
              correct: true,
              explanation:
                'Richtig. Bei Geschichten läuft im Kopf des Publikums ein eigener Film ab – diese Verknüpfung von Information mit Emotion und Vorstellung macht Inhalte deutlich merkfähiger.',
            },
            {
              text: 'Geschichten sind immer kürzer als Faktenpräsentationen und überfordern deshalb das Gehirn nicht.',
              correct: false,
              explanation:
                'Geschichten sind oft sogar länger als die nackte Faktenaussage. Ihre Wirkung kommt nicht von der Kürze, sondern von der emotionalen Aktivierung.',
            },
            {
              text: 'Geschichten enthalten keine Zahlen, und Zahlen kann sich niemand merken.',
              correct: false,
              explanation:
                'Gute Business-Geschichten enthalten durchaus Zahlen – entscheidend ist, dass die Zahl in einen erlebbaren Kontext eingebettet wird, statt isoliert zu stehen.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'story-why-q2',
          question: 'Welche drei Elemente machen aus einer Anekdote eine wirksame Geschichte?',
          options: [
            {
              text: 'Held, Konflikt, Auflösung',
              correct: true,
              explanation:
                'Genau. Eine konkrete Person, ein Hindernis, bei dem etwas auf dem Spiel steht, und eine Auflösung, die zeigt, was sich verändert hat – das ist der Kern jeder Geschichte.',
            },
            {
              text: 'Einleitung, Hauptteil, Schluss',
              correct: false,
              explanation:
                'Das ist die formale Gliederung jedes Textes – sie erzeugt aber keine Spannung. Ein Statusbericht hat auch Einleitung, Hauptteil und Schluss und ist trotzdem keine Geschichte.',
            },
            {
              text: 'Produkt, Features, Preis',
              correct: false,
              explanation:
                'Das ist eine Produktpräsentation, keine Geschichte. Im Storytelling ist der Held übrigens fast nie das Produkt, sondern der Mensch, dem es hilft.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'story-why-q3',
          question: 'In welcher Situation ist Storytelling das falsche Werkzeug?',
          options: [
            {
              text: 'Im Statusmeeting, in dem die Geschäftsführung schnelle Entscheidungen auf Faktenbasis erwartet – dort zählen Ampelfarbe und kritische Punkte.',
              correct: true,
              explanation:
                'Richtig. Storytelling passt zum Überzeugen, Motivieren und Verändern – nicht dorthin, wo ein ergebnisorientiertes Publikum kompakte Fakten für eine schnelle Entscheidung braucht. Die Faustregel: Geschichten öffnen Türen, Fakten schließen den Deal.',
            },
            {
              text: 'Im Pitch vor potenziellen Kunden – dort wirken nur harte Zahlen.',
              correct: false,
              explanation:
                'Gerade der Pitch ist ein Heimspiel für Storytelling: Die Geschichte schafft Relevanz und Emotion, bevor die Zahlen den Verstand absichern. Die stärkste Wirkung entsteht aus der Kombination von beidem.',
            },
            {
              text: 'Beim Projekt-Kickoff – zu Beginn eines Projekts gibt es noch nichts zu erzählen.',
              correct: false,
              explanation:
                'Im Gegenteil: Der Kickoff lebt von der Geschichte – dem Zukunftsbild, dem Warum des Projekts, dem Problem, das gelöst werden soll. Genau hier soll ein Team motiviert und auf ein Ziel eingeschworen werden.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'story-why-q4',
          question:
            '„Wir haben die Software eingeführt und alles lief gut." Warum ist das keine Geschichte?',
          options: [
            {
              text: 'Es fehlt der Konflikt – ohne ein Hindernis, bei dem etwas auf dem Spiel steht, entsteht keine Spannung, sondern ein Statusbericht.',
              correct: true,
              explanation:
                'Genau. Erst der Moment, in dem etwas schiefgehen kann („Drei Wochen vor Go-live fiel der Datenimport aus …"), erzeugt die Spannung, die das Publikum mitfiebern lässt. Reibungslose Abläufe informieren – sie bewegen nicht.',
            },
            {
              text: 'Der Satz ist zu kurz – eine Geschichte braucht mindestens fünf Minuten Erzählzeit.',
              correct: false,
              explanation:
                'Länge ist kein Kriterium: Eine wirksame Business-Geschichte kann in drei Sätzen erzählt sein. Was fehlt, ist kein Umfang, sondern der Konflikt – das Element, das aus Information Spannung macht.',
            },
            {
              text: 'Es fehlt die Jahreszahl – ohne genaue Zeitangabe kann das Publikum die Aussage nicht einordnen.',
              correct: false,
              explanation:
                'Zeitangaben können eine Geschichte konkreter machen, sind aber nicht ihr Kern. Entscheidend sind Held, Konflikt und Auflösung – und hier fehlt vor allem der Konflikt.',
            },
          ],
        },
        {
          kind: 'scenario',
          id: 'story-why-s1',
          situation:
            'Du präsentierst der Geschäftsführung dein Konzept für ein neues Onboarding-Programm. Du hast 15 Minuten. Deine Daten zeigen: 30 % der neuen Mitarbeitenden kündigen im ersten Jahr, eine Nachbesetzung kostet rund 25.000 Euro. Wie steigst du ein?',
          choices: [
            {
              text: 'Mit einer kurzen, echten Geschichte: „Lisa M. war unsere Wunschkandidatin – nach fünf Monaten war sie weg. In ihrem Austrittsgespräch sagte sie einen Satz, der mich nicht losgelassen hat …" Danach die Zahlen als Beleg, dass Lisa kein Einzelfall ist.',
              quality: 'best',
              feedback:
                'Sehr gut: Die Geschichte macht das abstrakte Problem konkret und emotional greifbar, die Zahlen liefern direkt danach die rationale Absicherung. Genau diese Kombination überzeugt Entscheider – Herz zuerst, Verstand direkt hinterher.',
            },
            {
              text: 'Direkt mit den Zahlen: „30 % Frühfluktuation, 25.000 Euro pro Nachbesetzung – das kostet uns jährlich rund 375.000 Euro. Mein Konzept senkt das."',
              quality: 'ok',
              feedback:
                'Solide und für ein zahlenorientiertes Publikum durchaus passend – die Botschaft kommt an. Aber du verschenkst Wirkung: Ohne ein konkretes Gesicht bleibt das Problem abstrakt und konkurriert mit allen anderen Kostenpositionen auf der Agenda. Eine kurze Geschichte davor hätte die Dringlichkeit fühlbar gemacht.',
            },
            {
              text: 'Mit einer ausführlichen, fiktiven Rahmenhandlung über einen erfundenen Mitarbeiter „Max Mustermann", die sich durch alle 15 Minuten zieht, inklusive ausgedachter Dialoge.',
              quality: 'bad',
              feedback:
                'Riskant: Erfundene Geschichten wirken vor erfahrenen Entscheidern schnell konstruiert – und wenn jemand nachfragt („Wer ist das?"), verlierst du Glaubwürdigkeit. Zudem frisst eine 15-minütige Dauererzählung die Zeit für dein eigentliches Konzept. Im Business gilt: echte, kurze Geschichten, dann zur Sache.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'story-why-f1',
          task: 'Verwandle diese Faktenaussage in einen kurzen Story-Einstieg (3-5 Sätze) mit Held, Konflikt und offener Spannung: „Unser Ticketsystem hat lange Antwortzeiten, durchschnittlich 4 Tage pro Kundenanfrage."',
          placeholder: 'Dein Story-Einstieg mit Held, Konflikt und Spannung …',
          sampleSolution:
            '„Vergangenen Dienstag schrieb uns Frau Steiner, Einkaufsleiterin bei unserem drittgrößten Kunden: Ihre Produktionslinie stand, sie brauchte dringend eine Ersatzteilnummer. Unsere Antwort kam – vier Tage später. Da lief die Linie längst wieder, dank eines Wettbewerbers, der innerhalb von zwei Stunden geantwortet hatte. Frau Steiner ist kein Einzelfall: Vier Tage Antwortzeit sind bei uns der Durchschnitt. Heute möchte ich euch zeigen, wie wir aus vier Tagen vier Stunden machen."',
          checklist: [
            'Ich habe einen konkreten Helden benannt (eine Person, kein Produkt und keine Abteilung).',
            'Ich habe einen echten Konflikt eingebaut, bei dem etwas auf dem Spiel steht.',
            'Ich habe die Zahl (4 Tage) in die Geschichte eingebettet statt sie isoliert zu nennen.',
            'Ich habe Spannung aufgebaut, die zum Weiterhören einlädt.',
            'Ich habe mich kurz gefasst (3-5 Sätze) und komme danach zur Sache.',
          ],
        },
        {
          kind: 'scenario',
          id: 'story-why-s2',
          situation:
            'Sprint-Review beim Kunden. Die neue Urlaubsplanung ist fertig, im Raum sitzen der Bereichsleiter und mehrere Teamleiter, die bisher mit Excel-Listen planen. Der Bereichsleiter wirkt skeptisch: „Wir hatten schon drei Tools für so etwas." Wie stellst du die Lösung vor?',
          choices: [
            {
              text: 'Du erzählst kurz, wie Key-User Herr Albers im Test zwei Urlaube im selben Team freigeben wollte und sofort gewarnt wurde – dann zeigst du genau diesen Fall.',
              quality: 'best',
              feedback:
                'Der Bereichsleiter zweifelt, ob das Tool im Alltag hilft. Eine kurze Geschichte aus dem eigenen Haus mit einem Konflikt, den jeder Teamleiter kennt, beantwortet genau das – und die Live-Demo liefert den Beweis gleich hinterher.',
            },
            {
              text: 'Du gehst die neuen Funktionen der Reihe nach durch: Kalender, Antrag, Freigabe und Auswertung, und beantwortest am Ende die offenen Fragen der Teamleiter.',
              quality: 'ok',
              feedback:
                'Vollständig und sauber, aber es ist die Präsentation, die er schon dreimal gesehen hat. Funktionen ohne Fall beantworten seine eigentliche Frage nicht: Was ist diesmal anders? Ein echter Fall aus dem Test hätte das gezeigt.',
            },
            {
              text: 'Du erzählst ausführlich, wie schwierig die Umsetzung war: welche Hürden das Team hatte, wie lange die Abstimmung dauerte und wie stolz ihr heute darauf seid.',
              quality: 'bad',
              feedback:
                'Hier ist das Projektteam der Held, und das interessiert den Kunden wenig. Er will wissen, was sich für seine Teamleiter ändert, nicht wie schwer ihr es hattet. So bestätigst du eher seine Skepsis.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'story-why-f2',
          task: 'Transfer auf deinen Alltag: Denk an einen Termin in den nächsten zwei Wochen, in dem du jemanden überzeugen willst – einen Lenkungsausschuss, eine Demo, einen Angebotstermin oder ein Gespräch mit deiner Projektleitung. Suche einen echten Fall aus deiner Arbeit, der dein Anliegen zeigt, und schreibe einen Einstieg mit Held, Konflikt und Brücke zu deinen Fakten (drei bis fünf Sätze).',
          placeholder:
            'Termin und Zuhörer: …\nMeine Botschaft: …\nHeld: …\nKonflikt: …\nMein Einstieg: „…"',
          sampleSolution:
            'Für deinen eigenen Termin gibt es keine einzig richtige Lösung. So kann ein vollständiges Beispiel aussehen:\n\nTermin und Zuhörer: Jour fixe mit der Projektleiterin des Kunden, Thema: ein fester Testtag vor jedem Release.\nMeine Botschaft: Ein Testtag kostet weniger als ein fehlerhaftes Release.\nHeld: Frau Kraus, Key-Userin in der Buchhaltung.\nKonflikt: Nach dem letzten Release hat sie einen Vormittag lang falsch gebuchte Rechnungen von Hand korrigiert, mitten im Monatsabschluss.\nMein Einstieg: „Am Dienstag nach dem letzten Release saß Frau Kraus bis mittags an falsch gebuchten Rechnungen – mitten im Monatsabschluss. Der Fehler wäre an einem Testtag aufgefallen. Sie ist kein Einzelfall: Nach jedem der letzten drei Releases hatten wir so einen Nachlauf. Deshalb schlage ich vor, vor jedem Release einen festen Testtag mit den Key-Usern einzuplanen."',
          checklist: [
            'Ich habe einen echten Fall gewählt, keinen erfundenen.',
            'Mein Held ist ein Mensch, nicht das Produkt oder das Projekt.',
            'Der Konflikt zeigt, was auf dem Spiel stand.',
            'Nach der Geschichte schlage ich die Brücke zu den Fakten und komme zur Sache.',
            'Der Einstieg passt in drei bis fünf Sätze.',
          ],
        },
      ],
    },
    {
      id: 'story-patterns',
      title: 'Story-Muster für den Business-Alltag',
      theory: [
        {
          kind: 'text',
          heading: 'Fünf Minuten Chronik im Qualifizierungsgespräch',
          body: 'Qualifizierungsgespräch für ein neues Kundenprojekt. Der Architekt des Kunden fragt: „Haben Sie schon einmal eine gewachsene Altanwendung abgelöst?" Du hast, und zwar erfolgreich. Also erzählst du: wie das Projekt startete, welche Teams beteiligt waren, welche Technologien ihr bewertet habt, wie die Sprints liefen. Nach fünf Minuten schaut der Architekt auf die Uhr und fragt: „Und was war jetzt Ihre Rolle dabei?"\n\nDer Inhalt war stark, die Form nicht. Du hast eine Chronik erzählt: alles, was passiert ist, in der Reihenfolge, in der es passiert ist. Die Schwierigkeit, deine Entscheidung und das Ergebnis gingen darin unter. Story-Muster lösen genau das. Sie geben eine Reihenfolge vor, die auf die Pointe zuläuft, und du füllst sie nur noch mit deinem Inhalt.',
        },
        {
          kind: 'text',
          heading: 'Muster statt leerer Folie',
          body: 'Du musst Geschichten nicht jedes Mal neu erfinden. Seit Jahrtausenden folgen wirksame Geschichten denselben Mustern – und die lassen sich direkt auf Pitch, Präsentation und Meeting übertragen. Wer drei, vier Muster beherrscht, findet für fast jede Business-Situation die passende Struktur.\n\nDer Vorteil von Mustern: Sie geben dir unter Druck Halt. Statt vor dem leeren Folienmaster zu grübeln, wählst du das Muster, das zu deinem Ziel passt, und füllst es mit deinem Inhalt.',
        },
        {
          kind: 'text',
          heading: 'Die Heldenreise – kompakt fürs Business',
          body: 'Die Heldenreise nach Joseph Campbell ist das Urmuster vieler Geschichten: Ein Held verlässt seine gewohnte Welt, besteht Prüfungen, trifft einen Mentor, überwindet die entscheidende Krise und kehrt verwandelt zurück. Campbell gliedert sie in 17 Stationen, die bekannte Fassung für Drehbuchautoren von Christopher Vogler in zwölf. Viele Hollywood-Filme folgen diesem Bogen.\n\nFürs Business reicht die Kompaktversion in vier Schritten: gewohnte Welt („So arbeiten wir heute"), Ruf und Hindernis („Dann kam die neue Anforderung – und unser Prozess brach zusammen"), Kampf und Wendepunkt („Drei Anläufe scheiterten, beim vierten entdeckten wir …"), Rückkehr mit Gewinn („Heute schaffen wir das Doppelte in der halben Zeit"). Wichtig: Im Business ist der Held dein Kunde oder dein Team – du selbst bist höchstens der Mentor, der dem Helden hilft.',
        },
        {
          kind: 'flow',
          title: 'Die Heldenreise kompakt',
          steps: [
            { label: 'Gewohnte Welt', text: 'So arbeiten wir heute.' },
            { label: 'Hindernis', text: 'Etwas Neues bringt den Alltag ins Wanken.' },
            { label: 'Wendepunkt', text: 'Nach Rückschlägen findet der Held den Weg.' },
            { label: 'Rückkehr mit Gewinn', text: 'Was jetzt besser ist als vorher.' },
          ],
          caption:
            'Der Held ist dein Kunde oder dein Team, du bist der Mentor. Grundmuster nach Joseph Campbell, „The Hero with a Thousand Faces" (1949).',
        },
        {
          kind: 'example',
          title: 'Rückblick nach dem Go-live im Lenkungsausschuss (Heldenreise)',
          bad: '„Drei Wochen vor dem Go-live war die Datenmigration ein einziges Chaos. Ich habe dann übers Wochenende die komplette Migrationslogik neu geschrieben und das Projekt damit gerettet."',
          good: '„Drei Wochen vor dem Go-live zeigte der Probelauf: Ein Viertel der Altdaten passte nicht ins neue Modell. Ihre Key-User aus der Buchhaltung haben daraufhin jeden Abend Stichproben geprüft und Regeln für die Bereinigung festgelegt. Wir haben die Regeln am nächsten Morgen in die Migration eingebaut. Am Go-live-Tag liefen alle Daten sauber durch."',
          note: 'In der ersten Version ist der Berater der Held, und der Lenkungsausschuss hört Eigenlob. In der zweiten sind die Key-User die Helden und das Projektteam der Mentor, der ihnen das Werkzeug gibt. Der Kunde erkennt seine eigenen Leute wieder, und deine Leistung bleibt trotzdem sichtbar.',
        },
        {
          kind: 'text',
          heading: 'Vorher-Nachher, Problem-Lösung-Nutzen und STAR',
          body: 'Das Vorher-Nachher-Muster ist die einfachste Story-Struktur: Zeichne die Welt vor der Veränderung (konkret, mit fühlbaren Schmerzpunkten), dann die Welt danach – und lass den Kontrast wirken. Es eignet sich perfekt für Referenzen und Erfolgsberichte.\n\nFür Pitches hat sich Problem-Lösung-Nutzen bewährt: Erst das Problem so schildern, dass das Publikum nickt („Genau das kenne ich!"), dann die Lösung in einem Satz, dann den Nutzen konkret und möglichst beziffert. Der häufigste Fehler: zu schnell zur Lösung springen, bevor das Problem wirklich schmerzt.\n\nFür Beispiele aus eigener Erfahrung – etwa im Bewerbungs- oder Qualifizierungsgespräch oder wenn du Kompetenz belegen willst – nutzt du die STAR-Struktur: Situation (Kontext in ein, zwei Sätzen), Task (deine Aufgabe oder Verantwortung), Action (was DU konkret getan hast), Result (das messbare Ergebnis). Hier stehst ausnahmsweise du im Mittelpunkt, denn gefragt ist dein Beitrag. STAR zwingt dich zum Punkt und verhindert, dass Beispiele im Ungefähren versanden.',
        },
        {
          kind: 'flow',
          title: 'STAR: ein eigenes Beispiel in vier Schritten',
          steps: [
            {
              marker: 'S',
              label: 'Situation',
              text: 'Der Kontext in ein, zwei Sätzen.',
            },
            {
              marker: 'T',
              label: 'Task',
              text: 'Deine Aufgabe oder Verantwortung.',
            },
            {
              marker: 'A',
              label: 'Action',
              text: 'Was du selbst konkret getan hast.',
            },
            {
              marker: 'R',
              label: 'Result',
              text: 'Das messbare Ergebnis.',
            },
          ],
          caption:
            'Das Gewicht liegt auf Action und Result. Dort steht „ich" und am Ende eine Zahl oder eine sichtbare Veränderung.',
        },
        {
          kind: 'table',
          headers: ['Muster', 'Struktur', 'Typischer Einsatz'],
          rows: [
            [
              'Heldenreise kompakt',
              'Gewohnte Welt → Hindernis → Wendepunkt → Rückkehr mit Gewinn',
              'Veränderungsprojekte, Keynotes, Teamgeschichten',
            ],
            [
              'Vorher-Nachher',
              'Welt vorher (Schmerz) → Welt nachher (Gewinn)',
              'Referenzen, Erfolgsberichte, Produktdemos',
            ],
            [
              'Problem-Lösung-Nutzen',
              'Problem spürbar machen → Lösung → bezifferter Nutzen',
              'Pitches, Entscheidungsvorlagen, Vertrieb',
            ],
            [
              'STAR',
              'Situation → Task → Action → Result',
              'Eigene Beispiele, Bewerbungsgespräche, Kompetenznachweise',
            ],
          ],
        },
        {
          kind: 'example',
          title: 'Referenz im Pre-Sales-Termin (Vorher-Nachher)',
          bad: '„Wir haben für einen Maschinenbauer eine Mendix-App für den Außendienst gebaut. Die App hat viele Funktionen, ist sehr benutzerfreundlich und kam beim Kunden sehr gut an."',
          good: '„Bei einem Maschinenbauer haben die Servicetechniker ihre Prüfberichte abends im Hotel auf Papier geschrieben. Die Disposition hat sie Tage später abgetippt, der Kunde bekam seinen Bericht nach gut einer Woche. Heute füllt der Techniker den Bericht beim Kunden auf dem Tablet aus, der Kunde unterschreibt dort und hat ihn am selben Tag im Postfach."',
          note: 'Die erste Version behauptet, die zweite zeigt. Das Vorher ist so konkret, dass dein Gegenüber den eigenen Ablauf darin wiedererkennt, und der Kontrast erzählt den Wert von selbst. Ein Kundenname ist nicht nötig: Die Branche reicht, und du bleibst vertraulich.',
        },
        {
          kind: 'example',
          title: 'Vorschlag per E-Mail an die Projektleiterin (Problem-Lösung-Nutzen)',
          bad: '„Hallo Petra, ich würde gern automatisierte Tests für unsere App einführen. Die Einrichtung dauert etwa fünf Tage. Was meinst du?"',
          good: '„Hallo Petra, in den letzten drei Releases haben wir jedes Mal am Tag vor dem Go-live einen Fehler in der Rechnungsfreigabe gefunden. Das hieß jedes Mal Nachtschicht und einmal einen verschobenen Termin beim Kunden. Mein Vorschlag: automatisierte Tests für die zehn wichtigsten Abläufe, Aufwand etwa fünf Tage. Danach finden wir solche Fehler am selben Tag statt am Ende. Hast du Donnerstag zehn Minuten dafür?"',
          note: 'Die erste Mail springt direkt zur Lösung, und Petra muss selbst überlegen, warum sie fünf Tage freigeben soll. Die zweite beginnt mit einem Problem, das Petra selbst erlebt hat, und nennt den Nutzen. So wird aus einem Technikwunsch eine Entscheidung, die sich lohnt.',
        },
        {
          kind: 'example',
          title: 'Eigenes Beispiel im Gespräch mit der Bereichsleitung (STAR)',
          good: '„Situation: Letztes Jahr verloren wir zwei Großkunden kurz hintereinander. Task: Ich sollte die Ursachen analysieren und Gegenmaßnahmen vorschlagen. Action: Ich habe mit beiden Kunden Exit-Gespräche geführt, die Reklamationshistorie ausgewertet und einen Frühwarn-Report aufgesetzt. Result: Seitdem haben wir drei gefährdete Kunden rechtzeitig erkannt und gehalten – zusammen rund 400.000 Euro Jahresumsatz."',
          bad: '„Ich habe da mal so ein Kundenprojekt gemacht, das lief eigentlich ganz gut. Wir haben einiges analysiert und verschiedene Sachen umgesetzt, und danach war die Situation deutlich besser."',
          note: 'Die zweite Version folgt STAR Schritt für Schritt: Kontext, eigener Auftrag, eigene Handlungen, beziffertes Ergebnis. Die erste bleibt so ungefähr, dass die Bereichsleitung weder deinen Beitrag noch das Ergebnis einschätzen kann. Im Gespräch sagst du die Buchstaben natürlich nicht mit; die Reihenfolge genügt.',
        },
        {
          kind: 'text',
          heading: 'Woran Business-Geschichten scheitern',
          body: 'Die Muster sind einfach. Schief geht es meist an denselben Stellen, und du erkennst sie oft schon an deinem ersten oder letzten Satz:',
        },
        {
          kind: 'table',
          headers: ['Gewohnheit', 'Daran erkennst du sie', 'Gegenmittel'],
          rows: [
            [
              'Chronik statt Geschichte',
              'Dein erster Satz nennt ein Startdatum oder beginnt mit „Also, angefangen hat das …".',
              'Beim Hindernis einsteigen. Die Vorgeschichte bekommt höchstens einen Satz.',
            ],
            [
              'Du oder dein Produkt als Held',
              'In der Referenzgeschichte kommt der Kunde nur als Auftraggeber vor, die Hauptrolle spielt die Software.',
              'Den Kunden oder sein Team zum Helden machen, dich selbst zum Mentor.',
            ],
            [
              '„Wir" in der STAR-Geschichte',
              'Dein Gegenüber fragt nach: „Und was haben Sie selbst gemacht?"',
              'Bei der Action „ich" sagen. Das Team würdigst du in einem eigenen Satz.',
            ],
            [
              'Lösung zu früh',
              'Im zweiten Satz zeigst du schon die Lösung, und noch niemand hat genickt.',
              'So lange beim Problem bleiben, bis jemand es wiedererkennt.',
            ],
            [
              'Ende ohne Ergebnis',
              'Die Geschichte endet mit „… und dann lief es ganz gut".',
              'Mit einer Zahl oder einer sichtbaren Veränderung enden.',
            ],
          ],
        },
        {
          kind: 'text',
          heading: 'In fünf Schritten zur Geschichte',
          body: 'Wenn du eine Geschichte brauchst, im Meeting oder zehn Minuten vorher:\n\n1. Ziel klären: überzeugen (Problem-Lösung-Nutzen), Kompetenz belegen (STAR), Wert zeigen (Vorher-Nachher) oder ein Team mitnehmen (Heldenreise).\n2. Den Helden festlegen: im Pitch und in der Referenz der Kunde, bei STAR du selbst.\n3. Beim Hindernis einsteigen, nicht beim Projektstart.\n4. Pro Musterschritt ein bis zwei Sätze, nicht mehr.\n5. Mit einer Zahl oder einer sichtbaren Veränderung enden und den Bogen zum Zuhörer schlagen.',
        },
        {
          kind: 'phrases',
          title: 'Sätze zum Mitnehmen',
          items: [
            {
              situation: 'Du steigst im Pre-Sales-Termin in eine Referenzgeschichte ein',
              phrase: 'Bei einem Kunden aus Ihrer Branche sah das vor einem Jahr so aus: …',
            },
            {
              situation: 'Im Pitch leitest du vom Problem zur Lösung über',
              phrase: 'Wenn Sie das kennen: Genau an diesem Punkt setzen wir an.',
            },
            {
              situation: 'Im Qualifizierungsgespräch kommt die Frage nach deinem Beitrag',
              phrase: 'Meine Aufgabe dabei war … Konkret habe ich …',
            },
            {
              situation: 'Du willst das Team würdigen, ohne deinen Beitrag zu verstecken',
              phrase: 'Das war Teamarbeit. Mein Teil davon war …',
            },
            {
              situation: 'Du merkst, dass du in eine Chronik abrutschst',
              phrase: 'Ich springe direkt zum entscheidenden Punkt: …',
            },
            {
              situation: 'Du schließt die Geschichte ab',
              phrase: 'Unterm Strich hieß das: …',
            },
            {
              situation: 'Du verbindest die Geschichte mit deinem Gegenüber',
              phrase: 'Ich erzähle das, weil ich bei Ihnen eine ähnliche Lage sehe.',
            },
          ],
        },
        {
          kind: 'keypoints',
          title: 'Das Wichtigste in Kürze',
          points: [
            'Story-Muster sind Schablonen: Muster wählen, mit eigenem Inhalt füllen – das spart Zeit und gibt Struktur.',
            'Heldenreise kompakt: gewohnte Welt, Hindernis, Wendepunkt, Rückkehr mit Gewinn – der Held ist Kunde oder Team, nicht du.',
            'Problem-Lösung-Nutzen: Das Problem muss erst schmerzen, bevor die Lösung kommt.',
            'STAR (Situation, Task, Action, Result) macht eigene Beispiele konkret und belegbar.',
            'Beim Nutzen immer konkret werden: beziffern statt behaupten.',
            'Beim Hindernis einsteigen, nicht beim Projektstart: Eine Chronik ist noch keine Geschichte.',
          ],
        },
      ],
      exercises: [
        {
          kind: 'quiz',
          id: 'story-patterns-q1',
          question: 'Wer ist in einer Business-Heldenreise idealerweise der Held?',
          options: [
            {
              text: 'Der Kunde oder das Team – der Präsentierende selbst ist höchstens der Mentor, der dem Helden hilft.',
              correct: true,
              explanation:
                'Richtig. Das Publikum identifiziert sich mit dem Helden. Machst du dich selbst oder dein Produkt zum Helden, wirkt es wie Eigenlob – als Mentor dagegen bist du der, der den Erfolg möglich macht.',
            },
            {
              text: 'Der Präsentierende selbst – schließlich will er Kompetenz zeigen.',
              correct: false,
              explanation:
                'Verständlicher Impuls, aber kontraproduktiv: Wer sich selbst zum Helden macht, erzeugt Distanz statt Identifikation. Kompetenz zeigst du wirksamer in der Mentorrolle.',
            },
            {
              text: 'Das eigene Produkt, weil es im Mittelpunkt der Präsentation steht.',
              correct: false,
              explanation:
                'Ein Produkt kann kein Held sein – niemand identifiziert sich mit einer Software. Der Held ist der Mensch, dessen Problem das Produkt löst.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'story-patterns-q2',
          question: 'Was ist der häufigste Fehler beim Muster Problem-Lösung-Nutzen?',
          options: [
            {
              text: 'Zu schnell zur Lösung springen, bevor das Problem beim Publikum wirklich angekommen ist und schmerzt.',
              correct: true,
              explanation:
                'Genau. Eine Lösung wirkt nur so stark wie das Problem, das sie löst. Erst wenn das Publikum innerlich nickt („Ja, das kenne ich!"), entfaltet die Lösung ihre Kraft.',
            },
            {
              text: 'Das Problem zu ausführlich beschreiben – man sollte immer mit der Lösung beginnen.',
              correct: false,
              explanation:
                'Das Gegenteil ist das Risiko: Ohne spürbares Problem fehlt der Lösung die Relevanz. Natürlich darf die Problemschilderung nicht ausufern, aber sie kommt zuerst.',
            },
            {
              text: 'Den Nutzen mit Zahlen zu belegen – das wirkt zu technisch.',
              correct: false,
              explanation:
                'Im Gegenteil: Ein bezifferter Nutzen („spart 20 Stunden pro Monat") ist deutlich überzeugender als vage Behauptungen wie „macht uns effizienter".',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'story-patterns-q3',
          question: 'Wofür steht STAR, und wofür eignet sich die Struktur besonders?',
          options: [
            {
              text: 'Situation, Task, Action, Result – sie macht eigene Beispiele konkret und belegbar, etwa im Bewerbungsgespräch oder als Kompetenznachweis.',
              correct: true,
              explanation:
                'Richtig. STAR zwingt zum Punkt: Kontext in zwei Sätzen, die eigene Aufgabe, das konkrete eigene Handeln und ein messbares Ergebnis – so versandet kein Beispiel mehr im Ungefähren.',
            },
            {
              text: 'Strategy, Tactics, Analysis, Review – sie strukturiert Projektabschlussberichte für das Management.',
              correct: false,
              explanation:
                'Diese Auflösung ist erfunden. STAR steht für Situation, Task, Action, Result – und ist keine Berichts-, sondern eine Erzählstruktur für eigene Erfahrungsbeispiele.',
            },
            {
              text: 'Situation, Task, Action, Result – sie ersetzt in Keynotes die Heldenreise, weil sie emotionaler wirkt.',
              correct: false,
              explanation:
                'Die Auflösung stimmt, der Einsatzzweck nicht: STAR ist bewusst nüchtern und belegorientiert – ihre Stärke liegt bei Kompetenznachweisen und Interviews. Für emotionale Keynotes ist die Heldenreise das passendere Muster.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'story-patterns-q4',
          question:
            'Du willst einen Erfolgsbericht über ein Kundenprojekt erzählen – welches Story-Muster passt am natürlichsten?',
          options: [
            {
              text: 'Vorher-Nachher: die Welt vor der Veränderung mit fühlbaren Schmerzpunkten zeichnen, dann die Welt danach – und den Kontrast wirken lassen.',
              correct: true,
              explanation:
                'Genau. Für Referenzen und Erfolgsberichte ist Vorher-Nachher das einfachste und stärkste Muster: Der Kontrast erzählt den Wert der Lösung von selbst, ohne dass du behaupten musst.',
            },
            {
              text: 'Die vollständige Heldenreise mit allen Stationen nach Campbell – alles andere wird dem Projekt nicht gerecht.',
              correct: false,
              explanation:
                'Die volle Heldenreise ist für Hollywood, nicht fürs Meeting – im Business reicht die Kompaktversion, und für einen schlichten Erfolgsbericht ist selbst die oft zu viel Apparat. Vorher-Nachher liefert denselben Kontrast mit einem Bruchteil des Aufwands.',
            },
            {
              text: 'Gar keins – Erfolgsberichte sollten als neutrale Faktenliste erzählt werden, sonst wirken sie wie Werbung.',
              correct: false,
              explanation:
                'Eine Faktenliste verschenkt die Wirkung: Der Wert einer Lösung wird erst im Kontrast erlebbar. Werblich wirkt eine Geschichte nur, wenn sie übertreibt – ehrliches Vorher-Nachher mit echten Zahlen ist glaubwürdig UND merkfähig.',
            },
          ],
        },
        {
          kind: 'scenario',
          id: 'story-patterns-s1',
          situation:
            'Im Jahresgespräch bittet dich deine Führungskraft, deinen wichtigsten Beitrag im letzten Jahr zu schildern – als Grundlage für die Gehaltsrunde. Du hast ein starkes Projekt vorzuweisen: Du hast die Reklamationsquote deutlich gesenkt.',
          choices: [
            {
              text: 'Du erzählst nach STAR: die Ausgangslage mit steigenden Reklamationen, deine Verantwortung, deine konkreten Maßnahmen – und das Ergebnis: „Reklamationsquote von 8 auf 3 Prozent, das entspricht etwa 60.000 Euro weniger Nacharbeitskosten pro Jahr."',
              quality: 'best',
              feedback:
                'Sehr gut: STAR macht deinen Beitrag konkret, nachvollziehbar und belegbar. Besonders das bezifferte Ergebnis gibt deiner Führungskraft genau das Argument an die Hand, das sie in der Gehaltsrunde selbst braucht.',
            },
            {
              text: 'Du zählst chronologisch alles auf, was du im letzten Jahr gemacht hast – vom Tagesgeschäft über Meetings bis zum Reklamationsprojekt, damit nichts unter den Tisch fällt.',
              quality: 'ok',
              feedback:
                'Vollständig, aber wirkungsarm: In der Aufzählung geht dein stärkstes Projekt unter wie eine Perle im Kies. Dein Gegenüber erinnert sich hinterher an nichts Konkretes. Besser: ein, zwei Highlights nach STAR erzählen und das Tagesgeschäft in einem Satz abdecken.',
            },
            {
              text: 'Du bleibst bescheiden: „Das Reklamationsprojekt lief ganz gut, aber das war ja Teamarbeit – ich habe da nur meinen Job gemacht."',
              quality: 'bad',
              feedback:
                'Bescheidenheit ehrt dich, aber hier schadet sie: Deine Führungskraft kann nur honorieren, was sie kennt und greifen kann. Teamleistung anzuerkennen und den eigenen Beitrag klar zu benennen schließt sich nicht aus – STAR hilft dir, genau das sauber zu trennen (Action: was DU getan hast).',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'story-patterns-f1',
          task: 'Baue aus diesen Stichpunkten einen kurzen Pitch nach dem Muster Problem-Lösung-Nutzen (4-6 Sätze): Das Team verliert Zeit, weil Meetingprotokolle fehlen oder unauffindbar sind; dein Vorschlag ist eine einheitliche Protokollvorlage plus zentraler Ablageort; geschätzte Ersparnis: 2 Stunden pro Person pro Woche.',
          placeholder: 'Problem: …\nLösung: …\nNutzen: …',
          sampleSolution:
            '„Kennt ihr das? Nach dem Meeting ist vor der Suche: Was wurde eigentlich beschlossen, wer macht was bis wann? Beschlüsse stehen in irgendwelchen Mails, in drei verschiedenen Notiz-Tools – oder nirgends. Jeder von uns verliert damit Zeit, und manche Aufgabe fällt komplett durchs Raster.\nMein Vorschlag: eine einheitliche Protokollvorlage mit Beschlüssen und Verantwortlichen – und ein einziger, zentraler Ablageort im Teamlaufwerk.\nDer Nutzen: Nach vorsichtiger Schätzung sparen wir damit 2 Stunden pro Person und Woche – im Team sind das über 80 Stunden im Monat. Und kein Beschluss geht mehr verloren."',
          checklist: [
            'Ich habe das Problem so geschildert, dass das Publikum es wiedererkennt und nickt.',
            'Ich habe die Lösung kurz und klar formuliert (ein bis zwei Sätze).',
            'Ich habe den Nutzen konkret beziffert statt nur behauptet.',
            'Ich habe die Reihenfolge eingehalten: erst Problem, dann Lösung, dann Nutzen.',
          ],
        },
        {
          kind: 'scenario',
          id: 'story-patterns-s2',
          situation:
            'Qualifizierungsgespräch beim Kunden. Die Projektleiterin fragt: „Erzählen Sie mir von einer Situation, in der ein Projekt kurz vor dem Ziel zu kippen drohte." Du hast ein passendes Erlebnis: Kurz vor einem Go-live fiel auf, dass die Berechtigungen für den Fachbereich falsch geschnitten waren.',
          choices: [
            {
              text: 'Du erzählst nach STAR: kurz die Lage, deine Rolle beim Rollenkonzept, was du selbst getan hast und das Ergebnis – Go-live zum Termin, kein Berechtigungsticket in Woche eins.',
              quality: 'best',
              feedback:
                'Genau dafür ist STAR gemacht. Die Projektleiterin bekommt in einer Minute, was sie prüfen will: wie du unter Druck vorgehst und was dabei herauskam. Konkrete Handlungen und ein messbares Ergebnis kann sie glauben und gezielt nachfragen.',
            },
            {
              text: 'Du beginnst beim Kickoff, damit die Projektleiterin den Zusammenhang versteht, erzählst die Sprints der Reihe nach und kommst nach einigen Minuten zur Lösung.',
              quality: 'ok',
              feedback:
                'Der Inhalt stimmt, aber du erzählst eine Chronik. Die Projektleiterin wartet Minuten, bis die Krise kommt, und deine eigene Rolle geht im Projektverlauf unter. Steig beim Problem ein; die Vorgeschichte passt in einen Satz.',
            },
            {
              text: 'Du bleibst allgemein: „Solche Situationen kenne ich gut. Da helfen vor allem Ruhe, offene Kommunikation im Team und ein enger Draht zum Fachbereich."',
              quality: 'bad',
              feedback:
                'Allgemeine Tugenden kann jeder aufzählen, deshalb belegen sie nichts. Die Frage zielt auf ein konkretes Erlebnis. Ohne Situation, eigene Handlung und Ergebnis bleibt offen, ob du so etwas wirklich schon erlebt hast.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'story-patterns-f2',
          task: 'Transfer auf deinen Alltag: Wähle einen Anlass aus den nächsten Wochen, bei dem du ein Beispiel aus deiner Arbeit erzählen willst oder musst – ein Qualifizierungsgespräch, einen Pre-Sales-Termin, einen Kickoff oder ein Sprint-Review. Wähle das passende Muster, begründe die Wahl in einem Satz und schreibe die Geschichte in diesem Muster aus (höchstens acht Sätze).',
          placeholder: 'Anlass und Zuhörer: …\nMuster und warum: …\nMeine Geschichte:\n…',
          sampleSolution:
            'Für deinen eigenen Anlass gibt es keine einzig richtige Lösung. So kann ein vollständiges Beispiel aussehen:\n\nAnlass und Zuhörer: Qualifizierungsgespräch für ein Mendix-Projekt, der Architekt des Kunden fragt nach Erfahrung mit der Ablösung von Altanwendungen.\nMuster und warum: STAR, weil er meinen eigenen Beitrag prüfen will.\nMeine Geschichte:\nSituation: Ein Großhändler wollte seine Auftragserfassung aus einer zwanzig Jahre alten Access-Anwendung ablösen, ohne den Betrieb zu unterbrechen.\nTask: Ich war als Entwickler für das Datenmodell und die Migration verantwortlich.\nAction: Ich habe mit zwei Key-Usern die Altdaten gesichtet, Bereinigungsregeln festgelegt und die Migration so gebaut, dass wir sie beliebig oft probeweise laufen lassen konnten. Vor dem Go-live hatten wir fünf vollständige Probeläufe.\nResult: Die Umstellung lief an einem Wochenende, am Montag haben alle 40 Nutzer im neuen System gearbeitet, und nach vier Wochen war die Altanwendung abgeschaltet.',
          checklist: [
            'Ich habe das Muster passend zu meinem Ziel gewählt und kann die Wahl begründen.',
            'Ich steige beim Hindernis oder bei der Situation ein, nicht beim Projektstart.',
            'Die Rollen sind klar: Im Pitch ist der Kunde der Held, bei STAR benenne ich meinen eigenen Beitrag mit „ich".',
            'Die Geschichte endet mit einer Zahl oder einer sichtbaren Veränderung.',
            'Sie passt in höchstens acht Sätze.',
          ],
        },
      ],
    },
    {
      id: 'story-data',
      title: 'Zahlen erzählen',
      theory: [
        {
          kind: 'text',
          heading: 'Acht Kennzahlen im Lenkungsausschuss',
          body: 'Drei Monate nach dem Go-live der neuen Antragsbearbeitung stellst du im Lenkungsausschuss die Ergebnisse vor. Deine Folie zeigt acht Kennzahlen: Bearbeitungszeit, Fehlerquote beim Import, Anzahl Anträge, aktive Nutzer, offene Tickets und mehr. Der kaufmännische Geschäftsführer bleibt an einer Zeile hängen: „Fehlerquote Import 2,3 % – ist das viel?" Die restlichen zwanzig Minuten geht es nur noch um den Import.\n\nDeine eigentliche Nachricht war eine andere: Ein Antrag braucht heute 8 statt 25 Minuten, und der Fachbereich baut zum ersten Mal seinen Rückstand ab. Diese Zahl stand auch auf der Folie, nur als eine von acht und ohne Erklärung, was sie bedeutet. Zahlen sprechen nicht für sich. In dieser Lektion lernst du, die eine Zahl auszuwählen, sie zu übersetzen und einzuordnen, damit dein Publikum die Bedeutung versteht, ohne selbst rechnen zu müssen.',
        },
        {
          kind: 'text',
          heading: 'Zahlen brauchen eine Übersetzung',
          body: '„Unser Rechenzentrum verbraucht 4,2 Gigawattstunden pro Jahr." Die meisten Zuhörer nicken höflich – und haben keinerlei Vorstellung, ob das viel oder wenig ist. Zahlen allein transportieren keine Bedeutung. Erst der Vergleich macht sie erlebbar: „Das entspricht dem Jahresverbrauch von rund 1.000 Einfamilienhäusern."\n\nGenau das ist die Kunst des Zahlen-Erzählens: nicht mehr Zahlen zeigen, sondern wenigen Zahlen Bedeutung geben. Dein Publikum soll nicht rechnen müssen – du hast die Übersetzungsarbeit bereits erledigt. Eine erzählte Zahl entsteht in vier Schritten:',
        },
        {
          kind: 'flow',
          title: 'Von der nackten zur erzählten Zahl',
          steps: [
            { label: 'Auswählen', text: 'Die eine Zahl, die deine Botschaft trägt.' },
            { label: 'Runden', text: '„Knapp 40 %" statt „39,7 %".' },
            { label: 'Übersetzen', text: 'In eine Größe, die dein Publikum kennt.' },
            { label: 'Einordnen', text: 'Gegen Plan, Vorjahr oder Markt – mit der Folge.' },
          ],
          caption:
            'Die Details verschwinden dabei nicht. Sie wandern ins Backup und stehen bei Rückfragen bereit.',
        },
        {
          kind: 'text',
          heading: 'Vergleiche und Analogien statt nackter Zahlen',
          body: 'Große Zahlen ohne Bezugsgröße kann sich kaum jemand vorstellen, einen Vergleich mit Bekanntem dagegen sofort. Gute Übersetzungen docken an Alltagserfahrung an: Flächen in Fußballfeldern, Datenmengen in Spielfilmen, Zeiträume in Arbeitstagen, Geldbeträge in greifbaren Gegenwerten („Das sind zwei Vollzeitstellen").\n\nDrei Regeln für gute Vergleiche: Erstens, der Vergleich muss zur Zielgruppe passen – Controller denken in Personalkosten, Techniker in Serverkapazität, der Fachbereich in Vorgängen pro Tag. Zweitens, der Vergleich muss fair sein: Wer mit manipulativen Vergleichen erwischt wird, verliert dauerhaft Glaubwürdigkeit. Drittens, runde mutig: „knapp 40 %" ist merkfähiger als „39,7 %" – die Detailzahl gehört ins Backup, nicht in die Kernbotschaft.',
        },
        {
          kind: 'table',
          headers: ['Nackte Zahl', 'Erzählte Zahl'],
          rows: [
            [
              '„Wir erhalten 4.800 Support-Tickets pro Monat."',
              '„Alle neun Minuten meldet sich ein Kunde mit einem Problem – rund um die Uhr, auch nachts."',
            ],
            [
              '„Der Serverausfall kostete 180.000 Euro."',
              '„Der Ausfall hat den Gewinn von drei kompletten Verkaufswochen vernichtet."',
            ],
            [
              '„Die Durchlaufzeit sank um 35 %."',
              '„Was früher eine ganze Arbeitswoche dauerte, ist heute am Donnerstagvormittag erledigt."',
            ],
            [
              '„97,2 % Liefertreue."',
              '„Von 36 Lieferungen pro Tag kommt nur eine einzige zu spät – vor zwei Jahren waren es noch sechs."',
            ],
          ],
        },
        {
          kind: 'example',
          title: 'Im Sprint-Review: die schnellere Kundensuche vorstellen',
          bad: '„Wir haben die Antwortzeit der Kundensuche durch einen neuen Index von 3.800 auf 900 Millisekunden reduziert. Das ist eine Verbesserung von 76 Prozent."',
          good: '„Ihre Sachbearbeiter suchen jeden Tag rund 60-mal nach einem Kunden. Bisher hieß das jedes Mal knapp vier Sekunden warten. Ab diesem Sprint ist das Ergebnis in unter einer Sekunde da. Zusammengerechnet sind das pro Person etwa drei Minuten Warten weniger am Tag – vor allem aber steht niemand mehr mit dem Kunden am Telefon und wartet auf die Maske."',
          note: 'Millisekunden sind die Einheit des Entwicklers, der Fachbereich denkt in Vorgängen und Wartezeit am Arbeitsplatz. Die zweite Version übersetzt in diese Welt, bleibt bei der Größenordnung ehrlich (drei Minuten, nicht „Stunden") und nennt den Nutzen, den die Leute im Alltag spüren.',
        },
        {
          kind: 'text',
          heading: 'Eine Zahl pro Botschaft – und immer mit Kontext',
          body: 'Der häufigste Fehler in Zahlenpräsentationen: zu viele Zahlen gleichzeitig. Wenn du acht Kennzahlen auf eine Folie packst, merkt sich dein Publikum keine einzige. Die Regel lautet: eine Zahl pro Botschaft. Wähle die eine Zahl, die deine Aussage trägt, und stelle sie groß und allein in den Mittelpunkt. Alle weiteren Zahlen gehören in den Anhang für Rückfragen.\n\nUnd jede Zahl braucht die Antwort auf die stille Frage des Publikums: „Was bedeutet das für uns?" Eine Umsatzsteigerung von 12 % ist erst dann eine Botschaft, wenn du sie einordnest: Ist das mehr als der Markt? Mehr als geplant? Was ermöglicht uns das? Erzähle die Konsequenz mit, nicht nur den Messwert – sonst überlässt du die Interpretation dem Zufall.',
        },
        {
          kind: 'slides',
          title: 'Die Go-live-Bilanz: Tabelle gegen Aussage',
          bad: {
            title: 'Kennzahlen nach Go-live',
            bullets: [
              'Bearbeitungszeit pro Antrag: 8,2 Min. (vorher 24,6 Min.)',
              'Anträge im Quartal: 11.430',
              'Aktive Nutzer: 47 von 52',
              'Fehlerquote Import: 2,3 %',
              'Offene Tickets: 17, davon 3 kritisch',
              'Rückstand Fachbereich: 640 Anträge',
              'Verfügbarkeit: 99,6 %',
              'Schulungsquote: 90 %',
            ],
          },
          good: {
            title: 'Der Fachbereich baut seinen Rückstand ab',
            bigNumber: {
              value: '8 statt 25 Min.',
              label:
                'pro Antrag – der Rückstand ist in sechs Wochen von 1.400 auf 640 Anträge gesunken',
            },
            footer: 'Q3, alle weiteren Kennzahlen im Anhang',
          },
          note: 'Links muss der Lenkungsausschuss selbst entscheiden, welche Zahl wichtig ist, und greift womöglich die falsche heraus. Rechts steht die Aussage im Titel, die tragende Zahl groß in der Mitte und die Folge für den Fachbereich direkt darunter.',
        },
        {
          kind: 'example',
          title: 'Kennzahl im Quartalsbericht präsentieren',
          good: '„Eine Zahl möchte ich herausgreifen: 14 Tage. So lange dauert bei uns im Schnitt eine Angebotserstellung – unser stärkster Wettbewerber braucht 5. Das heißt konkret: Bei jedem dritten Deal ist der Kunde schon versorgt, bevor unser Angebot ankommt. Deshalb schlage ich vor, dass wir hier zuerst ansetzen."',
          bad: '„Auf dieser Folie sehen Sie unsere KPIs: Angebotsdurchlaufzeit 14,3 Tage, Conversion 22,7 %, durchschnittliches Dealvolumen 48.350 Euro, Pipeline-Coverage 2,4, Win-Rate 31,2 %, Forecast-Genauigkeit 87 %. Wie Sie sehen, gibt es Licht und Schatten."',
          note: 'Die zweite Version greift eine Zahl heraus, gibt ihr mit dem Wettbewerber einen Maßstab und sagt, was daraus folgt. Bei der ersten muss das Publikum sechs Werte selbst bewerten, und „Licht und Schatten" lässt offen, welcher davon zählt.',
        },
        {
          kind: 'text',
          heading: 'Typische Fehler mit Zahlen',
          body: 'Die meisten Zahlenfehler entstehen nicht beim Rechnen, sondern beim Zeigen. Du erkennst sie an deiner eigenen Sprache während der Präsentation:',
        },
        {
          kind: 'table',
          headers: ['Gewohnheit', 'Daran erkennst du sie', 'Gegenmittel'],
          rows: [
            [
              'Zahlenfriedhof',
              'Du sagst „Wie Sie hier sehen …" und zeigst auf eine Tabelle. Hinterher fragt jemand nach der falschen Zahl.',
              'Eine Zahl pro Botschaft auf die Folie, alle anderen ins Backup.',
            ],
            [
              'Scheinpräzision',
              'Deine Kernbotschaft enthält Nachkommastellen oder krumme Beträge wie 48.350 Euro.',
              'Runden („knapp 50.000 Euro") und die exakte Zahl für Rückfragen bereithalten.',
            ],
            [
              'Zahl ohne Einordnung',
              'Auf eine Zahl folgt die nächste Zahl, nie ein „Das heißt …".',
              'Gegen Plan, Vorjahr oder Markt stellen und die Folge in einem Satz nennen.',
            ],
            [
              'Vergleich aus der eigenen Welt',
              'Du sprichst vor dem Fachbereich über Millisekunden oder vor dem Controlling über Story Points.',
              'In die Einheit des Publikums übersetzen: Vorgänge, Arbeitstage, Euro, Stellen.',
            ],
            [
              'Prozent ohne Basis',
              '„Plus 200 %" klingt groß, und du zögerst, die absoluten Zahlen dazuzusagen.',
              'Beides nennen: „von 3 auf 9 Anfragen pro Woche". Kleine Basis, kleine Aussage.',
            ],
            [
              'Geschönter Vergleich',
              'Du hoffst insgeheim, dass niemand nachrechnet.',
              'Selbst nachrechnen und die Basis offenlegen. Ein ehrlicher kleiner Effekt schlägt einen ertappten großen.',
            ],
          ],
        },
        {
          kind: 'example',
          title: 'Statusbericht per E-Mail an die Projektleitung',
          bad: '„Stand KW 42: 23 von 31 User Stories umgesetzt (74 %), 12 offene Bugs (davon 2 kritisch), Testabdeckung 68 %, Budgetverbrauch 81 %, Restaufwand 46 PT, Restbudget 31 PT."',
          good: '„Stand KW 42: Fertig sind drei Viertel der User Stories, verbraucht sind vier Fünftel des Budgets. Rechnerisch fehlen uns bis zum Go-live rund 15 Personentage. Ich schlage vor, dass wir bis Freitag entscheiden, ob der Export ins nächste Release rückt. Die Einzelwerte stehen unten."',
          note: 'Die Projektleitung liest die Mail zwischen zwei Terminen. In der ersten Version muss sie selbst ausrechnen, dass das Budget nicht reicht. Die zweite rechnet vor, nennt die eine Zahl, auf die es ankommt, und hängt die Entscheidung direkt daran.',
        },
        {
          kind: 'text',
          heading: 'Vor der nächsten Zahlenfolie',
          body: 'Fünf Fragen, bevor eine Zahl auf die Folie oder in die E-Mail kommt:\n\n1. Was ist meine Botschaft in einem Satz? Erst dann suchst du die Zahl, die sie trägt.\n2. Welche eine Zahl belegt sie? Alle anderen wandern ins Backup.\n3. Wie lautet die runde Form? „Knapp 40 %", „rund 15 Personentage".\n4. In welcher Einheit denkt mein Publikum? Der Fachbereich in Vorgängen, das Controlling in Euro und Stellen, die Technik in Kapazität.\n5. Was ist der Maßstab, und was folgt daraus? Plan, Vorjahr oder Markt – und der Satz „Das heißt für uns …".\n\nWenn jemand nachfragt, hast du die exakten Werte und die Herleitung im Anhang. So bleibst du präzise, ohne die Botschaft zu verwässern.',
        },
        {
          kind: 'phrases',
          title: 'Sätze zum Mitnehmen',
          items: [
            {
              situation: 'Du willst aus einer Tabelle die eine wichtige Zahl herausheben',
              phrase: 'Von diesen Zahlen ist eine wirklich wichtig, und zwar diese.',
            },
            {
              situation: 'Die Zahl ist genannt, jetzt kommt die Bedeutung',
              phrase: 'Das heißt für Sie konkret: …',
            },
            {
              situation: 'Du übersetzt eine technische Größe für den Fachbereich',
              phrase: 'Umgerechnet auf einen Arbeitstag Ihrer Sachbearbeiter sind das …',
            },
            {
              situation: 'Du ordnest ein Ergebnis gegen den Plan ein',
              phrase: 'Geplant waren 10 Prozent, erreicht haben wir 12. Wir liegen also über Plan.',
            },
            {
              situation: 'Du nennst einen Prozentwert mit kleiner Basis',
              phrase:
                'Das sind 200 Prozent mehr. In absoluten Zahlen: von 3 auf 9 Anfragen pro Woche.',
            },
            {
              situation: 'Jemand fragt nach der exakten Zahl',
              phrase:
                'Genau sind es 39,7 Prozent. Die Herleitung habe ich im Anhang, ich zeige sie Ihnen gern.',
            },
            {
              situation: 'Jemand verbeißt sich in eine Nebenzahl',
              phrase:
                'Die Importquote schaue ich mir gern im Detail mit Ihnen an. Für die Entscheidung heute zählt vor allem die Bearbeitungszeit.',
            },
          ],
        },
        {
          kind: 'keypoints',
          title: 'Das Wichtigste in Kürze',
          points: [
            'Zahlen allein haben keine Bedeutung – erst Vergleiche und Analogien machen sie erlebbar.',
            'Vergleiche müssen zur Zielgruppe passen und fair sein; unfaire Vergleiche kosten Glaubwürdigkeit.',
            'Eine Zahl pro Botschaft: Die eine tragende Zahl in den Mittelpunkt, der Rest ins Backup.',
            'Mutig runden: „knapp 40 %" bleibt hängen, „39,7 %" nicht.',
            'Jede Zahl braucht Kontext: Beantworte immer die Frage „Was bedeutet das für uns?".',
            'Prozentwerte immer mit Basis: „von 3 auf 9" sagt mehr als „plus 200 %".',
          ],
        },
      ],
      exercises: [
        {
          kind: 'quiz',
          id: 'story-data-q1',
          question:
            'Warum solltest du in einer Präsentation pro Botschaft nur eine Zahl in den Mittelpunkt stellen?',
          options: [
            {
              text: 'Weil sich das Publikum bei vielen gleichzeitigen Zahlen keine einzige merkt – die eine tragende Zahl bleibt dagegen hängen.',
              correct: true,
              explanation:
                'Richtig. Aufmerksamkeit ist begrenzt: Eine groß und allein präsentierte Zahl wird erinnert, acht Kennzahlen auf einer Folie werden überflogen und vergessen. Details gehören ins Backup.',
            },
            {
              text: 'Weil mehr als eine Zahl pro Folie technisch schwer darstellbar ist.',
              correct: false,
              explanation:
                'Technisch ist das kein Problem – gerade deshalb sind überladene Zahlenfolien ja so verbreitet. Der Grund ist die begrenzte Aufnahmefähigkeit des Publikums, nicht die Technik.',
            },
            {
              text: 'Weil Zahlen in Präsentationen grundsätzlich unseriös wirken und man sie vermeiden sollte.',
              correct: false,
              explanation:
                'Im Gegenteil: Zahlen schaffen Glaubwürdigkeit. Es geht nicht um Vermeidung, sondern um Fokussierung – die richtige Zahl, gut übersetzt, ist dein stärkstes Argument.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'story-data-q2',
          question:
            'Du willst die Zahl „39,7 % weniger Rückfragen" in deiner Kernbotschaft verwenden. Was ist die beste Form?',
          options: [
            {
              text: '„Knapp 40 % weniger Rückfragen" – gerundet in der Botschaft, die exakte Zahl im Backup für Nachfragen.',
              correct: true,
              explanation:
                'Genau. Gerundete Zahlen sind merkfähiger und wirken souverän. Die Präzision geht nicht verloren – sie wandert ins Backup und steht bei Rückfragen bereit.',
            },
            {
              text: '„39,7 % weniger Rückfragen" – die exakte Zahl beweist, dass sauber gemessen wurde.',
              correct: false,
              explanation:
                'Die Nachkommastelle belegt keine Seriosität, sie kostet nur Merkfähigkeit. Niemand erinnert sich an 39,7 – an „knapp 40 %" dagegen schon. Exaktheit gehört in den Anhang.',
            },
            {
              text: '„Deutlich weniger Rückfragen" – ganz ohne Zahl, das versteht jeder.',
              correct: false,
              explanation:
                'Jetzt hast du zu viel weggerundet: „Deutlich" ist eine Behauptung, „knapp 40 %" ein Beleg. Die Zahl weglassen schwächt deine Botschaft unnötig.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'story-data-q3',
          question: 'Welche Regeln gelten für einen guten Zahlenvergleich?',
          options: [
            {
              text: 'Er passt zur Zielgruppe (Controller denken in Personalkosten, Techniker in Serverkapazität) und ist fair – manipulative Vergleiche kosten dauerhaft Glaubwürdigkeit.',
              correct: true,
              explanation:
                'Richtig. Der Vergleich muss an der Alltagserfahrung des Publikums andocken, sonst übersetzt er nichts – und er muss ehrlich sein: Wer einmal bei einem schiefen Vergleich erwischt wird, dem glaubt man auch die korrekten Zahlen nicht mehr.',
            },
            {
              text: 'Er sollte möglichst spektakulär sein – je dramatischer der Vergleich, desto besser die Wirkung.',
              correct: false,
              explanation:
                'Spektakel ohne Fairness fällt auf dich zurück: Ein aufgebauschter Vergleich wirkt kurz – bis jemand nachrechnet. Die Wirkung kommt aus der Treffsicherheit für die Zielgruppe, nicht aus der Dramatik.',
            },
            {
              text: 'Er sollte immer Fußballfelder verwenden, weil die jeder kennt.',
              correct: false,
              explanation:
                'Fußballfelder funktionieren für Flächen – aber eben nur dort, und nicht für jedes Publikum. Die Regel ist nicht ein bestimmtes Bild, sondern: das Bild wählen, in dem DIESE Zielgruppe denkt.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'story-data-q4',
          question:
            'Du präsentierst: „Der Umsatz ist um 12 % gestiegen." Was fehlt dieser Zahl noch zur Botschaft?',
          options: [
            {
              text: 'Der Kontext: Ist das mehr als der Markt, mehr als geplant, was ermöglicht es uns? Ohne die Antwort auf „Was bedeutet das für uns?" bleibt die Interpretation dem Zufall überlassen.',
              correct: true,
              explanation:
                'Genau. 12 % können ein Triumph sein (Markt schrumpft) oder ein Alarmsignal (Markt wächst um 30 %). Erst die Einordnung und die Konsequenz machen aus dem Messwert eine Botschaft.',
            },
            {
              text: 'Die Nachkommastellen – erst „12,37 %" macht die Aussage glaubwürdig.',
              correct: false,
              explanation:
                'Mehr Präzision ist nicht mehr Bedeutung: Die Nachkommastellen gehören ins Backup. Was fehlt, ist die Einordnung – im Vergleich zu Plan, Markt und Vorjahr – und die Konsequenz für das Publikum.',
            },
            {
              text: 'Nichts – eine positive Prozentzahl spricht für sich selbst.',
              correct: false,
              explanation:
                'Gerade das tut sie nicht: Ob 12 % gut oder schlecht sind, hängt vollständig vom Maßstab ab. Wer die Einordnung weglässt, überlässt dem Publikum die Interpretation – und die fällt nicht immer zu deinen Gunsten aus.',
            },
          ],
        },
        {
          kind: 'scenario',
          id: 'story-data-s1',
          situation:
            'Du präsentierst dem Vorstand das Ergebnis eures Automatisierungsprojekts: Die manuelle Dateneingabe wurde um 1.200 Stunden pro Jahr reduziert. Du überlegst, wie du diese Zahl rüberbringst.',
          choices: [
            {
              text: 'Du übersetzt die Zahl in die Welt des Vorstands: „1.200 Stunden pro Jahr – das ist Dreiviertel einer Vollzeitstelle. Diese Kapazität fließt jetzt in die Kundenbetreuung, wo uns bisher Zeit fehlte."',
              quality: 'best',
              feedback:
                'Sehr gut: Du übersetzt die abstrakte Stundenzahl in eine Größe, in der der Vorstand denkt (Personalkapazität), und beantwortest direkt die Frage „Was bedeutet das für uns?" – inklusive der Konsequenz, was mit der gewonnenen Zeit passiert.',
            },
            {
              text: 'Du nennst die Zahl exakt und belegst sie: „Wir haben 1.218,5 Stunden eingespart. Auf den nächsten Folien sehen Sie die detaillierte Herleitung pro Prozessschritt."',
              quality: 'ok',
              feedback:
                'Sauber gearbeitet, und die Herleitung im Backup zu haben ist richtig. Aber du lässt die Zahl unübersetzt: Der Vorstand muss selbst ausrechnen, was 1.218,5 Stunden bedeuten – und die Detailfolien verwässern deine Botschaft. Übersetzung zuerst, Herleitung nur auf Nachfrage.',
            },
            {
              text: 'Du zeigst zur Sicherheit alle Projektkennzahlen auf einer Folie: eingesparte Stunden, Fehlerquote vorher/nachher, Anzahl automatisierter Prozessschritte, Projektkosten, Durchlaufzeiten – damit der Vorstand das Gesamtbild hat.',
              quality: 'bad',
              feedback:
                'Gut gemeint, aber so geht deine Erfolgsgeschichte unter: Bei acht gleichberechtigten Zahlen merkt sich niemand eine. Der Vorstand bekommt kein Gesamtbild, sondern Zahlenrauschen. Wähle die eine tragende Zahl, übersetze sie – und halte den Rest für Rückfragen bereit.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'story-data-f1',
          task: 'Übersetze diese nackte Zahl in eine erzählte Zahl mit Vergleich und Kontext für eine Teampräsentation: „Unsere Website hatte letzten Monat 45.000 Besucher, davon haben 450 etwas gekauft."',
          placeholder: 'Deine erzählte Version mit Vergleich und „Was bedeutet das für uns?" …',
          sampleSolution:
            '„Stellt euch ein volles Fußballstadion mit 45.000 Menschen vor – so viele waren letzten Monat auf unserer Website. Gekauft haben davon 450. Das ist eine einzige Sitzreihe. Anders gesagt: Von 100 Interessenten gehen 99 wieder, ohne etwas zu kaufen. Genau da liegt unsere größte Chance: Wenn wir aus einer Sitzreihe nur zwei machen, verdoppeln wir den Umsatz – ohne einen Cent mehr für Werbung."',
          checklist: [
            'Ich habe einen anschaulichen Vergleich gewählt, der zur Zielgruppe passt.',
            'Ich habe nicht beide Zahlen gleichwertig nebeneinandergestellt, sondern eine Kernaussage daraus gemacht.',
            'Ich habe die Frage „Was bedeutet das für uns?" ausdrücklich beantwortet.',
            'Mein Vergleich ist fair und nicht manipulativ.',
          ],
        },
        {
          kind: 'scenario',
          id: 'story-data-s2',
          situation:
            'Pre-Sales-Termin beim Kunden: Du stellst eine Mendix-Lösung für die Reisekostenabrechnung vor. Aus dem Pilot mit dem Fachbereich weißt du: Eine Abrechnung dauert jetzt 6 statt 20 Minuten, und es fallen rund 400 Abrechnungen im Monat an. Der Einkaufsleiter fragt: „Und was bringt uns das unterm Strich?"',
          choices: [
            {
              text: '„Rund 90 Stunden im Monat: 14 Minuten weniger pro Abrechnung, mal 400. Das ist gut die Hälfte einer Vollzeitstelle. Die Rechnung lasse ich Ihnen gern da."',
              quality: 'best',
              feedback:
                'Du antwortest in der Einheit, in der ein Einkaufsleiter denkt: Stunden und Stellen statt Minuten pro Vorgang. Die Rechnung ist nachvollziehbar und ehrlich gerundet, und weil du sie dalässt, kann er sie selbst prüfen und intern weitergeben.',
            },
            {
              text: '„Die Bearbeitungszeit sinkt um 70 Prozent, von 20 auf 6 Minuten pro Abrechnung. Das haben wir im Pilot mit Ihrem Fachbereich über acht Wochen gemessen."',
              quality: 'ok',
              feedback:
                'Die Zahlen stimmen und sind belegt, aber sie beantworten eine andere Frage. „70 Prozent pro Abrechnung" muss der Einkaufsleiter selbst in Stunden und Geld umrechnen – und genau diese Übersetzung wollte er von dir hören.',
            },
            {
              text: '„Unterm Strich ist das eine enorme Entlastung für Ihr Team. Die gewonnene Zeit merkt jeder sofort, das haben uns im Pilot alle Nutzer bestätigt."',
              quality: 'bad',
              feedback:
                'Ohne Zahl bleibt „enorme Entlastung" eine Behauptung, und „alle Nutzer" klingt nach Werbung. Wer belastbare Zahlen hat und sie auf eine direkte Frage nicht nennt, wirkt, als hätte er etwas zu verbergen.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'story-data-f2',
          task: 'Transfer auf deinen Alltag: Nimm eine Zahl, die du in den nächsten Tagen zeigen oder schreiben wirst – im Statusbericht, im Sprint-Review, im Angebot oder im Lenkungsausschuss. Schreibe sie zuerst so auf, wie du sie bisher genannt hättest. Dann erzähle sie neu: gerundet, übersetzt in die Einheit deines Publikums, eingeordnet und mit der Folge für die Zuhörer.',
          placeholder:
            'Anlass und Publikum: …\nBisher: „…"\nGerundet: …\nÜbersetzt: …\nEingeordnet (Plan, Vorjahr, Markt): …\nNeu erzählt: „…"',
          sampleSolution:
            'Für deine eigene Zahl gibt es keine einzig richtige Lösung. So kann ein vollständiges Beispiel aussehen:\n\nAnlass und Publikum: Sprint-Review mit dem Fachbereich Einkauf und seiner Abteilungsleiterin.\nBisher: „Die Freigabe-Workflows laufen jetzt automatisiert, die durchschnittliche Durchlaufzeit sank von 4,6 auf 1,2 Tage."\nGerundet: von knapp fünf Tagen auf gut einen Tag.\nÜbersetzt: Eine Bestellung, die am Montag angelegt wird, ist am Dienstag freigegeben statt am Freitag.\nEingeordnet: Im Projektauftrag stehen zwei Tage als Ziel – wir liegen darunter.\nNeu erzählt: „Eine Bestellung, die Sie am Montag anlegen, war bisher erst am Freitag freigegeben. Seit diesem Sprint ist sie am Dienstag durch. Vorgenommen hatten wir uns zwei Tage, jetzt ist es gut einer. Für Ihre Disponenten heißt das: Bei Eilbestellungen müssen sie nicht mehr telefonisch nachfassen."',
          checklist: [
            'Ich habe eine echte Zahl aus meiner Arbeit genommen, die ich demnächst wirklich zeige oder schreibe.',
            'Ich habe sie gerundet und die exakte Zahl für Rückfragen behalten.',
            'Ich habe sie in eine Einheit übersetzt, in der mein Publikum denkt.',
            'Ich habe sie eingeordnet: gegen Plan, Vorjahr, Markt oder einen anderen Maßstab.',
            'Mein letzter Satz sagt, was die Zahl für die Zuhörer bedeutet.',
          ],
        },
      ],
    },
  ],
}
