import type { Module } from '@/types/content'

export const rhetoricLanguage: Module = {
  id: 'rhetoric-language',
  title: 'Rhetorik & Sprache',
  description:
    'Wie du mit rhetorischen Mitteln und klarer, aktiver Sprache Wirkung erzeugst – und Füllwörter sowie Weichmacher loswirst.',
  category: 'presentation',
  lessons: [
    {
      id: 'rhetoric-devices',
      title: 'Wirksame rhetorische Mittel',
      theory: [
        {
          kind: 'text',
          heading: 'Zwanzig Minuten im Lenkungsausschuss, und nichts bleibt hängen',
          body: 'Donnerstag, Lenkungsausschuss beim Kunden. Du stellst zwanzig Minuten lang vor, warum die Reklamationsbearbeitung aus den Excel-Listen in eine Mendix-App umziehen soll. Die Zahlen stimmen, die Folien sind sauber, niemand widerspricht. Dein letzter Satz: „Ja, das war es im Großen und Ganzen von meiner Seite." Am Montag fragt der Geschäftsführer den Bereichsleiter Herrn Wenzel, worum es ging. Der antwortet: „Irgendetwas mit Durchlaufzeiten. War viel." Die Entscheidung wird vertagt.\n\nAm Inhalt lag es nicht. Es fehlte ein Satz, den Herr Wenzel hätte weitersagen können. Solche Sätze entstehen selten spontan, aber sie lassen sich bauen: mit rhetorischen Mitteln. In dieser Lektion lernst du fünf davon kennen, siehst, an welche Stellen sie gehören, und woran du merkst, dass es zu viel wird.',
        },
        {
          kind: 'text',
          heading: 'Was ein rhetorisches Mittel leistet',
          body: '„Veni, vidi, vici." – „Ich bin ein Berliner." – „Yes, we can." Sätze, die Jahrzehnte oder Jahrtausende überdauern, sind selten Zufall. Dahinter stecken rhetorische Mittel: Sprachmuster, die seit der Antike beschrieben sind und einer Aussage Form geben. Die Form macht den Satz kürzer, rhythmischer oder bildhafter und damit leichter zu merken und weiterzusagen. Am Inhalt ändert sie nichts: Ein Mittel verstärkt eine Aussage, es ersetzt keine.\n\nDu brauchst dafür kein Rhetorik-Studium. Eine Handvoll Mittel, gezielt eingesetzt, reicht für den Business-Alltag völlig aus – im Pitch, in der Präsentation, sogar in der wichtigen E-Mail.',
        },
        {
          kind: 'text',
          heading: 'Die fünf wichtigsten Mittel für den Business-Alltag',
          body: 'Die Dreierfigur (Trikolon) ist das vielleicht stärkste Mittel: Drei Elemente wirken vollständig, rhythmisch und merkfähig – „schneller, einfacher, günstiger". Zwei wirken unfertig, vier überladen. Deshalb funktionieren Aufzählungen in Dreierpacks so gut. Baue sie aus drei gleich gebauten Gliedern und stelle das wichtigste ans Ende.\n\nDie rhetorische Frage aktiviert das Publikum, ohne eine Antwort zu verlangen: „Wollen wir wirklich weitere zwei Jahre auf diese Lösung warten?" Der Zuhörer antwortet innerlich – und ist damit beteiligt statt berieselt. Die Anapher, die Wiederholung desselben Satzanfangs, erzeugt Rhythmus und Nachdruck: „Wir haben das Budget. Wir haben das Team. Wir haben den Plan."\n\nDie Metapher übersetzt Abstraktes in Bilder: „Unser Datenbestand ist ein Rohdiamant – wertvoll, aber ungeschliffen." Bilder bleiben hängen, wo Fachbegriffe verpuffen. Der Kontrast schließlich stellt zwei Pole gegeneinander und schärft so die Botschaft: „Es geht nicht darum, mehr zu arbeiten – sondern am Richtigen." Das Muster dahinter ist fast immer „nicht X, sondern Y".',
        },
        {
          kind: 'spectrum',
          title: 'Warum gerade drei? Die Dreierfigur zwischen unfertig und überladen',
          lowPole: 'weniger Glieder',
          highPole: 'mehr Glieder',
          zones: [
            {
              label: 'Zwei Glieder',
              text: 'Die Aufzählung wirkt unfertig.',
            },
            {
              label: 'Drei Glieder',
              text: '„Schneller, einfacher, günstiger": vollständig, rhythmisch, merkfähig.',
              highlight: true,
            },
            {
              label: 'Vier Glieder',
              text: 'Die Aufzählung wirkt überladen.',
            },
          ],
          caption:
            'Hast du nur zwei belegbare Punkte, hilft kein Füllglied. Dann ist der Kontrast das passende Mittel.',
        },
        {
          kind: 'table',
          headers: ['Mittel', 'Wirkung', 'Business-Beispiel'],
          rows: [
            [
              'Dreierfigur (Trikolon)',
              'Rhythmus, Vollständigkeit, Merkfähigkeit',
              '„Wir liefern pünktlich, vollständig und in Top-Qualität."',
            ],
            [
              'Rhetorische Frage',
              'Aktiviert das Publikum, lenkt das Denken',
              '„Können wir uns noch ein Jahr Stillstand leisten?"',
            ],
            [
              'Anapher (Wiederholung)',
              'Nachdruck, Eindringlichkeit',
              '„Das spart Zeit. Das spart Geld. Das spart Nerven."',
            ],
            [
              'Metapher',
              'Macht Abstraktes anschaulich und emotional',
              '„Dieses Projekt ist unser Leuchtturm für die Digitalisierung."',
            ],
            [
              'Kontrast (Antithese)',
              'Schärft die Botschaft durch Gegenüberstellung',
              '„Weniger Folien, mehr Wirkung."',
            ],
          ],
        },
        {
          kind: 'example',
          title: 'Kernbotschaft in der Pre-Sales-Demo',
          bad: '„Die App bietet also eine ganze Reihe von Funktionen, die den Prozess an verschiedenen Stellen verbessern und insgesamt für mehr Effizienz und Transparenz sorgen."',
          good: '„Heute suchen Ihre Sachbearbeiter die Reklamation. Mit der App findet die Reklamation den Sachbearbeiter. Das spart Ihnen dreimal Zeit: beim Erfassen, beim Zuordnen und beim Auswerten."',
          note: 'Die erste Fassung passt auf jede Software. Die zweite stellt Heute und Morgen als Kontrast gegenüber und bündelt den Nutzen in einer Dreierfigur. Der Kunde kann beide Sätze fast wörtlich im eigenen Haus weitergeben.',
        },
        {
          kind: 'example',
          title: 'Im Anforderungs-Workshop: dem Fachbereich die Schnittstelle erklären',
          bad: '„Die Systeme sind asynchron über eine Message Queue entkoppelt, dadurch ist die Verarbeitung auch bei Ausfällen einer Seite sichergestellt."',
          good: '„Die Schnittstelle arbeitet wie ein Briefkasten. SAP wirft die Bestellung ein, die App holt sie ab, sobald sie so weit ist. Ist eine Seite kurz nicht erreichbar, bleibt der Brief einfach liegen. Verloren geht nichts."',
          note: 'Die Metapher kommt aus dem Alltag der Zuhörer und trägt genau den Punkt, auf den es ankommt: Es geht nichts verloren. Ein Bild, das selbst erst erklärt werden muss, hilft nicht.',
        },
        {
          kind: 'text',
          heading: 'Sparsam und gezielt: die Dosierung macht die Wirkung',
          body: 'Rhetorische Mittel sind Gewürze, keine Hauptzutat. Ein Vortrag, der in jedem Satz eine Metapher, eine Dreierfigur und zwei rhetorische Fragen unterbringt, wirkt schnell gekünstelt – das Publikum spürt die Technik und misstraut dem Inhalt.\n\nDie Profi-Regel: Setze rhetorische Mittel an den zwei, drei entscheidenden Stellen ein – beim Einstieg, bei der Kernbotschaft, beim Schluss. Dort, wo du willst, dass ein Satz hängen bleibt. Der Rest deines Vortrags darf ganz normal klingen. Gerade dieser Wechsel zwischen sachlichem Ton und verdichteten Momenten erzeugt die Wirkung.',
        },
        {
          kind: 'flow',
          title: 'Drei Stellen, an denen sich ein Mittel lohnt',
          steps: [
            {
              label: 'Einstieg',
              text: 'Rhetorische Frage oder Kontrast: Warum lohnt es sich zuzuhören?',
            },
            {
              label: 'Kernbotschaft',
              text: 'Kontrast, Dreierfigur oder ein Bild: der Satz zum Weitersagen.',
            },
            {
              label: 'Schluss',
              text: 'Anapher oder Dreierfigur, danach die Bitte um Entscheidung.',
            },
          ],
          caption:
            'Alles dazwischen bleibt sachlich. Welches Mittel an welcher Stelle steht, ist ein Vorschlag. Entscheidend ist, dass es wenige Stellen sind.',
        },
        {
          kind: 'example',
          title: 'Schlusssatz einer Projektpräsentation',
          good: '„Wir haben die Analyse. Wir haben den Plan. Wir haben das Team. Was jetzt noch fehlt, ist Ihre Entscheidung – heute."',
          bad: '„Ja, das war es im Großen und Ganzen von meiner Seite. Wenn es keine Fragen mehr gibt, würde ich dann an dieser Stelle einfach mal zum Ende kommen. Vielen Dank fürs Zuhören."',
          note: 'Der zweite Schluss verbindet Anapher und Dreierfigur und endet mit einer klaren Bitte. Der erste lässt den Vortrag auslaufen und überlässt es dem Publikum, selbst ein Fazit zu ziehen.',
        },
        {
          kind: 'text',
          heading: 'Woran du merkst, dass ein Mittel nicht trägt',
          body: 'Rhetorische Mittel scheitern selten an der Technik, meist an Auswahl und Menge. Vier Muster kommen im Projektalltag immer wieder vor. Prüfe deine letzte Präsentation daran.\n\nDazu kommt die Frage, ob das Mittel zu dir passt. Wer sonst nüchtern spricht und plötzlich in großen Bildern redet, klingt auswendig gelernt. Für nüchterne Sprecher sind Kontrast und Dreierfigur die sichere Wahl: Sie brauchen kein Pathos, nur Ordnung.',
        },
        {
          kind: 'table',
          headers: ['Gewohnheit', 'Daran erkennst du sie', 'Gegenmittel'],
          rows: [
            [
              'Überdosierung',
              'In jedem Abschnitt steckt ein Bild oder eine rhetorische Frage. Beim Proben kommst du dir vor wie auf einer Bühne.',
              'Auf zwei, drei Stellen kürzen. Den Rest so sagen, wie du es einem Kollegen sagen würdest.',
            ],
            [
              'Dreierfigur mit Füllglied',
              'Das dritte Glied sagt nichts Neues („schnell, effizient und zeitsparend"), oder du hast lange danach gesucht.',
              'Nur aufzählen, was du belegen kannst. Fehlt das dritte Glied, nimm einen Kontrast.',
            ],
            [
              'Rhetorische Frage mit offener Antwort',
              'Die Zuhörer könnten still „Ja, warum nicht?" antworten, oder die Frage klingt nach Vorwurf.',
              'So fragen, dass die Zuhörer aus eigener Erfahrung antworten. Sonst als Aussage formulieren.',
            ],
            [
              'Form ohne Inhalt',
              'Der Satz klingt gut, aber auf die Nachfrage „Und konkret?" hast du weder Zahl noch Beispiel.',
              'Erst die Aussage belegen, dann formen. Das Mittel kommt zuletzt.',
            ],
          ],
        },
        {
          kind: 'example',
          title: 'Im Sprint-Review: der Kunde zögert, die Excel-Liste abzulösen',
          bad: '„Wollen Sie allen Ernstes noch ein Jahr mit dieser Excel-Liste weiterarbeiten?"',
          good: '„Wie oft konnte in der letzten Woche jemand nicht speichern, weil ein Kollege die Liste gerade offen hatte?"',
          note: 'Die erste Frage zielt mit „Sie" auf die Lösung, die der Kunde selbst gebaut hat. Sie klingt nach Vorwurf, und er kann still antworten: „Ja, sie läuft doch." Die zweite lässt ihn aus eigener Erfahrung antworten und führt zu dem Schluss, den du brauchst.',
        },
        {
          kind: 'example',
          title: 'Per E-Mail an die Projektleiterin des Kunden: Der Go-live ist in Gefahr',
          bad: '„Hallo Frau Demir, anbei der aktuelle Statusbericht. Es gibt ein paar Punkte, die wir im Blick behalten sollten, unter anderem bei den Testdaten. Details finden Sie im Anhang."',
          good: '„Hallo Frau Demir, nicht die Entwicklung gefährdet den Go-live am 1. März, sondern die fehlenden Testdaten. Wir brauchen bis Freitag drei Dinge: die Kundenstammdaten, zwei Testnutzer und den Zugang zur Testumgebung. Der vollständige Statusbericht hängt an."',
          note: 'Schriftlich zählt der erste Satz am meisten. Der Kontrast benennt das Problem, die Dreierfigur macht aus der Bitte eine Liste zum Abhaken. Mehr Rhetorik verträgt eine E-Mail nicht.',
        },
        {
          kind: 'text',
          heading: 'So baust du deinen Satz',
          body: 'Rhetorische Mittel entstehen in der Vorbereitung, nicht erst im Vortrag. Für die nächste Präsentation, Demo oder wichtige E-Mail:\n\n1. Schreib die Kernbotschaft nüchtern in einem Satz auf. Ohne klare Aussage gibt es nichts zu verstärken.\n2. Markiere höchstens drei Stellen: Einstieg, Kernbotschaft, Schluss.\n3. Wähle pro Stelle ein Mittel und schreib den Satz aus. Am schnellsten gehen „nicht X, sondern Y" und „drei Dinge".\n4. Sprich den Satz laut. Stolperst du, oder klingt er nicht nach dir, vereinfache ihn.\n5. Lass alles andere sachlich.\n\nSpontan, etwa in einer Fragerunde, helfen dieselben beiden Muster: Ein Kontrast oder eine angekündigte Dreierzahl („Dafür sprechen drei Punkte") ordnet deine Antwort, noch während du sprichst.',
        },
        {
          kind: 'phrases',
          title: 'Sätze zum Mitnehmen',
          items: [
            {
              situation: 'Einstieg einer Präsentation vor Entscheidern',
              phrase: 'Was kostet es uns, wenn in diesem Prozess noch ein Jahr alles so bleibt?',
            },
            {
              situation: 'Du willst die Kernbotschaft schärfen',
              phrase: 'Es geht nicht um mehr Funktionen, sondern um weniger Handarbeit.',
            },
            {
              situation: 'Du fasst am Ende einer Demo den Nutzen zusammen',
              phrase:
                'Sie sparen damit dreimal Zeit: beim Erfassen, beim Suchen und beim Auswerten.',
            },
            {
              situation: 'Schluss mit der Bitte um eine Entscheidung',
              phrase:
                'Die Analyse steht. Der Plan steht. Das Team steht. Was fehlt, ist Ihre Freigabe.',
            },
            {
              situation: 'Du erklärst dem Fachbereich einen technischen Begriff',
              phrase:
                'Stellen Sie sich die Testumgebung wie eine Generalprobe vor: gleiche Bühne, gleiches Stück, nur ohne Publikum.',
            },
            {
              situation: 'Statusbericht mit einer guten und einer schlechten Nachricht',
              phrase: 'Wir sind im Zeitplan, aber nicht im Budget.',
            },
            {
              situation: 'Du willst eine spontane Antwort in der Fragerunde ordnen',
              phrase: 'Dafür sprechen drei Punkte: der Termin, die Datenqualität und die Schulung.',
            },
          ],
        },
        {
          kind: 'keypoints',
          title: 'Das Wichtigste in Kürze',
          points: [
            'Fünf Mittel reichen für den Business-Alltag: Dreierfigur, rhetorische Frage, Anapher, Metapher, Kontrast.',
            'Die Dreierfigur ist der Allrounder: Drei Elemente wirken vollständig und bleiben hängen.',
            'Rhetorische Mittel gehören an die entscheidenden Stellen – Einstieg, Kernbotschaft, Schluss.',
            'Sparsamkeit ist Pflicht: Ein überladener Vortrag wirkt schnell theatralisch und unglaubwürdig.',
            'Das beste Mittel passt zu dir – ein unpassendes Stilmittel wirkt auswendig gelernt.',
            'Ein Mittel verstärkt eine Aussage, es ersetzt keine: erst der belegte Inhalt, dann die Form.',
          ],
        },
      ],
      exercises: [
        {
          kind: 'quiz',
          id: 'rhetoric-devices-q1',
          question: 'Warum ist die Dreierfigur (Trikolon) so wirksam?',
          options: [
            {
              text: 'Drei Elemente wirken vollständig und rhythmisch – zwei wirken unfertig, vier überladen das Gedächtnis.',
              correct: true,
              explanation:
                'Richtig. Drei Glieder wirken vollständig und bleiben trotzdem überschaubar: Zwei klingen unfertig, vier überladen – deshalb funktionieren Slogans und Kernbotschaften im Dreierpack so gut.',
            },
            {
              text: 'Weil drei Argumente objektiv immer ausreichen, um jede Behauptung zu beweisen.',
              correct: false,
              explanation:
                'Die Dreierfigur ist ein Wirkungs-, kein Beweismittel: Sie macht eine Aussage merkfähig und rund – über die inhaltliche Beweiskraft sagt die Zahl Drei nichts aus.',
            },
            {
              text: 'Weil das Publikum bei mehr als drei Wörtern pro Satz abschaltet.',
              correct: false,
              explanation:
                'Es geht nicht um die Wortzahl pro Satz, sondern um drei parallele Elemente in einer Aufzählung oder Struktur – die Sätze selbst dürfen durchaus länger sein.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'rhetoric-devices-q2',
          question:
            '„Wir haben es geprüft. Wir haben es getestet. Wir haben es bewiesen." – Welches rhetorische Mittel liegt hier vor allem vor?',
          options: [
            {
              text: 'Eine Anapher: Der gleiche Satzanfang wiederholt sich und erzeugt Nachdruck und Rhythmus.',
              correct: true,
              explanation:
                'Genau – die Wiederholung von „Wir haben es" am Satzanfang ist eine Anapher. Dass es zugleich drei Sätze sind, verstärkt die Wirkung zusätzlich durch die Dreierfigur.',
            },
            {
              text: 'Eine Metapher: Die Aussage überträgt ein Bild auf einen abstrakten Sachverhalt.',
              correct: false,
              explanation:
                'Hier gibt es kein Bild und keine Übertragung – eine Metapher wäre etwa „Dieses Projekt ist unser Zugpferd". Das prägende Muster hier ist der wiederholte Satzanfang.',
            },
            {
              text: 'Ein Kontrast: Zwei Gegenpole werden gegenübergestellt.',
              correct: false,
              explanation:
                'Für einen Kontrast bräuchte es eine Gegenüberstellung wie „nicht geraten, sondern bewiesen". Hier wird nichts entgegengesetzt, sondern wiederholt – das ist die Anapher.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'rhetoric-devices-q3',
          question: 'Wie dosierst du rhetorische Mittel in einer Business-Präsentation richtig?',
          options: [
            {
              text: 'An den zwei, drei entscheidenden Stellen einsetzen – Einstieg, Kernbotschaft, Schluss – und den Rest bewusst sachlich halten.',
              correct: true,
              explanation:
                'Richtig. Rhetorische Mittel sind Gewürze, keine Hauptzutat: Gerade der Wechsel zwischen sachlichem Ton und verdichteten Momenten erzeugt die Wirkung – und lässt die Schlüsselsätze hängen bleiben.',
            },
            {
              text: 'In möglichst jedem Satz mindestens ein Mittel unterbringen – wenn die Technik wirkt, dann umso mehr davon.',
              correct: false,
              explanation:
                'Überdosierte Rhetorik kippt ins Theatralische: Das Publikum spürt die Technik, fragt sich, was überspielt werden soll, und misstraut dem Inhalt. Die Dosis macht die Wirkung.',
            },
            {
              text: 'Nur im Schlusssatz – während des Vortrags lenken rhetorische Mittel vom Inhalt ab.',
              correct: false,
              explanation:
                'Zu sparsam: Gerade der Einstieg und die Kernbotschaft sind die Stellen, an denen ein Mittel über Aufmerksamkeit und Merkfähigkeit entscheidet. Zwei, drei bewusste Stellen sind das Maß.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'rhetoric-devices-q4',
          question:
            '„Es geht nicht darum, mehr zu arbeiten – sondern am Richtigen." Welches rhetorische Mittel trägt diesen Satz?',
          options: [
            {
              text: 'Ein Kontrast (Antithese): Zwei Pole werden gegenübergestellt, wodurch sich die Botschaft schärft.',
              correct: true,
              explanation:
                'Genau. Das „nicht X, sondern Y"-Muster ist die klassische Antithese – die Gegenüberstellung gibt der Aussage Kante und macht sie zitierfähig.',
            },
            {
              text: 'Eine Anapher: Der gleiche Satzanfang wiederholt sich.',
              correct: false,
              explanation:
                'Hier wiederholt sich kein Satzanfang – eine Anapher wäre „Das spart Zeit. Das spart Geld. Das spart Nerven." Das prägende Muster ist die Gegenüberstellung zweier Pole: der Kontrast.',
            },
            {
              text: 'Eine Metapher: Ein Bild wird auf einen abstrakten Sachverhalt übertragen.',
              correct: false,
              explanation:
                'Im Satz steckt kein Bild und keine Übertragung – eine Metapher wäre „Dieses Projekt ist unser Leuchtturm". Hier wirkt das Entgegensetzen von „mehr" und „am Richtigen": die Antithese.',
            },
          ],
        },
        {
          kind: 'scenario',
          id: 'rhetoric-devices-s1',
          situation:
            'Du bereitest die entscheidende Präsentation vor, mit der du das Budget für dein Digitalisierungsprojekt sichern willst. Ein Kollege hat dir ein Rhetorik-Buch geliehen, und du bist begeistert von den Möglichkeiten. Wie setzt du rhetorische Mittel ein?',
          choices: [
            {
              text: 'Du wählst drei Stellen bewusst aus: einen Einstieg mit rhetorischer Frage, eine Kernbotschaft als Kontrast („Nicht mehr Personal – bessere Werkzeuge") und einen Schluss mit Dreierfigur. Der Rest bleibt sachlich.',
              quality: 'best',
              feedback:
                'Sehr gut: Genau so dosieren Profis. Die rhetorisch verdichteten Momente stechen aus dem sachlichen Ton heraus und bleiben hängen – und du wirkst souverän statt einstudiert.',
            },
            {
              text: 'Du baust in jeden Abschnitt mindestens eine Metapher, eine Anapher und eine rhetorische Frage ein – wenn die Mittel wirken, dann ja wohl umso mehr davon.',
              quality: 'bad',
              feedback:
                'Vorsicht: Überdosierte Rhetorik kippt ins Theatralische. Das Publikum spürt die Technik, fragt sich, was da überspielt werden soll – und misstraut am Ende dem Inhalt. Rhetorische Mittel sind Gewürze: Zu viel davon verdirbt das Gericht.',
            },
            {
              text: 'Du verzichtest ganz auf rhetorische Mittel – bei einem Budgetthema zählen ohnehin nur die Zahlen, alles andere ist Show.',
              quality: 'ok',
              feedback:
                'Nachvollziehbar, und mit starken Zahlen kommst du damit durch. Aber du verschenkst Wirkung: Auch Entscheider sind Menschen, und eine merkfähig formulierte Kernbotschaft („Nicht mehr Personal – bessere Werkzeuge") trägt deine Zahlen durchs Nachgespräch, wenn du nicht mehr im Raum bist.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'rhetoric-devices-f1',
          task: 'Verstärke diese blasse Kernbotschaft mit zwei rhetorischen Mitteln deiner Wahl (z.B. Dreierfigur, Kontrast, Anapher, rhetorische Frage): „Das neue CRM-System bringt einige Vorteile für den Vertrieb und sollte deshalb eingeführt werden."',
          placeholder: 'Deine verstärkte Kernbotschaft …',
          sampleSolution:
            '„Wie viele Deals wollen wir noch verlieren, weil niemand den Kunden wirklich kennt? Das neue CRM gibt uns drei Dinge, die uns heute fehlen: den vollständigen Kundenblick, die richtige Priorität, den schnelleren Abschluss. Es geht nicht darum, mehr Daten zu sammeln – es geht darum, endlich mit ihnen zu verkaufen."',
          checklist: [
            'Ich habe mindestens zwei unterschiedliche rhetorische Mittel bewusst eingesetzt.',
            'Ich kann die eingesetzten Mittel benennen (z.B. rhetorische Frage, Dreierfigur, Kontrast).',
            'Meine Botschaft ist konkreter und merkfähiger als das Original.',
            'Die Formulierung klingt nach mir und nicht auswendig gelernt.',
          ],
        },
        {
          kind: 'scenario',
          id: 'rhetoric-devices-s2',
          situation:
            'Anforderungs-Workshop mit dem Einkauf. Du hast zweimal erklärt, warum die neue Freigabe-App ein Rollen- und Berechtigungskonzept braucht. Die Key-Userin Frau Lindner sagt: „Ich verstehe immer noch nicht, wozu das gut sein soll. Bei uns darf doch jeder alles." Die anderen nicken. Wie machst du weiter?',
          choices: [
            {
              text: 'Du erklärst es ein drittes Mal, diesmal langsamer und mit einer Folie, auf der alle Rollen, Rechte und Freigabegrenzen in einer Tabelle stehen. Danach bittest du um Fragen zu den einzelnen Zeilen.',
              quality: 'ok',
              feedback:
                'Sachlich richtig, und manchen hilft die Tabelle. Aber du gehst denselben Weg, der schon zweimal nicht angekommen ist. Wenn ein Fachbegriff nicht verstanden wird, hilft ein Bild meist mehr als eine dritte, genauere Erklärung.',
            },
            {
              text: 'Du nimmst ein Bild aus dem Alltag: „Das Rollenkonzept ist ein Schlüsselbund. Jeder bekommt die Schlüssel für seine Arbeit, heute haben alle den Generalschlüssel." Dann fragst du, welche Türen der Einkauf braucht.',
              quality: 'best',
              feedback:
                'Die Metapher übersetzt den abstrakten Begriff in etwas, das jeder kennt, und sie trägt den Kernpunkt: Zugriff nach Aufgabe. Mit der Rückfrage bist du sofort wieder in der Sache, und der Fachbereich arbeitet im Bild weiter.',
            },
            {
              text: 'Du stellst eine rhetorische Frage, damit der Ernst der Lage klar wird: „Wollen Sie wirklich, dass jeder Praktikant Bestellungen über 50.000 Euro freigeben und Lieferanten löschen kann?" Dann wartest du die Wirkung ab.',
              quality: 'bad',
              feedback:
                'Die Frage klingt nach Vorwurf und stellt die bisherige Arbeitsweise des Einkaufs bloß. Frau Lindner kann still antworten: „Bisher ist nie etwas passiert." Eine rhetorische Frage wirkt nur, wenn die Zuhörer sie von sich aus in deinem Sinn beantworten.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'rhetoric-devices-f2',
          task: 'Nimm eine eigene Präsentation, Demo oder wichtige E-Mail aus den kommenden Tagen oder den letzten Wochen. Schreibe drei Dinge auf: 1. deine Kernbotschaft nüchtern in einem Satz, 2. dieselbe Botschaft mit einem rhetorischen Mittel verstärkt, 3. einen Schlusssatz mit einem zweiten Mittel. Benenne beide Mittel.',
          placeholder:
            'Anlass: …\nKernbotschaft nüchtern: …\nVerstärkt (Mittel: …): …\nSchlusssatz (Mittel: …): …',
          sampleSolution:
            'Hier gibt es nicht die eine richtige Lösung. Ein Beispiel:\n\nAnlass: Sprint-Review am Donnerstag. Der Fachbereich soll den Umfang für den Go-live einfrieren.\nKernbotschaft nüchtern: Wenn weiter neue Anforderungen dazukommen, ist der Go-live im Mai nicht zu halten.\nVerstärkt (Kontrast): „Wir haben kein Entwicklungsproblem, wir haben ein Entscheidungsproblem. Jede neue Anforderung schiebt den Go-live nach hinten."\nSchlusssatz (Anapher und Dreierfigur): „Die Kernprozesse laufen. Die Schnittstelle läuft. Die Tests laufen. Was wir heute brauchen, ist Ihr Ja zum jetzigen Umfang."\n\nAlles dazwischen, also Demo, Zahlen und offene Punkte, bleibt sachlich.',
          checklist: [
            'Meine nüchterne Kernbotschaft passt in einen Satz und enthält eine klare Aussage.',
            'Ich habe zwei verschiedene Mittel eingesetzt und kann sie benennen.',
            'Die verstärkte Fassung sagt inhaltlich dasselbe wie die nüchterne, nur merkbarer.',
            'Ich habe beide Sätze laut gesprochen, und sie klingen nach mir.',
            'Ich weiß, an welchen Stellen die Sätze stehen, und der Rest bleibt sachlich.',
          ],
        },
      ],
    },
    {
      id: 'rhetoric-fillers',
      title: 'Füllwörter & Weichmacher',
      theory: [
        {
          kind: 'text',
          heading: 'Eine klare Empfehlung, die als Unsicherheit ankommt',
          body: 'Jour fixe mit dem Kunden. Der Architekt Herr Brandt fragt: „Was empfehlen Sie: Bauen wir die Offline-Fähigkeit jetzt oder in Phase 2?" Du hast das am Vortag durchgerechnet und bist dir sicher. Du sagst: „Ähm, also ich würde sagen, man könnte das eigentlich vielleicht eher in Phase 2 machen, das wäre quasi irgendwie sicherer." Herr Brandt nickt langsam: „Dann prüfen wir das intern noch einmal." Zwei Wochen später fehlt die Entscheidung immer noch.\n\nDeine Empfehlung war begründet. Angekommen ist: Der Berater weiß es selbst nicht genau. In dieser Lektion lernst du, Füllwörter und Weichmacher bei dir zu erkennen, sie durch Pause und klare Sätze zu ersetzen und echte Unsicherheit so zu benennen, dass sie dich nicht schwächt.',
        },
        {
          kind: 'text',
          heading: 'Zwei Sorten, eine Wirkung',
          body: '„Ähm, ich würde sagen, das ist eigentlich ein ganz guter Vorschlag, den wir vielleicht quasi mal irgendwie prüfen sollten." Dieser Satz enthält eine klare Botschaft – aber sie erstickt unter Füllwörtern und Weichmachern. Was ankommt: Unsicherheit.\n\nFüllwörter überbrücken Denkzeit und tragen keinen Inhalt. Weichmacher tragen Inhalt, nur den falschen: Sie nehmen eine Aussage zurück, während du sie machst. Beides ist kein Schönheitsfehler, sondern ein Wirkungsproblem: Es verwässert Botschaften, kostet Glaubwürdigkeit und lädt das Gegenüber ein, deine Aussagen nicht ernst zu nehmen. Beides lässt sich systematisch abtrainieren.',
        },
        {
          kind: 'text',
          heading: 'Füllwörter: ähm, halt, quasi und Co.',
          body: 'Füllwörter wie „ähm", „äh", „halt", „quasi", „sozusagen", „irgendwie" entstehen aus einem einfachen Reflex: Das Gehirn braucht einen Moment zum Denken, und der Mund überbrückt die Stille mit Geräusch. Die Angst dahinter: Stille könnte als Blackout wirken oder das Gegenüber zum Unterbrechen einladen.\n\nDie Wahrheit ist umgekehrt: Ein „ähm" alle paar Sekunden fällt jedem auf – eine kurze Denkpause wirkt dagegen souverän und überlegt. Deshalb lautet die wichtigste Technik: Ersetze das Füllwort durch die Pause. Wo du „ähm" sagen würdest, schließe den Mund und denke in Ruhe. Das fühlt sich anfangs seltsam an, wirkt aber sofort professioneller.\n\nEs geht um die Häufung: Ein Füllwort hier und da gehört zum freien Sprechen und stört niemanden. Der erste Schritt ist Bewusstheit: Die meisten Menschen kennen ihre eigenen Füllwörter nicht. Eine kurze Audioaufnahme oder ein ehrlicher Kollege, der mitzählt, deckt sie schonungslos auf.',
        },
        {
          kind: 'text',
          heading: 'Weichmacher und die Konjunktiv-Falle',
          body: 'Noch tückischer als Füllwörter sind Weichmacher: Wörter, die eine klare Aussage vorsorglich abschwächen. „Eigentlich" sät Zweifel („Eigentlich bin ich überzeugt" heißt: so richtig nicht). „Vielleicht" und „eventuell" machen aus Vorschlägen Bitten. „Nur" macht sich selbst klein („Ich habe da nur eine kleine Anmerkung"). „Ein bisschen", „relativ", „ziemlich" nehmen jeder Aussage die Kante.\n\nDie Königsdisziplin der Selbstverzwergung ist die Konjunktiv-Falle: „Ich würde sagen, dass …", „Ich würde vorschlagen …", „Man könnte eventuell …". Der Konjunktiv signalisiert: Ich stehe nicht wirklich hinter dem, was ich sage. Dabei ist die Lösung simpel: Sag es einfach. Aus „Ich würde vorschlagen, dass wir das Projekt stoppen" wird „Ich schlage vor, das Projekt zu stoppen" – gleicher Inhalt, deutlich mehr Wirkung. Aktive, klare Sprache heißt nicht, unhöflich zu sein. Höflichkeit liegt im Ton und im Respekt, nicht im Weichspülen der eigenen Position.',
        },
        {
          kind: 'table',
          headers: ['Weichgespült', 'Klar und aktiv'],
          rows: [
            [
              '„Ich würde sagen, das Angebot ist eigentlich ganz gut."',
              '„Das Angebot überzeugt mich."',
            ],
            [
              '„Vielleicht könnten wir eventuell mal über das Budget sprechen?"',
              '„Lass uns über das Budget sprechen – passt Donnerstag?"',
            ],
            [
              '„Ich habe da nur eine kleine Anmerkung …"',
              '„Mir ist ein wichtiger Punkt aufgefallen."',
            ],
            [
              '„Man müsste das halt irgendwie mal priorisieren."',
              '„Ich schlage vor, wir priorisieren das in der nächsten Planung."',
            ],
            ['„Das ist quasi ein bisschen ein Problem für uns."', '„Das ist ein Problem für uns."'],
          ],
        },
        {
          kind: 'example',
          title: 'Vorschlag im Teammeeting einbringen',
          good: '„Ich schlage vor, dass wir die Release-Termine auf monatlich umstellen. Das reduziert den Testaufwand und gibt dem Kunden Planbarkeit. Was spricht aus eurer Sicht dagegen?"',
          bad: '„Also, ähm, ich würde jetzt einfach mal sagen, man könnte ja vielleicht eventuell darüber nachdenken, ob wir die Releases nicht irgendwie ein bisschen anders takten sollten, oder so."',
          note: 'Die klare Fassung nennt den Vorschlag, zwei Gründe und lädt mit einer offenen Frage zum Widerspruch ein. Damit ist sie höflicher als die weiche: Die Kollegen wissen, worüber sie reden sollen.',
        },
        {
          kind: 'example',
          title: 'Im Jour fixe: die Empfehlung an den Architekten',
          bad: '„Ähm, also ich würde sagen, man könnte das eigentlich vielleicht eher in Phase 2 machen, das wäre quasi irgendwie sicherer."',
          good: '„Ich empfehle Phase 2. Die Offline-Fähigkeit verdoppelt den Testaufwand, und der Go-live im März hätte dann keinen Puffer mehr. Bis dahin arbeiten im Außendienst nur fünf Pilotnutzer, die kommen mit Netz aus."',
          note: 'Erst die Empfehlung, dann zwei Gründe. Herr Brandt kann zustimmen oder widersprechen, muss aber nichts mehr intern prüfen lassen, um herauszufinden, was du meinst.',
        },
        {
          kind: 'text',
          heading: 'Klar heißt nicht: sicherer, als du bist',
          body: 'Weichmacher zu streichen heißt nicht, Gewissheit vorzutäuschen. Als Berater bist du oft wirklich unsicher: Die Schnittstelle kennst du noch nicht, die Schätzung hängt an einer offenen Frage. Dann gehört die Unsicherheit in den Satz, aber an eine einzige Stelle und mit Namen. Sag, was du weißt, was offen ist und bis wann du es klärst. Weichmacher verteilen den Zweifel dagegen über den ganzen Satz, und der Kunde kann nicht mehr unterscheiden, was feststeht.\n\nAuch der Konjunktiv ist nicht überall eine Falle. In einer Bitte ist er schlicht höflich: „Könnten Sie mir die Testdaten bis Freitag schicken?" Zum Problem wird er, wenn du damit deine eigene Meinung, Empfehlung oder Schätzung einleitest.',
        },
        {
          kind: 'matrix',
          title: 'Wie sicher bist du, und wie klingst du?',
          xAxis: { label: 'Deine Formulierung', low: 'weich', high: 'klar' },
          yAxis: { label: 'Deine Sicherheit in der Sache', low: 'unsicher', high: 'sicher' },
          cells: {
            topLeft: {
              label: 'Verschenkte Wirkung',
              text: 'Du weißt es und klingst, als würdest du raten.',
            },
            topRight: {
              label: 'Klare Aussage',
              text: 'Du weißt es und sagst es: Empfehlung, Grund, Punkt.',
              highlight: true,
            },
            bottomLeft: {
              label: 'Nebel',
              text: 'Niemand erkennt, was feststeht und was offen ist.',
            },
            bottomRight: {
              label: 'Benannte Unsicherheit',
              text: 'Du sagst, was du weißt, was offen ist und bis wann du es klärst.',
            },
          },
          caption:
            'Weichmacher schieben dich nach links, egal wie sicher du bist. Das Ziel ist die rechte Spalte.',
        },
        {
          kind: 'example',
          title: 'Aufwandsschätzung für den Kunden, wenn du es noch nicht weißt',
          bad: '„Das müsste eigentlich relativ schnell gehen, vielleicht so zwei, drei Tage, würde ich mal sagen. Kommt halt ein bisschen drauf an."',
          good: '„Die Maske kostet drei Tage, das steht. Offen ist die Schnittstelle zum Lagersystem, die kenne ich noch nicht. Ich spreche morgen mit Ihrem Schnittstellen-Team und nenne Ihnen am Mittwoch eine belastbare Zahl."',
          note: 'Beide Fassungen sind unsicher, aber nur die zweite sagt, worin. Der Kunde weiß, was er einplanen kann, was noch fehlt und wann er es bekommt.',
        },
        {
          kind: 'example',
          title: 'Im Chat an die Key-Userin: Freigabe der Testfälle',
          bad: '„Hallo Frau Kaya, ich wollte nur mal kurz nachfragen, ob Sie vielleicht schon dazu gekommen sind, sich die Testfälle anzuschauen? Wäre super, wenn das eventuell diese Woche noch irgendwie klappen könnte. Aber kein Stress!"',
          good: '„Hallo Frau Kaya, ich brauche Ihre Freigabe der Testfälle bis Donnerstag, 12 Uhr. Dann starten wir am Freitag wie geplant in den Abnahmetest. Schaffen Sie das? Wenn es eng wird, rufe ich Sie an, und wir gehen die offenen Fälle zusammen durch."',
          note: 'Die weiche Nachricht nennt weder Termin noch Grund und erlaubt mit „kein Stress" ausdrücklich das Liegenlassen. Die klare bleibt freundlich und bietet Hilfe an. Schriftlich kannst du vor dem Senden nach „nur", „mal" und „eventuell" suchen und sie streichen.',
        },
        {
          kind: 'text',
          heading: 'Welches Muster ist deins?',
          body: 'Meist sind es ein oder zwei Muster, die sich unter Druck von selbst einschalten. Geh die Tabelle mit deinem letzten Kundentermin im Kopf durch. Die letzte Zeile ist die Gegenrichtung: Wer mit den Weichmachern auch Begründung und Rückfrage streicht, klingt schroff statt klar.',
        },
        {
          kind: 'spectrum',
          title: 'Klar liegt zwischen weichgespült und schroff',
          lowPole: 'zu viele Wörter um die Aussage',
          highPole: 'nur noch die Aussage',
          zones: [
            {
              label: 'Weichgespült',
              text: 'Füllwörter, Weichmacher und Konjunktiv nehmen die Aussage zurück.',
            },
            {
              label: 'Klar',
              text: 'Klare Aussage, ein Grund, eine Frage. Der Ton bleibt freundlich.',
              highlight: true,
            },
            {
              label: 'Schroff',
              text: 'Einsilbige Sätze. Begründung und Rückfrage fehlen.',
            },
          ],
          caption:
            'Gestrichen werden nur die Wörter, die deine Aussage abschwächen. Grund und Rückfrage bleiben stehen.',
        },
        {
          kind: 'table',
          headers: ['Gewohnheit', 'Daran erkennst du sie', 'Gegenmittel'],
          rows: [
            [
              'Stille füllen',
              'Deine Antworten beginnen mit „Also" oder „Ähm", bevor der Satz im Kopf fertig ist.',
              'Erst einatmen, dann sprechen.',
            ],
            [
              'Vorsorglich abschwächen',
              'Du hängst „eigentlich", „irgendwie" oder „oder so" an Aussagen, bei denen du dir sicher bist.',
              'Den Satz bis zum Punkt sprechen und die Stimme am Ende senken.',
            ],
            [
              'Sich klein machen',
              'Deine Beiträge beginnen mit „nur", „kurz" oder „Ich bin kein Experte, aber".',
              'Den Vorspann streichen und mit der Aussage anfangen.',
            ],
            [
              'Hinter „man" verstecken',
              '„Man müsste mal …", und nach dem Meeting fühlt sich niemand zuständig.',
              '„Ich schlage vor" sagen und ergänzen, wer es bis wann erledigt.',
            ],
            [
              'Überkorrektur',
              'Deine Sätze werden einsilbig, Begründung und Rückfrage fehlen.',
              'Klare Aussage, ein Grund, eine Frage. Der Ton bleibt freundlich.',
            ],
          ],
        },
        {
          kind: 'text',
          heading: 'Im Gespräch und im Training',
          body: 'Im Gespräch selbst helfen drei Handgriffe:\n\n1. Frage gehört: einatmen, Mund zu, denken. Dann erst sprechen.\n2. Mit der Aussage beginnen, nicht mit „Also": „Ich empfehle …", „Ja.", „Nein, weil …".\n3. Am Satzende aufhören, ohne „oder so" hinterher.\n\nFüllwörter und Weichmacher sind Automatismen. Unter Druck fällst du ins alte Muster zurück, deshalb reicht der feste Vorsatz für die nächste wichtige Präsentation nicht. Geübt wird, wo nichts auf dem Spiel steht:\n\n1. Nimm zwei Minuten aus einem Call auf oder lass einen Kollegen mitzählen.\n2. Such dir ein einziges Muster aus, zum Beispiel „eigentlich".\n3. Ersetze eine Woche lang im Daily und in Alltagsgesprächen genau dieses Muster durch Pause oder Punkt.\n4. Schreib wichtige Aussagen vor dem Termin einmal auf, ohne Konjunktiv und ohne Weichmacher.',
        },
        {
          kind: 'phrases',
          title: 'Sätze zum Mitnehmen',
          items: [
            {
              situation: 'Du gibst eine Empfehlung ab',
              phrase: 'Ich empfehle Variante B, und zwar aus zwei Gründen.',
            },
            {
              situation: 'Du brauchst Zeit zum Denken',
              phrase: 'Lassen Sie mich einen Moment überlegen.',
            },
            {
              situation: 'Du weißt etwas noch nicht',
              phrase:
                'Das weiß ich noch nicht. Ich kläre es bis Mittwoch und melde mich bei Ihnen.',
            },
            {
              situation: 'Du siehst etwas anders als der Kunde',
              phrase: 'Ich sehe das anders, und ich sage Ihnen, warum.',
            },
            {
              situation: 'Du wirst im Interview nach deiner Erfahrung gefragt',
              phrase:
                'Das habe ich in zwei Projekten gemacht. Im letzten war ich dafür verantwortlich.',
            },
            {
              situation: 'Du musst einen Termin ablehnen',
              phrase: 'Bis Freitag schaffe ich das nicht. Montag kann ich zusagen.',
            },
          ],
        },
        {
          kind: 'keypoints',
          title: 'Das Wichtigste in Kürze',
          points: [
            'Füllwörter (ähm, halt, quasi) überbrücken Denkpausen – die Pause selbst wirkt souveräner als jedes Füllwort.',
            'Weichmacher („eigentlich", „vielleicht", „nur", „ein bisschen") verwässern Botschaften und signalisieren Unsicherheit.',
            'Die Konjunktiv-Falle vermeiden: „Ich schlage vor" statt „Ich würde vorschlagen".',
            'Echte Unsicherheit benennen statt verteilen: was du weißt, was offen ist, bis wann du es klärst.',
            'Erster Schritt ist Bewusstheit: Aufnahme anhören oder mitzählen lassen – die eigenen Muster kennt man nicht.',
            'Klare Sprache ist nicht unhöflich: Höflichkeit liegt im Ton, nicht im Weichspülen der Aussage.',
          ],
        },
      ],
      exercises: [
        {
          kind: 'quiz',
          id: 'rhetoric-fillers-q1',
          question: 'Was ist der wirksamste Ersatz für Füllwörter wie „ähm"?',
          options: [
            {
              text: 'Die bewusste Pause: Mund schließen, in Ruhe denken – das wirkt souveräner als jedes Überbrückungsgeräusch.',
              correct: true,
              explanation:
                'Richtig. Das Füllwort entsteht aus der Angst vor Stille – dabei wirkt genau diese Stille auf das Publikum überlegt und kontrolliert. Pause statt „ähm" ist die zentrale Technik.',
            },
            {
              text: 'Schneller sprechen, damit gar keine Lücken entstehen, die man füllen müsste.',
              correct: false,
              explanation:
                'Höheres Tempo erhöht den Denkdruck und produziert meist noch mehr Füllwörter – außerdem wirkt Dauertempo gehetzt. Die Lösung ist die Pause, nicht die Flucht nach vorn.',
            },
            {
              text: 'Füllwörter durch gehobenere Varianten wie „gewissermaßen" oder „in gewisser Weise" ersetzen.',
              correct: false,
              explanation:
                'Das sind nur Füllwörter im Anzug – sie verwässern die Aussage genauso. Das Ziel ist nicht ein eleganteres Überbrückungsgeräusch, sondern die souveräne Stille.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'rhetoric-fillers-q2',
          question:
            'Warum ist die Formulierung „Ich würde vorschlagen, dass wir den Anbieter wechseln" problematisch?',
          options: [
            {
              text: 'Der Konjunktiv „würde" schwächt die Aussage ab und signalisiert, dass der Sprecher nicht voll hinter seinem Vorschlag steht.',
              correct: true,
              explanation:
                'Genau – das ist die Konjunktiv-Falle. „Ich schlage vor, den Anbieter zu wechseln" transportiert denselben Inhalt mit deutlich mehr Überzeugungskraft, ohne unhöflich zu sein.',
            },
            {
              text: 'Der Satz ist grammatikalisch falsch – „würde" darf nur in Fragen verwendet werden.',
              correct: false,
              explanation:
                'Grammatikalisch ist der Satz korrekt. Das Problem liegt in der Wirkung: Der Konjunktiv nimmt dem Vorschlag die Verbindlichkeit und dem Sprecher die Überzeugungskraft.',
            },
            {
              text: 'Vorschläge sollte man nie selbst machen, sondern immer die Gruppe entscheiden lassen.',
              correct: false,
              explanation:
                'Vorschläge machen ist ausdrücklich erwünscht und ein Zeichen von Initiative – es geht nur darum, sie klar zu formulieren statt im Konjunktiv zu verstecken.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'rhetoric-fillers-q3',
          question: 'Was ist der erste Schritt, um die eigenen Füllwörter loszuwerden?',
          options: [
            {
              text: 'Bewusstheit herstellen: eine kurze Audioaufnahme anhören oder einen Kollegen mitzählen lassen – die eigenen Muster kennt man selbst nicht.',
              correct: true,
              explanation:
                'Richtig. Füllwörter sind Automatismen unterhalb der Selbstwahrnehmung: Die meisten Menschen schätzen ihre „ähm"-Frequenz dramatisch zu niedrig ein. Ohne ehrliche Bestandsaufnahme trainierst du am falschen Muster.',
            },
            {
              text: 'Sofort in der nächsten wichtigen Präsentation auf alle Füllwörter verzichten – der feste Wille reicht.',
              correct: false,
              explanation:
                'Unter Druck fallen Automatismen zurück in alte Muster – reiner Wille ohne Bestandsaufnahme und Üben in stressfreien Situationen scheitert fast immer und frustriert doppelt.',
            },
            {
              text: 'Ein Rhetorikseminar buchen – ohne professionelle Begleitung lassen sich Sprechmuster nicht verändern.',
              correct: false,
              explanation:
                'Ein Seminar kann helfen, ist aber nicht der erste Schritt und auch nicht nötig: Smartphone-Aufnahme plus gezieltes Üben im Alltag kostet nichts und wirkt schneller als ein Seminartag pro Jahr.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'rhetoric-fillers-q4',
          question:
            'Warum sind Weichmacher wie „eigentlich", „nur" oder „ein bisschen" mehr als ein Schönheitsfehler?',
          options: [
            {
              text: 'Sie verwässern die Botschaft und signalisieren Unsicherheit – „Eigentlich bin ich überzeugt" heißt beim Zuhörer: so richtig nicht.',
              correct: true,
              explanation:
                'Richtig. Weichmacher sind ein Wirkungsproblem: Sie laden das Gegenüber ein, die Aussage nicht ernst zu nehmen – und machen den Sprecher kleiner, als er ist („Ich habe da nur eine kleine Anmerkung").',
            },
            {
              text: 'Sie sind grammatikalisch falsch und gehören deshalb nicht in professionelle Sprache.',
              correct: false,
              explanation:
                'Grammatikalisch ist an „eigentlich" nichts auszusetzen – das Problem ist die Wirkung: Das Wort sät Zweifel an der eigenen Aussage, genau dort, wo Klarheit gefragt wäre.',
            },
            {
              text: 'Sie sind unhöflich – wer abschwächt, wirkt herablassend gegenüber dem Gesprächspartner.',
              correct: false,
              explanation:
                'Eher umgekehrt: Viele nutzen Weichmacher aus falsch verstandener Höflichkeit. Doch Höflichkeit liegt im Ton und im Respekt – nicht im Weichspülen der eigenen Position.',
            },
          ],
        },
        {
          kind: 'scenario',
          id: 'rhetoric-fillers-s1',
          situation:
            'Nach deiner Präsentation nimmt dich dein Mentor beiseite: „Inhaltlich stark – aber du hast 25-mal ‚ähm‘ gesagt und fast jeden Vorschlag mit ‚Ich würde sagen, vielleicht sollten wir …‘ begonnen. Das untergräbt deine Wirkung." Du willst das ändern. Wie packst du es an?',
          choices: [
            {
              text: 'Du machst dir deine Muster erst bewusst: Du nimmst die nächsten Meetings-Beiträge auf bzw. bittest einen Kollegen mitzuzählen, übst dann gezielt „Pause statt ähm" in Alltagsgesprächen und formulierst wichtige Aussagen vorab einmal schriftlich ohne Konjunktiv.',
              quality: 'best',
              feedback:
                'Sehr gut: Bewusstheit zuerst, dann gezieltes Training im Alltag – genau so funktioniert Verhaltensänderung beim Sprechen. Die schriftliche Vorbereitung wichtiger Aussagen ohne Weichmacher baut zudem neue Formulierungsmuster auf, die unter Druck abrufbar sind.',
            },
            {
              text: 'Du nimmst dir fest vor, in der nächsten Präsentation einfach auf alle Füllwörter zu verzichten – jetzt, wo du es weißt, wird das schon klappen.',
              quality: 'ok',
              feedback:
                'Der Vorsatz ist gut, aber Füllwörter sind Automatismen – reiner Wille unter Präsentationsdruck reicht selten. Ohne Zwischenschritt (Üben in stressfreien Alltagssituationen, Feedback, Aufnahme) wirst du in alte Muster zurückfallen und bist dann doppelt frustriert.',
            },
            {
              text: 'Du schreibst dir künftig jede Präsentation Wort für Wort auf und liest sie ab – dann können sich keine Füllwörter einschleichen.',
              quality: 'bad',
              feedback:
                'Damit tauschst du ein Problem gegen ein größeres: Abgelesene Vorträge verlieren Blickkontakt, Natürlichkeit und Wirkung – und in der Fragerunde, wo du frei sprechen musst, sind die Füllwörter trotzdem da. Trainiere die Ursache, nicht das Symptom.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'rhetoric-fillers-f1',
          task: 'Befreie diese Aussage von allen Füllwörtern und Weichmachern und formuliere sie klar und aktiv: „Also, ich würde halt sagen, dass wir eigentlich vielleicht mal schauen sollten, ob wir das Reporting nicht irgendwie ein bisschen automatisieren könnten, weil das ja quasi schon relativ viel Zeit frisst."',
          placeholder: 'Deine klare, aktive Version …',
          sampleSolution:
            '„Ich schlage vor, dass wir das Reporting automatisieren. Es kostet uns aktuell rund einen Tag pro Woche – diese Zeit können wir besser nutzen. Ich habe zwei Tools recherchiert und stelle sie gern nächste Woche vor."',
          checklist: [
            'Ich habe alle Füllwörter gestrichen (also, halt, irgendwie, quasi, mal).',
            'Ich habe alle Weichmacher entfernt (eigentlich, vielleicht, ein bisschen, relativ).',
            'Ich habe den Konjunktiv durch eine aktive Formulierung ersetzt („Ich schlage vor" statt „ich würde sagen").',
            'Die Kernaussage ist in einem Satz erkennbar.',
            'Der Ton bleibt respektvoll – klar heißt nicht ruppig.',
          ],
        },
        {
          kind: 'scenario',
          id: 'rhetoric-fillers-s2',
          situation:
            'Qualifizierungsinterview beim Kunden. Die Projektleiterin Frau Okafor fragt: „Wie sicher sind Sie bei der Anbindung von SAP an Mendix?" Du hast in drei Projekten Schnittstellen über REST und OData gebaut, zwei davon laufen produktiv. Mit IDocs hast du noch nie gearbeitet. Was antwortest du?',
          choices: [
            {
              text: '„Also, eigentlich habe ich da schon einiges gemacht, ich würde sagen, das müsste grundsätzlich irgendwie gehen. Das ist halt immer ein bisschen projektabhängig, aber vielleicht kriegt man das hin."',
              quality: 'bad',
              feedback:
                'Hier ist nicht mehr zu erkennen, was du kannst. „Eigentlich", „irgendwie", „vielleicht" und der Konjunktiv verteilen Zweifel über die ganze Antwort, auch über den Teil, in dem du sicher bist. Die Lücke bei IDocs bleibt trotzdem ungenannt.',
            },
            {
              text: '„Ich bin jetzt kein SAP-Experte, aber ich habe schon ein paar Schnittstellen über REST und OData gebaut, zwei laufen auch produktiv. IDocs kenne ich leider nur ein bisschen aus der Theorie."',
              quality: 'ok',
              feedback:
                'Inhaltlich ehrlich und fast dasselbe wie die beste Antwort. Aber „kein Experte", „ein paar", „leider" und „nur ein bisschen" machen drei Projekte kleiner, als sie sind. Frau Okafor behält den Vorspann im Ohr, nicht die Erfahrung.',
            },
            {
              text: '„Mit REST und OData bin ich sicher: drei Projekte, zwei davon produktiv. Mit IDocs habe ich noch nicht gearbeitet. Brauchen Sie die, plane ich zu Beginn einen Tag mit Ihrem SAP-Team ein."',
              quality: 'best',
              feedback:
                'Du trennst sauber, was du kannst und was nicht, und nennst für die Lücke einen Plan. Das ist benannte Unsicherheit: Sie steht an einer Stelle und färbt nicht auf den Rest ab. Die klare Grenze macht den ersten Teil der Antwort glaubwürdiger.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'rhetoric-fillers-f2',
          task: 'Denk an eine Aussage, die du in den letzten Wochen weichgespült hast oder die in den kommenden Tagen ansteht: eine Empfehlung, eine Schätzung, ein Nein oder eine Bitte an den Kunden. Schreib sie zuerst so auf, wie du sie spontan sagen würdest, und dann klar und aktiv. Wenn du in einem Punkt wirklich unsicher bist, benenne genau diesen Punkt.',
          placeholder:
            'Situation: …\nSpontan würde ich sagen: …\nKlar und aktiv: …\nOffen ist (falls zutreffend): …',
          sampleSolution:
            'Hier gibt es nicht die eine richtige Lösung. Ein Beispiel:\n\nSituation: Im Sprint-Planning will der Product Owner noch zwei Storys in den Sprint nehmen. Ich halte das für zu viel.\nSpontan würde ich sagen: „Hm, also ich weiß nicht, das könnte eventuell ein bisschen eng werden, vielleicht schauen wir einfach mal, wie weit wir kommen."\nKlar und aktiv: „Beide Storys passen nicht mehr in den Sprint. Wir sind mit 34 Punkten schon über unserem Schnitt. Ich schlage vor, wir nehmen eine der beiden auf und schieben die andere in den nächsten Sprint. Welche ist dir wichtiger?"\nOffen ist: Ob der Export wirklich fünf Punkte kostet, weiß ich erst morgen nach dem Gespräch mit dem Schnittstellen-Team. Das sage ich dazu.',
          checklist: [
            'Meine klare Fassung beginnt mit der Aussage, nicht mit einem Vorspann.',
            'Ich habe Füllwörter, Weichmacher und den Konjunktiv bei meiner eigenen Position gestrichen.',
            'Ich nenne mindestens einen Grund und bleibe im Ton freundlich.',
            'Echte Unsicherheit habe ich an einer Stelle benannt: was offen ist und bis wann ich es kläre.',
            'Ich habe die klare Fassung einmal laut gesprochen.',
          ],
        },
      ],
    },
  ],
}
