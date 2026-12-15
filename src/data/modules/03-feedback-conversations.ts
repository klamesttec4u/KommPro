import type { Module } from '@/types/content'

export const feedbackConversations: Module = {
  id: 'feedback-conversations',
  title: 'Feedback & Gesprächsführung',
  description:
    'Feedback geben, das ankommt – und schwierige Gespräche souverän führen: Feedbackregeln, WWW-Formel, Gewaltfreie Kommunikation und der Umgang mit Druck.',
  category: 'communication',
  lessons: [
    {
      id: 'feedback-rules',
      title: 'Feedback geben und annehmen',
      theory: [
        {
          kind: 'text',
          heading: 'Nach der Demo im Aufzug',
          body: 'Donnerstag, kurz nach elf. Du und dein Kollege Jonas habt dem Einkauf des Kunden den Prototyp der Bestellfreigabe gezeigt. Im Aufzug sagst du: „Das war ganz schön chaotisch. Du musst in Demos strukturierter werden." Jonas nickt und sagt „Okay". Zwei Wochen später läuft die nächste Demo genauso, nur ist Jonas jetzt nervöser.\n\nDu hattest etwas Konkretes gesehen: Jonas ist dreimal mitten im Ablauf in Studio Pro gewechselt, um einen Microflow zu zeigen, und die Key-Userin Frau Demir hat jedes Mal den Faden verloren. Gesagt hast du aber ein Urteil über Jonas, und damit konnte er nichts anfangen. Diese Lektion gibt dir die Regeln, mit denen Feedback ankommt, eine Formel aus drei Schritten für Kritik – und das Gegenstück: Feedback annehmen, ohne dich zu rechtfertigen.',
        },
        {
          kind: 'text',
          heading: 'Zwei Arten, Feedback zu verpatzen',
          body: 'Feedback ist eines der wirksamsten Entwicklungsinstrumente im Berufsleben – und eines der am häufigsten verpatzten. Zwischen „Das sage ich lieber gar nicht erst" und „Das musste jetzt mal raus" liegt ein schmaler Korridor, in dem Feedback tatsächlich wirkt: wenn es konkret, respektvoll und umsetzbar ist.\n\nSchlechtes Feedback hat zwei typische Formen: das Pauschalurteil („Deine Präsentationen sind chaotisch"), bei dem der andere nicht erfährt, was genau nicht stimmt, und die Nicht-Ansprache (das Problem wird monatelang geschluckt, bis es im Jahresgespräch explodiert). Beides lässt sich mit wenigen Regeln vermeiden.',
        },
        {
          kind: 'spectrum',
          title: 'Der schmale Korridor, in dem Feedback wirkt',
          lowPole: 'schlucken',
          highPole: 'herausplatzen',
          zones: [
            {
              label: 'Nicht-Ansprache',
              text: '„Das sage ich lieber gar nicht erst." Das Problem wird geschluckt, bis es im Jahresgespräch explodiert.',
            },
            {
              label: 'Wirksames Feedback',
              text: 'Konkret, respektvoll und umsetzbar.',
              highlight: true,
            },
            {
              label: 'Pauschalurteil',
              text: '„Das musste jetzt mal raus." Der andere erfährt nicht, was genau nicht stimmt.',
            },
          ],
          caption:
            'Beide Ränder verpatzen das Feedback auf ihre Art. Die Regeln der Lektion halten dich in der Mitte.',
        },
        {
          kind: 'text',
          heading: 'Die wichtigsten Feedbackregeln',
          body: 'Vier Regeln entscheiden, ob dein Gegenüber zuhört oder sich verteidigt:\n\nZeitnah: möglichst kurz nach der Situation, nicht Wochen später, wenn sich niemand mehr an Details erinnert.\nKonkret: Du beschreibst beobachtbares Verhalten („Du hast im Termin dreimal unterbrochen"), keine Charakterzüge („Du bist respektlos").\nUnter vier Augen: Feedback ist persönlich adressiert. Kritik vor Publikum ist Bloßstellung, kein Feedback.\nAls Angebot: Du fällst kein Urteil. Der Empfänger entscheidet, was er damit macht.\n\nZentral ist die Ich-Botschaft, ein Begriff des Psychologen Thomas Gordon. Statt „Du machst immer …" (Du-Botschaft, löst Verteidigung aus) beschreibst du deine eigene Wahrnehmung und Wirkung: „Mir ist aufgefallen …", „Auf mich wirkte das …". Über deine Wahrnehmung kann niemand mit dir streiten – und genau deshalb kommt sie an. Das Wort „ich" allein genügt nicht: „Ich finde, du bist unzuverlässig" bleibt ein Urteil über den anderen.',
        },
        {
          kind: 'text',
          heading: 'Die WWW-Formel: Wahrnehmung – Wirkung – Wunsch',
          body: 'Die WWW-Formel gibt kritischem Feedback eine Struktur in drei Schritten. Wahrnehmung: Beschreibe konkret und wertfrei, was du beobachtet hast – wie eine Kamera, ohne Interpretation. Wirkung: Beschreibe, was das bei dir ausgelöst hat oder welche Folgen du siehst. Wunsch: Formuliere konkret, was du dir künftig wünschst.\n\nBeispiel: „Mir ist aufgefallen, dass die letzten drei Statusberichte erst nach der Deadline kamen (Wahrnehmung). Dadurch konnte ich die Zahlen nicht in mein Management-Update übernehmen und musste zweimal nachfassen (Wirkung). Ich wünsche mir, dass der Bericht freitags bis 12 Uhr da ist – oder eine kurze Nachricht, wenn es nicht klappt (Wunsch)." Die Formel zwingt dich zur Konkretheit und nimmt dem Gespräch die Schärfe, weil kein Pauschalurteil fällt.',
        },
        {
          kind: 'flow',
          title: 'Kritisches Feedback in drei Schritten',
          steps: [
            {
              marker: 'W',
              label: 'Wahrnehmung',
              text: 'Was habe ich konkret gesehen oder gehört?',
            },
            {
              marker: 'W',
              label: 'Wirkung',
              text: 'Was hat das bei mir oder im Projekt ausgelöst?',
            },
            { marker: 'W', label: 'Wunsch', text: 'Was wünsche ich mir beim nächsten Mal?' },
          ],
          caption:
            'Danach eine offene Frage wie „Wie siehst du das?". Sie macht aus der Rückmeldung ein Gespräch.',
        },
        {
          kind: 'example',
          title: 'Das Feedback an Jonas nach der Demo',
          bad: '„Das war ganz schön chaotisch. Du musst in Demos strukturierter werden."',
          good: '„Hast du fünf Minuten für eine Rückmeldung zur Demo? Mir ist aufgefallen, dass du dreimal in Studio Pro gewechselt bist, um den Microflow zu zeigen. Frau Demir hat danach jedes Mal gefragt, wo wir gerade sind. Ich wünsche mir, dass wir beim nächsten Mal erst den ganzen Ablauf aus Anwendersicht zeigen und die Technik ans Ende stellen. Wie hast du das erlebt?"',
          note: 'Jonas erfährt, was er getan hat, was es bewirkt hat und was er anders machen kann. Die Frage vorweg holt sein Einverständnis ein, die Frage am Ende seine Sicht.',
        },
        {
          kind: 'example',
          title: 'Feedback nach einem Kundentermin',
          bad: '„Also der Termin war ja nichts. Du weichst immer aus, wenn es ernst wird – so verlieren wir noch den Kunden."',
          good: '„Mir ist im Termin aufgefallen, dass du die Preisfrage des Kunden zweimal übergangen hast. Auf mich wirkte der Kunde danach spürbar kühler. Ich wünsche mir, dass wir heikle Fragen direkt beantworten – gern mit vorher abgestimmter Sprachregelung. Wie siehst du das?"',
          note: 'Die erste Fassung urteilt über die Person. Die zweite nennt eine zählbare Beobachtung, die Wirkung auf den Kunden und einen umsetzbaren Vorschlag.',
        },
        {
          kind: 'text',
          heading: 'Woran Feedback im Alltag scheitert',
          body: 'Schwieriger als die Regeln ist es, die eigenen Ausweichmuster zu bemerken. Geh die Tabelle mit einem Feedback im Kopf durch, das du zuletzt gegeben oder vermieden hast.\n\nDas „Sandwich" meint Kritik, die zwischen zwei Scheiben Lob verpackt wird. Die Folge: Der andere hört nur das Lob, oder er misstraut künftig jedem Lob, weil er auf das „aber" wartet. Lob wirkt, wenn es für sich steht und so konkret ist wie Kritik: „Deine Zusammenfassung am Ende hat dem Kunden die Entscheidung leicht gemacht" sagt mehr als „Gut gemacht".',
        },
        {
          kind: 'table',
          headers: ['Gewohnheit', 'Daran erkennst du sie', 'Gegenmittel'],
          rows: [
            [
              'Pauschalurteil',
              'Du sagst „immer", „nie" oder „chaotisch". Auf die Frage „Wann denn?" fällt dir kein Beispiel ein.',
              'Vorher eine Situation mit Datum aufschreiben. Ohne Beispiel kein Feedback.',
            ],
            [
              'Aufschieben',
              'Du erzählst anderen von dem Problem, aber nicht dem Betroffenen.',
              'Noch in derselben Woche um fünf Minuten bitten.',
            ],
            [
              'Sandwich',
              'Du beginnst mit Lob und hängst die Kritik mit „aber" an.',
              'Kritik direkt beginnen, Lob bei anderer Gelegenheit aussprechen.',
            ],
            [
              'Kein Wunsch',
              'Dein Feedback endet mit „Das geht so nicht" oder „Sei strukturierter".',
              'Einen Wunsch nennen, den der andere morgen umsetzen kann.',
            ],
          ],
        },
        {
          kind: 'text',
          heading: 'Feedback an Kunden und in Schriftform',
          body: 'Als Berater gibst du auch Kunden Feedback, etwa wenn Entscheidungen ausbleiben oder Änderungswünsche am Backlog vorbei ins Team kommen. Die Formel bleibt dieselbe, zwei Dinge ändern sich: Du fragst vorher, ob die Rückmeldung willkommen ist, und als Wirkung nennst du die Folgen für das Projekt – Termin, Budget, Qualität – statt deines Ärgers.\n\nSchriftlich fehlt der Tonfall, an dem der Empfänger dein Wohlwollen erkennt. Kleine sachliche Punkte, etwa im Code-Review, gehen schriftlich, wenn du Wirkung und Wunsch dazuschreibst und wertende Wörter weglässt. Was das Verhalten einer Person betrifft, gehört ins Gespräch.',
        },
        {
          kind: 'example',
          title: 'Feedback an den Product Owner des Kunden, zu zweit nach dem Jour fixe',
          bad: '„So können wir nicht arbeiten. Sie werfen uns ständig neue Wünsche über den Zaun."',
          good: '„Herr Brandt, darf ich Ihnen eine Rückmeldung zu unserer Zusammenarbeit geben? In diesem Sprint kamen fünf Änderungswünsche per Chat direkt bei den Entwicklern an. Zwei haben wir umgesetzt, dafür sind zwei geplante Storys liegen geblieben. Ich wünsche mir, dass neue Wünsche zuerst ins Backlog kommen und wir im Jour fixe gemeinsam entscheiden, was dafür weicht. Passt das für Sie?"',
          note: '„Ständig" lässt sich bestreiten, fünf Wünsche in einem Sprint nicht. Die Wirkung ist eine Folge, die der Kunde selbst nicht will, und der Wunsch lässt ihm einen Weg für seine Änderungen.',
        },
        {
          kind: 'example',
          title: 'Schriftlich: Kommentar im Code-Review',
          bad: '„Der Microflow ist ein einziges Durcheinander. Bitte ordentlich machen."',
          good: '„Im Microflow zur Bestellfreigabe sind drei Entscheidungen verschachtelt und nicht beschriftet. Ich habe zehn Minuten gebraucht, um den Ablauf zu verstehen. Kannst du die Zweige beschriften und die Limitprüfung in einen Sub-Microflow auslagern? Wenn du magst, schauen wir kurz zusammen drauf."',
          note: 'Der Kommentar beschreibt den Microflow, nicht den Entwickler, und sagt, was zu tun ist. Das Gesprächsangebot ersetzt den Tonfall, der schriftlich fehlt.',
        },
        {
          kind: 'text',
          heading: 'Feedback annehmen',
          body: 'Die Königsdisziplin ist nicht das Geben, sondern das Annehmen. Der Reflex, sich sofort zu rechtfertigen („Ja, aber das lag doch daran, dass …"), ist menschlich – und beendet jedes ehrliche Feedback. Wer sich beim ersten kritischen Satz verteidigt, bekommt künftig nur noch Weichgespültes oder gar nichts mehr.\n\nBesser: ausreden lassen, nachfragen und sich bedanken – auch wenn es wehtut. Danken heißt nicht zustimmen: Du bedankst dich für die Offenheit und das Risiko, das der Feedbackgeber eingegangen ist.',
        },
        {
          kind: 'example',
          title: 'Die Projektleiterin des Kunden: „Ihre Statusberichte sind mir zu technisch."',
          bad: '„Ja, aber die Details hatte Ihre IT ausdrücklich verlangt. Und kürzer geht es bei dem Thema kaum."',
          good: '„Danke, dass Sie mir das direkt sagen. Können Sie mir im letzten Bericht eine Stelle zeigen, an der Sie ausgestiegen sind? … Verstanden. Ich überlege mir das in Ruhe und melde mich bis Freitag mit einem Vorschlag."',
          note: 'Die erste Antwort mag sachlich stimmen, aber die Projektleiterin lernt daraus, dass sich Rückmeldung hier nicht lohnt. Die zweite fragt nach einem Beispiel, dankt und verspricht noch nichts Inhaltliches.',
        },
        {
          kind: 'text',
          heading: 'Im Moment: wenn dich Kritik trifft',
          body: '1. Ausreden lassen. Nichts richtigstellen, auch wenn ein Detail nicht stimmt.\n2. Bei Unklarem konkret nachfragen: „Kannst du mir ein Beispiel nennen?"\n3. Danken – für die Offenheit, nicht für den Inhalt.\n4. Später in Ruhe entscheiden, was du mit dem Feedback machst. Oft lohnt ein zweiter Blick am nächsten Tag: Was davon stimmt, auch wenn es unbequem ist?\n\nKommt die Kritik vor anderen, nimmst du sie kurz an und verlegst die Details in ein Gespräch zu zweit.',
        },
        {
          kind: 'flow',
          title: 'Feedback annehmen: vier Schritte statt Rechtfertigung',
          steps: [
            {
              label: 'Ausreden lassen',
              text: 'Nichts richtigstellen, auch wenn ein Detail nicht stimmt.',
            },
            {
              label: 'Nachfragen',
              text: '„Kannst du mir ein Beispiel nennen?"',
            },
            {
              label: 'Danken',
              text: 'Für die Offenheit, nicht für den Inhalt.',
            },
            {
              label: 'Später entscheiden',
              text: 'In Ruhe prüfen, was davon stimmt.',
            },
          ],
          caption:
            'Die Rechtfertigung kommt in keinem Schritt vor. Ob du dem Feedback zustimmst, entscheidest du erst im vierten.',
        },
        {
          kind: 'phrases',
          title: 'Sätze zum Mitnehmen',
          items: [
            {
              situation: 'Du willst Feedback geben und weißt nicht, ob es gerade passt',
              phrase: 'Hast du fünf Minuten? Ich möchte dir eine Rückmeldung zur Demo geben.',
            },
            {
              situation: 'Du willst einem Kunden Feedback geben',
              phrase: 'Darf ich Ihnen eine Rückmeldung zu unserer Zusammenarbeit geben?',
            },
            {
              situation: 'Du bekommst Feedback, das dir zu allgemein ist',
              phrase: 'Hast du ein Beispiel für mich, damit ich es richtig verstehe?',
            },
            {
              situation: 'Du bekommst Feedback, das wehtut',
              phrase: 'Danke, dass du es mir direkt sagst. Ich lasse mir das durch den Kopf gehen.',
            },
            {
              situation: 'Jemand kritisiert dich vor anderen',
              phrase: 'Das will ich verstehen. Lass uns nach dem Termin zu zweit darauf schauen.',
            },
          ],
        },
        {
          kind: 'keypoints',
          title: 'Das Wichtigste in Kürze',
          points: [
            'Feedback zeitnah, konkret, unter vier Augen und als Angebot – nicht als Urteil.',
            'Verhalten beschreiben, nicht Charakter bewerten: „Du hast dreimal unterbrochen" statt „Du bist respektlos".',
            'Ich-Botschaften statt Du-Botschaften: Wahrnehmung und Wirkung sind nicht angreifbar.',
            'WWW-Formel: Wahrnehmung (wertfrei beschreiben) – Wirkung (Folgen benennen) – Wunsch (konkret formulieren). Danach eine offene Frage.',
            'Beim Kunden: erst fragen, ob Feedback willkommen ist, dann als Wirkung die Projektfolgen nennen.',
            'Feedback annehmen: zuhören, nachfragen, danken – nicht rechtfertigen. Entscheiden kannst du später.',
          ],
        },
      ],
      exercises: [
        {
          kind: 'quiz',
          id: 'feedback-rules-q1',
          question: 'Wofür stehen die drei W in der WWW-Formel?',
          options: [
            {
              text: 'Wahrnehmung – Wirkung – Wunsch',
              correct: true,
              explanation:
                'Richtig: erst wertfrei beschreiben, was beobachtet wurde, dann die Wirkung bzw. Folgen benennen, zuletzt einen konkreten Wunsch formulieren.',
            },
            {
              text: 'Wer – Was – Wann',
              correct: false,
              explanation:
                'Das sind klassische Protokoll-Fragen (z.B. für Action Items), aber nicht die Feedback-Formel. Die lautet: Wahrnehmung, Wirkung, Wunsch.',
            },
            {
              text: 'Warnung – Wiederholung – Weisung',
              correct: false,
              explanation:
                'Das klingt nach Abmahnung, nicht nach Feedback. Die WWW-Formel ist bewusst wertschätzend aufgebaut: Wahrnehmung, Wirkung, Wunsch.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'feedback-rules-q2',
          question: 'Warum wirken Ich-Botschaften besser als Du-Botschaften?',
          options: [
            {
              text: 'Sie beschreiben die eigene Wahrnehmung und Wirkung – darüber lässt sich nicht streiten, deshalb löst das weniger Verteidigung aus.',
              correct: true,
              explanation:
                'Genau: „Auf mich wirkte das abweisend" kann niemand widerlegen. „Du bist abweisend" dagegen ist ein Urteil, das sofort Widerspruch und Rechtfertigung provoziert.',
            },
            {
              text: 'Sie klingen höflicher, weil man das Wort „du" komplett vermeidet.',
              correct: false,
              explanation:
                'Es geht nicht ums Vermeiden des Wortes „du" – auch eine Ich-Botschaft darf das Gegenüber nennen. Entscheidend ist, dass du Wahrnehmung statt Urteil kommunizierst.',
            },
            {
              text: 'Sie verschleiern die Kritik, sodass der Empfänger sie nicht als Kritik erkennt.',
              correct: false,
              explanation:
                'Im Gegenteil: Gute Ich-Botschaften sind glasklar in der Sache. Sie verändern nicht den Inhalt der Kritik, sondern die Form – so dass sie ankommen kann.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'feedback-rules-q3',
          question:
            'Du bekommst kritisches Feedback, das dir unfair vorkommt. Wie reagierst du nach den Regeln der Lektion am besten – direkt in der Situation?',
          options: [
            {
              text: 'Ausreden lassen, konkret nachfragen („Hast du ein Beispiel?") und dich für die Offenheit bedanken – was du damit machst, entscheidest du später in Ruhe.',
              correct: true,
              explanation:
                'Richtig. Danken heißt nicht zustimmen: Du würdigst das Risiko des Feedbackgebers. Wer sich sofort rechtfertigt, bekommt künftig nur noch Weichgespültes – und verliert die ehrlichste Informationsquelle.',
            },
            {
              text: 'Sofort die Punkte richtigstellen, die sachlich falsch sind – sonst bleibt ein falscher Eindruck stehen.',
              correct: false,
              explanation:
                'Der Rechtfertigungsreflex beendet jedes ehrliche Feedback. Erst vollständig verstehen; richtigstellen kannst du später immer noch – mit kühlem Kopf und besseren Argumenten.',
            },
            {
              text: 'Das Feedback kommentarlos abnicken und innerlich verwerfen – wer unfair kritisiert, verdient keine Auseinandersetzung.',
              correct: false,
              explanation:
                'Damit verschenkst du beides: die mögliche Wahrheit im Feedback (ein zweiter Blick am nächsten Tag lohnt fast immer) und die Beziehung zum Feedbackgeber, der dein Abblocken sehr wohl bemerkt.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'feedback-rules-q4',
          question:
            'Dir ist im Teammeeting ein gravierender Fehler in der Präsentation eines Kollegen aufgefallen. Wann und wo sprichst du ihn darauf an?',
          options: [
            {
              text: 'Zeitnah nach dem Meeting unter vier Augen – Kritik vor Publikum ist Bloßstellung, aber wochenlanges Warten entwertet das Feedback.',
              correct: true,
              explanation:
                'Richtig. Beide Regeln zählen: unter vier Augen (Respekt) und zeitnah (solange sich beide an Details erinnern). So kann der Kollege das Feedback annehmen, statt sein Gesicht verteidigen zu müssen.',
            },
            {
              text: 'Direkt im Meeting vor allen – dann lernen gleich alle etwas daraus.',
              correct: false,
              explanation:
                'Öffentliche Kritik erzeugt Verteidigung statt Lernen – der Kollege ist mit Gesichtswahrung beschäftigt, nicht mit dem Inhalt. Der „Lerneffekt" für die anderen ist vor allem: Vorsicht vor dir.',
            },
            {
              text: 'Beim nächsten offiziellen Feedbackgespräch in ein paar Monaten – dafür sind solche Termine schließlich da.',
              correct: false,
              explanation:
                'Monate später erinnert sich niemand mehr an Details, und der Fehler hat sich womöglich wiederholt. Jahresgespräche ersetzen kein zeitnahes Feedback – sie ergänzen es.',
            },
          ],
        },
        {
          kind: 'scenario',
          id: 'feedback-rules-s1',
          situation:
            'Im Teammeeting sagt eine Kollegin vor allen: „Dein Code-Review gestern war ehrlich gesagt ziemlich oberflächlich – da waren noch zwei dicke Fehler drin." Du bist überrascht und spürst den Impuls, dich sofort zu verteidigen, denn du hattest gestern drei Reviews parallel auf dem Tisch.',
          choices: [
            {
              text: '„Danke für den Hinweis – das will ich verstehen. Lass uns nach dem Meeting kurz auf die zwei Stellen schauen."',
              quality: 'best',
              feedback:
                'Stark: Du nimmst das Feedback an, ohne dich vor der Gruppe zu rechtfertigen, und verlagerst die Detailklärung in den passenden Rahmen. Dass ihre Form (Kritik vor allen) unglücklich war, kannst du ihr später unter vier Augen als eigenes Feedback spiegeln.',
            },
            {
              text: '„Oberflächlich? Ich hatte gestern drei Reviews parallel! Wenn ihr schneller liefern würdet, hätte ich auch mehr Zeit pro Review."',
              quality: 'bad',
              feedback:
                'Der klassische Rechtfertigungsreflex, garniert mit einem Gegenangriff. Vor der Gruppe eskaliert das zum Schlagabtausch – und in der Sache (zwei echte Fehler!) hast du nichts gelernt.',
            },
            {
              text: 'Du sagst nichts, nickst knapp – und ärgerst dich den Rest des Tages im Stillen über die Kollegin.',
              quality: 'ok',
              feedback:
                'Immerhin keine Eskalation vor der Gruppe. Aber das Feedback bleibt unverstanden (welche zwei Fehler?), und dein Groll belastet die Zusammenarbeit. Nachfragen und das Gespräch suchen wäre der produktivere Weg gewesen.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'feedback-rules-f1',
          task: 'Ein Kollege kommt seit Wochen regelmäßig 10 bis 15 Minuten zu spät in euer tägliches Standup, das dadurch jedes Mal stockt. Formuliere dein Feedback an ihn nach der WWW-Formel (Wahrnehmung – Wirkung – Wunsch) mit Ich-Botschaften.',
          placeholder: 'Wahrnehmung: …\nWirkung: …\nWunsch: …',
          sampleSolution:
            'Wahrnehmung: „Mir ist aufgefallen, dass du in den letzten zwei Wochen fast täglich 10 bis 15 Minuten nach Beginn ins Standup gekommen bist."\nWirkung: „Dadurch wiederholen wir die ersten Punkte für dich, das Standup dauert länger, und ich merke, dass die Konzentration im Team kippt."\nWunsch: „Ich wünsche mir, dass du pünktlich um 9:15 dabei bist – und falls das an einem Tag nicht geht, gib uns vorher kurz Bescheid, dann starten wir ohne Wiederholung. Passt das für dich?"',
          checklist: [
            'Ich habe konkretes, beobachtbares Verhalten beschrieben (keine Deutung wie „Dir ist das Standup wohl egal").',
            'Ich habe die Wirkung aus meiner Sicht geschildert (Ich-Botschaft).',
            'Ich habe einen konkreten, umsetzbaren Wunsch formuliert.',
            'Ich habe am Ende das Gespräch geöffnet (Rückfrage), statt ein Urteil zu fällen.',
          ],
        },
        {
          kind: 'scenario',
          id: 'feedback-rules-s2',
          situation:
            'Die Key-User deines Kunden haben zum dritten Mal in Folge ihre Testfälle nicht bis zum vereinbarten Termin durchgeführt, der Go-live in vier Wochen wackelt. Gleich beginnt der Jour fixe mit der Projektleiterin des Kunden, Frau Öztürk. Auf der Agenda steht „Teststatus", und zwei ihrer Key-User sitzen mit am Tisch.',
          choices: [
            {
              text: 'Im Jour fixe vor allen ansprechen, dass die Tests dreimal zu spät kamen und der Go-live so nicht zu halten ist, und Frau Öztürk um einen verbindlichen Testplan bis Ende der Woche bitten.',
              quality: 'ok',
              feedback:
                'Konkret und zeitnah, das ist richtig. Aber vor ihren eigenen Leuten muss Frau Öztürk ihr Team verteidigen, statt über Ursachen zu sprechen. Die Key-User fühlen sich vorgeführt, und du bekommst einen Testplan, hinter dem niemand steht.',
            },
            {
              text: 'Im Jour fixe nur den Teststand in Zahlen nennen. Danach Frau Öztürk zu zweit sagen, was dir aufgefallen ist, was es für den Go-live heißt und was du dir wünschst.',
              quality: 'best',
              feedback:
                'Zeitnah, konkret und unter vier Augen. Im Termin bleibt die Sache sichtbar, ohne dass jemand bloßgestellt wird. Zu zweit kann Frau Öztürk offen sagen, woran es liegt – vielleicht sind ihre Key-User für die Tests gar nicht freigestellt –, und ihr findet eine Lösung, die sie intern vertreten kann.',
            },
            {
              text: 'Nichts sagen, die fehlenden Tests mit dem eigenen Team so gut wie möglich nachholen und das Thema erst im Lenkungsausschuss ansprechen, falls der Go-live-Termin wirklich nicht mehr zu halten ist.',
              quality: 'bad',
              feedback:
                'Das ist die Nicht-Ansprache: Du schluckst das Problem, bis es im Lenkungsausschuss explodiert. Frau Öztürk erfährt dort vor ihrem Management zum ersten Mal davon und hatte keine Chance, etwas zu ändern. Den Termin rettet das nicht, und das Vertrauen kostet es obendrein.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'feedback-rules-f2',
          task: 'Transfer auf deinen Alltag: Wähle ein Feedback, das du jemandem seit Tagen oder Wochen schuldest – einem Kollegen, einer Projektleiterin oder einem Ansprechpartner beim Kunden. Bereite es vor: Wann und wo sprichst du es an? Formuliere Wahrnehmung, Wirkung und Wunsch wörtlich, dazu die Frage, mit der du das Gespräch öffnest.',
          placeholder:
            'An wen: …\nWann und wo: …\nWahrnehmung: „…"\nWirkung: „…"\nWunsch: „…"\nOffene Frage: „…"',
          sampleSolution:
            'Für dein eigenes Feedback gibt es keine einzig richtige Lösung. So kann eine vollständige Vorbereitung aussehen:\n\nAn wen: Lena, Testerin in meinem Projektteam.\nWann und wo: morgen direkt nach dem Daily, zu zweit im Videocall.\nWahrnehmung: „Mir ist aufgefallen, dass du in den letzten beiden Sprint-Reviews Fehler aus meinen Storys zum ersten Mal vor dem Kunden genannt hast."\nWirkung: „Ich konnte dazu nichts sagen, weil ich die Fehler nicht kannte, und der Kunde hat nachgefragt, ob wir uns intern abstimmen."\nWunsch: „Ich wünsche mir, dass du mir Fehler spätestens am Vortag ins Ticket schreibst, damit ich sie beheben oder im Review selbst ansprechen kann."\nOffene Frage: „Wie siehst du das – und brauchst du dafür etwas von mir?"',
          checklist: [
            'Ich habe Zeitpunkt und Ort festgelegt: zeitnah und unter vier Augen.',
            'Meine Wahrnehmung nennt eine konkrete Situation, die auch eine Kamera aufgezeichnet hätte.',
            'Die Wirkung beschreibt Folgen für mich oder das Projekt, kein Urteil über die Person.',
            'Mein Wunsch ist so konkret, dass der andere ihn beim nächsten Mal umsetzen kann.',
            'Ich ende mit einer offenen Frage, die dem anderen Raum für seine Sicht lässt.',
          ],
        },
      ],
    },
    {
      id: 'feedback-nvc',
      title: 'Gewaltfreie Kommunikation',
      theory: [
        {
          kind: 'text',
          heading: 'Dienstagabend im Projektchat',
          body: 'Dienstag, 17:40 Uhr. Frau Lindner, die Architektin des Kunden, hat dein Datenmodell zum zweiten Mal im Review zurückgewiesen, wieder ohne schriftliche Anmerkungen. Du schreibst in den Projektchat: „So kommen wir nie zum Go-live. Jedes Mal wird alles zerpflückt, und konkrete Hinweise bekomme ich nie." Zehn Minuten später antwortet sie: „Wenn das Modell unsere Richtlinien einhielte, müsste ich nichts zerpflücken." Am nächsten Morgen lesen beide Projektleitungen mit.\n\nDu brauchtest Klarheit, was zu ändern ist, und Planbarkeit bis zum Sprintende. Frau Lindner brauchte die Sicherheit, dass das Modell die Architekturvorgaben erfüllt, für die sie geradesteht. Gesagt hat das keiner von euch, stattdessen standen zwei Vorwürfe im Chat. Die Gewaltfreie Kommunikation zeigt dir, wie du in vier Schritten sagst, was du brauchst, ohne den anderen anzugreifen – und wie du aus dem Angriff eines anderen heraushörst, was er braucht.',
        },
        {
          kind: 'text',
          heading: 'Hinter jedem Vorwurf steckt ein Bedürfnis',
          body: 'Die Gewaltfreie Kommunikation (GFK) nach Marshall B. Rosenberg klingt nach Therapiesitzung – ist aber eines der präzisesten Werkzeuge für harte Business-Situationen: Konflikte im Team, Verhandlungen, eskalierende E-Mail-Threads. Der Kern: Hinter jedem Vorwurf steckt ein unerfülltes Bedürfnis. Bedürfnis meint hier, was du brauchst, um gut arbeiten zu können, etwa Verlässlichkeit oder Klarheit. Wer lernt, Bedürfnisse statt Vorwürfe zu kommunizieren, verwandelt Angriff und Verteidigung in Problemlösung.\n\n„Gewaltfrei" meint dabei nicht „weichgespült": GFK ist radikal ehrlich – sie trennt nur sauber zwischen dem, was passiert ist, und dem Urteil darüber.',
        },
        {
          kind: 'iceberg',
          title: 'Der Projektchat am Dienstagabend: zwei Vorwürfe, drei Bedürfnisse',
          above: {
            label: 'Geschrieben: Vorwürfe',
            items: [
              'Du: „Jedes Mal wird alles zerpflückt."',
              'Frau Lindner: „Wenn das Modell unsere Richtlinien einhielte …"',
            ],
          },
          below: {
            label: 'Nicht gesagt: Bedürfnisse',
            items: [
              'Du: Klarheit, was zu ändern ist',
              'Du: Planbarkeit bis zum Sprintende',
              'Frau Lindner: Sicherheit, dass das Modell die Vorgaben erfüllt',
            ],
          },
          caption:
            'Auf einen Vorwurf folgt der nächste. Die Bedürfnisse darunter hätten beide verstanden.',
        },
        {
          kind: 'text',
          heading: 'Die vier Schritte: Beobachtung – Gefühl – Bedürfnis – Bitte',
          body: 'Schritt 1, Beobachtung: Beschreibe konkret, was du wahrgenommen hast – ohne Bewertung. „Du hast meine letzten zwei Mails nicht beantwortet" ist eine Beobachtung; „Du ignorierst mich" ist bereits ein Urteil. Wer beides vermischt, erreicht laut Rosenberg, dass das Gegenüber Kritik hört und in den Widerstand geht.\n\nSchritt 2, Gefühl: Benenne, was das bei dir auslöst – echte Gefühle wie „frustriert", „verunsichert", „angespannt". Vorsicht vor Pseudo-Gefühlen, die versteckte Vorwürfe sind: „Ich fühle mich übergangen" klingt nach Gefühl, enthält aber die Anklage „Du übergehst mich".\n\nSchritt 3, Bedürfnis: Mach sichtbar, welches Bedürfnis dahintersteht – etwa Verlässlichkeit, Klarheit, Wertschätzung, Planbarkeit. Das ist der Schritt, der den Unterschied macht: Bedürfnisse sind universell und verbinden, Vorwürfe trennen.\n\nSchritt 4, Bitte: Formuliere eine konkrete, erfüllbare Bitte im Hier und Jetzt – positiv formuliert (was du willst, nicht was aufhören soll) und als Bitte, nicht als Forderung: Das Gegenüber darf auch Nein sagen, sonst war es keine Bitte.',
        },
        {
          kind: 'flow',
          title: 'Dein Chat an Frau Lindner, in vier Schritten sortiert',
          steps: [
            { label: 'Beobachtung', text: 'Zweimal zurückgewiesen, ohne Anmerkungen.' },
            { label: 'Gefühl', text: 'Ich bin ratlos.' },
            { label: 'Bedürfnis', text: 'Klarheit, was zu ändern ist.' },
            { label: 'Bitte', text: 'Gehen wir morgen 30 Minuten die Punkte durch?' },
          ],
          caption: 'Die vier Schritte der Gewaltfreien Kommunikation nach Marshall B. Rosenberg.',
        },
        {
          kind: 'table',
          headers: ['Schritt', 'Leitfrage', 'Typischer Fehler'],
          rows: [
            [
              'Beobachtung',
              'Was ist konkret passiert?',
              'Bewertung einschmuggeln: „immer", „nie", „typisch"',
            ],
            [
              'Gefühl',
              'Was löst das bei mir aus?',
              'Pseudo-Gefühle als versteckte Vorwürfe („ich fühle mich hintergangen")',
            ],
            ['Bedürfnis', 'Was brauche ich?', 'Bedürfnis überspringen und direkt fordern'],
            [
              'Bitte',
              'Worum bitte ich konkret?',
              'Vage Appelle („sei zuverlässiger") oder verkappte Forderungen',
            ],
          ],
        },
        {
          kind: 'example',
          title: 'Im Projektchat: deine Nachricht an Frau Lindner',
          bad: '„So kommen wir nie zum Go-live. Jedes Mal wird alles zerpflückt, und konkrete Hinweise bekomme ich nie."',
          good: '„Frau Lindner, das Datenmodell ist jetzt zweimal aus dem Review zurückgekommen, beide Male ohne schriftliche Anmerkungen. Ich bin ratlos, was ich ändern soll, und mir ist wichtig, dass das Modell bis Sprintende Ihre Richtlinien erfüllt. Hätten Sie morgen 30 Minuten, um die offenen Punkte mit mir durchzugehen?"',
          note: 'Die Beobachtung kann Frau Lindner nicht bestreiten, und das Bedürfnis teilt sie sogar: ein Modell, das die Richtlinien erfüllt. Die Bitte lässt sich mit einem Termin erfüllen. Das Wort „zerpflückt" kommt nicht mehr vor, die Sache dahinter schon.',
        },
        {
          kind: 'example',
          title: 'Eskalierender Mail-Thread mit einem Nachbarteam',
          bad: '„Wie immer kommt von eurem Team nichts. Wenn ihr die Doku nicht endlich liefert, eskalieren wir das an die Bereichsleitung."',
          good: '„Wir haben eure Schnittstellen-Doku für das Release am 15. noch nicht erhalten (Beobachtung). Das macht mich nervös (Gefühl), weil wir Planungssicherheit für unsere Tests brauchen (Bedürfnis). Könnt ihr uns bis Donnerstag einen Zwischenstand schicken, auch wenn er unvollständig ist? (Bitte)"',
          note: 'Die erste Fassung verallgemeinert („wie immer") und droht. Die zweite bittet um etwas, das das Nachbarteam auch unter Zeitdruck leisten kann: einen unvollständigen Zwischenstand.',
        },
        {
          kind: 'text',
          heading: 'Drei Stolperstellen in der Praxis',
          body: 'Pseudo-Gefühle. Folgt auf „Ich fühle mich" ein Wort, das beschreibt, was ein anderer mit dir macht – übergangen, ignoriert, hintergangen, nicht ernst genommen –, dann ist es ein Vorwurf. Dasselbe gilt für „Ich habe das Gefühl, dass du …": Das ist ein Gedanke über den anderen. Frag dich stattdessen, wie es dir damit geht: verärgert, enttäuscht, unsicher. Im Business genügt ein schlichtes Wort; niemand erwartet, dass du dein Innenleben ausbreitest.\n\nBitte oder Forderung. Ob es eine Bitte war, zeigt sich nach dem Nein: Reagierst du mit Druck, Vorwurf oder gekränktem Schweigen, war es eine verkappte Forderung. Manches im Projekt ist tatsächlich nicht verhandelbar, etwa ein vertraglich festgelegter Termin. Dann nenne es eine Anforderung und verpacke es nicht als Bitte.\n\nDie Formel aufsagen. Wer die vier Schritte wie ein Formular abarbeitet, klingt hölzern, und das Gegenüber fühlt sich behandelt. Nutze die Schritte zum Sortieren im Kopf und sprich dann in deinen eigenen Worten.',
        },
        {
          kind: 'example',
          title: 'Nach dem Daily, zu zweit: Tobias hat ohne Review deployt',
          bad: '„Du hältst dich einfach nie an Absprachen. Auf dich kann man sich nicht verlassen."',
          good: '„Tobias, du hast gestern Abend zwei Änderungen ohne Review auf die Testumgebung gebracht. Das hat mich geärgert, weil ich dem Kunden heute früh einen stabilen Stand zeigen wollte und mich darauf verlassen muss. Wärst du bereit, vor jedem Deployment kurz im Chat Bescheid zu geben, auch wenn es eilt?"',
          note: '„Nie" lädt zum Gegenbeweis ein, und „nicht verlassen" ist ein Urteil über den Menschen. Die zweite Fassung enthält alle vier Schritte in Alltagssprache und bittet um etwas Kleines, das Tobias ab morgen tun kann.',
        },
        {
          kind: 'text',
          heading: 'GFK in Gegenrichtung: heraushören, was der andere braucht',
          body: 'Die vier Schritte funktionieren auch als Hörhilfe. Wenn dich jemand angreift, sagt er auf seine Art, dass ihm etwas fehlt. Statt dich zu verteidigen, rätst du laut, was er fühlt und braucht, und formulierst es als Frage: „Sie sind verärgert, weil Sie sich auf den Termin verlassen haben?" Liegst du falsch, korrigiert er dich – und ihr sprecht trotzdem schon über sein Anliegen statt über Schuld. Deine eigene Sicht hat danach bessere Chancen, gehört zu werden.',
        },
        {
          kind: 'example',
          title: 'Der Kunde im Jour fixe: „Ihr Team liefert nie, was vereinbart war!"',
          bad: '„Das stimmt so nicht. Elf von zwölf Storys waren in diesem Sprint pünktlich fertig."',
          good: '„Sie sind verärgert, weil der Export zum zweiten Mal nicht im Sprint war und Sie ihn dem Einkauf schon zugesagt hatten – habe ich das richtig verstanden? … Dann lassen Sie uns klären, bis wann der Einkauf ihn spätestens braucht. Danach zeige ich Ihnen, was ich dafür verschieben würde."',
          note: 'Die Zahl in der ersten Antwort stimmt und hilft nicht: Der Kunde spricht über die eine Story, die ihm fehlt, und über sein Wort gegenüber dem Einkauf. Die zweite Antwort greift genau das auf. Die elf pünktlichen Storys kannst du später nennen.',
        },
        {
          kind: 'text',
          heading: 'Im Moment: den Vorwurf übersetzen',
          body: 'Ein Vorwurf im Kopf ist ein brauchbares Signal: Dir fehlt etwas. Bevor du ihn aussprichst oder abschickst:\n\n1. Anhalten. Die Nachricht nicht senden, den Satz nicht sagen.\n2. Beobachtung: Was ist passiert – so beschrieben, dass der andere zustimmen würde?\n3. Gefühl und Bedürfnis: Wie geht es mir damit, und was brauche ich?\n4. Bitte: Was kann der andere bis wann konkret tun?\n5. In eigenen Worten sagen und ein Nein für möglich halten.\n\nGreift dich jemand an, stellst du dieselben Fragen für ihn: Was ist bei ihm passiert, und was braucht er?',
        },
        {
          kind: 'phrases',
          title: 'Sätze zum Mitnehmen',
          items: [
            {
              situation: 'Du nennst im Business ein Gefühl',
              phrase: 'Das macht mich unruhig, weil ich mich auf den Termin verlassen muss.',
            },
            {
              situation: 'Du sagst, was dir wichtig ist',
              phrase: 'Mir ist wichtig, dass ich mein Team verlässlich einplanen kann.',
            },
            {
              situation: 'Du bittest um etwas Konkretes',
              phrase:
                'Wären Sie bereit, mir bis Donnerstag einen Zwischenstand zu schicken, auch wenn er unvollständig ist?',
            },
            {
              situation: 'Dein Gegenüber sagt Nein',
              phrase: 'In Ordnung. Was wäre für Sie stattdessen machbar?',
            },
            {
              situation: 'Jemand greift dich an',
              phrase: 'Ich höre, dass Sie verärgert sind. Was hätten Sie an der Stelle gebraucht?',
            },
            {
              situation: 'Du willst prüfen, ob du richtig verstanden hast, was der andere braucht',
              phrase:
                'Geht es Ihnen vor allem darum, dass Sie sich auf den Termin verlassen können?',
            },
            {
              situation: 'Dir ist selbst ein Vorwurf herausgerutscht',
              phrase: 'Das kam als Vorwurf heraus. Ich versuche es noch einmal: Mir geht es um …',
            },
          ],
        },
        {
          kind: 'keypoints',
          title: 'Das Wichtigste in Kürze',
          points: [
            'GFK nach Rosenberg: Beobachtung – Gefühl – Bedürfnis – Bitte.',
            'Beobachtung strikt von Bewertung trennen – „immer" und „nie" sind Alarmsignale.',
            'Echte Gefühle beschreiben nur dich. „Übergangen" oder „ignoriert" sind versteckte Vorwürfe.',
            'Hinter jedem Vorwurf steckt ein unerfülltes Bedürfnis – benenne das Bedürfnis statt des Vorwurfs.',
            'Bitten sind konkret, positiv formuliert und erfüllbar – und das Gegenüber darf Nein sagen.',
            'GFK wirkt auch in Gegenrichtung: Hinter dem Angriff des anderen das Bedürfnis heraushören.',
          ],
        },
      ],
      exercises: [
        {
          kind: 'quiz',
          id: 'feedback-nvc-q1',
          question: 'Welche Aussage ist im Sinne der GFK eine reine Beobachtung?',
          options: [
            {
              text: '„In den letzten drei Teammeetings hast du jeweils nach etwa 20 Minuten den Laptop aufgeklappt und Mails beantwortet."',
              correct: true,
              explanation:
                'Richtig: konkret, zählbar, wie mit einer Kamera aufgenommen – ohne Deutung oder Urteil. Darüber lässt sich nicht streiten.',
            },
            {
              text: '„Du interessierst dich offensichtlich nicht für unsere Meetings."',
              correct: false,
              explanation:
                'Das ist eine Interpretation des Verhaltens, keine Beobachtung. Ob Desinteresse dahintersteckt, weißt du nicht – vielleicht ist es Überlastung.',
            },
            {
              text: '„Du bist in Meetings immer total abwesend."',
              correct: false,
              explanation:
                '„Immer" und „total" sind Verallgemeinerungen und Bewertungen – genau die Mischung, die laut Rosenberg Widerstand erzeugt statt Verständigung.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'feedback-nvc-q2',
          question: 'Was unterscheidet in der GFK eine Bitte von einer Forderung?',
          options: [
            {
              text: 'Bei einer Bitte darf das Gegenüber Nein sagen, ohne dass Sanktionen oder Schuldgefühle folgen – bei einer Forderung nicht.',
              correct: true,
              explanation:
                'Genau: Der Test kommt nach dem Nein. Reagierst du mit Druck oder Vorwurf, war es eine verkappte Forderung. Echte Bitten öffnen einen Verhandlungsraum.',
            },
            {
              text: 'Eine Bitte beginnt immer mit „bitte", eine Forderung nicht.',
              correct: false,
              explanation:
                'Das Wort „bitte" macht keine Bitte: „Bitte liefere endlich pünktlich, sonst knallt es" ist trotz des Wortes eine Forderung mit Drohung.',
            },
            {
              text: 'Bitten dürfen nur an Vorgesetzte gerichtet werden, Forderungen nur an Mitarbeitende.',
              correct: false,
              explanation:
                'Die Unterscheidung hat nichts mit Hierarchie zu tun – sie liegt allein darin, ob ein Nein wirklich akzeptiert wird.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'feedback-nvc-q3',
          question: 'Warum ist „Ich fühle mich übergangen" im Sinne der GFK kein echtes Gefühl?',
          options: [
            {
              text: 'Es ist ein Pseudo-Gefühl mit verstecktem Vorwurf: Es behauptet eine Handlung des anderen („Du übergehst mich") statt ein eigenes Gefühl zu benennen.',
              correct: true,
              explanation:
                'Richtig. Echte Gefühle wie „enttäuscht" oder „verunsichert" beschreiben nur dich – „übergangen", „hintergangen", „ignoriert" enthalten dagegen ein Urteil über den anderen und lösen prompt Verteidigung aus.',
            },
            {
              text: 'Weil Gefühle im Business grundsätzlich nichts verloren haben und man nur Fakten nennen sollte.',
              correct: false,
              explanation:
                'Die GFK setzt ausdrücklich auf das Benennen echter Gefühle – sie machen die Situation verständlich und menschlich. Problematisch sind nur die als Gefühl getarnten Vorwürfe.',
            },
            {
              text: 'Weil der Satz zu kurz ist – Gefühle müssen immer ausführlich beschrieben werden.',
              correct: false,
              explanation:
                'Die Länge ist egal: „Ich bin frustriert" ist kurz und ein echtes Gefühl. Entscheidend ist, ob der Satz dich beschreibt oder verdeckt den anderen anklagt.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'feedback-nvc-q4',
          question: 'Warum ist der Bedürfnis-Schritt (Schritt 3) der entscheidende Hebel der GFK?',
          options: [
            {
              text: 'Bedürfnisse wie Verlässlichkeit oder Wertschätzung sind universell – jeder kennt sie, deshalb verbinden sie, wo Vorwürfe trennen.',
              correct: true,
              explanation:
                'Genau. Gegen den Vorwurf „Du bist unzuverlässig" verteidigt man sich – das Bedürfnis „Ich brauche Planbarkeit" kann dagegen jeder nachvollziehen. So wird aus der Konfrontation eine gemeinsame Problemlösung.',
            },
            {
              text: 'Weil das Nennen des Bedürfnisses das Gegenüber moralisch verpflichtet, es zu erfüllen.',
              correct: false,
              explanation:
                'Das wäre eine Forderung durch die Hintertür. Das Bedürfnis schafft Verständnis – ob und wie es erfüllt wird, klärt erst die Bitte, und die darf abgelehnt werden.',
            },
            {
              text: 'Weil man mit dem Bedürfnis-Schritt die Beobachtung und das Gefühl weglassen kann.',
              correct: false,
              explanation:
                'Die vier Schritte bauen aufeinander auf: Ohne konkrete Beobachtung weiß das Gegenüber nicht, worum es geht, ohne Gefühl fehlt die Dringlichkeit. Das Bedürfnis ersetzt die anderen Schritte nicht – es gibt ihnen die Richtung.',
            },
          ],
        },
        {
          kind: 'scenario',
          id: 'feedback-nvc-s1',
          situation:
            'Ein Kollege aus dem Nachbarteam blafft dich im Flur an: „Euer Team blockiert mal wieder alles! Wegen euch können wir seit Tagen nicht weiterarbeiten!" Du weißt: Eine eurer Schnittstellen ist tatsächlich seit drei Tagen instabil.',
          choices: [
            {
              text: '„Ich höre, dass ihr richtig unter Druck steht, weil ihr auf die Schnittstelle angewiesen seid. Die ist tatsächlich seit drei Tagen instabil. Lass uns kurz durchgehen, was ihr konkret braucht, damit ihr weiterarbeiten könnt."',
              quality: 'best',
              feedback:
                'Sehr gut: Du hörst hinter dem Angriff das Bedürfnis (Arbeitsfähigkeit, Verlässlichkeit), bestätigst die berechtigte Beobachtung und lenkst auf eine konkrete Lösung. GFK in Gegenrichtung – so wird aus dem Angriff ein Arbeitsgespräch.',
            },
            {
              text: '„Mal wieder? Euer Team hat letzten Monat zwei Wochen lang unsere Tickets liegen lassen – da hat sich auch keiner beschwert!"',
              quality: 'bad',
              feedback:
                'Gegenangriff mit Aufrechnung: Jetzt streitet ihr über Vergangenes, und das eigentliche Problem (instabile Schnittstelle, blockiertes Team) bleibt ungelöst. Die Beziehung zum Nachbarteam leidet weiter.',
            },
            {
              text: '„Ich kann gerade nichts dafür, das macht die Schnittstelle. Schreib am besten ein Ticket."',
              quality: 'ok',
              feedback:
                'Sachlich korrekt und immerhin nicht eskalierend – aber du weichst dem Gegenüber aus, statt sein Bedürfnis ernst zu nehmen. Der Frust bleibt, und „schreib ein Ticket" wirkt in dieser Lage wie eine Abfertigung.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'feedback-nvc-f1',
          task: 'Übersetze diesen Vorwurf in die vier GFK-Schritte: „Du reißt in jedem Meeting die Diskussion an dich – andere kommen bei dir ja nie zu Wort!"',
          placeholder: 'Beobachtung: …\nGefühl: …\nBedürfnis: …\nBitte: …',
          sampleSolution:
            'Beobachtung: „Mir ist in den letzten beiden Meetings aufgefallen, dass du bei drei Diskussionspunkten als Erster geantwortet und jeweils mehrere Minuten gesprochen hast, bevor andere etwas sagen konnten."\nGefühl: „Mich macht das unruhig, und ich merke, dass ich zunehmend frustriert bin."\nBedürfnis: „Mir ist wichtig, dass alle im Team gehört werden und ihre Perspektiven einbringen können – davon leben unsere Entscheidungen."\nBitte: „Wärst du bereit, bei den nächsten Diskussionen erst mal zwei, drei andere Stimmen abzuwarten, bevor du deine Einschätzung gibst?"',
          checklist: [
            'Meine Beobachtung ist konkret und frei von „immer"/„nie" und Bewertungen.',
            'Ich habe ein echtes Gefühl benannt, kein Pseudo-Gefühl mit verstecktem Vorwurf.',
            'Ich habe das dahinterliegende Bedürfnis ausgesprochen.',
            'Meine Bitte ist konkret, positiv formuliert und als echte Bitte gestellt (Nein ist möglich).',
          ],
        },
        {
          kind: 'scenario',
          id: 'feedback-nvc-s2',
          situation:
            'Sprint-Review, acht Leute im Raum. Nach deiner Vorführung sagt der Fachbereichsleiter Herr Becker vor allen: „Das ist doch schon wieder nur halb fertig. Wofür bezahlen wir Sie eigentlich?" Vier von sechs Storys sind abgenommen, bei zweien fehlen noch Randfälle. Du weißt, dass Herr Becker nächste Woche vor seiner Geschäftsleitung präsentiert.',
          choices: [
            {
              text: '„Sie hatten heute mehr Fertiges erwartet. Geht es Ihnen um Ihre Präsentation nächste Woche? Dann klären wir, was Sie dafür brauchen."',
              quality: 'best',
              feedback:
                'GFK in Gegenrichtung: Du hörst hinter dem Angriff Enttäuschung und ein Bedürfnis heraus und prüfst deine Vermutung mit einer Frage. Liegst du falsch, korrigiert er dich, und ihr sprecht trotzdem über sein Anliegen statt über Schuld. Die Zahlen kannst du danach nennen.',
            },
            {
              text: '„Vier von sechs Storys sind abgenommen, bei den anderen zwei fehlen noch Randfälle. Beide sind für den nächsten Sprint fest eingeplant."',
              quality: 'ok',
              feedback:
                'Ruhig und sachlich richtig, aber du antwortest nur auf den Vorwurf „halb fertig". Was Herr Becker braucht, etwas Vorzeigbares für seine Geschäftsleitung, bleibt ungeklärt. Die Zahlen helfen erst, wenn klar ist, worum es ihm geht.',
            },
            {
              text: '„Ich fühle mich gerade ziemlich angegriffen. Ich bitte Sie, hier im Review sachlich zu bleiben, dann können wir gern darüber reden."',
              quality: 'bad',
              feedback:
                '„Angegriffen" ist ein Pseudo-Gefühl: Es beschreibt, was er angeblich mit dir macht, und klingt vor acht Leuten wie ein Gegenvorwurf. Die Bitte ist eine verkappte Forderung mit Bedingung. Herr Becker wird sich verteidigen, und über sein Anliegen spricht niemand.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'feedback-nvc-f2',
          task: 'Transfer auf deinen Alltag: Nimm einen Vorwurf, den du in den letzten zwei Wochen ausgesprochen, geschrieben oder auch nur gedacht hast – im Daily, im Chat, über einen Kunden oder eine Kollegin. Schreib ihn wörtlich auf und übersetze ihn in die vier Schritte. Überlege dann in Gegenrichtung, was der andere vermutlich braucht. Formuliere zum Schluss die Nachricht so, wie du sie in eigenen Worten sagen würdest.',
          placeholder:
            'Mein Vorwurf: „…"\nBeobachtung: …\nGefühl: …\nBedürfnis: …\nBitte: …\nWas der andere vermutlich braucht: …\nIn meinen Worten: „…"',
          sampleSolution:
            'Für deine eigene Situation gibt es keine einzig richtige Lösung. So kann eine vollständige Übersetzung aussehen:\n\nMein Vorwurf (gedacht im Daily): „Der Fachbereich ändert ständig die Anforderungen."\nBeobachtung: Seit Sprintbeginn hat Frau Seidel drei Storys geändert, an denen wir schon gearbeitet haben.\nGefühl: angespannt.\nBedürfnis: Planbarkeit – ich will dem Team und dem Kunden verlässlich sagen können, was zum Review fertig ist.\nBitte: Änderungen an laufenden Storys erst mit mir besprechen, bevor sie ins Ticket kommen.\nWas sie vermutlich braucht: Sie muss Vorgaben ihrer Abteilungsleitung umsetzen und will nicht zwei Wochen bis zum nächsten Sprint warten.\nIn meinen Worten: „Frau Seidel, seit Sprintbeginn haben sich drei Storys geändert, an denen wir schon saßen. Das macht mich unruhig, weil ich Ihnen verlässlich sagen will, was zum Review fertig ist. Wären Sie bereit, Änderungen an laufenden Storys kurz mit mir abzustimmen, bevor sie ins Ticket gehen? Dann entscheiden wir zusammen, ob sie noch in den Sprint passen."',
          checklist: [
            'Ich habe den Vorwurf wörtlich aufgeschrieben.',
            'Meine Beobachtung würde der andere so unterschreiben, ohne „immer" oder „nie".',
            'Ich habe ein echtes Gefühl benannt, kein Pseudo-Gefühl wie „übergangen".',
            'Ich habe überlegt, was der andere braucht, nicht nur, was ich brauche.',
            'Meine Bitte ist konkret und lässt ein Nein zu.',
          ],
        },
      ],
    },
    {
      id: 'feedback-difficult',
      title: 'Schwierige Gespräche führen',
      theory: [
        {
          kind: 'text',
          heading: 'Die Verschiebung, die zu spät kam',
          body: 'Seit Montag weißt du es: Die Testmigration der Altdaten ist zweimal gescheitert, der Go-live am 1. März ist nicht zu halten, realistisch ist der 22. März. Herrn Hoffmann, dem Projektleiter des Kunden, willst du es erst sagen, wenn du einen Plan hast. Im Jour fixe erzählst du zuerst von den fertigen Masken, ganz am Ende sagst du: „Beim Go-live könnte es eventuell etwas knapp werden." Herr Hoffmann nickt. Zehn Tage später, kurz vor dem Lenkungsausschuss, liest er die drei Wochen in deinem Statusbericht und ruft dich an: „Seit wann wissen Sie das?"\n\nDas Problem war nicht die Verschiebung. Die hätte Herr Hoffmann dem Lenkungsausschuss erklären können. Das Problem war, dass du das Gespräch aufgeschoben und die Botschaft dann so verpackt hast, dass sie nicht ankam. Jetzt hat er zusätzlich ein Vertrauensproblem. Diese Lektion zeigt dir, wie du schwierige Gespräche vorbereitest, wie du sie eröffnest und wie du sachlich bleibst, wenn es laut wird.',
        },
        {
          kind: 'text',
          heading: 'Nicht verschieben, sondern vorbereiten',
          body: 'Eine Verzögerung melden, einem Kunden einen Fehler beichten, einen Leistungsabfall ansprechen, eine Gehaltsabsage überbringen, eine Zusammenarbeit beenden: Schwierige Gespräche gehören zum Berufsleben. Die meisten Menschen schieben sie auf, bis die Lage noch schwieriger geworden ist. Dabei gilt: Das Gespräch wird nicht besser, indem man es verschiebt. Es wird besser, indem man es vorbereitet.\n\nDrei Dinge entscheiden über den Verlauf: die Vorbereitung vor dem Gespräch, der Einstieg in den ersten zwei Minuten und deine Fähigkeit, unter Druck sachlich zu bleiben. Unter Anspannung überspringen viele den Schritt dazwischen: die Sicht des anderen anhören, bevor ihr etwas vereinbart.',
        },
        {
          kind: 'flow',
          title: 'Ein schwieriges Gespräch in vier Phasen',
          steps: [
            { label: 'Vorbereiten', text: 'Ziel, Fakten und den stärksten Einwand klären.' },
            { label: 'Einsteigen', text: 'Thema, Anlass und Ziel in zwei Minuten nennen.' },
            { label: 'Klären', text: 'Die Sicht des anderen hören und zusammenfassen.' },
            { label: 'Vereinbaren', text: 'Festhalten, wer was bis wann tut.' },
          ],
          caption:
            'Laut wird es meist in der dritten Phase. Dann helfen Tempo rausnehmen, zusammenfassen und im Notfall vertagen.',
        },
        {
          kind: 'text',
          heading: 'Vorbereitung: Ziel, Fakten, Perspektivwechsel',
          body: 'Kläre zuerst dein Gesprächsziel: Was soll am Ende konkret anders sein? „Ich will ihm mal die Meinung sagen" ist kein Ziel – „Wir haben eine Vereinbarung, wie Deadlines künftig kommuniziert werden" ist eines. Unterscheide dabei Maximal- und Minimalziel: Was wäre ideal, was ist das Minimum, mit dem du das Gespräch beenden kannst? Bei Herrn Hoffmann: Er vertritt den neuen Termin im Lenkungsausschuss – oder kennt zumindest rechtzeitig die Lage.\n\nSammle dann Fakten statt Eindrücke: konkrete Situationen mit Datum, Zahlen, Beispiele. „Mehrfach unzuverlässig" lässt sich wegdiskutieren, „die Abgaben vom 3., 12. und 24. kamen jeweils zwei Tage zu spät" nicht. Und nimm die Gegenseite ein: Wie sieht die Situation vermutlich aus Sicht des anderen aus? Welche Einwände werden kommen, und was antwortest du darauf? Wer den stärksten Einwand des Gegenübers vorher durchdacht hat, wird im Gespräch nicht kalt erwischt.\n\nWähle zuletzt Rahmen und Zeitpunkt bewusst: ungestört, unter vier Augen, mit genug Zeit – nicht zwischen Tür und Angel und nicht freitags um 16:55 Uhr.',
        },
        {
          kind: 'example',
          title: 'Im Jour fixe: Der Go-live verschiebt sich',
          bad: '„Die Masken sind fertig, und die Key-User sind sehr zufrieden. … Ach, und beim Go-live könnte es eventuell etwas knapp werden, aber da schauen wir noch."',
          good: '„Herr Hoffmann, ich muss Ihnen etwas Unangenehmes sagen: Den Go-live am 1. März schaffen wir nicht. Die Testmigration der Altdaten ist zweimal gescheitert, realistisch ist der 22. März. Ich weiß, dass Sie nächste Woche vor dem Lenkungsausschuss stehen. Deshalb sage ich es Ihnen heute, und bis Montag bekommen Sie von mir einen Plan mit zwei Optionen."',
          note: 'Die schlechte Nachricht steht am Anfang und ist nicht weichgespült: Termin, Ursache, neues Datum. Der Satz zum Lenkungsausschuss zeigt, dass du seine Lage siehst. Dass der Plan noch fehlt, ist kein Grund zu schweigen, solange du sagst, bis wann er kommt.',
        },
        {
          kind: 'text',
          heading: 'Der Einstieg: die ersten zwei Minuten',
          body: 'Die ersten zwei Minuten setzen den Ton. Bewährt hat sich ein direkter, respektvoller Einstieg: Thema benennen, Anlass nennen, Ziel des Gesprächs transparent machen – ohne langes Vorgeplänkel und ohne Smalltalk-Falle („Wie war dein Urlaub?" direkt vor einer Kritik wirkt im Nachhinein wie ein Hinterhalt). Beispiel: „Ich möchte mit dir über die Projektabgaben der letzten Wochen sprechen. Mir ist wichtig, dass wir gemeinsam eine Lösung finden – deshalb dieses Gespräch."\n\nFür schlechte Nachrichten gilt dasselbe: klar und früh. Wer zehn Minuten Lob voranstellt, macht das Lob im Nachhinein unglaubwürdig, und die Nachricht trifft trotzdem. Stammt die Entscheidung nicht von dir, etwa eine Gehaltsabsage der Geschäftsführung, vertritt sie trotzdem selbst. „Die da oben haben das entschieden" klingt ehrlich, lässt den anderen aber mit seinem Frust allein. Nenne die Gründe, erkenne die Enttäuschung an und sprich dann über das, was möglich ist.',
        },
        {
          kind: 'example',
          title: 'Einstieg in ein Kritikgespräch',
          bad: '„Setz dich mal. Na, wie läufts denn so? Alles gut bei dir? … Ähm, ja, also, es gibt da ein paar Leute, die sich – also nicht ich, aber man hört so Dinge – über gewisse Qualitätsthemen geäußert haben …"',
          good: '„Danke, dass du dir Zeit nimmst. Ich möchte mit dir über die Qualität der letzten drei Lieferungen an den Kunden Berger sprechen – da sind Reklamationen aufgelaufen, und mir ist wichtig, dass wir zusammen die Ursachen finden und abstellen. Ich schildere dir erst meine Sicht, und dann will ich deine hören."',
          note: 'Die gute Fassung nennt in drei Sätzen Thema, Anlass und Ziel und kündigt an, dass beide Sichten Platz haben. Die schlechte versteckt die Kritik hinter Smalltalk und anonymen Dritten, nach denen das Gegenüber nicht einmal fragen kann.',
        },
        {
          kind: 'text',
          heading: 'Woran schwierige Gespräche scheitern',
          body: 'Die meisten Fehler entstehen aus dem Wunsch, die unangenehme Minute kürzer oder weicher zu machen. Du erkennst sie an deinem eigenen Verhalten:',
        },
        {
          kind: 'table',
          headers: ['Gewohnheit', 'Daran erkennst du sie', 'Gegenmittel'],
          rows: [
            [
              'Aufschieben',
              'Du wartest auf „nach dem Release" oder „wenn ich einen Plan habe".',
              'Einen Termin setzen, bevor du dich bereit fühlst.',
            ],
            [
              'Verpacken',
              'Die schlechte Nachricht kommt am Ende, mit „eventuell" und „etwas".',
              'Die Kernbotschaft früh sagen, in einem Satz ohne Weichmacher.',
            ],
            [
              'Verallgemeinern',
              'Du sagst „immer", „ständig", „mehrfach" und hast keine Daten parat.',
              'Zwei, drei Fälle mit Datum oder Zahl – keine endlose Liste, die wie ein Tribunal wirkt.',
            ],
            [
              'Distanzieren',
              'Du schiebst die Entscheidung auf andere: „Ich kann da leider gar nichts machen."',
              'Die Entscheidung vertreten, die Gründe nennen und dich um Perspektiven kümmern.',
            ],
            [
              'Zurückschießen',
              'Du wirst lauter und sammelst Gegenbeispiele, während der andere spricht.',
              'Tempo rausnehmen, zusammenfassen, nach dem Bedürfnis hinter dem Vorwurf fragen.',
            ],
          ],
        },
        {
          kind: 'text',
          heading: 'Sachlich bleiben, wenn es laut wird',
          body: 'Wenn es emotional wird, helfen drei Techniken. Erstens: Tempo rausnehmen – langsamer sprechen, Pausen zulassen, bei Bedarf eine kurze Unterbrechung vorschlagen („Lassen Sie uns fünf Minuten durchatmen"). Zweitens: zurück zur Sache über Zusammenfassen („Lass mich kurz sortieren, was ich verstanden habe …") – das entschleunigt und zeigt, dass du zuhörst. Drittens: Vorwürfe nicht spiegeln, sondern das Bedürfnis dahinter ansprechen. Bedürfnis meint, was der andere braucht, etwa Planbarkeit oder die Sicherheit, vor seiner Geschäftsleitung nicht schlecht dazustehen. Wer zurückschießt, hat das Gespräch verloren, auch wenn er das Wortgefecht gewinnt.\n\nUnd wenn gar nichts mehr geht: Vertagen ist erlaubt. „Ich merke, wir kommen gerade nicht weiter. Lass uns morgen um 10 Uhr weitersprechen" ist kein Scheitern, sondern Gesprächsführung. Wichtig ist der konkrete neue Termin. Wer kommentarlos geht, bricht nicht das Gespräch ab, sondern die Beziehung.',
        },
        {
          kind: 'example',
          title: 'Herr Hoffmann wird laut: „Und die drei Wochen bezahlen wir dann wohl auch noch?"',
          bad: '„Moment, die Altdaten kamen von Ihrer IT, und zwar sechs Wochen zu spät. Das steht so im Protokoll."',
          good: '„Ich verstehe, dass Sie verärgert sind. Sie müssen die Verschiebung intern vertreten, und jetzt kommt noch die Kostenfrage dazu. Sie brauchen also zweierlei: einen verlässlichen Termin und Klarheit über die Mehrkosten. Den Termin klären wir heute. Die Kosten prüfe ich mit unserem Vertrag und rufe Sie morgen bis 12 Uhr an."',
          note: 'Die erste Antwort mag sachlich stimmen, aber sie spiegelt den Vorwurf, und ab jetzt geht es um Schuld. Die zweite fasst zusammen, nennt das Bedürfnis hinter dem Ärger und trennt zwei Fragen, die sich in einem erhitzten Moment nicht zusammen lösen lassen.',
        },
        {
          kind: 'example',
          title: 'Per E-Mail: einen eigenen Fehler beichten',
          bad: '„Sehr geehrte Frau Albers, im Rahmen des letzten Deployments ist es zu gewissen Unregelmäßigkeiten bei der Preisberechnung gekommen. Wir prüfen den Sachverhalt derzeit und kommen zeitnah auf Sie zu."',
          good: '„Sehr geehrte Frau Albers, ich habe Sie telefonisch nicht erreicht, deshalb schriftlich: Durch einen Fehler in meinem Deployment vom Dienstag wurden 37 Bestellungen mit dem alten Rabattsatz berechnet. Seit heute 11 Uhr ist der Fehler behoben, die Liste der 37 Bestellungen hängt an. Lassen Sie uns morgen um 9 Uhr telefonieren und klären, wie Ihr Einkauf die Lieferanten informiert. Es tut mir leid."',
          note: 'Schlechte Nachrichten gehören zuerst ins Gespräch; die Mail hält fest oder springt ein, wenn niemand erreichbar ist. Die erste Fassung verschleiert, wer was getan hat. Die zweite sagt ohne Beschönigung, was passiert ist, welche Folgen es hat, was schon getan ist und wie es weitergeht.',
        },
        {
          kind: 'text',
          heading: 'Im Moment: vor und in dem Gespräch',
          body: '1. Heute noch einen Termin setzen, nicht auf den perfekten Plan warten.\n2. Maximal- und Minimalziel, zwei, drei Fakten und den stärksten Einwand notieren.\n3. In den ersten zwei Minuten Thema, Anlass und Ziel nennen, die Kernbotschaft in einem Satz.\n4. Den anderen ausreden lassen und zusammenfassen, bevor du antwortest.\n5. Wenn es kippt: langsamer werden, das Bedürfnis ansprechen, notfalls mit Termin vertagen.\n6. Zum Schluss festhalten, wer was bis wann tut, bei Kunden auch schriftlich.',
        },
        {
          kind: 'phrases',
          title: 'Sätze zum Mitnehmen',
          items: [
            {
              situation: 'Du überbringst einem Kunden eine schlechte Nachricht',
              phrase:
                'Ich muss Ihnen etwas Unangenehmes sagen, und ich sage es Ihnen lieber heute als in zwei Wochen.',
            },
            {
              situation: 'Dein Gegenüber wird laut',
              phrase: 'Lassen Sie mich kurz sortieren, was ich verstanden habe.',
            },
            {
              situation: 'Du willst das Bedürfnis hinter dem Vorwurf treffen',
              phrase: 'Geht es Ihnen vor allem darum, dass Sie den Termin intern vertreten können?',
            },
            {
              situation: 'Du vertrittst eine Entscheidung, die nicht von dir stammt',
              phrase:
                'Die Entscheidung ist gefallen, und ich trage sie mit. Lass uns schauen, was für dich jetzt möglich ist.',
            },
            {
              situation: 'Das Gespräch fährt sich fest',
              phrase:
                'Ich merke, wir kommen gerade nicht weiter. Lassen Sie uns morgen um 10 Uhr weitersprechen.',
            },
            {
              situation: 'Zum Abschluss',
              phrase:
                'Lassen Sie uns festhalten, wer was bis wann macht. Ich schicke Ihnen das heute noch per Mail.',
            },
          ],
        },
        {
          kind: 'keypoints',
          title: 'Das Wichtigste in Kürze',
          points: [
            'Schwierige Gespräche nicht aufschieben, sondern vorbereiten: Ziel (maximal/minimal), Fakten, erwartete Einwände.',
            'Konkrete Beispiele mit Datum schlagen vage Eindrücke – „mehrfach" ist angreifbar, drei Daten sind es nicht.',
            'Einstieg: Thema, Anlass und Gesprächsziel in den ersten zwei Minuten transparent machen. Schlechte Nachrichten klar und früh, ohne Smalltalk-Vorspann.',
            'Unter Druck: Tempo rausnehmen, zusammenfassen, Bedürfnis hinter dem Vorwurf adressieren – nie zurückschießen.',
            'Vertagen ist legitim: Ein unterbrochenes Gespräch ist besser als ein eskaliertes – mit konkretem neuen Termin.',
            'Entscheidungen anderer vertreten statt dich zu distanzieren, und zum Schluss festhalten, wer was bis wann tut.',
          ],
        },
      ],
      exercises: [
        {
          kind: 'quiz',
          id: 'feedback-difficult-q1',
          question: 'Warum sind konkrete Beispiele mit Datum in einem Kritikgespräch so wichtig?',
          options: [
            {
              text: 'Vage Vorwürfe („mehrfach", „immer wieder") lassen sich bestreiten und führen in Grundsatzdebatten – konkrete Fakten halten das Gespräch bei der Sache.',
              correct: true,
              explanation:
                'Genau: Über „Du bist unzuverlässig" kann man streiten, über drei dokumentierte verspätete Abgaben nicht. Fakten machen das Gespräch kürzer, fairer und lösungsorientierter.',
            },
            {
              text: 'Weil man die Beispiele später für eine Abmahnung braucht.',
              correct: false,
              explanation:
                'Dokumentation kann arbeitsrechtlich relevant werden, aber darum geht es im Gespräch nicht primär: Konkrete Beispiele dienen zuerst der Verständigung, nicht der Beweissicherung.',
            },
            {
              text: 'Je mehr Beispiele man aufzählt, desto stärker ist der Überraschungseffekt beim Gegenüber.',
              correct: false,
              explanation:
                'Überrumpeln ist kein Gesprächsziel – es erzeugt Abwehr. Zwei, drei gut gewählte konkrete Beispiele genügen; eine endlose Liste wirkt wie ein Tribunal.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'feedback-difficult-q2',
          question:
            'Dein Gegenüber wird im Gespräch laut und wirft dir Unfähigkeit vor. Was ist die beste Reaktion?',
          options: [
            {
              text: 'Tempo rausnehmen, kurz zusammenfassen, was du verstanden hast, und das Bedürfnis hinter dem Vorwurf ansprechen.',
              correct: true,
              explanation:
                'Richtig: Entschleunigen und Zusammenfassen senkt die Temperatur, und wer das Bedürfnis hinter dem Angriff adressiert, holt das Gespräch zurück auf die Sachebene.',
            },
            {
              text: 'In gleicher Lautstärke kontern, damit das Gegenüber merkt, dass du dich nicht einschüchtern lässt.',
              correct: false,
              explanation:
                'Wer zurückschießt, eskaliert: Aus dem Gespräch wird ein Machtkampf, und in der Sache bewegt sich nichts mehr. Souveränität zeigt sich im Ruhigbleiben, nicht im Lauterwerden.',
            },
            {
              text: 'Das Gespräch sofort und kommentarlos verlassen, um ein Zeichen zu setzen.',
              correct: false,
              explanation:
                'Ein kommentarloser Abgang wirkt als Beziehungsabbruch. Vertagen ist legitim – aber angekündigt und mit konkretem neuen Termin: „Wir kommen so nicht weiter, lass uns morgen um 10 fortsetzen."',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'feedback-difficult-q3',
          question:
            'Welches der folgenden Gesprächsziele ist für ein schwieriges Gespräch tauglich formuliert?',
          options: [
            {
              text: '„Am Ende haben wir eine Vereinbarung, wie Terminverschiebungen künftig mindestens 48 Stunden vorher kommuniziert werden."',
              correct: true,
              explanation:
                'Richtig: konkret, überprüfbar und auf die Zukunft gerichtet. Mit so einem Ziel kannst du das Gespräch steuern und am Ende feststellen, ob es erreicht ist – idealerweise ergänzt um ein Minimalziel als Rückfalllinie.',
            },
            {
              text: '„Ich will ihm endlich mal ungeschönt die Meinung sagen."',
              correct: false,
              explanation:
                'Das ist ein Ventil, kein Ziel: Nach dem Dampfablassen ist nichts vereinbart und die Beziehung beschädigt. Frage dich vorher: Was soll am Ende konkret anders sein?',
            },
            {
              text: '„Das Gespräch soll möglichst harmonisch verlaufen und niemanden verletzen."',
              correct: false,
              explanation:
                'Ein angenehmer Verlauf ist ein Wunsch an die Form, kein inhaltliches Ziel. Wer nur Harmonie anstrebt, weicht dem eigentlichen Thema aus – und muss das Gespräch bald wiederholen.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'feedback-difficult-q4',
          question:
            'Warum ist ausgedehnter Smalltalk („Na, wie war der Urlaub?") direkt vor einem Kritikgespräch problematisch?',
          options: [
            {
              text: 'Er wirkt im Nachhinein wie ein Hinterhalt: Die freundliche Eröffnung passt nicht zur Botschaft, und das Gegenüber fühlt sich in Sicherheit gewiegt.',
              correct: true,
              explanation:
                'Richtig. Besser ist der direkte, respektvolle Einstieg: Thema, Anlass und Gesprächsziel in den ersten zwei Minuten transparent machen. Das ist nicht kalt – es ist ehrlich und gibt dem Gegenüber Orientierung.',
            },
            {
              text: 'Smalltalk ist grundsätzlich unprofessionell und gehört in kein Business-Gespräch.',
              correct: false,
              explanation:
                'Smalltalk hat seinen Platz – beim Beziehungsaufbau, im Kundenkontakt, nach gelösten Konflikten. Nur als Vorspann einer Kritik wirkt er unaufrichtig, weil er einen anderen Gesprächscharakter vortäuscht.',
            },
            {
              text: 'Weil Smalltalk das Gespräch verlängert und Zeit Geld ist.',
              correct: false,
              explanation:
                'Es geht nicht um die zwei Minuten: Das Problem ist die Fallhöhe zwischen freundlichem Geplänkel und harter Botschaft – sie beschädigt das Vertrauen in deine Aufrichtigkeit.',
            },
          ],
        },
        {
          kind: 'scenario',
          id: 'feedback-difficult-s1',
          situation:
            'Du musst einer engagierten Mitarbeiterin mitteilen, dass die von ihr erhoffte Gehaltserhöhung dieses Jahr nicht kommt – die Entscheidung der Geschäftsführung ist endgültig. Du weißt, dass sie enttäuscht sein wird und mit Abwerbungsangeboten liebäugelt.',
          choices: [
            {
              text: 'Die Nachricht klar und früh im Gespräch überbringen, die Gründe ehrlich nennen, die Enttäuschung anerkennen – und dann über konkrete Perspektiven sprechen (Entwicklung, nächster Gehaltstermin, andere Bausteine).',
              quality: 'best',
              feedback:
                'Sehr gut: Klarheit zuerst – alles andere wirkt wie Hinhalten. Enttäuschung anerkennen statt kleinreden, und dann ehrlich über Perspektiven sprechen. So bleibt das Vertrauen erhalten, auch wenn die Botschaft schmerzt.',
            },
            {
              text: 'Mit zehn Minuten Lob und Smalltalk einsteigen und die Absage ganz am Ende beiläufig erwähnen, um die Stimmung zu schonen.',
              quality: 'bad',
              feedback:
                'Die Sandwich-Taktik in Extremform: Das Lob wirkt rückwirkend unaufrichtig, die Absage trifft trotzdem – nur fühlt sich die Mitarbeiterin jetzt zusätzlich manipuliert. Schlechte Nachrichten gehören klar und früh ins Gespräch.',
            },
            {
              text: 'Die Entscheidung auf die Geschäftsführung schieben: „Ich hätte es dir ja gegönnt, aber die da oben haben es abgelehnt – ich kann da leider gar nichts machen."',
              quality: 'ok',
              feedback:
                'Ehrlich ist daran, dass die Entscheidung woanders fiel – aber wer sich komplett distanziert, wirkt schwach und lässt die Mitarbeiterin mit ihrem Frust allein. Als Führungskraft vertrittst du die Entscheidung und kümmerst dich um Perspektiven, auch wenn du sie nicht getroffen hast.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'feedback-difficult-f1',
          task: 'Du musst mit einem langjährigen externen Dienstleister sprechen: Die Qualität der letzten Lieferungen ist deutlich gesunken, zwei Kunden haben sich beschwert. Skizziere deine Gesprächsvorbereitung: dein Maximal- und Minimalziel, zwei konkrete Fakten, die du nennen willst, den wahrscheinlichsten Einwand des Dienstleisters und deine ersten zwei Sätze zum Gesprächseinstieg.',
          placeholder:
            'Maximalziel: …\nMinimalziel: …\nFakten: …\nErwarteter Einwand: …\nEinstieg: …',
          sampleSolution:
            'Maximalziel: Der Dienstleister legt binnen einer Woche einen konkreten Maßnahmenplan zur Qualitätssicherung vor und benennt einen festen Qualitätsverantwortlichen.\nMinimalziel: Er erkennt das Problem an, und wir vereinbaren einen Folgetermin mit Maßnahmenplan binnen 14 Tagen.\nFakten: Lieferung vom 12.09. mit 8 % Fehlerquote statt vereinbarter max. 2 %; schriftliche Beschwerden der Kunden Berger (18.09.) und Novak (01.10.).\nErwarteter Einwand: „Ihr habt die Anforderungen kurzfristig geändert, das war so nicht leistbar." – Antwort: Änderungen anerkennen, aber auf den vereinbarten Change-Prozess verweisen und klären, warum keine Rückmeldung zur Machbarkeit kam.\nEinstieg: „Danke, dass Sie sich Zeit nehmen. Ich möchte mit Ihnen über die Qualität der letzten Lieferungen sprechen – wir haben zwei Kundenbeschwerden, und mir ist wichtig, dass wir gemeinsam die Ursachen klären und die Zusammenarbeit auf das alte Niveau bringen."',
          checklist: [
            'Ich habe Maximal- und Minimalziel klar unterschieden.',
            'Ich habe konkrete, überprüfbare Fakten mit Datum oder Zahl notiert.',
            'Ich habe den stärksten erwartbaren Einwand durchdacht und eine Antwort skizziert.',
            'Mein Einstieg benennt Thema, Anlass und Gesprächsziel in zwei Sätzen.',
            'Mein Ton ist klar in der Sache und respektvoll gegenüber der Person.',
          ],
        },
        {
          kind: 'scenario',
          id: 'feedback-difficult-s2',
          situation:
            'Seit gestern weißt du: Die Schnittstelle zum Lagersystem, die du im Sprint-Review am Freitag vorführen wolltest, läuft frühestens in zwei Wochen, weil die Testumgebung des Kunden fehlt. Die Fachbereichsleiterin Frau Krüger hat ihrer Geschäftsleitung die Vorführung schon angekündigt. Es ist Dienstag. Was tust du?',
          choices: [
            {
              text: 'Heute anrufen: Verschiebung und Grund nennen, ihre Ankündigung ansprechen und bis morgen eine Alternative für Freitag zusagen.',
              quality: 'best',
              feedback:
                'Klar und früh: Frau Krüger hat noch drei Tage, um ihre Geschäftsleitung vorzubereiten. Du sagst, was du weißt, siehst ihre Lage und sagst zu, bis wann die Alternative kommt. Dass der Plan noch fehlt, ist kein Grund zu warten.',
            },
            {
              text: 'Bis Donnerstag eine Ersatzlösung bauen, etwa eine Demo mit Testdaten, und ihr dann Verschiebung und Lösung zusammen vorstellen.',
              quality: 'ok',
              feedback:
                'Gut gemeint, und eine Ersatzlösung ist sinnvoll. Aber du nimmst Frau Krüger zwei Tage, in denen sie ihre Geschäftsleitung hätte vorbereiten können, und entscheidest allein, was ihr als Alternative reicht. Erst informieren, dann die Lösung gemeinsam abstimmen.',
            },
            {
              text: 'Im Review zuerst die fertigen Storys zeigen und die Schnittstelle am Ende kurz als „noch in Arbeit" erwähnen.',
              quality: 'bad',
              feedback:
                'Das ist der Fehler aus dem Jour fixe mit Herrn Hoffmann: die schlechte Nachricht am Ende verpackt. Frau Krüger erfährt es vor ihrer Geschäftsleitung, ohne Vorwarnung. Die Verzögerung hätte sie erklären können, die Überraschung nicht.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'feedback-difficult-f2',
          task: 'Transfer auf deinen Alltag: Denk an ein schwieriges Gespräch, das du in den nächsten Tagen führen musst oder gerade vor dir herschiebst – mit einem Kunden, einer Kollegin oder einer Führungskraft. Bereite es vor: Was ist dein Maximal- und dein Minimalziel? Welche zwei Fakten nennst du? Welchen Einwand erwartest du, und was antwortest du? Wie lauten deine ersten zwei Sätze, mit welchem Satz vertagst du, wenn es kippt, und wann führst du das Gespräch?',
          placeholder:
            'Gespräch mit: …\nMaximalziel: …\nMinimalziel: …\nFakten: …\nStärkster Einwand: … → Meine Antwort: …\nEinstieg: „…"\nNotfall-Satz: „…"\nTermin für das Gespräch: …',
          sampleSolution:
            'Für dein eigenes Gespräch gibt es keine einzig richtige Lösung. So kann eine vollständige Vorbereitung aussehen:\n\nGespräch mit: Herrn Petersen, Key-User im Vertrieb des Kunden. Er gibt Änderungswünsche seit Wochen direkt an zwei Entwickler weiter, am Backlog vorbei.\nMaximalziel: Ab sofort gehen alle Wünsche über das Backlog, und Herr Petersen stellt sie im Refinement selbst vor.\nMinimalziel: Er weiß, warum der direkte Weg ein Problem ist, und wir vereinbaren den Weg über das Backlog für zwei Wochen als Versuch.\nFakten: Im letzten Sprint kamen vier Änderungen direkt bei Entwicklern an. Zwei davon haben die geplante Story „Angebotsfreigabe" um drei Tage verzögert.\nStärkster Einwand: „Über das Backlog dauert alles zu lange." → Meine Antwort: Dringendes kann er mir direkt schicken. Ich entscheide dann innerhalb eines Tages mit der Product Ownerin, ob es in den Sprint kommt.\nEinstieg: „Herr Petersen, ich möchte mit Ihnen über den Weg sprechen, auf dem Ihre Änderungswünsche zu uns kommen. Mir ist wichtig, dass Ihre Wünsche schnell umgesetzt werden und der Sprint trotzdem planbar bleibt."\nNotfall-Satz: „Ich merke, wir kommen gerade nicht zusammen. Lassen Sie uns Donnerstag nach dem Daily noch einmal 20 Minuten nehmen."\nTermin für das Gespräch: Mittwoch, 14 Uhr, im kleinen Besprechungsraum.',
          checklist: [
            'Ich habe ein echtes Gespräch aus meinem Alltag gewählt, keine ausgedachte Situation.',
            'Maximal- und Minimalziel sind konkret und am Ende überprüfbar.',
            'Meine Fakten haben ein Datum, eine Zahl oder ein konkretes Beispiel.',
            'Ich habe den stärksten Einwand und meine Antwort darauf notiert.',
            'Ich habe einen Termin für das Gespräch festgelegt, statt es weiter zu verschieben.',
          ],
        },
      ],
    },
  ],
}
