import type { Module } from '@/types/content'

export const presentationMindset: Module = {
  id: 'presentation-mindset',
  title: 'Mindset für den Auftritt',
  description:
    'Wie du vorne stehst, entscheidet sich im Kopf: als Gastgeber auftreten statt als Prüfling, dich auf eine klare Aussage festlegen, statt dich abzusichern, bei Pannen und gekürzter Zeit handlungsfähig bleiben – und Auftrittssicherheit Stufe für Stufe aufbauen, statt Präsentationen auszuweichen.',
  category: 'presentation',
  lessons: [
    {
      id: 'stage-role',
      title: 'Vom Prüfling zum Gastgeber: wofür du vorne stehst',
      theory: [
        {
          kind: 'text',
          heading: 'Ben besteht eine Prüfung, die niemand abnimmt',
          body: 'Mittwoch, 10 Uhr, Besprechungsraum des Kunden. Ben, Consultant im zweiten Jahr, stellt dem Fachbereich Einkauf das neue Freigabe-Konzept vor. Zwölf Personen, zwanzig Minuten, alles gründlich vorbereitet. Während er spricht, läuft in seinem Kopf ein zweiter Kanal: „War der Satz gerade holprig? Wie klingt meine Stimme? Merken die, dass ich das zum ersten Mal allein mache?" Bei Folie 4 verzieht die Abteilungsleiterin Frau Albers das Gesicht. Ben spricht schneller und schiebt drei technische Details nach, nach denen niemand gefragt hat. Er überzieht um sieben Minuten, für Fragen bleibt keine Zeit.\n\nSein Kollege sagt danach: „Fachlich war alles richtig." Frau Albers sagt zu ihrer Stellvertreterin: „Ich weiß immer noch nicht, ob das mit unserer Vertretungsregel funktioniert." Genau das hatte sie sich bei Folie 4 gefragt.\n\nBen hat zwanzig Minuten lang eine Prüfung abgelegt. Nur hat im Raum niemand geprüft. Zwölf Menschen wollten wissen, was sich ab März für ihre Arbeit ändert. Diese Lektion handelt von der Rolle, die du dir selbst gibst, wenn du nach vorne gehst – und davon, wie du sie wechselst.',
        },
        {
          kind: 'text',
          heading: 'Zwei innere Rollen: Prüfling oder Gastgeber',
          body: 'Mit denselben Folien und derselben Vorbereitung kannst du in zwei sehr verschiedenen Rollen vorne stehen.\n\nAls Prüfling behandelst du das Publikum wie eine Kommission. Dein Ziel ist, keinen Fehler zu machen. Deine Aufmerksamkeit liegt bei dir: bei deiner Stimme, deinen Händen, dem Satz, der gerade nicht rund war.\n\nAls Gastgeber behandelst du das Publikum wie Gäste, die du durch ein Thema führst. Dein Ziel ist, dass sie mit etwas Brauchbarem hinausgehen. Deine Aufmerksamkeit liegt bei ihnen: Kommen sie mit? Was brauchen sie als Nächstes?\n\nDer Unterschied ist eine einzige Frage im Kopf. Der Prüfling fragt: „Wie wirke ich?" Der Gastgeber fragt: „Was brauchen sie gerade?"\n\nDie Psychologen David Clark und Adrian Wells haben 1995 beschrieben, was die erste Frage anrichtet: Wer sich in einer sozialen Situation bedroht fühlt, richtet die Aufmerksamkeit nach innen und beobachtet sich selbst. Dadurch entgehen ihm die tatsächlichen Signale der anderen, und er ersetzt sie durch Vermutungen – meist ungünstige. Ben hat Frau Albers gesehen, aber nicht wahrgenommen: Er hat ihr Gesicht als Note gelesen statt als Frage.',
        },
        {
          kind: 'table',
          headers: ['', 'Prüfling', 'Gastgeber'],
          rows: [
            [
              'Das Publikum ist …',
              'eine Kommission, die bewertet',
              'eine Runde von Gästen, die etwas mitnehmen will',
            ],
            [
              'Mein Ziel',
              'keinen Fehler machen',
              'dass sie danach etwas wissen oder entscheiden können',
            ],
            [
              'Meine Aufmerksamkeit',
              'bei mir: Stimme, Hände, Wirkung',
              'bei ihnen: Kommen sie mit?',
            ],
            [
              'Ein kritischer Blick heißt',
              '„Ich mache etwas falsch."',
              '„Da ist eine Frage offen."',
            ],
            [
              'Eine Zwischenfrage ist',
              'eine Störung oder ein Angriff',
              'ein Hinweis, was gebraucht wird',
            ],
            ['Erfolg heißt', 'fehlerfrei durchgekommen', 'die Kernbotschaft ist angekommen'],
          ],
        },
        {
          kind: 'spectrum',
          title: 'Drei Arten, vorne zu stehen',
          lowPole: 'sich verstecken',
          highPole: 'sich inszenieren',
          zones: [
            {
              label: 'Verstecken',
              text: 'Du sprichst zur Leinwand, liest vor und hoffst, nicht aufzufallen. Im Mittelpunkt stehen die Folien.',
            },
            {
              label: 'Gastgeben',
              text: 'Du führst durch das Thema, fragst nach und passt an. Im Mittelpunkt stehen die Zuhörer.',
              highlight: true,
            },
            {
              label: 'Glänzen',
              text: 'Du zeigst, was du alles weißt: Fachbegriffe, Tempo, Details. Im Mittelpunkt stehst du.',
            },
          ],
          caption:
            'Verstecken und Glänzen sehen gegensätzlich aus und haben dieselbe Wurzel: Die Aufmerksamkeit liegt bei dir. Ben ist bei Folie 4 vom einen ins andere gerutscht.',
        },
        {
          kind: 'text',
          heading: 'Der Scheinwerfer ist schwächer, als du denkst',
          body: 'Die Prüflings-Rolle lebt von einer Annahme: dass alle im Raum jede deiner Regungen genau verfolgen. Der Psychologe Thomas Gilovich und seine Kollegen haben das im Jahr 2000 überprüft. Studierende mussten ein peinliches T-Shirt tragen und einen Raum voller Kommilitonen betreten. Danach schätzten sie, dass knapp die Hälfte der Anwesenden das T-Shirt bemerkt habe. Tatsächlich war es etwa ein Viertel. Die Forscher nannten das den Spotlight-Effekt: Wir überschätzen, wie stark andere auf uns achten.\n\nIn der Lektion „Lampenfieber souverän nutzen" lernst du die verwandte Transparenz-Illusion kennen: Deine Nervosität ist von außen kaum sichtbar. Der Spotlight-Effekt geht einen Schritt weiter. Auch was sichtbar ist – der Versprecher, die falsche Folie, das rote Gesicht –, bekommt weniger Aufmerksamkeit, als du glaubst. Deine Zuhörer sind mit sich beschäftigt: mit ihrer eigenen Frage, dem nächsten Termin, der Nachricht auf dem Handy.\n\nDazu kommt: Das Publikum ist auf deiner Seite. Die Leute haben Zeit investiert und wollen, dass sie sich lohnt. Einem Redner beim Kämpfen zuzusehen ist auch für Zuhörer unangenehm. Was sie nach einer Woche noch wissen, ist nicht dein Versprecher, sondern ob sie verstanden haben, was sich für sie ändert.',
        },
        {
          kind: 'example',
          title: 'Selbstgespräch zwei Minuten vor dem Start',
          bad: '„Hoffentlich merkt keiner, dass ich das zum ersten Mal allein mache. Bloß keinen Fehler."',
          good: '„Zwölf Leute wollen wissen, was sich ab März für sie ändert. Das weiß ich, und das zeige ich ihnen jetzt."',
          note: 'Der erste Gedanke beschreibt eine Prüfung und legt als Ziel fest, etwas zu vermeiden. Der zweite beschreibt eine Aufgabe für andere. Er behauptet nicht, dass alles glattgeht – er richtet nur die Aufmerksamkeit dorthin, wo sie gebraucht wird.',
        },
        {
          kind: 'text',
          heading: 'Die Rolle legst du vor dem ersten Wort fest',
          body: 'Welche Rolle du einnimmst, entscheidet sich nicht erst auf der Bühne. Drei Handgriffe davor machen den Gastgeber wahrscheinlicher:\n\n1. Die Gastgeber-Frage beantworten. Schreibe vor jedem Auftritt einen Satz auf: „Nach meinem Vortrag können sie …". Die Lektion „Ziel & Zielgruppe bestimmen" zeigt, wie du das Ziel sauber herleitest. Hier geht es um die Wirkung auf dich: Wer eine Aufgabe für andere hat, beobachtet sich weniger.\n2. Früh da sein und Menschen begrüßen. Wer die ersten Teilnehmer an der Tür empfängt und zwei Sätze wechselt, spricht danach nicht mehr vor „dem Publikum", sondern vor Frau Albers, Herrn Vogt und zehn anderen.\n3. Eine Frage stellen, bevor du beginnst. „Was ist für Sie heute das Wichtigste?" liefert dir Material – und dein Kopf ist vom ersten Moment an bei den anderen.\n\nDie Rolle hält nicht von allein. Mitten im Vortrag rutschst du zurück, meist nach einem Stolperer oder einem Blick, den du nicht deuten kannst. Das ist normal. Entscheidend ist, dass du es bemerkst und den Rückweg kennst.',
        },
        {
          kind: 'flow',
          title: 'Mitten im Vortrag zurück in die Gastgeber-Rolle',
          steps: [
            {
              label: 'Bemerken',
              text: 'Das Signal: Du hörst dir selbst zu, bewertest deine Sätze, deutest Gesichter.',
            },
            {
              label: 'Blick heben',
              text: 'Eine Person ansehen und ihr den Gedanken zu Ende erklären.',
            },
            {
              label: 'Nach außen fragen',
              text: 'Im Kopf: „Was braucht sie gerade?" Oder laut: „Passt das zu Ihrem Ablauf?"',
            },
            {
              label: 'Anpassen',
              text: 'Auf die Antwort eingehen: vertiefen, kürzen oder überspringen.',
            },
          ],
          caption:
            'Das dauert einen Atemzug. Der zweite Schritt ist der Hebel: Sobald du wirklich jemanden ansiehst, hat dein Kopf wieder ein Gegenüber statt eines Spiegels.',
        },
        {
          kind: 'example',
          title: 'Folie 4: Frau Albers verzieht das Gesicht',
          bad: 'Du denkst: „Sie findet das Konzept schlecht." Du sprichst schneller und erklärst zur Sicherheit noch das Rollenmodell, die Datenbanktabellen und die Schnittstelle zum Altsystem.',
          good: 'Du sprichst den Satz zu Ende und wendest dich ihr zu: „Frau Albers, wie passt das zu Ihrem heutigen Ablauf – ist Ihre Vertretungsregel damit abgedeckt?"',
          note: 'Der Prüfling liest das Gesicht als Urteil und antwortet mit einem Kompetenzbeweis. Der Gastgeber liest es als offene Frage und stellt sie. Die Rückfrage kostet zehn Sekunden und hätte Bens ganzen Vortrag gerettet.',
        },
        {
          kind: 'example',
          title: 'Der erste Satz',
          bad: '„Ich hoffe, ich langweile Sie nicht. Ich versuche, mich kurz zu fassen – ich bin auch nicht der große Redner."',
          good: '„In zwanzig Minuten wissen Sie, was sich ab März bei der Freigabe für Sie ändert und was gleich bleibt. Fragen gern sofort."',
          note: 'Die erste Fassung bittet um Nachsicht – so beginnt ein Prüfling, der auf eine milde Note hofft. Sie lenkt die Aufmerksamkeit auf den Redner. Die zweite macht den Gästen ein Versprechen und sagt ihnen, wie sie sich beteiligen können.',
        },
        {
          kind: 'example',
          title:
            'Herr Vogt korrigiert dich vor allen: „Die Regel gilt erst ab 5.000 Euro, nicht ab 2.000."',
          bad: '„Ja, äh, genau, das hatte ich eigentlich auch so. In der alten Version der Folie stand das noch anders, da muss beim Kopieren etwas durcheinandergeraten sein, Entschuldigung."',
          good: '„Danke, Herr Vogt – 5.000 Euro ist richtig. Dann betrifft die Regel noch weniger Fälle, als ich gesagt habe. Für alle anderen Bestellungen bleibt es beim bisherigen Weg."',
          note: 'Der Prüfling hört einen Punktabzug und rechtfertigt sich. Der Gastgeber hört einen Gast, der mithilft, bedankt sich und baut die Korrektur in den Inhalt ein. Die Runde merkt sich nicht die falsche Zahl, sondern wie leicht du damit umgegangen bist.',
        },
        {
          kind: 'text',
          heading: 'Typische Muster – und wie du sie bei dir findest',
          body: 'Die Prüflings-Rolle erkennst du selten am Gefühl, eher an kleinen Gewohnheiten. Denk an deine letzten zwei, drei Präsentationen: Welches Muster kennst du?',
        },
        {
          kind: 'table',
          headers: ['Gewohnheit', 'Daran erkennst du sie', 'Gegenmittel'],
          rows: [
            [
              'Selbstbeobachtung',
              'Du hörst dir beim Sprechen zu und bewertest jeden Satz, während du schon den nächsten sagst.',
              'Eine Person ansehen und ihr den nächsten Gedanken zu Ende erklären.',
            ],
            [
              'Um Nachsicht bitten',
              'Dein Einstieg enthält eine Entschuldigung oder stapelt tief: „Ich bin kein großer Redner."',
              'Mit dem Nutzen für die Zuhörer beginnen: „In zwanzig Minuten wissen Sie …".',
            ],
            [
              'Kompetenzbeweis',
              'Du erklärst mehr Details, als jemand braucht – damit niemand denkt, du wüsstest es nicht.',
              'Bei jedem Detail fragen: Wem im Raum hilft das bei seiner Entscheidung?',
            ],
            [
              'Gesichter deuten',
              'Ein einzelner kritischer Blick bestimmt dein Tempo und deine Stimmung.',
              'Nachfragen statt deuten – und den Blick auf mehrere Personen verteilen.',
            ],
            [
              'Hinter Folien verstecken',
              'Du sprichst zur Leinwand und liest vor, was dort steht.',
              'Den Kernsatz jeder Folie frei und zum Publikum sagen, erst dann klicken.',
            ],
          ],
        },
        {
          kind: 'phrases',
          title: 'Sätze zum Mitnehmen',
          items: [
            {
              situation: 'Zwei Minuten vor dem Start (Selbstgespräch)',
              phrase: 'Die wollen etwas wissen, und ich weiß es. Was brauchen sie von mir?',
            },
            {
              situation: 'Du begrüßt die ersten Teilnehmer vor Beginn',
              phrase: 'Schön, dass Sie da sind. Was ist für Sie heute das Wichtigste?',
            },
            {
              situation: 'Dein erster Satz',
              phrase:
                'In zwanzig Minuten wissen Sie, was sich für Sie ändert und was gleich bleibt.',
            },
            {
              situation: 'Du siehst ein Stirnrunzeln und weißt nicht, was es bedeutet',
              phrase: 'Wie passt das zu Ihrem heutigen Ablauf?',
            },
            {
              situation: 'Jemand korrigiert dich vor der Runde',
              phrase: 'Danke, das ist richtig. Dann gilt für uns: …',
            },
            {
              situation: 'Du merkst, dass du dich selbst beobachtest (Selbstgespräch)',
              phrase: 'Blick heben. Wem erkläre ich das gerade?',
            },
          ],
        },
        {
          kind: 'keypoints',
          title: 'Das Wichtigste in Kürze',
          points: [
            'Mit denselben Folien stehst du als Prüfling oder als Gastgeber vorne. Der Unterschied ist die Frage im Kopf: „Wie wirke ich?" oder „Was brauchen sie gerade?"',
            'Aufmerksamkeit nach innen kostet dich die Signale der anderen. Du ersetzt sie durch Vermutungen – meist ungünstige.',
            'Verstecken und Glänzen haben dieselbe Wurzel: Die Aufmerksamkeit liegt bei dir statt bei den Zuhörern.',
            'Der Spotlight-Effekt: Andere achten viel weniger auf deine Stolperer, als du glaubst. Das Publikum will, dass sich seine Zeit lohnt.',
            'Die Rolle legst du vorher fest: einen Satz zum Nutzen aufschreiben, früh da sein, Menschen begrüßen, eine Frage stellen.',
            'Rutschst du mittendrin zurück: bemerken, Blick heben, nach außen fragen, anpassen.',
          ],
        },
      ],
      exercises: [
        {
          kind: 'quiz',
          id: 'stage-role-q1',
          question:
            'Zwei Kolleginnen halten denselben Vortrag mit denselben Folien. Die eine steht als Prüfling vorne, die andere als Gastgeberin. Worin unterscheiden sie sich nach dieser Lektion?',
          options: [
            {
              text: 'In der Richtung ihrer Aufmerksamkeit: Die eine beobachtet sich selbst, die andere achtet darauf, was die Zuhörer brauchen.',
              correct: true,
              explanation:
                'Genau. Vorbereitung und Inhalt sind gleich. Die Frage im Kopf – „Wie wirke ich?" oder „Was brauchen sie gerade?" – entscheidet, was beide im Raum überhaupt wahrnehmen.',
            },
            {
              text: 'In der Vorbereitung: Die Gastgeberin hat gründlicher geübt.',
              correct: false,
              explanation:
                'Ben war gründlich vorbereitet und stand trotzdem als Prüfling vorne. Die Rolle hängt nicht an der Menge der Vorbereitung, sondern daran, worauf du während des Vortrags achtest.',
            },
            {
              text: 'Im Talent: Die Gastgeberin ist von Natur aus die bessere Rednerin.',
              correct: false,
              explanation:
                'Die Rolle ist keine Begabung, sondern eine Entscheidung, die du vor dem Auftritt vorbereitest und im Vortrag immer wieder neu triffst.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'stage-role-q2',
          question: 'Was besagt der Spotlight-Effekt?',
          options: [
            {
              text: 'Wir überschätzen, wie stark andere auf unser Auftreten und unsere Patzer achten.',
              correct: true,
              explanation:
                'Richtig. Im Experiment von Gilovich und Kollegen glaubten die Versuchspersonen, knapp die Hälfte habe ihr peinliches T-Shirt bemerkt – tatsächlich war es etwa ein Viertel.',
            },
            {
              text: 'Wer im Mittelpunkt steht, wird vom Publikum grundsätzlich strenger beurteilt.',
              correct: false,
              explanation:
                'Das Gegenteil ist der Befund: Die Aufmerksamkeit der anderen ist schwächer, als es sich für die Person im Mittelpunkt anfühlt.',
            },
            {
              text: 'Nervosität ist von außen kaum sichtbar.',
              correct: false,
              explanation:
                'Das ist die Transparenz-Illusion aus der Lektion zum Lampenfieber. Der Spotlight-Effekt betrifft auch das, was sichtbar ist: Es wird schlicht weniger beachtet.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'stage-role-q3',
          question:
            'Ein Kollege liest seine Folien mit dem Rücken zum Publikum vor. Eine Kollegin wirft in jeder Präsentation mit Fachbegriffen um sich und zeigt jedes technische Detail. Was haben beide gemeinsam?',
          options: [
            {
              text: 'Bei beiden liegt die Aufmerksamkeit bei sich selbst statt bei den Zuhörern.',
              correct: true,
              explanation:
                'Genau. Verstecken will Blamage vermeiden, Glänzen will Kompetenz beweisen. Beides dreht sich um die eigene Wirkung – was die Zuhörer brauchen, kommt in beiden Fällen nicht vor.',
            },
            {
              text: 'Beide sind schlecht vorbereitet.',
              correct: false,
              explanation:
                'Gerade wer glänzen will, ist oft sehr gut vorbereitet. Es fehlt nicht an Material, sondern an der Frage, wem es nützt.',
            },
            {
              text: 'Nichts – das eine ist Unsicherheit, das andere Selbstbewusstsein.',
              correct: false,
              explanation:
                'So sieht es von außen aus. Dahinter steht in beiden Fällen dieselbe Sorge um die eigene Wirkung, nur mit entgegengesetzter Strategie.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'stage-role-q4',
          question:
            'Du eröffnest die Vorstellung eines neuen Ticket-Prozesses vor dem Support-Team. Welcher erste Satz passt zur Gastgeber-Rolle?',
          options: [
            {
              text: '„In einer Viertelstunde wissen Sie, welche drei Schritte sich ab Montag ändern – und was Sie tun, wenn ein Ticket hängen bleibt."',
              correct: true,
              explanation:
                'Der Satz sagt den Zuhörern, was sie mitnehmen. Er richtet deine und ihre Aufmerksamkeit auf den Nutzen, nicht auf dich.',
            },
            {
              text: '„Ich mache das heute zum ersten Mal, haben Sie bitte etwas Geduld mit mir."',
              correct: false,
              explanation:
                'Das ist die Bitte um Nachsicht. Sie macht das Publikum zur Prüfungskommission und lenkt die Aufmerksamkeit auf deine Unsicherheit.',
            },
            {
              text: '„Ich habe mich in den letzten Wochen sehr tief in die Ticket-Architektur eingearbeitet und zeige Ihnen heute alle Details."',
              correct: false,
              explanation:
                'Hier steht deine Leistung im Mittelpunkt, nicht der Nutzen für das Team. Das ist die Glänzen-Seite – und „alle Details" will kaum jemand hören.',
            },
          ],
        },
        {
          kind: 'scenario',
          id: 'stage-role-s1',
          situation:
            'Du stellst in zehn Minuten die Ergebnisse einer Prozessanalyse vor. Der Raum ist fertig, die Technik läuft. Die ersten vier Teilnehmer kommen herein und setzen sich. Du kennst zwei davon flüchtig. Dein Puls geht hoch.',
          choices: [
            {
              text: 'Du gehst zu ihnen, begrüßt jeden und fragst: „Was ist für Sie heute das Wichtigste an dem Thema?" Zwei Antworten merkst du dir für den Vortrag.',
              quality: 'best',
              feedback:
                'Du machst aus „dem Publikum" einzelne Menschen und bekommst Material für deinen Einstieg. Vor allem ist deine Aufmerksamkeit schon vor dem ersten Wort bei den anderen – das ist die Gastgeber-Rolle.',
            },
            {
              text: 'Du nickst ihnen freundlich zu, prüfst noch einmal den Beamer und gehst im Kopf deinen Einstieg durch.',
              quality: 'ok',
              feedback:
                'Freundlich und unschädlich. Aber du bleibst die zehn Minuten mit dir und deiner Aufregung allein, und der Raum bleibt eine anonyme Runde. Die Chance, die Rolle vorher festzulegen, ist vertan.',
            },
            {
              text: 'Du vertiefst dich in deine Notizen, vermeidest Blickkontakt und wartest, bis alle sitzen und es offiziell losgeht.',
              quality: 'bad',
              feedback:
                'Du beginnst als Prüfling, der auf den Aufruf wartet. Die Aufmerksamkeit liegt ganz bei dir, und die Zuhörer erleben schon vor dem Start jemanden, der Abstand hält.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'stage-role-f1',
          task: 'Schreibe drei Prüflings-Sätze in Gastgeber-Sätze um. Thema des Vortrags: die Einführung eines neuen Urlaubsantrags-Workflows vor der Personalabteilung.\n\n1. Einstieg: „Ich hoffe, das wird nicht zu technisch, ich bin da leider etwas betriebsblind."\n2. Reaktion auf eine Korrektur: „Oh, Entschuldigung, da habe ich mich wohl vertan, das ist mir jetzt peinlich."\n3. Schluss: „So, das war es von mir. Ich hoffe, es war einigermaßen verständlich."',
          placeholder: '1. Einstieg: „…"\n2. Korrektur: „…"\n3. Schluss: „…"',
          sampleSolution:
            '1. Einstieg: „In fünfzehn Minuten wissen Sie, wie ein Urlaubsantrag künftig vom Mitarbeiter bis zu Ihnen läuft. Wenn ich in Technik-Sprache rutsche, unterbrechen Sie mich bitte sofort."\n2. Korrektur: „Danke, Frau Yilmaz – die Frist beträgt vierzehn Tage, nicht zehn. Dann haben die Führungskräfte sogar mehr Luft für die Freigabe."\n3. Schluss: „Sie wissen jetzt, wo der Antrag startet, wer freigibt und was bei Vertretung passiert. Welche Fälle aus Ihrem Alltag haben wir noch nicht abgedeckt?"',
          checklist: [
            'Mein Einstieg nennt, was die Zuhörer am Ende wissen oder können.',
            'Keiner meiner Sätze bittet um Nachsicht oder stapelt tief.',
            'Bei der Korrektur bedanke ich mich und baue sie in den Inhalt ein, ohne mich zu rechtfertigen.',
            'Mein Schluss richtet sich an die Zuhörer und nicht auf meine Leistung.',
          ],
        },
        {
          kind: 'scenario',
          id: 'stage-role-s2',
          situation:
            'Pre-Sales-Demo bei einem möglichen Neukunden, acht Personen im Raum. Du bist in Minute drei und erklärst gerade die Grundlagen der Plattform. Der IT-Leiter unterbricht: „Das kennen wir alles schon, wir haben uns drei Anbieter angesehen. Was ist bei Ihnen anders?"',
          choices: [
            {
              text: '„Gut, dann überspringe ich die Grundlagen. Zwei Dinge sind bei uns anders: die Anbindung an Ihr SAP ohne Zwischenschicht und die Freigaben auf dem Handy. Womit soll ich anfangen?"',
              quality: 'best',
              feedback:
                'Du nimmst die Unterbrechung als das, was sie ist: eine genaue Auskunft darüber, was deine Gäste brauchen. Du passt den Ablauf an und lässt sie mitentscheiden. Dein Plan war Vorbereitung – das Ziel ist, dass sie den Unterschied sehen.',
            },
            {
              text: '„Verstehe. Zu den Unterschieden komme ich ab Folie 12 – ich gehe die Grundlagen nur noch kurz durch, damit alle denselben Stand haben."',
              quality: 'ok',
              feedback:
                'Höflich, und du hast die Frage gehört. Aber du hältst an deinem Ablauf fest, obwohl der wichtigste Zuhörer dir gerade gesagt hat, dass er ihn nicht braucht. Bis Folie 12 hast du ihn möglicherweise verloren.',
            },
            {
              text: 'Du fühlst dich angegriffen, erklärst, warum die Grundlagen für das Verständnis wichtig sind, und sprichst die nächsten Folien deutlich schneller.',
              quality: 'bad',
              feedback:
                'Der Prüfling hört Kritik an seinem Vortrag und verteidigt ihn. Der IT-Leiter hat aber keine Note vergeben, sondern einen Wunsch geäußert. Mit dem höheren Tempo bekommt er mehr von dem, was er nicht wollte.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'stage-role-f2',
          task: 'Transfer auf deinen Alltag: Nimm deinen nächsten Auftritt – ein Sprint-Review, ein Status-Update, eine Demo oder einen Beitrag im Team-Meeting. Bereite die Gastgeber-Rolle vor: Wer sitzt da, was sollen sie danach können, und womit richtest du deine Aufmerksamkeit vor und während des Vortrags nach außen?',
          placeholder:
            'Mein Auftritt, wann: …\nWer sitzt da und was beschäftigt sie: …\nNach meinem Vortrag können sie: …\nMein erster Satz: „…"\nDie Frage, die ich vor Beginn jemandem stelle: „…"\nMein Signal, dass ich in die Prüflings-Rolle rutsche: …\nMein Rückweg: …',
          sampleSolution:
            'Für deinen eigenen Auftritt gibt es keine einzig richtige Lösung. So kann eine vollständige Vorbereitung aussehen:\n\nMein Auftritt, wann: Sprint-Review am Donnerstag, 14 Uhr.\nWer sitzt da und was beschäftigt sie: Zwei Key-User aus dem Vertrieb, die Product Ownerin. Die Key-User wollen wissen, ob sie den Rabatt künftig selbst eintragen können.\nNach meinem Vortrag können sie: einen Rabatt eintragen und wissen, ab welcher Höhe eine Freigabe nötig ist.\nMein erster Satz: „Am Ende dieser Viertelstunde können Sie einen Rabatt selbst eintragen – und wissen, wann die Vertriebsleitung zustimmen muss."\nDie Frage, die ich vor Beginn jemandem stelle: „Herr Sommer, welchen Rabattfall haben Sie am häufigsten?"\nMein Signal, dass ich in die Prüflings-Rolle rutsche: Ich spreche schneller und schaue nur noch auf den Bildschirm.\nMein Rückweg: Hand von der Maus, Herrn Sommer ansehen und fragen: „Entspricht das Ihrem Fall?"',
          checklist: [
            'Ich habe konkrete Personen und ihr Anliegen benannt, nicht „das Publikum".',
            'Mein Ziel beschreibt, was die Zuhörer danach können oder entscheiden.',
            'Mein erster Satz nennt ihren Nutzen und enthält keine Entschuldigung.',
            'Ich habe ein persönliches Warnsignal und einen Rückweg aufgeschrieben.',
            'Meine Frage vor Beginn ist so konkret, dass ich die Antwort im Vortrag verwenden kann.',
          ],
        },
      ],
    },
    {
      id: 'stage-standpoint',
      title: 'Mut zur klaren Aussage: Standpunkt statt Absicherung',
      theory: [
        {
          kind: 'text',
          heading: '„Und was würden Sie tun?"',
          body: 'Lenkungskreis, Tagesordnungspunkt 3. Carla, Entwicklerin, soll eine Entscheidung vorbereiten: die Schnittstelle zum Lagersystem neu bauen oder den alten Adapter weiterpflegen. Sie hat zwei Wochen analysiert und ist sich ziemlich sicher: neu bauen. Vor dem Geschäftsführer und zwei Bereichsleitern klingt es anders. Sie zeigt beide Varianten mit je acht Vor- und Nachteilen und sagt: „Es gibt für beides gute Argumente, das hängt letztlich von vielen Faktoren ab."\n\nHerr Lindner, der Geschäftsführer, fragt: „Und was würden Sie tun?" Carla antwortet: „Das müssten letztlich Sie entscheiden." Die Entscheidung wird vertagt, „bis mehr Klarheit da ist". Drei Wochen später steht derselbe Punkt wieder auf der Tagesordnung.\n\nCarla kannte die Antwort. Auch die Struktur für eine Empfehlung kennt sie – die Lektion „Das Pyramidenprinzip" stellt die Kernaussage an den Anfang. Gefehlt hat etwas anderes: die innere Erlaubnis, sich vor ranghöheren Zuhörern festzulegen. Darum geht es in dieser Lektion.',
        },
        {
          kind: 'text',
          heading: 'Absicherung schützt dich – und kostet das Publikum die Entscheidung',
          body: 'Hinter Carlas Vortrag steht ein Gedanke, der sich vernünftig anfühlt: „Wenn ich mich nicht festlege, kann ich nicht falsch liegen." Daraus entsteht Absicherungsdenken. Es zeigt sich in vier Formen:\n\nWeichmacher: „eventuell", „könnte", „unter Umständen", gern mehrere in einem Satz.\nVollständigkeit: alle Details zeigen, damit niemand sagen kann, etwas habe gefehlt.\nAusgewogenheit: beide Seiten gleich ausführlich darstellen und ohne Empfehlung enden.\nRückdelegieren: Die Frage nach dem eigenen Urteil an den Fragenden zurückgeben.\n\nFür dich fühlt sich das sorgfältig und bescheiden an. Beim Publikum kommt etwas anderes an: Entweder hat sie das Thema nicht durchdrungen, oder sie traut ihrem eigenen Ergebnis nicht. Entscheider laden dich nicht ein, um Material zu bekommen – das könnten sie lesen. Sie wollen das Urteil eines Menschen, der tiefer im Thema steckt als sie.\n\nUnd die Absicherung sichert nicht einmal ab. Wer keine klare Aussage macht, bekommt mehr Nachfragen, nicht weniger.',
        },
        {
          kind: 'cycle',
          title: 'Wie Absicherung die Nachfragen erzeugt, vor denen sie schützen soll',
          steps: [
            {
              label: 'Sorge',
              text: '„Wenn ich mich festlege, kann ich falsch liegen."',
            },
            {
              label: 'Absichern',
              text: 'Beide Seiten zeigen, alle Details, viel Konjunktiv.',
            },
            {
              label: 'Nachfragen',
              text: 'Die Runde findet die Aussage nicht: „Und was heißt das jetzt?"',
            },
            {
              label: 'Deutung',
              text: 'Du erlebst die Nachfragen als Zweifel an dir.',
            },
          ],
          center: '„Nächstes Mal sichere ich mich noch besser ab."',
          caption:
            'Die Nachfragen entstehen durch die fehlende Aussage, nicht durch Misstrauen. Unterbrechen kannst du den Kreislauf an der zweiten Station: festlegen statt absichern.',
        },
        {
          kind: 'text',
          heading: 'Eine Empfehlung ist kein Versprechen',
          body: 'Der Denkfehler hinter der Absicherung: Du behandelst eine Empfehlung wie eine Garantie für die Zukunft. Das ist sie nicht. Du schuldest dem Publikum dein bestes Urteil auf dem heutigen Wissensstand – zusammen mit den Annahmen, auf denen es steht.\n\nDie Entscheidungsforscherin Annie Duke nennt es „Resulting", wenn man die Güte einer Entscheidung am Ergebnis misst. Eine gut begründete Empfehlung kann schlecht ausgehen, weil sich die Lage ändert, und eine schlecht begründete kann Glück haben. Beurteilen lässt sich nur, ob du mit dem, was bekannt war, sauber geurteilt hast.\n\nDaraus folgt eine praktische Regel: Nenne deine wichtigste Annahme gleich mit. „Ich empfehle den Neubau. Meine Annahme: Das Lagersystem läuft noch mindestens drei Jahre." Wird das System nach einem Jahr abgelöst, warst du nicht im Unrecht – die Grundlage hat sich geändert, und alle haben das von Anfang an gewusst.\n\nAuch für deine Glaubwürdigkeit ist das der bessere Weg. Eine Studie um die Psychologin Elizabeth Tenney (2007) zeigte: Wer sehr sicher auftritt und sich irrt, verliert viel Vertrauen. Wer vorher gesagt hat, wo er sicher ist und wo nicht, behält es auch nach einem Irrtum. Menschen vertrauen nicht denen, die immer sicher klingen, sondern denen, deren Sicherheit etwas bedeutet.',
        },
        {
          kind: 'text',
          heading: 'Drei Sicherheitsstufen: gesichert, Einschätzung, offen',
          body: 'Klar zu sprechen heißt nicht, alles als Tatsache zu verkaufen. Es heißt, den Vorbehalt genau dort zu setzen, wo er hingehört – und überall sonst wegzulassen. Dafür sortierst du jede wichtige Aussage in eine von drei Stufen.\n\nWer alles in den Konjunktiv setzt, macht aus gemessenen Werten Vermutungen. Wer alles im Indikativ sagt, macht aus Vermutungen scheinbare Tatsachen. Beides kostet Vertrauen. Die drei Stufen geben der Runde, was sie braucht: zu wissen, worauf sie bauen kann.',
        },
        {
          kind: 'table',
          headers: ['Stufe', 'Was dahintersteht', 'So klingt sie'],
          rows: [
            [
              'Gesichert',
              'Gemessen, getestet, vertraglich vereinbart oder aus den Daten abgelesen.',
              '„Der Adapter hat uns im letzten Jahr 22 Pflegetage gekostet."',
            ],
            [
              'Einschätzung',
              'Dein Urteil aus Erfahrung und Annahmen. Du kannst es begründen, aber nicht beweisen.',
              '„Ich schätze den Neubau auf 30 Tage, weil wir zwei ähnliche Schnittstellen gebaut haben."',
            ],
            [
              'Offen',
              'Weißt du noch nicht. Du sagst, wie und bis wann es sich klärt.',
              '„Ob der Hersteller die neue Schnittstelle freigibt, weiß ich am 14. nach dem Gespräch."',
            ],
          ],
        },
        {
          kind: 'matrix',
          title: 'Was gehört in den Vortrag – und in welcher Form?',
          xAxis: { label: 'Wie sicher bin ich?', low: 'unsicher', high: 'gesichert' },
          yAxis: { label: 'Bedeutung für die Entscheidung', low: 'gering', high: 'hoch' },
          cells: {
            topLeft: {
              label: 'Als Einschätzung kennzeichnen',
              text: 'Sagen, was du annimmst und was die Empfehlung kippen würde.',
              highlight: true,
            },
            topRight: {
              label: 'Klar sagen, nach vorn stellen',
              text: 'Ohne Weichmacher, als tragender Grund der Empfehlung.',
            },
            bottomLeft: {
              label: 'Weglassen',
              text: 'Unsicher und unwichtig: kostet nur Aufmerksamkeit.',
            },
            bottomRight: {
              label: 'In den Anhang',
              text: 'Stimmt, hilft aber niemandem bei der Entscheidung.',
            },
          },
          caption:
            'Das hervorgehobene Feld ist das schwierige: wichtig und unsicher. Hier entsteht Absicherungsdenken – und hier zeigt sich, ob du eine Einschätzung offen als Einschätzung vertreten kannst.',
        },
        {
          kind: 'example',
          title: 'Die Empfehlung im Lenkungskreis',
          bad: '„Es gibt für beide Varianten gute Argumente. Das hängt letztlich von vielen Faktoren ab und müsste von Ihnen entschieden werden."',
          good: '„Ich empfehle, die Schnittstelle neu zu bauen. Der Neubau kostet einmalig rund 30 Tage, der Adapter kostet uns jedes Jahr gut 20 Tage Pflege. Meine Annahme dabei: Das Lagersystem läuft noch mindestens drei Jahre. Wird es früher abgelöst, kippt die Rechnung."',
          note: 'Die zweite Fassung legt sich fest, nennt den tragenden Grund und die Annahme, an der alles hängt. Herr Lindner kann zustimmen, widersprechen oder die Annahme prüfen lassen. Mit der ersten Fassung kann er nur vertagen.',
        },
        {
          kind: 'example',
          title: 'Eine Zahl, die du nur schätzen kannst',
          bad: '„Das könnte eventuell so um die vier bis acht Wochen dauern, das ist schwer zu sagen, da spielt wirklich viel hinein."',
          good: '„Meine Einschätzung: sechs Wochen. Vier davon sind gesichert, die kennen wir aus dem letzten Projekt. Die zwei Wochen für die Datenmigration sind geschätzt – nach dem Probelauf am 14. kann ich sie genau sagen."',
          note: 'Die erste Antwort ist ehrlich gemeint, aber niemand kann damit planen. Die zweite trennt gesichert von geschätzt und sagt, wann aus der Schätzung Wissen wird. Sie ist genauso ehrlich – und brauchbar.',
        },
        {
          kind: 'text',
          heading: 'Vor Ranghöheren: Du bist wegen deines Wissens im Raum',
          body: 'Absicherungsdenken wird stärker, je höher die Zuhörer in der Hierarchie stehen. Vor dem Geschäftsführer fühlt sich eine klare Empfehlung schnell anmaßend an: „Wer bin ich, ihm zu sagen, was er tun soll?"\n\nDie Frage verwechselt zwei Dinge. Hierarchie regelt, wer entscheidet. Sie regelt nicht, wer sich in einer Sache am besten auskennt. Bei der Schnittstelle zum Lagersystem ist das Carla: Niemand sonst im Raum hat zwei Wochen in den Daten verbracht. Die Rollen sind klar verteilt, und sie widersprechen sich nicht: Du empfiehlst, die anderen entscheiden. Eine Empfehlung nimmt niemandem die Entscheidung ab – sie macht sie erst möglich.\n\nDazu gehört, Widerspruch auszuhalten. Wenn ein Ranghöherer anderer Meinung ist, prüfe eine Frage: Hat er eine neue Information genannt oder nur einen anderen Rang? Eine neue Information darf deine Empfehlung ändern, und das sagst du dann offen. Ein Rang allein ändert an der Rechnung nichts. Fällt die Entscheidung am Ende gegen deinen Vorschlag, war die Empfehlung deshalb nicht falsch: Sie war dein Teil der Arbeit, und du hast ihn geliefert.',
        },
        {
          kind: 'example',
          title:
            'Herr Lindner widerspricht: „Das sehe ich anders. Der Adapter hat doch bisher funktioniert."',
          bad: '„Ja, das stimmt natürlich, das kann man auch so sehen. Dann wäre der Adapter vielleicht doch die bessere Wahl."',
          good: '„Er hat funktioniert, das stimmt – mit gut 20 Pflegetagen im Jahr. An meiner Empfehlung ändert das nichts. Gibt es aus Ihrer Sicht etwas, das für den Adapter spricht und das ich nicht berücksichtigt habe?"',
          note: 'Wer beim ersten Gegenwind umfällt, entwertet rückwirkend seine ganze Analyse. Die zweite Antwort erkennt an, was stimmt, bleibt bei der Empfehlung und öffnet die Tür für neue Informationen. Das ist weder stur noch nachgiebig.',
        },
        {
          kind: 'example',
          title: 'Selbstgespräch am Vorabend',
          bad: '„Was, wenn ich danebenliege? Dann bin ich vor der Geschäftsführung die, die sich verrechnet hat. Ich zeige lieber alles, dann kann mir keiner etwas vorwerfen."',
          good: '„Ich habe zwei Wochen in dem Thema gesteckt, niemand im Raum kennt die Zahlen besser. Ich schulde ihnen mein bestes Urteil und meine Annahmen. Eine Garantie verlangt niemand."',
          note: 'Der erste Gedanke setzt ein Ziel, das nur mit Schweigen erreichbar ist: unangreifbar sein. Der zweite beschreibt die Aufgabe richtig. Die Lektion „Der innere Kritiker" im Modul „Mindset im Berufsalltag" zeigt, wie du solche Gedanken prüfst.',
        },
        {
          kind: 'flow',
          title: 'Vom Material zur klaren Aussage: vier Schritte',
          steps: [
            {
              label: 'Festlegen',
              text: 'Einen Satz schreiben: „Ich empfehle …, weil …".',
            },
            {
              label: 'Sortieren',
              text: 'Jede tragende Aussage einstufen: gesichert, Einschätzung oder offen.',
            },
            {
              label: 'Annahme nennen',
              text: 'Was müsste anders sein, damit die Empfehlung kippt?',
            },
            {
              label: 'Streichen',
              text: 'Was niemandem bei der Entscheidung hilft, wandert in den Anhang.',
            },
          ],
          caption:
            'Die ersten drei Schritte gehören in die Vorbereitung. Im Termin selbst genügt ein Prüfblick vor jedem Kernsatz: Welche Stufe ist das – und klingt mein Satz danach?',
        },
        {
          kind: 'text',
          heading: 'Typische Muster – und wie du sie bei dir findest',
          body: 'Absicherung ist schwer zu bemerken, weil sie sich wie Gründlichkeit anfühlt. Nimm deine letzte Präsentation mit einer Empfehlung und prüfe sie an diesen fünf Mustern.',
        },
        {
          kind: 'table',
          headers: ['Gewohnheit', 'Daran erkennst du sie', 'Gegenmittel'],
          rows: [
            [
              'Konjunktiv-Kette',
              'In einem Satz stehen zwei oder mehr Weichmacher: „könnte eventuell unter Umständen".',
              'Die Stufe bestimmen. Gesichertes ohne Vorbehalt sagen, eine Einschätzung mit einem Grund.',
            ],
            [
              'Ausgewogenheit als Versteck',
              'Du stellst zwei Varianten gleich ausführlich vor und endest ohne Empfehlung.',
              'Empfehlung zuerst, die Alternative in zwei Sätzen und warum du sie nicht wählst.',
            ],
            [
              'Absicherungsfolien',
              'Im Hauptteil stehen Folien, die nur da sind, „falls jemand fragt".',
              'Ab in den Anhang. Im Hauptteil bleibt, was die Empfehlung trägt.',
            ],
            [
              'Rückdelegieren',
              'Auf „Was würden Sie tun?" antwortest du: „Das müssen Sie entscheiden."',
              '„Ich würde …, weil …" – entscheiden werden die anderen ohnehin.',
            ],
            [
              'Einknicken',
              'Beim ersten Widerspruch von oben gibst du die Empfehlung auf.',
              'Prüfen: neue Information oder nur anderer Rang? Dann bleiben oder begründet ändern.',
            ],
          ],
        },
        {
          kind: 'phrases',
          title: 'Sätze zum Mitnehmen',
          items: [
            {
              situation: 'Du eröffnest mit deiner Empfehlung',
              phrase: 'Ich empfehle den Neubau. Der wichtigste Grund: …',
            },
            {
              situation: 'Du nennst die Annahme, auf der die Empfehlung steht',
              phrase: 'Meine Annahme dabei: … Wenn das nicht zutrifft, kippt die Rechnung.',
            },
            {
              situation: 'Du trennst Gesichertes von Geschätztem',
              phrase: 'Vier Wochen sind gesichert, zwei sind geschätzt. Am 14. weiß ich es genau.',
            },
            {
              situation: 'Jemand fragt: „Und was würden Sie tun?"',
              phrase: 'Ich würde neu bauen, weil sich das nach anderthalb Jahren rechnet.',
            },
            {
              situation: 'Ein Ranghöherer widerspricht, ohne etwas Neues zu nennen',
              phrase: 'Das stimmt. An meiner Empfehlung ändert es nichts – was habe ich übersehen?',
            },
            {
              situation: 'Ein Einwand enthält tatsächlich eine neue Information',
              phrase: 'Das wusste ich nicht, und es ändert die Rechnung. Dann empfehle ich …',
            },
            {
              situation: 'Am Vorabend (Selbstgespräch)',
              phrase: 'Ich schulde ihnen mein bestes Urteil und meine Annahmen, keine Garantie.',
            },
          ],
        },
        {
          kind: 'keypoints',
          title: 'Das Wichtigste in Kürze',
          points: [
            'Absicherungsdenken – Weichmacher, Vollständigkeit, Ausgewogenheit, Rückdelegieren – fühlt sich sorgfältig an und wirkt unsicher.',
            'Wer keine klare Aussage macht, bekommt mehr Nachfragen. Sie entstehen durch die fehlende Aussage, nicht durch Misstrauen.',
            'Eine Empfehlung ist dein bestes Urteil auf dem heutigen Stand, kein Versprechen. Nenne die Annahme, an der sie hängt.',
            'Sortiere deine Aussagen in gesichert, Einschätzung und offen – und setze den Vorbehalt nur dort, wo er hingehört.',
            'Hierarchie regelt, wer entscheidet, nicht, wer sich auskennt. Du empfiehlst, die anderen entscheiden.',
            'Bei Widerspruch prüfen: neue Information oder nur anderer Rang? Nur das Erste ändert deine Empfehlung.',
          ],
        },
      ],
      exercises: [
        {
          kind: 'quiz',
          id: 'stage-standpoint-q1',
          question:
            'Ein Kollege zeigt im Lenkungskreis 30 Folien mit allen Details und vermeidet eine eigene Empfehlung. Er bekommt deutlich mehr kritische Rückfragen als erwartet. Wie erklärt die Lektion das?',
          options: [
            {
              text: 'Die Runde findet keine Aussage, mit der sie arbeiten kann, und fragt deshalb nach. Die Nachfragen entstehen durch die Absicherung selbst.',
              correct: true,
              explanation:
                'Genau das ist der Kreislauf: Absichern erzeugt Nachfragen, die als Zweifel gedeutet werden und zu noch mehr Absicherung führen. Eine klare Empfehlung am Anfang hätte die meisten Fragen überflüssig gemacht.',
            },
            {
              text: 'Entscheider sind gegenüber Fachleuten grundsätzlich misstrauisch.',
              correct: false,
              explanation:
                'Entscheider wollen das Urteil der Fachleute – deshalb laden sie sie ein. Misstrauisch werden sie erst, wenn dieses Urteil ausbleibt.',
            },
            {
              text: 'Er hat zu wenige Details gezeigt, es fehlten noch Belege.',
              correct: false,
              explanation:
                'An Material fehlte es nicht. Es fehlte der Satz, der sagt, was aus dem Material folgt.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'stage-standpoint-q2',
          question:
            'Welcher Satz kennzeichnet eine Einschätzung richtig – also weder als Tatsache noch als bloße Vermutung?',
          options: [
            {
              text: '„Ich gehe von acht Wochen aus, weil die beiden letzten Migrationen dieser Größe sieben und neun Wochen gedauert haben."',
              correct: true,
              explanation:
                'Der Satz legt sich auf eine Zahl fest, macht mit „Ich gehe davon aus" klar, dass es ein Urteil ist, und nennt die Grundlage. Damit kann die Runde planen und die Begründung prüfen.',
            },
            {
              text: '„Die Migration dauert acht Wochen."',
              correct: false,
              explanation:
                'Das klingt wie ein gesicherter Wert. Dauert es zehn Wochen, hast du eine Tatsache behauptet, die keine war – das kostet mehr Vertrauen als eine offen genannte Schätzung.',
            },
            {
              text: '„Das könnte eventuell irgendwo zwischen sechs und zwölf Wochen liegen, das lässt sich schwer sagen."',
              correct: false,
              explanation:
                'Hier ist der Vorbehalt so groß, dass keine Aussage übrig bleibt. Eine Einschätzung braucht eine Festlegung und einen Grund.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'stage-standpoint-q3',
          question:
            'Du hast den Neubau einer Schnittstelle empfohlen und als Annahme genannt, dass das Altsystem noch drei Jahre läuft. Ein Jahr später löst der Kunde das Altsystem überraschend ab, der Neubau hat sich nicht gerechnet. Wie ist deine Empfehlung zu beurteilen?',
          options: [
            {
              text: 'Sie war sauber begründet. Die Annahme lag offen auf dem Tisch, und geändert hat sich die Lage, nicht die Qualität des Urteils.',
              correct: true,
              explanation:
                'Richtig. Eine Entscheidung am Ergebnis zu messen nennt Annie Duke „Resulting". Beurteilen lässt sich nur, ob du mit dem damaligen Wissen gut geurteilt hast – und ob alle die Annahme kannten.',
            },
            {
              text: 'Sie war falsch. Du hättest dich besser nicht festlegen sollen.',
              correct: false,
              explanation:
                'Ohne Empfehlung wäre gar nicht oder später entschieden worden, und das hätte ebenfalls gekostet. Ein ungünstiger Ausgang macht ein sauberes Urteil nicht nachträglich schlecht.',
            },
            {
              text: 'Sie war richtig, weil eine Empfehlung nie falsch sein kann.',
              correct: false,
              explanation:
                'Empfehlungen können sehr wohl schlecht sein – wenn sie bekannte Informationen übergehen oder ihre Annahmen verschweigen. Diese hier war gut, weil sie beides nicht getan hat.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'stage-standpoint-q4',
          question:
            'Du hast einen Lasttest mit sauberem Messprotokoll gemacht. Für die Entscheidung über den Starttermin spielt er keine Rolle. Wohin gehört er nach der Matrix dieser Lektion?',
          options: [
            {
              text: 'In den Anhang: gesichert, aber ohne Bedeutung für diese Entscheidung.',
              correct: true,
              explanation:
                'Genau. Dass etwas stimmt und Arbeit gekostet hat, ist kein Grund, es zu zeigen. Im Anhang ist es da, falls jemand fragt, ohne dem Kern Aufmerksamkeit zu nehmen.',
            },
            {
              text: 'Ganz nach vorn, weil gesicherte Ergebnisse die Glaubwürdigkeit stärken.',
              correct: false,
              explanation:
                'Nach vorn gehört, was gesichert und für die Entscheidung wichtig ist. Ein Ergebnis ohne Bezug zur Entscheidung wirkt als Kompetenzbeweis und verdeckt die eigentliche Aussage.',
            },
            {
              text: 'In den Hauptteil, damit niemand sagen kann, du hättest etwas ausgelassen.',
              correct: false,
              explanation:
                'Das ist die Absicherungsfolie in Reinform. Sie schützt dich vor einem Vorwurf, den vermutlich niemand erhebt, und kostet die Runde Zeit.',
            },
          ],
        },
        {
          kind: 'scenario',
          id: 'stage-standpoint-s1',
          situation:
            'Du hast im Abteilungsmeeting zwei Werkzeuge für automatisierte Tests verglichen und beide Varianten vorgestellt. Deine Analyse spricht klar für Werkzeug A, Werkzeug B ist aber das, das der Abteilungsleiter aus seinem früheren Unternehmen kennt und mag. Er fragt: „Und was würden Sie nehmen?"',
          choices: [
            {
              text: '„Werkzeug A. Es deckt unsere mobilen Tests ohne Zusatzlizenz ab, das spart rund 8.000 Euro im Jahr. Für B spricht, dass Sie es kennen und die Einarbeitung kürzer wäre – das wiegt die Lizenzkosten aus meiner Sicht nicht auf."',
              quality: 'best',
              feedback:
                'Du legst dich fest, nennst den tragenden Grund und würdigst das stärkste Argument der Gegenseite, ohne ihm nachzugeben. Der Abteilungsleiter hat eine klare Grundlage – und entscheidet trotzdem selbst.',
            },
            {
              text: '„Fachlich spricht etwas mehr für A, aber B wäre natürlich auch eine gute Wahl, damit machen wir sicher nichts falsch."',
              quality: 'ok',
              feedback:
                'Deine Tendenz ist erkennbar, aber du nimmst sie im selben Satz zurück. Der Abteilungsleiter hört die Erlaubnis, sein Lieblingswerkzeug zu wählen, und die 8.000 Euro kommen nicht zur Sprache.',
            },
            {
              text: '„Beide haben Vor- und Nachteile, das hängt davon ab, was Ihnen wichtiger ist. Das müssten Sie entscheiden."',
              quality: 'bad',
              feedback:
                'Du gibst die Frage zurück, obwohl du die Antwort kennst. Entscheiden muss er ohnehin – gefragt hat er nach deinem Urteil. So bleibt von deiner Analyse nur das Material.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'stage-standpoint-f1',
          task: 'Schreibe drei abgesicherte Sätze in klare Aussagen um und gib zu jedem die Stufe an (gesichert, Einschätzung oder offen). Nutze die Angaben in Klammern.\n\n1. „Die Performance könnte unter Umständen eventuell ein Thema werden." (Lasttest: Antwortzeit 4,2 Sekunden bei 500 Nutzern, Ziel waren 2 Sekunden)\n2. „Der Go-live im März ist vielleicht machbar, wenn alles gut läuft." (drei von vier Arbeitspaketen fertig; das vierte hängt an Testdaten, die der Kunde für den 20. Februar zugesagt hat)\n3. „Zu den Lizenzkosten kann man im Moment schwer etwas sagen." (Das Angebot des Herstellers kommt am Freitag)',
          placeholder: '1. Stufe: …\n   „…"\n2. Stufe: …\n   „…"\n3. Stufe: …\n   „…"',
          sampleSolution:
            '1. Stufe: gesichert.\n   „Die Antwortzeit liegt im Lasttest bei 4,2 Sekunden mit 500 Nutzern. Unser Ziel sind 2 Sekunden. Das müssen wir vor dem Go-live lösen."\n2. Stufe: Einschätzung.\n   „Ich halte den Go-live im März für erreichbar. Drei von vier Arbeitspaketen sind fertig. Meine Annahme: Die Testdaten kommen wie zugesagt am 20. Februar. Kommen sie später, verschiebt sich der Termin um dieselbe Zeit."\n3. Stufe: offen.\n   „Die Lizenzkosten kenne ich noch nicht. Das Angebot des Herstellers kommt am Freitag, am Montag haben Sie die Zahl von mir."',
          checklist: [
            'Ich habe zu jedem Satz die passende Stufe benannt.',
            'Mein gesicherter Satz enthält keinen Weichmacher.',
            'Meine Einschätzung legt sich fest und nennt die Annahme, an der sie hängt.',
            'Mein offener Punkt sagt, wann und wodurch er geklärt wird.',
          ],
        },
        {
          kind: 'scenario',
          id: 'stage-standpoint-s2',
          situation:
            'Ergebnispräsentation beim Kunden. Dein Pilot in zwei Abteilungen hat gezeigt: Mit der digitalen Freigabe sinkt die Durchlaufzeit von neun auf drei Tage. Du empfiehlst den Rollout. Der IT-Leiter des Kunden, seit zwanzig Jahren im Haus, sagt vor der Runde: „Das haben wir vor Jahren schon einmal probiert. Bei uns funktioniert so etwas nicht, das können Sie mir glauben."',
          choices: [
            {
              text: '„Sie kennen das Haus länger als ich, und der erste Versuch ist gescheitert – das nehme ich ernst. Gemessen haben wir jetzt drei statt neun Tage in zwei Abteilungen. Ich bleibe bei der Empfehlung. Was ist damals schiefgegangen? Dann prüfen wir, ob das beim Rollout wieder droht."',
              quality: 'best',
              feedback:
                'Du würdigst seine Erfahrung, stellst ihr die gemessenen Werte gegenüber und bleibst bei deiner Empfehlung. Mit der Frage holst du die eine Information ein, die sie tatsächlich ändern könnte. So bleibt er im Gespräch statt in der Opposition.',
            },
            {
              text: '„Das ist ein wichtiger Hinweis. Dann sollten wir das vielleicht noch einmal gründlich prüfen, bevor wir eine Empfehlung aussprechen."',
              quality: 'ok',
              feedback:
                'Du bleibst höflich und vermeidest den Konflikt. Aber du ziehst eine Empfehlung zurück, die auf Messwerten steht, ohne dass eine neue Information genannt wurde. Der Pilot wirkt damit wertlos, und die Entscheidung verschiebt sich um Wochen.',
            },
            {
              text: '„Wenn Sie das so einschätzen, haben Sie vermutlich recht. Dann wäre der Rollout wohl verfrüht."',
              quality: 'bad',
              feedback:
                'Du gibst einem Rang und einer Erinnerung nach und lässt deine eigenen Messwerte fallen. Die Runde lernt, dass deine Empfehlung beim ersten Widerspruch verschwindet – und der Kunde bleibt bei neun Tagen.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'stage-standpoint-f2',
          task: 'Transfer auf deinen Alltag: Nimm eine anstehende Situation, in der du eine Empfehlung oder Einschätzung abgibst – eine Präsentation, ein Status-Update oder eine Architektur-Runde. Schreibe deine Empfehlung in einem Satz, sortiere deine drei wichtigsten Aussagen in die drei Stufen und benenne die Annahme, an der alles hängt. Überlege, welcher Widerspruch kommen könnte und was du dann sagst.',
          placeholder:
            'Anlass und Zuhörer: …\nMeine Empfehlung: „Ich empfehle …, weil …"\nGesichert: …\nEinschätzung: …\nOffen: …\nDie Annahme, an der es hängt: …\nWahrscheinlicher Widerspruch, von wem: …\nMeine Antwort darauf: „…"',
          sampleSolution:
            'Für deine eigene Situation gibt es keine einzig richtige Lösung. So kann eine vollständige Vorbereitung aussehen:\n\nAnlass und Zuhörer: Architektur-Runde am Dienstag, Teamleiter und zwei Senior-Entwickler.\nMeine Empfehlung: „Ich empfehle, die Berechnung in einen eigenen Service auszulagern, weil sie heute jede Nacht den Batchlauf blockiert."\nGesichert: Der Batchlauf dauert seit März im Schnitt 4,5 Stunden, davon 3 Stunden für die Berechnung.\nEinschätzung: Die Auslagerung kostet etwa 15 Tage, weil wir die Schnittstelle schon für den Export gebaut haben.\nOffen: Ob der Betrieb einen weiteren Service ohne Mehrkosten übernimmt. Das kläre ich bis Donnerstag.\nDie Annahme, an der es hängt: Die Datenmenge wächst weiter wie bisher.\nWahrscheinlicher Widerspruch, von wem: Der Teamleiter: „Noch ein Service macht alles nur komplizierter."\nMeine Antwort darauf: „Ja, es ist ein Baustein mehr. Dafür endet der Batchlauf vor Arbeitsbeginn. Gibt es etwas am Betrieb, das ich unterschätze?"',
          checklist: [
            'Meine Empfehlung steht in einem Satz und enthält einen Grund.',
            'Unter „Gesichert" stehen nur Werte, die ich belegen kann.',
            'Meine Einschätzung ist als solche formuliert und begründet.',
            'Ich habe die Annahme benannt, bei deren Wegfall die Empfehlung kippt.',
            'Meine Antwort auf den Widerspruch bleibt bei der Empfehlung und fragt nach neuen Informationen.',
          ],
        },
      ],
    },
    {
      id: 'stage-mishaps',
      title: 'Wenn es anders läuft als geplant: Pannen, Zeitkürzung, Störungen',
      theory: [
        {
          kind: 'text',
          heading: 'Vier Minuten, die Timo den Auftrag kosten',
          body: 'Pre-Sales-Demo bei einem Maschinenbauer, acht Personen im Raum, darunter der IT-Leiter und die kaufmännische Leiterin. Minute sechs: Timo will sich in die Demo-Umgebung einloggen. Der Ladekreis dreht sich, dann erscheint eine Fehlerseite. „Das … das hat vorhin noch funktioniert, wirklich. Das ist mir jetzt sehr unangenehm." Er lädt neu, klickt, startet den Browser neu, entschuldigt sich zum dritten, vierten, fünften Mal. Vier Minuten lang schaut die Runde schweigend auf seinen Bildschirm.\n\nDann läuft die Umgebung wieder. Timo ist fahrig, überspringt ausgerechnet die mobile Freigabe, die dem Kunden am wichtigsten war, und beendet die Demo mit: „Und nochmals Entschuldigung für das technische Problem."\n\nDie Absage kommt eine Woche später. Im Gespräch danach sagt der IT-Leiter nicht „Ihre Software ist instabil". Er sagt: „Ihr Berater wirkte überfordert. Wie ist das dann erst, wenn im Projekt etwas schiefgeht?"\n\nDie Panne hat vier Minuten gedauert. Das Urteil ist durch das entstanden, was Timo in diesen vier Minuten getan hat – und in den zwanzig danach.',
        },
        {
          kind: 'text',
          heading: 'Bewertet wird deine Reaktion, nicht die Panne',
          body: 'Beamer ohne Signal, Netz weg, Demo-Fehler, falsche Folienversion, ein Video ohne Ton, die Zeit halbiert: Wer präsentiert, erlebt das früher oder später alles. Dein Publikum weiß das, denn es ist jedem im Raum selbst schon passiert. Die Panne selbst nimmt dir deshalb kaum jemand übel.\n\nBeobachtet wird etwas anderes: Bleibst du handlungsfähig? Gerade für Consultants und Entwickler ist eine Panne vor dem Kunden eine unfreiwillige Arbeitsprobe. Der Kunde sieht, wie du reagierst, wenn etwas nicht funktioniert – und im Projekt wird ständig etwas nicht funktionieren.\n\nDer Sozialpsychologe Elliot Aronson hat 1966 untersucht, wie ein Missgeschick die Wirkung eines Menschen verändert. Ergebnis: Eine Person, die als kompetent wahrgenommen wurde, wirkte nach einem kleinen Patzer sogar sympathischer. Nur bei einer Person, die ohnehin mittelmäßig wirkte, schadete er. Der Befund ist als Pratfall-Effekt bekannt. Für dich heißt das: Eine Panne schadet dir nicht, solange davor und danach sichtbar ist, dass du dein Thema beherrschst. Timo hat nach der Panne genau das nicht mehr gezeigt.\n\nDiese Lektion behandelt, was von außen dazwischenkommt. Reißt dir selbst der Faden, hilft der Blackout-Notfallplan aus der Lektion „Lampenfieber souverän nutzen".',
        },
        {
          kind: 'spectrum',
          title: 'Drei Reaktionen auf eine Panne',
          lowPole: 'überspielen',
          highPole: 'dramatisieren',
          zones: [
            {
              label: 'Überspielen',
              text: 'Du redest weiter, als sei nichts, während alle auf die Fehlermeldung schauen.',
            },
            {
              label: 'Benennen und weitermachen',
              text: 'Ein Satz zur Lage, eine Entscheidung, zurück zum Inhalt.',
              highlight: true,
            },
            {
              label: 'Dramatisieren',
              text: 'Du entschuldigst dich mehrfach, erklärst die Ursache und reparierst hektisch vor Publikum.',
            },
          ],
          caption:
            'Beide Pole halten die Aufmerksamkeit bei der Panne: Der eine lässt die Runde mit dem Offensichtlichen allein, der andere macht es größer, als es ist.',
        },
        {
          kind: 'text',
          heading: 'Der Plan ist Vorbereitung, kein Drehbuch',
          body: 'Warum hat die Panne Timo so aus der Bahn geworfen? Er hing an seinem Ablauf. In seinem Kopf gab es genau einen Weg durch die Demo, und als der versperrt war, gab es keinen mehr.\n\nVon Dwight D. Eisenhower stammt der Satz, Pläne seien nutzlos, Planung aber unverzichtbar. Der Wert deiner Vorbereitung liegt nicht im festgelegten Ablauf, sondern darin, dass du dein Thema danach gut genug kennst, um auch einen anderen Weg zu nehmen.\n\nDie Haltung dahinter: Du hängst am Ziel, nicht am Weg. Dein Ziel ist, dass die Runde etwas Bestimmtes verstanden hat oder entscheiden kann. Dorthin führen mehrere Wege: mit Live-Demo oder mit Screenshots, in dreißig Minuten oder in zehn, mit Folien oder am Flipchart. Wer am Drehbuch hängt, erlebt jede Abweichung als Scheitern. Wer am Ziel hängt, nimmt die Umleitung.\n\nDiese Haltung musst du dir nicht einreden – du kannst sie dir bauen. Wer seine Ausweichroute kennt, bleibt ruhig, weil er weiß, was er als Nächstes tut.',
        },
        {
          kind: 'table',
          headers: ['Was passieren kann', 'Was du vorher bereitlegst'],
          rows: [
            [
              'Beamer oder Bildschirmfreigabe fällt aus',
              'Die Kernbotschaft und drei Punkte, die du ohne Folien sagen kannst. Folien zusätzlich als PDF auf einem zweiten Gerät.',
            ],
            [
              'Die Demo-Umgebung streikt',
              'Screenshots oder eine Aufzeichnung der wichtigsten Schritte, lokal gespeichert.',
            ],
            [
              'Die Zeit wird gekürzt',
              'Eine Kurzfassung: Kernbotschaft, die zwei tragenden Punkte, der nächste Schritt.',
            ],
            [
              'Die wichtigste Person muss früher gehen',
              'Die Empfehlung steht am Anfang, nicht auf der letzten Folie.',
            ],
            [
              'Unruhe, Zuspätkommer, Seitengespräche',
              'Ein Satz, der zusammenfasst, wo ihr steht – er holt alle zurück.',
            ],
          ],
        },
        {
          kind: 'flow',
          title: 'Panne im Vortrag: vier Schritte',
          steps: [
            {
              label: 'Stoppen',
              text: 'Hand von der Maus, einmal ausatmen. Zwei Sekunden Stille sind erlaubt.',
            },
            {
              label: 'Benennen',
              text: 'Ein Satz, was los ist – ohne Schuldfrage und ohne Entschuldigungskette.',
            },
            {
              label: 'Entscheiden',
              text: 'Eine Zeitgrenze setzen: ein Versuch oder dreißig Sekunden, dann die Ausweichroute.',
            },
            {
              label: 'Weiter im Inhalt',
              text: 'Zurück zur Kernbotschaft. Die Panne erwähnst du nicht noch einmal.',
            },
          ],
          caption:
            'Der dritte Schritt macht den Unterschied: Wer laut sagt, wie lange er es versucht und was danach kommt, führt die Runde auch durch die Panne.',
        },
        {
          kind: 'example',
          title: 'Die Demo-Umgebung lädt nicht',
          bad: '„Das hat vorhin noch funktioniert, wirklich. Das ist mir jetzt sehr unangenehm, einen Moment … gleich … tut mir leid, ich verstehe das nicht."',
          good: '„Die Demo-Umgebung antwortet gerade nicht. Ich versuche es einmal neu. Wenn das nicht hilft, zeige ich Ihnen den Ablauf an Screenshots und die Live-Umgebung am Ende."',
          note: 'Die erste Fassung beschreibt Timos Gefühle, und die Runde weiß nicht, wie es weitergeht. Die zweite beschreibt die Lage und den Plan. Alle wissen, dass sie in dreißig Sekunden wieder Inhalt bekommen – so oder so.',
        },
        {
          kind: 'example',
          title: 'Der Beamer zeigt kein Bild',
          bad: 'Du kriechst unter den Tisch, steckst Kabel um und startest den Rechner neu. Nach sechs Minuten läuft das Bild, zwei Teilnehmer sind in ihre E-Mails vertieft.',
          good: '„Der Beamer macht nicht mit. Herr Vogt, könnten Sie die Haustechnik anrufen? Ich fange ohne Folien an: Wir empfehlen den Start im März mit zwei Pilotabteilungen. Den Grund skizziere ich Ihnen am Flipchart."',
          note: 'Die Reparatur ist nicht deine wichtigste Aufgabe – der Inhalt ist es. Die zweite Fassung gibt die Reparatur ab und nutzt die Zeit. Sie zeigt nebenbei, dass die Kernaussage auch ohne Folien steht.',
        },
        {
          kind: 'text',
          heading: 'Zeitkürzung: auswählen statt schneller sprechen',
          body: '„Wir müssen leider früher Schluss machen – Sie haben zehn Minuten statt dreißig." Der Reflex ist, dieselben Folien in dreifachem Tempo zu zeigen. Das Ergebnis: Niemand versteht etwas, und du wirkst gehetzt.\n\nKürzen heißt auswählen. In zehn Minuten passen die Kernbotschaft, die zwei Punkte, die sie tragen, und der nächste Schritt. Alles andere schickst du als Unterlage nach. Wenn du unsicher bist, was der Runde am wichtigsten ist, frag: „Was soll in den zehn Minuten auf jeden Fall vorkommen?"\n\nZur Haltung gehört, die Kürzung nicht persönlich zu nehmen. Sie ist kein Urteil über dein Thema, sondern eine Auskunft über den Tag deiner Zuhörer. Wer verärgert anmerkt, dass er eigentlich dreißig Minuten gebraucht hätte, verbraucht die erste der zehn für seinen Ärger.\n\nDasselbe gilt für Störungen. Zwei Leute tuscheln, jemand kommt zu spät, ein Telefon klingelt: Das hat fast nie mit dir zu tun. Sprich die Lage an, nicht die Person – eine kurze Pause und ein zusammenfassender Satz genügen meist.',
        },
        {
          kind: 'example',
          title: '„Wir haben nur noch zehn Minuten."',
          bad: '„Oh. Okay … dann gehe ich einfach etwas schneller durch." Du zeigst 24 Folien in zehn Minuten und rufst bei jeder zweiten: „Das überspringe ich jetzt mal."',
          good: '„Dann das Wichtigste zuerst: Ich empfehle den Start im März mit zwei Pilotabteilungen. Die beiden Gründe zeige ich Ihnen in fünf Minuten, den Rest schicke ich als Unterlage. Oder ist Ihnen ein anderer Punkt wichtiger?"',
          note: 'Die erste Fassung hält am Drehbuch fest und zeigt der Runde, was sie alles verpasst. Die zweite hält am Ziel fest. Wer so kürzen kann, hat sein Thema sichtbar durchdrungen – eine bessere Wirkung als mit dem vollen Vortrag.',
        },
        {
          kind: 'example',
          title: 'Selbstgespräch, als die Demo wieder läuft',
          bad: '„Jetzt ist alles ruiniert. Die halten mich für unfähig. Schnell fertig werden."',
          good: '„Vier Minuten Panne, zwanzig Minuten bleiben. Die mobile Freigabe kommt noch, und die ist ihnen am wichtigsten. Nächster Punkt."',
          note: 'Die eigentliche Gefahr ist nicht die Panne, sondern dass du sie mitnimmst. Der zweite Gedanke rechnet nüchtern und richtet den Blick auf das, was noch kommt. Die Lektion „Souverän unter Druck" im Mindset-Modul des Consulting-Tracks beschreibt dieses Abhaken als „Nächster Punkt".',
        },
        {
          kind: 'example',
          title: 'Der Schlusssatz nach einem Vortrag mit Panne',
          bad: '„Das war es von meiner Seite. Und nochmals Entschuldigung für das technische Problem vorhin, das läuft sonst wirklich stabil."',
          good: '„Zusammengefasst: Die Freigabe läuft in drei Schritten, auch auf dem Handy. Die Live-Umgebung zeige ich Ihnen gern am Donnerstag in zwanzig Minuten – passt Ihnen 10 Uhr?"',
          note: 'Der letzte Satz bleibt am längsten haften. Die erste Fassung sorgt dafür, dass die Runde mit der Panne im Kopf hinausgeht. Die zweite endet mit dem Inhalt und macht aus der Panne einen Folgetermin.',
        },
        {
          kind: 'text',
          heading: 'Typische Muster – und wie du sie bei dir findest',
          body: 'Wie du auf Pannen reagierst, weißt du meist erst hinterher. Erinnere dich an die letzte Störung in einem deiner Termine – auch eine kleine – und prüfe, welches Muster dabei war.',
        },
        {
          kind: 'table',
          headers: ['Gewohnheit', 'Daran erkennst du sie', 'Gegenmittel'],
          rows: [
            [
              'Entschuldigungsschleife',
              'Du entschuldigst dich für dieselbe Panne zum dritten Mal, auch noch am Ende.',
              'Einmal benennen, dann nur noch Inhalt. Kein Rückblick im Schlusssatz.',
            ],
            [
              'Reparieren vor Publikum',
              'Du arbeitest länger als eine Minute schweigend an der Technik, während alle warten.',
              'Vorher eine Zeitgrenze festlegen und danach auf die Ausweichroute wechseln.',
            ],
            [
              'Schuld erklären',
              'Du sagst, woran es liegt: am WLAN hier, an der IT, am Update von gestern.',
              'Sagen, was jetzt passiert. Die Ursache interessiert die Runde kaum.',
            ],
            [
              'Am Drehbuch kleben',
              'Bei gekürzter Zeit zeigst du dieselben Folien, nur schneller.',
              'Eine Kurzfassung vorbereiten: Kernbotschaft, zwei Punkte, nächster Schritt.',
            ],
            [
              'Die Panne mitnehmen',
              'Nach der Störung bist du fahrig, überspringst Teile und denkst weiter an den Fehler.',
              'Ausatmen, „Nächster Punkt", den folgenden Satz bewusst langsam sprechen.',
            ],
          ],
        },
        {
          kind: 'phrases',
          title: 'Sätze zum Mitnehmen',
          items: [
            {
              situation: 'Die Technik streikt mitten im Vortrag',
              phrase:
                'Das Bild ist weg. Ich versuche es einmal neu – sonst mache ich ohne Folien weiter.',
            },
            {
              situation: 'Du wechselst auf die Ausweichroute',
              phrase:
                'Die Live-Demo hole ich am Ende nach. Den Ablauf sehen Sie jetzt an Screenshots.',
            },
            {
              situation: 'Du gibst die Reparatur ab',
              phrase: 'Könnten Sie kurz die Haustechnik anrufen? Ich fange schon einmal an.',
            },
            {
              situation: 'Deine Zeit wird gekürzt',
              phrase: 'Dann das Wichtigste zuerst. Den Rest schicke ich Ihnen als Unterlage.',
            },
            {
              situation: 'Du weißt nicht, was der Runde in der kurzen Zeit wichtig ist',
              phrase: 'Was soll in den zehn Minuten auf jeden Fall vorkommen?',
            },
            {
              situation: 'Jemand kommt deutlich zu spät',
              phrase: 'Kurz für Sie: Wir sind beim zweiten Punkt, die Empfehlung lautet …',
            },
            {
              situation: 'Die Panne ist vorbei, du bist noch aufgewühlt (Selbstgespräch)',
              phrase: 'Vorbei. Was kommt als Nächstes, und was ist daran das Wichtigste?',
            },
          ],
        },
        {
          kind: 'keypoints',
          title: 'Das Wichtigste in Kürze',
          points: [
            'Pannen kennt jeder im Raum. Bewertet wird nicht die Panne, sondern ob du handlungsfähig bleibst – für Kunden ist das eine Arbeitsprobe.',
            'Pratfall-Effekt: Ein Missgeschick schadet nicht, solange davor und danach sichtbar ist, dass du dein Thema beherrschst.',
            'Weder überspielen noch dramatisieren: ein Satz zur Lage, eine Entscheidung mit Zeitgrenze, zurück zum Inhalt.',
            'Häng am Ziel, nicht am Drehbuch. Lege vorher eine Ausweichroute bereit: Kernbotschaft ohne Folien, Screenshots, Kurzfassung.',
            'Bei gekürzter Zeit auswählen statt schneller sprechen: Kernbotschaft, zwei tragende Punkte, nächster Schritt.',
            'Nimm die Panne nicht mit: „Nächster Punkt" – und erwähne sie im Schlusssatz nicht noch einmal.',
          ],
        },
      ],
      exercises: [
        {
          kind: 'quiz',
          id: 'stage-mishaps-q1',
          question:
            'In deiner Kundenpräsentation fällt für drei Minuten das Netz aus. Was prägt nach dieser Lektion den Eindruck der Runde am stärksten?',
          options: [
            {
              text: 'Wie du in den drei Minuten und danach handelst – ob du die Lage benennst, entscheidest und zum Inhalt zurückfindest.',
              correct: true,
              explanation:
                'Genau. Die Panne selbst kennt jeder. Der Kunde beobachtet, wie du mit etwas Unerwartetem umgehst, und überträgt das auf die Zusammenarbeit im Projekt.',
            },
            {
              text: 'Die Tatsache, dass überhaupt etwas ausgefallen ist.',
              correct: false,
              explanation:
                'Ein Ausfall allein hinterlässt wenig, wenn du souverän weitermachst. Timos Kunde hat nicht die Software bemängelt, sondern seine Reaktion.',
            },
            {
              text: 'Wie überzeugend du erklärst, dass der Fehler nicht an dir lag.',
              correct: false,
              explanation:
                'Die Schuldfrage interessiert die Runde kaum und hält die Aufmerksamkeit bei der Panne. Wichtiger ist, was jetzt passiert.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'stage-mishaps-q2',
          question: 'Was hat Elliot Aronson 1966 zum Pratfall-Effekt herausgefunden?',
          options: [
            {
              text: 'Ein kleines Missgeschick machte eine als kompetent wahrgenommene Person sympathischer, eine als mittelmäßig wahrgenommene dagegen weniger.',
              correct: true,
              explanation:
                'Richtig. Entscheidend ist der Eindruck von Kompetenz drumherum. Wer sein Thema sichtbar beherrscht, darf stolpern – es macht ihn sogar menschlicher.',
            },
            {
              text: 'Jeder Patzer senkt die wahrgenommene Kompetenz, unabhängig von der Person.',
              correct: false,
              explanation:
                'Gerade das zeigte die Studie nicht. Bei kompetent wirkenden Personen verbesserte der Patzer die Wirkung.',
            },
            {
              text: 'Absichtlich eingebaute Fehler machen jeden Vortrag sympathischer.',
              correct: false,
              explanation:
                'Der Effekt gilt nur, wenn die Kompetenz feststeht, und es ging um echte kleine Missgeschicke. Als Trick taugt er nicht.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'stage-mishaps-q3',
          question:
            'Kurz vor deinem Vortrag heißt es: „Wir haben statt dreißig nur noch zehn Minuten." Was ist das beste Vorgehen?',
          options: [
            {
              text: 'Kernbotschaft, die zwei tragenden Punkte und den nächsten Schritt vortragen – den Rest als Unterlage nachreichen.',
              correct: true,
              explanation:
                'Kürzen heißt auswählen. Was die Runde für die Entscheidung braucht, passt in zehn Minuten. Dass du so auswählen kannst, zeigt, wie gut du das Thema kennst.',
            },
            {
              text: 'Alle Folien zeigen und deutlich schneller sprechen, damit nichts fehlt.',
              correct: false,
              explanation:
                'Dreifaches Tempo bedeutet, dass niemand etwas versteht. Du hältst am Drehbuch fest und verlierst das Ziel.',
            },
            {
              text: 'Um einen neuen Termin bitten, weil sich das Thema in zehn Minuten nicht seriös darstellen lässt.',
              correct: false,
              explanation:
                'Das kann im Ausnahmefall richtig sein, ist aber selten nötig. Meist verschenkst du zehn Minuten Aufmerksamkeit der Entscheider – und signalisierst, dass du dein Thema nicht auf den Kern bringen kannst.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'stage-mishaps-q4',
          question:
            'Mitten in deiner Präsentation startet dein Laptop ein Update und zeigt einen blauen Bildschirm. Welcher Satz entspricht „Benennen und weitermachen"?',
          options: [
            {
              text: '„Mein Laptop installiert gerade ein Update. Das dauert ein paar Minuten – ich erkläre Ihnen den nächsten Punkt am Flipchart."',
              correct: true,
              explanation:
                'Ein Satz zur Lage, eine Entscheidung, weiter im Inhalt. Die Runde weiß, was los ist und wie es weitergeht.',
            },
            {
              text: '„Das darf doch nicht wahr sein. Entschuldigung, das ist mir noch nie passiert, das tut mir wirklich furchtbar leid."',
              correct: false,
              explanation:
                'Das ist Dramatisieren: Die Runde erfährt, wie es dir geht, aber nicht, wie es weitergeht.',
            },
            {
              text: 'Du sagst nichts dazu und sprichst weiter über die Folie, die niemand mehr sieht.',
              correct: false,
              explanation:
                'Das ist Überspielen. Alle sehen den blauen Bildschirm und fragen sich, ob du ihn bemerkt hast – ihre Aufmerksamkeit ist bei der Panne statt bei dir.',
            },
          ],
        },
        {
          kind: 'scenario',
          id: 'stage-mishaps-s1',
          situation:
            'Du stellst intern die neue Release-Planung vor, dreißig Minuten sind angesetzt. Nach fünfzehn Minuten kommt die Abteilungsleiterin herein, die am Ende über die Planung entscheidet. Sie setzt sich und sagt: „Entschuldigung, der Termin davor hat überzogen."',
          choices: [
            {
              text: '„Kein Problem. Kurz für Sie: Wir schlagen vor, von sechs auf vier Releases im Jahr zu gehen, weil die Tests sonst nicht mehr zu schaffen sind. Gerade sind wir bei den Folgen für den Support." Dann sprichst du weiter.',
              quality: 'best',
              feedback:
                'Ein Satz bringt die Entscheiderin auf den Stand, und die anderen hören die Kernbotschaft noch einmal – das schadet nie. Du hältst am Ziel fest: Sie soll am Ende entscheiden können.',
            },
            {
              text: 'Du nickst ihr zu und machst ohne Unterbrechung dort weiter, wo du warst.',
              quality: 'ok',
              feedback:
                'Höflich und ohne Zeitverlust. Aber die Person, auf die es ankommt, hört die zweite Hälfte ohne die Empfehlung aus der ersten. Sie wird am Ende nachfragen müssen oder ohne Grundlage entscheiden.',
            },
            {
              text: 'Du beginnst für sie noch einmal von vorn, damit sie alles mitbekommt.',
              quality: 'bad',
              feedback:
                'Gut gemeint, aber die anderen hören fünfzehn Minuten doppelt, und die Zeit reicht nicht mehr für den Schluss und die Entscheidung. Du hältst am Drehbuch fest statt am Ziel.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'stage-mishaps-f1',
          task: 'Schreibe für drei Pannen jeweils einen Satz, der die Lage benennt, und einen, der sagt, wie es weitergeht. Keine Entschuldigungskette, keine Schuldfrage.\n\n1. Der Presenter in deiner Hand reagiert nicht mehr, die Folien lassen sich nicht weiterklicken.\n2. Das eingebettete Video mit dem Kundenstatement startet nicht.\n3. Du bemerkst auf Folie 7, dass dort die Zahlen des Vorquartals stehen. Die aktuellen kennst du auswendig.',
          placeholder:
            '1. Lage: „…"\n   Weiter: „…"\n2. Lage: „…"\n   Weiter: „…"\n3. Lage: „…"\n   Weiter: „…"',
          sampleSolution:
            '1. Lage: „Der Presenter hat aufgegeben."\n   Weiter: „Ich klicke ab jetzt am Laptop weiter."\n2. Lage: „Das Video startet nicht."\n   Weiter: „Ich fasse zusammen, was Frau Brenner darin sagt: Die Freigabe dauert bei ihr jetzt einen Tag statt fünf. Das Video schicke ich Ihnen im Anschluss."\n3. Lage: „Auf dieser Folie stehen noch die Zahlen aus dem Vorquartal."\n   Weiter: „Aktuell sind es 1.240 Anträge, also 15 Prozent mehr. Die korrigierte Folie bekommen Sie mit der Unterlage."',
          checklist: [
            'Jede Panne ist in einem kurzen Satz benannt.',
            'Zu jeder Panne steht, wie es weitergeht.',
            'Ich entschuldige mich höchstens einmal und erkläre nicht, wer schuld ist.',
            'Der Inhalt, um den es ging, kommt trotzdem beim Publikum an.',
          ],
        },
        {
          kind: 'scenario',
          id: 'stage-mishaps-s2',
          situation:
            'Pre-Sales-Demo vor dem CIO eines möglichen Neukunden und fünf Fachbereichsvertretern. Du führst den Freigabe-Workflow vor, das Herzstück eures Angebots. Beim Klick auf „Freigeben" erscheint eine rote Fehlermeldung. Alle sehen sie.',
          choices: [
            {
              text: '„Da kommt ein Fehler, den ich so nicht erwartet habe. Ich versuche es einmal neu." Als es wieder scheitert: „Ich zeige Ihnen die Freigabe an der Aufzeichnung von gestern. Den Fehler sehe ich mir heute Nachmittag an und schreibe Ihnen morgen, woran es lag."',
              quality: 'best',
              feedback:
                'Du benennst die Lage, setzt eine Grenze, wechselst auf die Ausweichroute und sagst zu, was mit dem Fehler geschieht. Der CIO sieht den Workflow trotzdem – und er sieht, wie du mit einem Problem umgehst. Das ist die Arbeitsprobe, auf die es ankommt.',
            },
            {
              text: 'Du probierst es drei Minuten lang mit verschiedenen Testdaten weiter und erklärst währenddessen, was jetzt eigentlich zu sehen wäre.',
              quality: 'ok',
              feedback:
                'Du gibst nicht auf und hältst den Inhalt am Leben. Aber drei Minuten vor einer roten Fehlermeldung sind lang, und ohne angekündigte Grenze weiß die Runde nicht, wann es weitergeht. Eine vorbereitete Aufzeichnung hätte dir diese Minuten erspart.',
            },
            {
              text: '„Das liegt an unserer Demo-Umgebung, die IT hat gestern etwas umgestellt. In der echten Version passiert das nicht." Du überspringst die Freigabe und zeigst die Auswertungen.',
              quality: 'bad',
              feedback:
                'Du erklärst die Schuld und lässt das Herzstück eures Angebots aus. Der CIO hat die wichtigste Funktion nicht gesehen und dafür gehört, dass eure eigene IT eure Demo beschädigt. „In der echten Version passiert das nicht" ist eine Behauptung ohne Beleg.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'stage-mishaps-f2',
          task: 'Transfer auf deinen Alltag: Nimm deine nächste Präsentation oder Demo und baue die Ausweichroute. Formuliere die Kernbotschaft so, dass sie ohne Folien steht, schreibe die Kurzfassung für ein Drittel der Zeit auf, und lege fest, was du bei den zwei wahrscheinlichsten Pannen sagst und tust.',
          placeholder:
            'Mein Auftritt, Dauer: …\nKernbotschaft ohne Folien: „…"\nKurzfassung für ein Drittel der Zeit: …\nPanne 1 und was ich bereitlege: …\nMein Satz dazu: „…"\nPanne 2 und was ich bereitlege: …\nMein Satz dazu: „…"\nMeine Zeitgrenze fürs Reparieren: …',
          sampleSolution:
            'Für deinen eigenen Auftritt gibt es keine einzig richtige Lösung. So kann eine vollständige Ausweichroute aussehen:\n\nMein Auftritt, Dauer: Sprint-Review am Donnerstag, 30 Minuten.\nKernbotschaft ohne Folien: „Die Rabattfreigabe ist fertig und kann ab Montag getestet werden. Offen ist nur der Export."\nKurzfassung für ein Drittel der Zeit: Kernbotschaft, eine Demo des Rabattfalls von Herrn Sommer (drei Minuten), Bitte um Testfreigabe bis Mittwoch.\nPanne 1 und was ich bereitlege: Die Testumgebung ist nicht erreichbar. Ich speichere am Vorabend fünf Screenshots des Ablaufs lokal.\nMein Satz dazu: „Die Testumgebung antwortet nicht. Ich zeige Ihnen den Ablauf an Screenshots, live holen wir es am Montag nach."\nPanne 2 und was ich bereitlege: Die Product Ownerin muss nach zehn Minuten weg. Ich beginne mit der Bitte um Testfreigabe statt mit ihr zu enden.\nMein Satz dazu: „Dann ziehe ich die Entscheidung vor: Können wir ab Montag testen?"\nMeine Zeitgrenze fürs Reparieren: ein Neuversuch, höchstens dreißig Sekunden.',
          checklist: [
            'Meine Kernbotschaft steht in ein bis zwei Sätzen und braucht keine Folie.',
            'Meine Kurzfassung enthält Kernbotschaft, höchstens zwei Punkte und den nächsten Schritt.',
            'Ich habe zwei realistische Pannen benannt und für jede etwas Konkretes bereitgelegt.',
            'Meine Sätze benennen die Lage und sagen, wie es weitergeht.',
            'Ich habe eine Zeitgrenze festgelegt, nach der ich nicht weiter repariere.',
          ],
        },
      ],
    },
    {
      id: 'stage-growth',
      title: 'Auftrittssicherheit aufbauen: üben statt ausweichen',
      theory: [
        {
          kind: 'text',
          heading: 'Miriam hat immer einen guten Grund',
          body: 'Miriam ist seit vier Jahren Entwicklerin und fachlich die Stärkste im Team. Im Sprint-Review sagt sie: „Mach du das, Deniz, du kannst das besser." Für den Kundenworkshop baut sie die Folien, Deniz trägt vor. Die interne Tech-Session sagt sie ab: „Diesmal passt es zeitlich nicht." Jedes Mal spürt sie dieselbe Erleichterung.\n\nNach zwei Jahren wird die technische Leitung des Projekts besetzt – mit Deniz. Die Begründung der Bereichsleiterin: „Ihn kennt der Kunde." Kurz darauf fällt Deniz krank aus, und Miriam muss das Review vor dem Kunden übernehmen. Es fühlt sich schlimmer an als je zuvor. Zwei Jahre lang hat sie nichts erlebt, was ihre Befürchtung hätte widerlegen können. Die Angst ist in dieser Zeit nicht kleiner geworden, sondern größer.\n\nMiriam fehlt kein Talent. Ihr fehlt Erfahrung, und die hat sie sich mit jedem guten Grund selbst genommen. Diese Lektion zeigt, warum Ausweichen die Unsicherheit füttert und wie du Auftrittssicherheit planmäßig aufbaust.',
        },
        {
          kind: 'text',
          heading: 'Ausweichen fühlt sich gut an – und macht es schlimmer',
          body: 'Wenn Miriam eine Präsentation abgibt, fällt der Druck sofort ab. Diese Erleichterung ist das Problem. Sie wirkt wie eine Belohnung: Das Gehirn merkt sich, dass Ausweichen das unangenehme Gefühl beendet, und schlägt es beim nächsten Mal schneller vor.\n\nGleichzeitig bleibt die Befürchtung ungeprüft. „Das geht schief" kann nur widerlegt werden, wenn Miriam auftritt und erlebt, dass es gutgeht – oder dass es holpert und trotzdem nichts Schlimmes passiert. Wer ausweicht, erfährt das nie. Im Kopf bleibt die Befürchtung so stehen, wie sie war, und sie wächst mit jedem Mal, weil die letzte eigene Erfahrung immer weiter zurückliegt.\n\nAusweichen sieht im Berufsalltag selten wie Ausweichen aus. Es tarnt sich als Bescheidenheit („Du kannst das besser"), als Effizienz („Dann muss nur einer den Termin blocken") oder als Zeitmangel.',
        },
        {
          kind: 'cycle',
          title: 'Der Vermeidungskreislauf',
          steps: [
            {
              label: 'Anlass',
              text: 'Eine Präsentation steht an.',
            },
            {
              label: 'Befürchtung',
              text: '„Das geht schief, ich blamiere mich."',
            },
            {
              label: 'Ausweichen',
              text: 'Abgeben, absagen oder verschieben.',
            },
            {
              label: 'Erleichterung',
              text: 'Der Druck fällt sofort ab – das fühlt sich wie die richtige Entscheidung an.',
            },
          ],
          center: 'Die Befürchtung wird nie überprüft und wächst',
          caption:
            'Unterbrechen kannst du den Kreislauf an der dritten Station. Du musst nicht gleich den ganzen Auftritt übernehmen: Eine kleinere Fassung genügt, solange du nicht ganz ausweichst.',
        },
        {
          kind: 'text',
          heading: 'Sicherheit entsteht durch Erfahrung, nicht durch Vorsatz',
          body: 'Der Psychologe Albert Bandura hat 1977 den Begriff Selbstwirksamkeit geprägt: die Überzeugung, eine bestimmte Situation aus eigener Kraft bewältigen zu können. Sie ist keine allgemeine Eigenschaft wie Selbstbewusstsein. Du kannst dir im Code-Review alles zutrauen und vor zwanzig Zuhörern nichts.\n\nBandura beschreibt vier Quellen, aus denen sich diese Überzeugung speist. Die mit Abstand stärkste ist die eigene Erfahrung, etwas geschafft zu haben. Das erklärt, warum gutes Zureden so wenig bewirkt: „Du schaffst das schon" ist die drittstärkste Quelle und kommt gegen eine fehlende erste nicht an. Auftrittssicherheit kannst du dir nicht vornehmen und nicht anlesen. Du sammelst sie, Auftritt für Auftritt.',
        },
        {
          kind: 'table',
          headers: ['Quelle', 'Was sie bedeutet', 'Was du daraus machst'],
          rows: [
            [
              'Eigene Erfahrung',
              'Du hast selbst erlebt, dass es geht. Die stärkste Quelle.',
              'Kleine Auftritte suchen, die gelingen können, und sie regelmäßig wiederholen.',
            ],
            [
              'Beobachten',
              'Du siehst, dass es jemandem gelingt, der dir ähnlich ist.',
              'Kollegen zuschauen, die vor zwei Jahren dort standen, wo du heute stehst – nicht dem Naturtalent.',
            ],
            [
              'Zuspruch',
              'Jemand, dem du vertraust, traut es dir zu.',
              'Konkretes Feedback einholen. „Dein Einstieg war klar" wirkt, „War super" nicht.',
            ],
            [
              'Körpersignale',
              'Wie du Herzklopfen und Anspannung deutest.',
              'Als Startenergie lesen statt als Warnung – siehe „Lampenfieber souverän nutzen".',
            ],
          ],
        },
        {
          kind: 'text',
          heading: 'Die Übungstreppe: fordern, nicht überfluten',
          body: 'Wenn eigene Erfahrung die stärkste Quelle ist, brauchst du Auftritte, die gelingen können. Deshalb baust du dir eine Treppe: Auftritte nach Schwierigkeit geordnet, von der vertrauten Runde bis zur großen Bühne.\n\nEine Stufe ist richtig gewählt, wenn sie dich fordert, aber nicht überrollt. Als Faustregel: Schätze deine Anspannung auf einer Skala von 1 bis 10. Bei 2 lernst du nichts Neues. Bei 9 erlebst du vor allem Stress, und die Befürchtung bestätigt sich eher, als dass sie widerlegt wird. Der Lernbereich liegt bei etwa 4 bis 6.\n\nDrei Regeln machen die Treppe wirksam:\n\n1. Wiederholen, bis es langweilig wird. Ein einziger gelungener Auftritt gilt im Kopf als Glück. Erst der dritte oder vierte auf derselben Stufe gilt als Können.\n2. Regelmäßigkeit schlägt Größe. Jede Woche drei Minuten im Team-Meeting bringen mehr als einmal im Jahr die große Bühne.\n3. Ganz auftreten. Wer die Stufe nimmt, aber alles abliest, hat sie nur halb genommen.',
        },
        {
          kind: 'stairs',
          title: 'Eine Übungstreppe: von der kleinen zur großen Bühne',
          groups: [
            {
              label: 'Kleine Bühne: vertraute Runde',
              steps: [
                'Im Daily einen Punkt in drei Sätzen erklären',
                'Im Team-Meeting ein Thema fünf Minuten vorstellen',
                'Im Sprint-Review eine einzelne Story zeigen',
              ],
            },
            {
              label: 'Mittlere Bühne: Kunde oder größere Runde',
              steps: [
                'Das ganze Sprint-Review vor dem Kunden leiten',
                'Im Kundenworkshop einen Teil übernehmen',
                'Eine interne Tech-Session vor zwanzig Personen halten',
              ],
            },
            {
              label: 'Große Bühne: Entscheider oder Öffentlichkeit',
              steps: [
                'Eine Empfehlung im Lenkungsausschuss vortragen',
                'Eine Pre-Sales-Demo beim Neukunden führen',
                'Auf einem Meetup oder einer Konferenz sprechen',
              ],
            },
          ],
          caption:
            'Deine eigene Treppe hat andere Stufen. Die nächste richtige ist die, bei der deine Anspannung bei etwa 4 bis 6 von 10 liegt. Wiederhole sie, bis sie sich gewöhnlich anfühlt.',
        },
        {
          kind: 'example',
          title: 'Die Projektleiterin fragt: „Wer stellt am Freitag die Ergebnisse vor?"',
          bad: '„Mach du das lieber, Deniz. Du kannst das besser, und der Kunde kennt dich."',
          good: '„Ich übernehme den Teil zur Schnittstelle, das sind etwa zehn Minuten. Deniz, machst du Einstieg und Ausblick?"',
          note: 'Die erste Antwort klingt bescheiden und ist ein Ausweichen. Die zweite wählt eine kleinere Fassung statt keiner: zehn Minuten zu dem Thema, in dem Miriam am sichersten ist. So sieht eine Stufe aus.',
        },
        {
          kind: 'example',
          title: 'Selbstgespräch: die Einladung zur Tech-Session',
          bad: '„Ich bin einfach kein Bühnenmensch. Manche können das, ich nicht."',
          good: '„Ich habe es bisher selten gemacht, deshalb fühlt es sich so an. Fünf Minuten im Team-Meeting schaffe ich. Damit fange ich an."',
          note: 'Der erste Gedanke erklärt eine fehlende Übung zur festen Eigenschaft – dann lohnt sich auch kein Versuch. Der zweite beschreibt den Stand von heute und nennt die nächste Stufe. Dahinter steht das Wachstumsdenken aus der Lektion „Innere Haltung: Augenhöhe statt Prüfungssituation".',
        },
        {
          kind: 'text',
          heading: 'Krücken weglassen: ganz auftreten',
          body: 'Manche stehen regelmäßig vorne und werden trotzdem nicht sicherer. Der Grund sind kleine Schutzmaßnahmen, die die Psychologie Sicherheitsverhalten nennt: den Text wörtlich ablesen, so schnell sprechen, dass es bald vorbei ist, niemanden ansehen, sich am Laptop festhalten, keine Fragen zulassen.\n\nDiese Krücken helfen dir durch den Auftritt, und genau darin liegt ihr Preis. Geht es gut, schreibt dein Kopf den Erfolg der Krücke zu: „Es ging nur, weil ich abgelesen habe." Die Erfahrung „Ich kann das" kommt nicht an.\n\nDu musst nicht alle auf einmal weglassen. Nimm dir pro Auftritt eine vor: diesmal den Einstieg frei sprechen, diesmal nach dem Kernsatz zwei Sekunden Pause halten, diesmal nach zehn Minuten eine Frage in die Runde stellen. Ein einziges Übungsziel pro Auftritt genügt – mehr kannst du während des Sprechens ohnehin nicht beobachten.',
        },
        {
          kind: 'example',
          title: 'Der Einstieg im Team-Meeting',
          bad: 'Du liest die ersten drei Sätze Wort für Wort vom Ausdruck ab, „damit nichts schiefgeht", und schaust dabei nicht hoch.',
          good: 'Du legst eine Karte mit drei Stichworten hin, siehst eine Kollegin an und sprichst den ersten Satz frei. Er kommt etwas anders heraus als geplant.',
          note: 'Der abgelesene Einstieg ist fehlerfrei und lehrt dich nichts. Der freie ist nicht perfekt – und liefert die Erfahrung, auf die es ankommt: Es geht auch ohne Blatt. Beim nächsten Mal fällt es leichter.',
        },
        {
          kind: 'text',
          heading: 'Nach dem Auftritt: Bilanz statt Grübeln',
          body: 'Ob ein Auftritt dich sicherer macht, entscheidet sich auch in der Stunde danach. Die Forschung zu sozialer Angst beschreibt, was viele dann tun, als nachträgliche Verarbeitung: Du spielst den Auftritt im Kopf wieder und wieder durch und bleibst dabei an den zwei schwächsten Momenten hängen. Mit jeder Wiederholung wird die Erinnerung schlechter, als der Auftritt war. Am Abend weißt du nur noch, dass du beim Export gestottert hast.\n\nDagegen hilft eine feste, schriftliche Bilanz innerhalb einer Stunde, immer im selben Format:\n\n3 Dinge, die funktioniert haben – konkret, nicht „lief ganz gut".\n1 Sache, die du beim nächsten Mal anders machst – als Vorsatz, nicht als Vorwurf.\n1 Beleg von außen – eine Reaktion, eine Frage, eine Rückmeldung, die zeigt, was angekommen ist.\n\nDanach ist der Auftritt abgeschlossen. Wenn die Gedanken abends wiederkommen, hast du eine Antwort: „Steht schon im Protokoll."\n\nMit der Zeit wird dieses Auftrittsprotokoll zu deiner Belegsammlung. Nach zehn Auftritten stehen dort dreißig Dinge, die funktioniert haben, und zehn Belege von außen. Vor dem nächsten größeren Auftritt liest du nicht deine Befürchtungen, sondern deine Aufzeichnungen.',
        },
        {
          kind: 'example',
          title: 'Eine Stunde nach der Tech-Session',
          bad: 'Du gehst die Stelle mit dem Export zum zehnten Mal im Kopf durch: „Da habe ich total gestottert. Alle haben es gemerkt."',
          good: 'Du schreibst ins Protokoll: „Funktioniert: Einstieg mit der Zahl der Supportfälle, Demo ohne Hänger, Rückfrage zu den Rechten sicher beantwortet. Nächstes Mal: den Export vorher einmal laut erklären. Beleg: Zwei Kollegen wollten danach den Code sehen."',
          note: 'Grübeln wählt den schlechtesten Moment und wiederholt ihn. Die Bilanz sieht den ganzen Auftritt, macht aus dem Schwachpunkt einen Vorsatz und hält fest, was von außen zurückkam. Der Export kommt in beiden Fassungen vor – nur in der zweiten führt er zu etwas.',
        },
        {
          kind: 'text',
          heading: 'Rückmeldung holen, die dich weiterbringt',
          body: '„Wie war ich?" bringt fast immer dieselbe Antwort: „War gut." Sie ist freundlich gemeint und für dein Lernen wertlos. Brauchbare Rückmeldung bestellst du vorher. Bitte eine Person, auf genau das zu achten, was dein Übungsziel ist: „Kannst du darauf achten, ob meine Empfehlung in der ersten Minute klar wird?"\n\nDie zweite Quelle ist die Aufnahme. Nimm einen Probedurchlauf oder den Auftritt selbst auf und sieh ihn dir einmal an. Das kostet Überwindung und korrigiert dein Selbstbild zuverlässig: Die meisten wirken ruhiger und klarer, als sie sich gefühlt haben. Im Trainingscenter kannst du mit dem Pitch-Timer und eingeschalteter Aufnahme üben.',
        },
        {
          kind: 'example',
          title: 'Die Bitte um Rückmeldung',
          bad: 'Nach dem Termin, auf dem Flur: „Und, wie war ich?"',
          good: 'Am Tag davor: „Kannst du morgen auf zwei Dinge achten? Ob meine Empfehlung in der ersten Minute klar wird – und an welcher Stelle ich zu schnell werde."',
          note: 'Die erste Frage bittet um eine Note und bekommt eine Höflichkeit. Die zweite gibt der Kollegin einen Beobachtungsauftrag. Sie schaut gezielt hin und kann dir danach etwas sagen, womit du arbeiten kannst.',
        },
        {
          kind: 'flow',
          title: 'Eine Stufe üben: der Ablauf',
          steps: [
            {
              label: 'Stufe wählen',
              text: 'Ein Auftritt, bei dem die Anspannung bei etwa 4 bis 6 von 10 liegt.',
            },
            {
              label: 'Ein Übungsziel',
              text: 'Eine einzige Sache, zum Beispiel: Einstieg frei sprechen.',
            },
            {
              label: 'Ganz auftreten',
              text: 'Ohne Hintertür und ohne die Krücke, die du diesmal weglässt.',
            },
            {
              label: 'Bilanz ziehen',
              text: '3 – 1 – 1, schriftlich, innerhalb einer Stunde.',
            },
            {
              label: 'Wiederholen oder steigen',
              text: 'Fühlt es sich gewöhnlich an, kommt die nächste Stufe.',
            },
          ],
          caption:
            'Im Moment selbst brauchst du davon nur den dritten Schritt: auftreten und dein eines Übungsziel im Blick behalten. Alles andere geschieht davor und danach.',
        },
        {
          kind: 'text',
          heading: 'Typische Muster – und wie du sie bei dir findest',
          body: 'Geh die letzten sechs Monate durch: Wie oft hast du vor mehr als fünf Personen gesprochen – und wie oft hättest du können? Die Lücke zwischen beiden Zahlen erklärt sich meist durch eines dieser Muster.',
        },
        {
          kind: 'table',
          headers: ['Gewohnheit', 'Daran erkennst du sie', 'Gegenmittel'],
          rows: [
            [
              'Elegant abgeben',
              'Du sagst „Mach du das, du kannst das besser" und bist danach erleichtert.',
              'Einen Teil übernehmen statt alles abzugeben.',
            ],
            [
              'Warten, bis du dich sicher fühlst',
              'Du nimmst dir vor, dich zu melden, „wenn ich so weit bin".',
              'Sicherheit kommt nach dem Tun. Die nächste kleine Stufe mit Datum festlegen.',
            ],
            [
              'Sprung ins kalte Wasser',
              'Nach langer Pause sagst du gleich für die große Bühne zu und leidest zwei Wochen.',
              'Vorher zwei kleinere Stufen einbauen: denselben Inhalt in vertrauter Runde proben.',
            ],
            [
              'Auftreten mit Krücken',
              'Du stehst oft vorne, liest aber ab oder rast durch – und wirst nicht sicherer.',
              'Pro Auftritt eine Krücke weglassen und das als Übungsziel festhalten.',
            ],
            [
              'Grübeln statt Bilanz',
              'Abends bleibt vom Auftritt nur der eine Moment, der nicht geklappt hat.',
              '3 – 1 – 1 schriftlich innerhalb einer Stunde, dann ist das Thema abgeschlossen.',
            ],
          ],
        },
        {
          kind: 'phrases',
          title: 'Sätze zum Mitnehmen',
          items: [
            {
              situation: 'Jemand sucht einen Freiwilligen für eine Präsentation',
              phrase: 'Ich übernehme den Teil zur Schnittstelle, das sind etwa zehn Minuten.',
            },
            {
              situation: 'Du möchtest regelmäßig üben und sprichst deine Teamleiterin an',
              phrase:
                'Ich möchte sicherer im Präsentieren werden. Kann ich im Review jedes Mal eine Story zeigen?',
            },
            {
              situation: 'Du bestellst Rückmeldung vor dem Termin',
              phrase:
                'Kannst du darauf achten, ob meine Empfehlung in der ersten Minute klar wird?',
            },
            {
              situation: 'Du fragst nach dem Termin nach der Wirkung',
              phrase: 'Was ist bei dir angekommen – und an welcher Stelle hast du abgeschaltet?',
            },
            {
              situation: 'Du sollst nach langer Pause gleich die große Bühne übernehmen',
              phrase: 'Ich mache das. Vorher probe ich den Vortrag nächste Woche einmal im Team.',
            },
            {
              situation: 'Der Impuls, die Präsentation abzugeben (Selbstgespräch)',
              phrase: 'Welche kleinere Fassung kann ich übernehmen, statt ganz auszuweichen?',
            },
            {
              situation: 'Abends kommt das Grübeln zurück (Selbstgespräch)',
              phrase: 'Steht schon im Protokoll. Drei Dinge haben funktioniert, eine ändere ich.',
            },
          ],
        },
        {
          kind: 'keypoints',
          title: 'Das Wichtigste in Kürze',
          points: [
            'Ausweichen wird mit Erleichterung belohnt und lässt die Befürchtung ungeprüft. Deshalb wächst die Unsicherheit mit jeder abgegebenen Präsentation.',
            'Selbstwirksamkeit entsteht vor allem durch eigene Erfahrung. Auftrittssicherheit kannst du dir nicht vornehmen, nur sammeln.',
            'Baue eine Übungstreppe: Die richtige Stufe fordert dich bei einer Anspannung von etwa 4 bis 6 von 10. Wiederholen, bis sie gewöhnlich wird.',
            'Regelmäßigkeit schlägt Größe. Statt ganz auszuweichen, übernimm eine kleinere Fassung.',
            'Lass pro Auftritt eine Krücke weg – ablesen, rasen, wegsehen – und nimm dir genau ein Übungsziel vor.',
            'Bilanz statt Grübeln: 3 Dinge, die funktioniert haben, 1 Vorsatz, 1 Beleg von außen. Schriftlich, innerhalb einer Stunde.',
            'Bestelle Rückmeldung vorher und mit Beobachtungsauftrag. „Wie war ich?" bringt nur Höflichkeit.',
          ],
        },
      ],
      exercises: [
        {
          kind: 'quiz',
          id: 'stage-growth-q1',
          question:
            'Warum wird die Angst vor Präsentationen größer, wenn man ihnen über längere Zeit ausweicht?',
          options: [
            {
              text: 'Die Erleichterung belohnt das Ausweichen, und die Befürchtung wird nie an der Wirklichkeit überprüft.',
              correct: true,
              explanation:
                'Genau das ist der Vermeidungskreislauf. Ohne eigenen Auftritt gibt es keine Erfahrung, die „Das geht schief" widerlegen könnte – und die letzte eigene Erfahrung liegt immer weiter zurück.',
            },
            {
              text: 'Weil man in der Zwischenzeit das Fachwissen verliert.',
              correct: false,
              explanation:
                'Miriam war fachlich die Stärkste im Team. Ihr fehlte nicht das Wissen, sondern die Erfahrung, damit vor anderen zu stehen.',
            },
            {
              text: 'Weil Kollegen und Vorgesetzte einen dafür kritisieren.',
              correct: false,
              explanation:
                'Meist merkt es lange niemand, weil sich Ausweichen als Bescheidenheit oder Zeitmangel tarnt. Der Mechanismus läuft im eigenen Kopf ab.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'stage-growth-q2',
          question:
            'Welche der vier Quellen der Selbstwirksamkeit ist nach Albert Bandura die stärkste?',
          options: [
            {
              text: 'Die eigene Erfahrung, eine Situation bewältigt zu haben.',
              correct: true,
              explanation:
                'Richtig. Nichts überzeugt dich so sehr wie das, was du selbst erlebt hast. Deshalb setzt die Übungstreppe auf viele kleine Auftritte, die gelingen können.',
            },
            {
              text: 'Der Zuspruch von Vorgesetzten und Kollegen.',
              correct: false,
              explanation:
                'Zuspruch hilft, ist aber deutlich schwächer. „Du schaffst das" kommt gegen fehlende eigene Erfahrung nicht an.',
            },
            {
              text: 'Das Beobachten besonders begabter Redner.',
              correct: false,
              explanation:
                'Beobachten wirkt vor allem, wenn die Person dir ähnlich ist. Beim Naturtalent denkst du eher: „Der kann das eben" – und ziehst keinen Schluss für dich.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'stage-growth-q3',
          question:
            'Du hast seit einem Jahr nicht präsentiert und willst wieder einsteigen. Welche nächste Stufe ist gut gewählt?',
          options: [
            {
              text: 'Im Team-Meeting nächste Woche fünf Minuten ein Thema vorstellen – deine Anspannung schätzt du dabei auf 5 von 10.',
              correct: true,
              explanation:
                'Die Stufe fordert dich und kann gelingen. Mit einer Anspannung im mittleren Bereich lernst du am meisten, und fünf Minuten lassen sich in den nächsten Wochen leicht wiederholen.',
            },
            {
              text: 'Die Keynote auf der Kundenveranstaltung in drei Wochen – Anspannung 9 von 10, aber dann ist es geschafft.',
              correct: false,
              explanation:
                'Bei 9 von 10 erlebst du vor allem Stress, und die Gefahr ist groß, dass sich die Befürchtung bestätigt. Ein einzelner großer Auftritt ersetzt außerdem keine Wiederholung.',
            },
            {
              text: 'Im Daily wie gewohnt deinen Status sagen – Anspannung 1 von 10.',
              correct: false,
              explanation:
                'Das ist keine neue Erfahrung. Was dich nicht fordert, verändert auch nichts an deiner Überzeugung, was du schaffen kannst.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'stage-growth-q4',
          question:
            'Eine Kollegin präsentiert jeden Monat, liest aber jedes Mal alles vom Blatt ab. Sie sagt: „Ich werde einfach nicht sicherer." Wie erklärt die Lektion das?',
          options: [
            {
              text: 'Sie schreibt jeden gelungenen Auftritt dem Ablesen zu. Die Erfahrung „Ich kann das" kommt deshalb nicht an.',
              correct: true,
              explanation:
                'Genau. Das Ablesen ist ein Sicherheitsverhalten: Es hilft durch den Auftritt und verhindert die Lernerfahrung. Sie müsste pro Auftritt ein Stück davon weglassen.',
            },
            {
              text: 'Einmal im Monat ist zu selten, um Fortschritte zu machen.',
              correct: false,
              explanation:
                'Monatlich ist ein guter Rhythmus. An der Häufigkeit liegt es nicht, sondern daran, wie sie auftritt.',
            },
            {
              text: 'Manche Menschen werden unabhängig von der Übung nicht sicherer.',
              correct: false,
              explanation:
                'Das ist die Erklärung über eine feste Eigenschaft. Die Lektion zeigt einen konkreten, veränderbaren Grund: die Krücke, die die Erfahrung abfängt.',
            },
          ],
        },
        {
          kind: 'scenario',
          id: 'stage-growth-s1',
          situation:
            'Dein Bereichsleiter spricht dich an: Du sollst in drei Wochen auf der Betriebsversammlung vor 200 Kolleginnen und Kollegen euer Projekt vorstellen, zehn Minuten. Du hast seit über einem Jahr vor niemandem mehr präsentiert. Deine Anspannung schätzt du auf 9 von 10.',
          choices: [
            {
              text: '„Das mache ich. Damit es gut wird, probe ich den Vortrag vorher zweimal: nächste Woche im Team, in der Woche darauf in der Abteilungsrunde. Können Sie mir dafür je zehn Minuten einräumen?"',
              quality: 'best',
              feedback:
                'Du weichst nicht aus und springst nicht blind. Mit zwei Proben baust du die fehlenden Stufen in die drei Wochen ein und sammelst vor dem großen Auftritt zwei eigene Erfahrungen mit genau diesem Inhalt. Am Tag selbst liegt die Anspannung dann eher bei 6 als bei 9.',
            },
            {
              text: 'Du sagst zu, übst den Vortrag allein zu Hause und hoffst, dass es am Tag selbst schon irgendwie klappt.',
              quality: 'ok',
              feedback:
                'Zusagen ist besser als absagen, und Üben hilft. Aber allein zu Hause fehlt das, wovor du dich fürchtest: Zuhörer. Du gehst mit 9 von 10 auf die Bühne – das kann gutgehen, kann die Befürchtung aber genauso bestätigen.',
            },
            {
              text: '„Das ist nichts für mich, ich bin kein Bühnenmensch. Fragen Sie besser Deniz, der macht das gern."',
              quality: 'bad',
              feedback:
                'Die Erleichterung kommt sofort – und der Vermeidungskreislauf hat eine Runde mehr. Der Bereichsleiter merkt sich, wen er beim nächsten Mal gar nicht erst fragt, und deine Befürchtung bleibt ungeprüft.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'stage-growth-f1',
          task: 'Baue eine Übungstreppe für Miriam aus der Eingangsgeschichte. Sie ist fachlich stark, hat zwei Jahre lang jede Präsentation abgegeben und soll in drei Monaten regelmäßig das Sprint-Review vor dem Kunden leiten können.\n\nSchreibe fünf Stufen in aufsteigender Schwierigkeit auf. Lege für die erste Stufe ein einziges Übungsziel fest und formuliere den Satz, mit dem Miriam die Stufe bei ihrer Projektleiterin anmeldet.',
          placeholder:
            'Stufe 1: …\nStufe 2: …\nStufe 3: …\nStufe 4: …\nStufe 5: …\nÜbungsziel für Stufe 1: …\nMiriams Satz an die Projektleiterin: „…"',
          sampleSolution:
            'Stufe 1: Im Team-Meeting drei Minuten erklären, wie die neue Schnittstelle funktioniert.\nStufe 2: Im internen Review eine eigene Story zeigen, etwa fünf Minuten.\nStufe 3: Im Sprint-Review vor dem Kunden eine Story zeigen, Deniz leitet den Rest.\nStufe 4: Im Sprint-Review vor dem Kunden die Hälfte der Storys übernehmen.\nStufe 5: Das ganze Sprint-Review leiten, Deniz sitzt als Rückhalt dabei.\nÜbungsziel für Stufe 1: Den ersten Satz frei sprechen und dabei eine Person ansehen.\nMiriams Satz an die Projektleiterin: „Ich möchte sicherer im Präsentieren werden. Kann ich am Montag im Team-Meeting drei Minuten zur neuen Schnittstelle sagen – und ab dem nächsten Sprint jedes Mal eine Story im Review zeigen?"',
          checklist: [
            'Meine fünf Stufen werden schrittweise schwieriger – in Dauer, Publikum oder Verantwortung.',
            'Die erste Stufe ist so klein, dass Miriam sie in der nächsten Woche nehmen kann.',
            'Die letzte Stufe entspricht dem Ziel: das ganze Review vor dem Kunden.',
            'Für Stufe 1 habe ich genau ein Übungsziel festgelegt.',
            'Miriams Satz enthält eine konkrete Bitte mit Anlass und Umfang.',
          ],
        },
        {
          kind: 'scenario',
          id: 'stage-growth-s2',
          situation:
            'Du hast beim Kunden die Ergebnisse der Analysephase vorgestellt, dein erster Auftritt vor dessen Geschäftsführung. Es lief durchwachsen: Einmal hast du den Faden verloren, und auf die Frage nach den Betriebskosten hattest du keine Zahl. Am Ende hat der Kunde der nächsten Phase zugestimmt. Auf der Rückfahrt sagt die Vertriebskollegin: „War doch okay."',
          choices: [
            {
              text: 'Du fragst nach: „Was ist aus deiner Sicht beim Kunden angekommen – und an welcher Stelle habe ich sie verloren?" Im Zug schreibst du deine Bilanz: drei Dinge, die funktioniert haben, die Betriebskosten als Vorsatz fürs nächste Mal, die Zustimmung zur nächsten Phase als Beleg.',
              quality: 'best',
              feedback:
                'Du machst aus der Höflichkeit eine brauchbare Rückmeldung und schließt den Auftritt schriftlich ab. Der Schwachpunkt wird zum Vorsatz, und der wichtigste Beleg – der Kunde hat zugestimmt – steht schwarz auf weiß. Diese Erfahrung zählt für den nächsten Auftritt.',
            },
            {
              text: 'Du sagst „Ja, ging so" und wechselst das Thema. Über den Termin denkst du nicht weiter nach.',
              quality: 'ok',
              feedback:
                'Du grübelst nicht, das ist gut. Aber du verschenkst beides: die Rückmeldung der Kollegin und den Lerneffekt. Ohne Bilanz bleibt von diesem Auftritt in einem Monat nur ein ungefähres Gefühl – meist das der zwei schwachen Momente.',
            },
            {
              text: 'Du gehst den ganzen Abend die Stelle mit den Betriebskosten durch und beschließt, die nächste Kundenpräsentation der Vertriebskollegin zu überlassen.',
              quality: 'bad',
              feedback:
                'Aus einem Auftritt mit gutem Ergebnis wird in deiner Erinnerung ein Misserfolg, weil du nur den schwächsten Moment wiederholst. Und die Schlussfolgerung startet den Vermeidungskreislauf. Die fehlende Zahl ist ein Punkt für die Vorbereitung, kein Grund abzugeben.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'stage-growth-f2',
          task: 'Transfer auf deinen Alltag: Baue deine eigene Übungstreppe. Ordne fünf Auftritte, die in deinem Berufsalltag vorkommen oder möglich wären, nach deiner Anspannung auf einer Skala von 1 bis 10. Wähle deine nächste Stufe, lege ein Datum, ein Übungsziel und eine Krücke fest, die du weglässt, und bestimme, wen du um welche Beobachtung bittest.',
          placeholder:
            'Meine Treppe (Auftritt – Anspannung 1 bis 10):\n1. …\n2. …\n3. …\n4. …\n5. …\nMeine nächste Stufe und wann: …\nMein Übungsziel: …\nDie Krücke, die ich weglasse: …\nWen ich um welche Beobachtung bitte: „…"\nWann und wo ich die Bilanz 3 – 1 – 1 schreibe: …',
          sampleSolution:
            'Für deine eigene Treppe gibt es keine einzig richtige Lösung. So kann sie aussehen:\n\nMeine Treppe (Auftritt – Anspannung 1 bis 10):\n1. Im Daily ein technisches Problem in drei Sätzen erklären – 2\n2. Im Team-Meeting fünf Minuten zu unserem neuen Build-Prozess – 4\n3. Im Sprint-Review vor dem Kunden zwei Storys zeigen – 6\n4. Im Kundenworkshop den Teil zu den Schnittstellen moderieren – 7\n5. Im Lenkungsausschuss die Go-live-Empfehlung vortragen – 9\nMeine nächste Stufe und wann: Stufe 2, Team-Meeting am kommenden Dienstag.\nMein Übungsziel: Nach dem Kernsatz zwei Sekunden Pause halten.\nDie Krücke, die ich weglasse: Ich lese den Einstieg nicht ab, sondern lege nur drei Stichworte hin.\nWen ich um welche Beobachtung bitte: An meinen Kollegen: „Achtest du am Dienstag darauf, ob ich nach dem ersten Satz eine Pause mache und ob klar wird, was sich am Build ändert?"\nWann und wo ich die Bilanz 3 – 1 – 1 schreibe: Direkt nach dem Meeting, zehn Minuten am Platz, in meine Notiz „Auftritte".',
          checklist: [
            'Meine Treppe hat fünf Stufen mit geschätzter Anspannung in aufsteigender Reihenfolge.',
            'Meine nächste Stufe liegt bei etwa 4 bis 6 und hat ein Datum.',
            'Ich habe genau ein Übungsziel festgelegt.',
            'Ich habe eine Krücke benannt, die ich diesmal weglasse.',
            'Meine Bitte um Rückmeldung enthält einen konkreten Beobachtungsauftrag.',
            'Ich weiß, wann und wo ich die Bilanz schreibe.',
          ],
        },
      ],
    },
  ],
}
