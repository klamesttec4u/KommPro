import type { Module } from '@/types/content'

export const communicationPitfalls: Module = {
  id: 'communication-pitfalls',
  title: 'Die größten Fehler im Gespräch',
  description:
    'Was Qualifizierungsgespräche wirklich scheitern lässt: die häufigsten inhaltlichen, sprachlichen und Verhaltens-Fehler in der Selbstpräsentation – und welche Fragen du (so) besser nicht stellst.',
  category: 'consulting',
  lessons: [
    {
      id: 'mistakes-content',
      title: 'Inhaltliche Fehler: Was deine Wirkung zerstört',
      theory: [
        {
          kind: 'text',
          heading: 'Sechs Minuten über das letzte Projekt',
          body: 'Remote-Qualifizierungsgespräch für ein Händlerportal bei einem Maschinenbauer. Projektleiter Herr Brandt fragt: „Erzählen Sie doch kurz, was Sie zuletzt gemacht haben." Du beginnst beim Kick-off, kommst zum Domain Model, das zweimal umgebaut wurde, zu den Microflows, zur Performance-Diskussion und zum Dashboard, das nebenher lief. Nach vier Minuten schaut Herr Brandt auf seinen zweiten Bildschirm. Nach sechs unterbricht die Fachbereichsleiterin: „Und was davon haben Sie selbst gemacht?"\n\nAlles, was du erzählt hast, stimmte. Trotzdem wusste danach niemand im Call, was du kannst und was davon für dieses Portal zählt. So scheitern viele Qualifizierungsgespräche: nicht an fehlender Kompetenz, sondern an vermeidbaren Fehlern in der Darstellung. Das ist bitter und zugleich eine gute Nachricht: Diese Fehler sind bekannt, wiederholen sich bei fast allen Kandidaten und lassen sich gezielt abstellen. Diese Lektion zeigt dir die sechs häufigsten und woran du sie bei dir selbst erkennst.',
        },
        {
          kind: 'text',
          heading: 'Die Grundursache: über sich reden statt für den Zuhörer',
          body: 'Die Grundursache ist fast immer dieselbe: Der Kandidat redet über sich, statt für den Zuhörer zu sprechen. Er erzählt, was er alles gemacht hat – statt zu zeigen, was davon für genau dieses Projekt relevant ist. Dein Gegenüber hört aber mit einer einzigen Frage zu: Kann diese Person unser Problem lösen? Prüfe deshalb jede Antwort gegen eine einfache Frage: „Was hat mein Gegenüber davon, das zu wissen?"\n\nEine Antwort, die diese Prüfung besteht, hat fast immer denselben Aufbau. Sie beginnt mit der Kernaussage in zwei bis drei Sätzen, nennt deinen eigenen Beitrag, belegt ihn mit einem Ergebnis und endet mit einem Angebot: „Soll ich da tiefer einsteigen?" Damit bestimmt dein Gegenüber, wie lang die Antwort wird, und nicht dein Erzählfluss.',
        },
        {
          kind: 'flow',
          title: 'Eine Antwort, die für den Zuhörer gebaut ist',
          steps: [
            { label: 'Kernaussage', text: 'Was, für wen, in zwei bis drei Sätzen.' },
            { label: 'Dein Beitrag', text: 'Was du selbst getan hast, mit „ich".' },
            { label: 'Ergebnis', text: 'Eine Zahl oder ein Fakt als Beleg.' },
            { label: 'Angebot', text: '„Soll ich da tiefer einsteigen?"' },
          ],
          caption:
            'Nach dem vierten Schritt hörst du auf. Ob es weitergeht, entscheidet dein Gegenüber.',
        },
        {
          kind: 'example',
          title: 'Herr Brandt fragt: „Was haben Sie zuletzt gemacht?"',
          bad: '„Also, angefangen hat es im März mit dem Kick-off, da waren die Anforderungen noch ziemlich unklar. Dann haben wir das Domain Model gebaut, eigentlich zweimal, danach kamen die Microflows, da gab es Diskussionen wegen der Performance, und parallel lief noch ein Dashboard …"',
          good: '„Zuletzt habe ich für einen Großhändler ein Reklamationsportal mit Mendix gebaut, von den Workshops mit dem Fachbereich bis zum Go-live. Mein Teil waren das Datenmodell und die Anbindung ans ERP. Seit dem Start laufen alle Reklamationen über das Portal statt per E-Mail. Soll ich eher zur Technik oder zur Arbeit mit dem Fachbereich mehr sagen?"',
          note: 'Die erste Antwort folgt dem Kalender, die zweite der Frage des Zuhörers. Nach vier Sätzen weiß Herr Brandt, was du gebaut hast, was dein Anteil war und was es gebracht hat – und er bestimmt, wo es weitergeht.',
        },
        {
          kind: 'text',
          heading: 'Die sechs häufigsten Fehler',
          body: 'Die Tabelle zeigt, warum jeder der sechs Fehler schadet und was du stattdessen tust. STAR in der zweiten Zeile ist ein Aufbau für Projektgeschichten: Situation, Aufgabe (Task), dein Beitrag (Action) und Ergebnis (Result).',
        },
        {
          kind: 'table',
          headers: ['Fehler', 'Warum er schadet', 'Gegenmittel'],
          rows: [
            [
              'Monolog: Antworten von 5+ Minuten',
              'Der Zuhörer steigt aus, lange bevor du fertig bist; du wirkst strukturlos – fatal für eine Workshop-Rolle',
              'Kernaussage in 2–3 Sätzen, dann anbieten: „Soll ich da tiefer einsteigen?"',
            ],
            [
              'Technik-Aufzählung statt Geschichte',
              '„Microflows, REST, XPath …" belegt nichts – jeder kann Begriffe aufzählen',
              'STAR: Situation, Aufgabe, dein Beitrag, messbares Ergebnis',
            ],
            [
              'Dauer-„wir" ohne eigenen Beitrag',
              'Der Prüfer weiß am Ende nicht, was du kannst – nur, was dein Ex-Team konnte',
              '„Ich habe …" für deinen Anteil, „wir" nur für echte Teamleistung',
            ],
            [
              'Übertreiben und Bluffen',
              'Eine aufgeflogene Übertreibung entwertet alle anderen Aussagen',
              'Ehrlich einordnen + verwandte Stärke + Lernfähigkeit belegen',
            ],
            [
              'Schlecht über frühere Kunden reden',
              'Der Kunde denkt sofort: „So redet er später über uns"',
              'Neutral bleiben: Fakten statt Schuldige, Learnings statt Lästern',
            ],
            [
              'Keine Fragen, kein Bezug zum Projekt',
              'Wirkt wie Massenabfertigung: Du würdest jedes Projekt nehmen',
              'Vorbereitete Bezüge („Ich habe gesehen, dass Sie …") und echte Rückfragen',
            ],
          ],
        },
        {
          kind: 'text',
          heading: 'Woran du die Fehler bei dir selbst erkennst',
          body: 'Beim eigenen Reden fallen diese Fehler kaum auf. Am ehesten erkennst du sie an Reaktionen deines Gegenübers und an bestimmten Mustern in deinen Sätzen:\n\nMonolog: Dein Gegenüber schaut weg oder unterbricht mit „Ganz kurz …". Du sagst zum dritten Mal „und dann".\nTechnik-Aufzählung: Deine Antwort besteht aus Fachbegriffen, aber es kommt kein Satz mit „ich habe" vor.\nDauer-„wir": Bei der Nachfrage „Und was war Ihr Teil?" musst du erst überlegen.\nÜbertreiben: Du hoffst, dass niemand nachfragt.\nLästern: In deiner Geschichte gibt es einen Schuldigen, und du bist es nicht.\nKein Projektbezug: Dieselbe Antwort hättest du wortgleich bei jedem anderen Kunden geben können.',
        },
        {
          kind: 'example',
          title: 'Der Architekt fragt: „Welche Erfahrung haben Sie mit Schnittstellen?"',
          bad: '„Da habe ich schon alles gemacht: REST, SOAP, OData, Microflows, XPath, auch mal Java Actions. Wir haben bei den letzten Kunden eigentlich immer alles angebunden, was es gab."',
          good: '„Die anspruchsvollste war ein Mendix-Portal, das über OData an SAP hängt. Bei großen Bestellungen brach die Übertragung mit Timeouts ab. Ich habe die Abfragen in Pakete aufgeteilt und eine Wiederholung bei Fehlern eingebaut. Seitdem läuft der nächtliche Abgleich ohne Abbruch durch."',
          note: 'Die Liste belegt nichts, weil jeder sie aufsagen kann, und das „wir" versteckt deinen Anteil. Die Geschichte zeigt ein Problem, deinen Beitrag und ein Ergebnis. Sie hält jeder Nachfrage stand, weil du sie erlebt hast.',
        },
        {
          kind: 'example',
          title: 'Frage nach einem gescheiterten Projekt',
          bad: '„Also wenn ich ehrlich bin, lag das damals komplett am Projektleiter des Kunden – der hatte null Ahnung und hat ständig reingeredet. Mit solchen Leuten kann man nicht arbeiten. Die Firma war generell chaotisch, da war jeder froh, der da wegkam."',
          good: '„Ja, ein Projekt ist tatsächlich schiefgelaufen: Ein Rollout wurde nach sechs Monaten gestoppt – die Anforderungen des Fachbereichs und das, was bestellt war, lagen zu weit auseinander. Mein Learning daraus: Ich bestehe seitdem auf einem gemeinsamen Anforderungs-Workshop vor Entwicklungsstart und einem klickbaren Prototyp in den ersten zwei Wochen. Seitdem ist mir das nicht wieder passiert."',
          note: 'Die Frage prüft nicht das alte Projekt, sondern wie du über Kunden sprichst, die nicht im Raum sind. Die zweite Antwort nennt den Fakt, macht niemanden zum Schuldigen und endet mit etwas, das du seitdem anders machst.',
        },
        {
          kind: 'text',
          heading: 'Der unterschätzte Fehler: Widersprüche zum eigenen Profil',
          body: 'Dein CV bzw. Projektprofil ist die Gesprächsgrundlage – und wird oft wörtlich geprüft. Wer bei „sehr gute Kenntnisse in X" ins Schwimmen gerät oder Projektzeiträume anders erzählt als sie im Profil stehen, erzeugt ein Alarmsignal, das kaum noch zu löschen ist: Wenn das Profil geschönt ist, was dann noch?\n\nDeshalb: Vor jedem Gespräch das eigene Profil durchgehen, als wärst du der Prüfer. Zu jeder Zeile eine Frage erwarten. Alles, was du nicht souverän erklären kannst, gehört entschärft – vorher im Profil oder vorbereitet in der Antwort. Lücken und Wechsel sind fast nie das Problem; unerklärte Lücken sind es.',
        },
        {
          kind: 'example',
          title: 'E-Mail an den Vermittler, der dein Profil vor dem Versand „geschärft" hat',
          bad: '„Danke, passt so. Können Sie gern an den Kunden rausschicken."',
          good: '„Danke für die Überarbeitung. Bitte ändern Sie vor dem Versand zwei Stellen: Bei Native Mobile steht ‚sehr gute Kenntnisse‘, richtig ist ‚Grundkenntnisse aus einem kleineren Projekt‘. Und das Portalprojekt lief von März bis November, nicht das ganze Jahr. Alles andere kann ich im Gespräch belegen."',
          note: 'Im Gespräch wirst du an jeder Zeile gemessen, auch an denen, die ein anderer geschrieben hat. Zwei Sätze an den Vermittler ersparen dir die Korrektur vor dem Kunden.',
        },
        {
          kind: 'text',
          heading: 'Bescheidenheit ist gut – Unsichtbarkeit nicht',
          body: 'Das Gegenstück zum Übertreiben ist genauso schädlich: das Kleinreden. Formulierungen wie „da habe ich nur zugearbeitet", „das war eigentlich nichts Besonderes" oder „das kann heute ja jeder" nehmen deinen Leistungen die Beweiskraft – und der Prüfer kann nicht einordnen, was du wirklich geleistet hast.\n\nDie professionelle Mitte: Fakten sprechen lassen. Nicht „Ich bin ein herausragender Mendix-Entwickler", sondern „Die App ist seit zwei Jahren produktiv, 800 Nutzer, seitdem zwei kleinere Bugfixes – darauf bin ich ehrlich gesagt stolz." Belegte Ergebnisse wirken selbstbewusst, ohne arrogant zu sein.',
        },
        {
          kind: 'spectrum',
          title: 'Über die eigene Leistung sprechen: zwischen Kleinreden und Übertreiben',
          lowPole: 'Kleinreden',
          highPole: 'Übertreiben',
          zones: [
            {
              label: 'Unsichtbar',
              text: '„Da habe ich nur zugearbeitet." Deine Leistung verliert ihre Beweiskraft.',
            },
            {
              label: 'Fakten sprechen lassen',
              text: '„Seit zwei Jahren produktiv, 800 Nutzer, zwei kleinere Bugfixes."',
              highlight: true,
            },
            {
              label: 'Eigenlob und Bluff',
              text: '„Ich bin ein herausragender Entwickler." Fällt bei der ersten Nachfrage.',
            },
          ],
          caption:
            'Die Mitte braucht kein Adjektiv: Ein belegtes Ergebnis wirkt selbstbewusst, ohne arrogant zu sein.',
        },
        {
          kind: 'text',
          heading: 'Im Gespräch: fünf Handgriffe',
          body: '1. Vor der Antwort kurz innehalten und dich fragen: Was will mein Gegenüber mit dieser Frage herausfinden?\n2. Mit der Kernaussage beginnen, nicht mit der Vorgeschichte.\n3. Deinen Anteil mit „ich" benennen und ein Ergebnis dazu nennen.\n4. Nach zwei bis drei Sätzen aufhören und Vertiefung anbieten.\n5. Wenn du merkst, dass du schon im Monolog bist: abbrechen und zusammenfassen. „Ich kürze ab. Der Kern ist: …"',
        },
        {
          kind: 'phrases',
          title: 'Sätze zum Mitnehmen',
          items: [
            {
              situation: 'Du hast die Kernaussage gesagt und willst nicht ins Erzählen rutschen',
              phrase:
                'Das ist die Kurzfassung. Soll ich bei der Schnittstelle oder beim Vorgehen tiefer einsteigen?',
            },
            {
              situation: 'Du merkst mitten in der Antwort, dass du abschweifst',
              phrase: 'Ich kürze ab. Der Kern ist: …',
            },
            {
              situation: 'Du willst deinen Anteil an einer Teamleistung zeigen',
              phrase:
                'Das Portal haben wir zu fünft gebaut. Mein Teil waren das Datenmodell und die SAP-Anbindung.',
            },
            {
              situation: 'Im Profil steht mehr, als du kannst',
              phrase:
                'Da muss ich das Profil geraderücken: Eingesetzt habe ich das in einem kleineren Projekt, produktiv gebaut noch nicht.',
            },
            {
              situation: 'Du wirst nach einem schwierigen früheren Projekt gefragt',
              phrase:
                'Die Erwartungen lagen damals weit auseinander. Seitdem kläre ich vor dem Start, was genau bestellt ist.',
            },
            {
              situation: 'Du wirst nach einer Lücke im Profil gefragt',
              phrase:
                'In den vier Monaten habe ich mich zertifiziert und eine eigene App gebaut. Seit Januar bin ich wieder im Kundeneinsatz.',
            },
            {
              situation: 'Du willst zeigen, dass du dich mit genau diesem Projekt beschäftigt hast',
              phrase:
                'Ich habe gesehen, dass Sie das Händlerportal in mehreren Ländern einführen. Welche Rolle spielt das für diese Stelle?',
            },
          ],
        },
        {
          kind: 'keypoints',
          title: 'Das Wichtigste in Kürze',
          points: [
            'Jede Antwort gegen die Frage prüfen: „Was hat mein Gegenüber davon, das zu wissen?"',
            'Kernaussage zuerst, maximal 2–3 Sätze, dann dein Beitrag, ein Ergebnis und das Angebot zur Vertiefung. Monologe kosten dich Workshop-Rollen.',
            'Nie bluffen, nie über frühere Kunden lästern, nie dem eigenen Profil widersprechen.',
            '„Ich" für deinen Beitrag, „wir" für Teamleistung – und Ergebnisse statt Eigenlob.',
            'Kleinreden ist so schädlich wie Übertreiben: Fakten und Ergebnisse sprechen lassen.',
          ],
        },
      ],
      exercises: [
        {
          kind: 'quiz',
          id: 'mistakes-content-q1',
          question:
            'Warum ist Dauer-„wir" in Projektbeschreibungen ein ernstes Problem im Qualifizierungsgespräch?',
          options: [
            {
              text: 'Der Prüfer kann deinen persönlichen Beitrag nicht erkennen – er kauft aber dich, nicht dein früheres Team.',
              correct: true,
              explanation:
                'Richtig. „Wir haben ein Portal gebaut" kann alles heißen – vom Lead Developer bis zum Zuschauer. Benenne deinen Anteil mit „ich", und nutze „wir" dort, wo es wirklich Teamleistung war.',
            },
            {
              text: 'Weil „wir" grammatikalisch falsch ist, wenn man über abgeschlossene Projekte spricht.',
              correct: false,
              explanation:
                'Mit Grammatik hat das nichts zu tun. Das Problem ist inhaltlich: Dein individueller Beitrag – und genau der wird eingekauft – bleibt unsichtbar.',
            },
            {
              text: 'Es ist kein Problem – „wir" wirkt teamfähig und bescheiden, das kommt immer gut an.',
              correct: false,
              explanation:
                'Teamfähigkeit ist wichtig, aber ein Quali-Gespräch prüft DEINE Lieferfähigkeit. Wer nur „wir" sagt, zwingt den Prüfer zum Raten – und im Zweifel rät er gegen dich.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'mistakes-content-q2',
          question:
            'Du wirst nach einem Projekt gefragt, das unschön endete – der Kunde war schwierig. Was ist die beste Linie?',
          options: [
            {
              text: 'Sachlich den Fakt nennen, niemanden schlechtmachen und mit einem konkreten Learning abschließen, das du seitdem anwendest.',
              correct: true,
              explanation:
                'Richtig. Die Frage testet nicht das alte Projekt, sondern deine Professionalität und Lernfähigkeit. Wer neutral bleibt und ein Learning zeigt, gewinnt – wer lästert, disqualifiziert sich.',
            },
            {
              text: 'Offen und emotional schildern, was beim damaligen Kunden alles falsch lief – Authentizität kommt an.',
              correct: false,
              explanation:
                'Authentizität ja, Lästern nein: Dein Gegenüber überträgt das sofort auf sich („So redet er später über uns"). Loyalität gegenüber früheren Kunden ist ein Einstellungskriterium.',
            },
            {
              text: 'Solche Projekte besser verschweigen und behaupten, es sei immer alles glattgelaufen.',
              correct: false,
              explanation:
                'Unglaubwürdig – jeder erfahrene Prüfer weiß, dass es schwierige Projekte gibt. Eine souverän erzählte Scheiter-Geschichte mit Learning ist stärker als eine makellose Fassade.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'mistakes-content-q3',
          question: 'Wie gehst du am besten mit Lücken oder Wechseln in deinem Projektprofil um?',
          options: [
            {
              text: 'Vor dem Gespräch das eigene Profil wie ein Prüfer durchgehen und zu jeder Zeile eine Frage erwarten – Lücken sind fast nie das Problem, unerklärte Lücken schon.',
              correct: true,
              explanation:
                'Richtig. Wer bei den eigenen Profilangaben ins Schwimmen gerät, löst das Alarmsignal „Wenn das geschönt ist, was dann noch?" aus. Eine souverän erklärte Lücke dagegen interessiert nach zwei Sätzen niemanden mehr.',
            },
            {
              text: 'Lücken im Profil kaschieren, etwa durch gedehnte Projektzeiträume – was nicht auffällt, muss man nicht erklären.',
              correct: false,
              explanation:
                'Hochriskant: Projektzeiträume werden oft wörtlich geprüft, und ein ertappter Widerspruch zum Profil entwertet alle übrigen Angaben. Erklären ist immer billiger als vertuschen.',
            },
            {
              text: 'Das Profil spielt im Gespräch kaum eine Rolle – entscheidend ist nur, wie man live auftritt.',
              correct: false,
              explanation:
                'Das Profil ist die Gesprächsgrundlage und wird häufig Zeile für Zeile abgeklopft. Wer es selbst nicht parat hat oder ihm widerspricht, wirkt unvorbereitet – egal wie gut der Auftritt sonst ist.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'mistakes-content-q4',
          question:
            'Warum ist das Kleinreden eigener Leistungen („da habe ich nur zugearbeitet") genauso schädlich wie Übertreiben?',
          options: [
            {
              text: 'Der Prüfer kann deine tatsächliche Leistung nicht mehr einordnen – die professionelle Mitte sind belegte Fakten: Ergebnis, Zahlen, Nutzungsdauer sprechen lassen.',
              correct: true,
              explanation:
                'Richtig. „Das war nichts Besonderes" nimmt deinen Leistungen die Beweiskraft. „Die App ist seit zwei Jahren produktiv, 800 Nutzer" wirkt selbstbewusst, ohne arrogant zu sein – Fakten statt Eigenlob oder Selbstverzwergung.',
            },
            {
              text: 'Ist es nicht – Bescheidenheit kommt in Deutschland immer gut an und hebt dich von Angebern ab.',
              correct: false,
              explanation:
                'Sympathisch vielleicht – aber eingekauft wird Lieferfähigkeit. Wer seine Leistungen unsichtbar macht, zwingt den Prüfer zum Raten, und bezahlt wird am Ende der Kandidat, dessen Können belegt ist.',
            },
            {
              text: 'Weil man stattdessen Superlative verwenden sollte: „herausragend", „exzellent", „einzigartig" bleiben besser hängen.',
              correct: false,
              explanation:
                'Superlative ohne Beleg sind die andere Hälfte desselben Problems – sie klingen nach Übertreibung und fallen bei der ersten Nachfrage in sich zusammen. Hängen bleiben belegte Ergebnisse, nicht Adjektive.',
            },
          ],
        },
        {
          kind: 'scenario',
          id: 'mistakes-content-s1',
          situation:
            'Der Interviewer fragt: „In Ihrem Profil steht ‚sehr gute Kenntnisse in Mendix Native Mobile‘. Erzählen Sie mal: Wie haben Sie Offline-Synchronisation gelöst?" Du merkst: Das Profil hat dein Vermittler aufgehübscht – du hast Native Mobile erst in einem kleinen Nebenprojekt genutzt und Offline-Sync nie selbst gebaut.',
          choices: [
            {
              text: '„Da muss ich das Profil ehrlich geraderücken: Native Mobile habe ich bisher in einem kleineren Projekt eingesetzt, Offline-Sync war dort nicht nötig – ich kenne das Konzept mit Nanoflows und lokaler Datenhaltung, habe es aber nicht produktiv gebaut. Mein Schwerpunkt liegt klar auf Web-Apps; wenn Native im Projekt wichtig ist, arbeite ich mich gezielt ein."',
              quality: 'best',
              feedback:
                'Stark: Du korrigierst die Übertreibung aktiv, bevor sie dich einholt, zeigst ehrliches Konzeptwissen und ordnest deinen echten Schwerpunkt ein. Kurzfristig unangenehm, langfristig der einzige Weg, der dein Vertrauen rettet. (Und: Kläre das danach mit deinem Vermittler.)',
            },
            {
              text: 'Du erklärst Offline-Sync so gut es geht aus der Theorie und hoffst, dass keine Detail-Nachfrage kommt.',
              quality: 'bad',
              feedback:
                'Hochriskant: Die Frage ist eine klassische Tiefenprüfung – der Fragende kennt die Antwort. Spätestens bei der zweiten Nachfrage fliegt der Bluff auf, und dann steht nicht Native Mobile in Frage, sondern dein gesamtes Profil.',
            },
            {
              text: '„Das hat mein Vermittler da reingeschrieben, das Profil habe ich so nie freigegeben."',
              quality: 'ok',
              feedback:
                'Immerhin ehrlich – aber du schiebst die Verantwortung ab und lässt die eigentliche Frage unbeantwortet. Dein Profil ist dein Dokument: Steh dazu, korrigiere es inhaltlich und biete an, was du wirklich kannst.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'mistakes-content-f1',
          task: 'Entschärfe diese typische Monolog-Antwort auf die Frage „Was haben Sie zuletzt gemacht?" – kürze sie auf 3–4 Sätze mit klarer Kernaussage und einem Angebot zur Vertiefung:\n\n„Also, zuletzt war ich bei einem Versicherer, da ging es erst um ein Schadenportal, da habe ich am Anfang viel mit dem Fachbereich gesprochen, dann haben wir das Domain Model gemacht, also eigentlich zweimal, weil die Anforderungen sich geändert haben, dann kamen die Microflows, da gab es auch Diskussionen wegen der Performance, und parallel lief noch ein zweites Thema mit einem Dashboard, da war ich auch involviert, und am Ende haben wir dann noch die SAP-Schnittstelle gebaut, die war eigentlich das Spannendste …"',
          placeholder: 'Deine gekürzte Version …',
          sampleSolution:
            '„Zuletzt habe ich bei einem Versicherer ein Schadenportal mit Mendix gebaut – von der Anforderungsaufnahme mit dem Fachbereich bis zum Go-live. Mein Schwerpunkt waren das Domain Model, die Prozesslogik und eine SAP-Schnittstelle, die technisch der spannendste Teil war. Das Portal ist produktiv und hat die Bearbeitungszeit der Schadenmeldungen etwa halbiert. Zur SAP-Anbindung oder zum Anforderungsprozess erzähle ich gern mehr – was interessiert Sie mehr?"',
          checklist: [
            'Meine Version hat maximal 4 Sätze.',
            'Die Kernaussage (was, für wen, mit welchem Ergebnis) kommt zuerst.',
            'Mein eigener Beitrag ist als „ich" erkennbar.',
            'Ich habe ein konkretes Ergebnis oder einen Nutzen genannt.',
            'Am Ende steht ein Vertiefungsangebot statt weiterer Details.',
          ],
        },
        {
          kind: 'scenario',
          id: 'mistakes-content-s2',
          situation:
            'Pre-Sales-Termin bei einem Interessenten aus dem Großhandel. Du hast gerade die Demo gezeigt, da fragt der IT-Leiter: „Haben Sie so eine ERP-Anbindung schon einmal selbst gebaut, oder kennen Sie das nur aus der Demo?" Dein Vertriebskollege schaut zu dir. Du hast vor einem Jahr in einem fünfköpfigen Team genau so eine Anbindung umgesetzt.',
          choices: [
            {
              text: '„Ja, das haben wir schon öfter gemacht. Unser Team hat bei mehreren Kunden ERP-Systeme angebunden, zuletzt bei einem Lieferantenportal. Das hat gut funktioniert, und die Kunden sind bis heute sehr zufrieden damit."',
              quality: 'ok',
              feedback:
                'Wahr und knapp, aber die Frage war: „Haben Sie das selbst gebaut?" Das Dauer-„wir" lässt genau das offen, und „sehr zufrieden" ist kein Beleg. Der IT-Leiter weiß danach nicht mehr als vorher.',
            },
            {
              text: '„Ja, vor einem Jahr für ein Lieferantenportal. Ich habe dort die Anbindung ans ERP gebaut, sie gleicht seitdem jede Nacht die Bestellungen ab. Soll ich zeigen, wie wir mit Übertragungsfehlern umgegangen sind?"',
              quality: 'best',
              feedback:
                'Kernaussage, dein Anteil mit „ich", ein überprüfbares Ergebnis und ein Angebot zur Vertiefung. Der IT-Leiter bekommt genau die Antwort auf seine Frage und entscheidet selbst, ob er tiefer einsteigen will.',
            },
            {
              text: '„Klar, das ist für uns Tagesgeschäft: REST, OData, SOAP, Microflows, Java Actions, das haben wir alles im Griff. Ich würde sagen, es gibt kaum eine Schnittstelle, die wir nicht schon gebaut hätten."',
              quality: 'bad',
              feedback:
                'Eine Technik-Aufzählung mit Übertreibung am Ende. Sie belegt nichts, und „kaum eine Schnittstelle" lädt zur Tiefenprüfung ein. Der IT-Leiter hat nach deiner eigenen Erfahrung gefragt, und die kommt nicht vor.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'mistakes-content-f2',
          task: 'Nimm ein Gespräch der letzten Wochen oder der kommenden Tage, in dem du über deine eigene Arbeit sprichst: Sprint-Review, Statusbericht, Pre-Sales-Termin, Vorstellungsrunde bei einem neuen Kunden. Schreibe die Frage auf, die dir gestellt wurde oder die du erwartest, und formuliere deine Antwort in vier Schritten: Kernaussage, dein Beitrag, Ergebnis, Angebot zur Vertiefung. Notiere darunter, welcher der sechs Fehler dir in dieser Situation am ehesten unterläuft.',
          placeholder:
            'Situation und Frage: …\nMeine Antwort: …\nMein typischer Fehler in dieser Situation: …',
          sampleSolution:
            'Hier gibt es keine einzig richtige Lösung – entscheidend ist, dass deine Antwort für dein Gegenüber gebaut ist. Ein Beispiel:\n\nSituation und Frage: Kick-off beim neuen Kunden nächste Woche. In der Vorstellungsrunde fragt die Projektleiterin: „Und was ist Ihre Rolle bei uns?"\n\nMeine Antwort: „Ich baue bei Ihnen die Prozesslogik und die Anbindung an Ihr ERP. Zuletzt habe ich das für ein Lieferantenportal gemacht, das seit einem Jahr produktiv läuft. In den ersten zwei Wochen sitze ich vor allem mit Ihren Key-Usern zusammen. Wenn Sie mögen, erzähle ich gleich mehr dazu, wie wir die Workshops aufbauen."\n\nMein typischer Fehler: In Vorstellungsrunden erzähle ich meinen ganzen Werdegang. Diesmal höre ich nach vier Sätzen auf.',
          checklist: [
            'Ich habe eine echte Situation mit einer konkreten Frage gewählt.',
            'Meine Antwort beginnt mit der Kernaussage, nicht mit der Vorgeschichte.',
            'Mein eigener Beitrag ist als „ich" erkennbar und mit einem Ergebnis belegt.',
            'Die Antwort hat höchstens vier Sätze und endet mit einem Angebot zur Vertiefung.',
            'Ich habe benannt, welcher Fehler mir in dieser Situation am ehesten passiert.',
          ],
        },
      ],
    },
    {
      id: 'mistakes-language',
      title: 'Sprachliche Fehler: Weichmacher, Buzzwords & Co.',
      theory: [
        {
          kind: 'text',
          heading: 'Fünf Weichmacher in einem Satz',
          body: 'Qualifizierungsgespräch bei einem Logistikunternehmen. Die Architektin Frau Yilmaz fragt: „Wie gut kennen Sie sich mit Workflows in Mendix aus?" Du antwortest: „Also, ich würde sagen, da kenne ich mich eigentlich relativ gut aus, ich habe da schon so ein bisschen was mit gemacht." Sie nickt, notiert etwas und geht zur nächsten Frage. Zwei Tage später gibt der Vermittler die Rückmeldung des Kunden weiter: „Fachlich schwer einzuschätzen, wirkte unsicher."\n\nDu hast in zwei Projekten Workflows produktiv gebaut. Gesagt hast du das nicht, der Satz hat es verdeckt. Oft entscheidet nicht, was jemand sagt, sondern wie. Zwei Kandidaten mit identischer Erfahrung können völlig unterschiedlich wirken – nur durch Sprache, Stimme und Haltung. Die gute Nachricht: Sprachliche Fehler sind die am schnellsten korrigierbaren, weil sie Gewohnheiten sind, keine Wissenslücken. Diese Lektion zeigt dir die typischen Muster und was du mit Tempo und Pausen erreichst.',
        },
        {
          kind: 'text',
          heading: 'Zwei Fehler, ein Ziel: klar und belegt',
          body: 'Sprachlich kannst du in zwei Richtungen danebenliegen. Die eine ist zu weich: Du weißt etwas sicher und sagst es so, als wüsstest du es nicht. Die andere ist zu aufgeblasen: Du klingst sicher, aber hinter den Worten steht nichts, was einer Nachfrage standhält. Das Ziel liegt dazwischen: Sicheres sicher sagen, Unsicheres präzise einordnen und beides mit einem Fakt belegen.',
        },
        {
          kind: 'matrix',
          title: 'Wie eine Aussage wirkt',
          xAxis: { label: 'Substanz hinter der Aussage', low: 'wenig', high: 'viel' },
          yAxis: { label: 'Formulierung', low: 'vage', high: 'bestimmt' },
          cells: {
            topLeft: {
              label: 'Buzzwords und Bluff',
              text: 'Klingt sicher, fällt bei der ersten Nachfrage.',
            },
            topRight: {
              label: 'Klar und belegt',
              text: 'Aussage plus Fakt: Zeitraum, Zahl, Projekt.',
              highlight: true,
            },
            bottomLeft: { label: 'Gerede', text: 'Weder Inhalt noch Linie.' },
            bottomRight: {
              label: 'Weichmacher',
              text: 'Du kannst es, aber es kommt nicht an.',
            },
          },
          caption:
            'Wer viel kann und vorsichtig formuliert, landet unten rechts. Der Weg nach oben braucht kein neues Wissen, nur andere Sätze.',
        },
        {
          kind: 'text',
          heading: 'Weichmacher: Substanz, die nicht ankommt',
          body: 'Der größte Hebel sind Weichmacher: „eigentlich", „relativ", „ein bisschen", „vielleicht", „ich würde sagen", „ich denke mal". Einzeln harmlos, summieren sie sich zu einem Gesamteindruck von Unsicherheit. Aus „Ich würde sagen, dass ich eigentlich ganz gut mit Mendix umgehen kann" wird nach der Entschlackung: „Ich arbeite seit drei Jahren täglich mit Mendix." Der Inhalt ist derselbe, die Wirkung eine andere.\n\nWichtig ist die Grenze zur ehrlichen Einordnung. „Dazu kenne ich die Grundlagen; produktiv gebaut habe ich es noch nicht" ist kein Weichmacher, sondern eine präzise Auskunft über deinen Stand. Weichmacher machen Sicheres grundlos vage. Eine Einordnung sagt genau, was du kannst und was nicht – das wirkt erfahren, nicht unsicher.',
        },
        {
          kind: 'table',
          headers: ['Schwach (Weichmacher)', 'Stark (klar & belegt)'],
          rows: [
            [
              '„Ich würde sagen, ich kenne mich da eigentlich ganz gut aus."',
              '„Damit arbeite ich seit drei Jahren täglich."',
            ],
            [
              '„Ich hatte da auch so ein bisschen die Projektleitung mit übernommen."',
              '„Ich habe das Teilprojekt mit vier Entwicklern geleitet."',
            ],
            [
              '„Das müsste eigentlich auch mit OData gehen, denke ich."',
              '„Das lässt sich mit OData lösen – geprüft habe ich es im Projekt X."',
            ],
            [
              '„Vielleicht könnte man da eventuell einen Workshop machen."',
              '„Ich würde mit einem halbtägigen Anforderungs-Workshop starten."',
            ],
            [
              '„Da bin ich jetzt nicht so der totale Experte, aber …"',
              '„Dazu kenne ich die Grundlagen; produktiv gebaut habe ich es noch nicht."',
            ],
          ],
        },
        {
          kind: 'example',
          title: 'Frau Yilmaz fragt: „Wie gut kennen Sie sich mit Workflows aus?"',
          bad: '„Also, ich würde sagen, da kenne ich mich eigentlich relativ gut aus, ich habe da schon so ein bisschen was mit gemacht."',
          good: '„Workflows habe ich in zwei Projekten produktiv gebaut, zuletzt eine Rechnungsfreigabe mit vier Stufen. Parallele Freigaben habe ich noch nicht umgesetzt, das Konzept kenne ich."',
          note: 'Die zweite Antwort enthält dieselbe Erfahrung, nur ausgesprochen: zwei Projekte, ein Beispiel, eine klare Grenze. Die ehrliche Einschränkung am Ende macht den ersten Satz glaubwürdiger.',
        },
        {
          kind: 'example',
          title: 'Statusmail an die Projektleitung des Kunden: Der Go-live-Termin wackelt',
          bad: '„Es könnte eventuell sein, dass wir beim Go-live vielleicht ein bisschen in Verzug geraten. Wir schauen aber mal, ob wir da noch etwas machen können."',
          good: '„Der Go-live am 15. ist gefährdet: Die Schnittstellentests dauern drei Tage länger als geplant. Ich schlage den 20. als neuen Termin vor. Bitte geben Sie mir bis Donnerstag Bescheid, ob das für Sie passt."',
          note: 'Schriftlich fallen Weichmacher stärker ins Gewicht, weil der Leser nicht nachfragen kann. Nach der ersten Mail weiß die Projektleitung nicht, ob sie handeln muss. Die zweite nennt Risiko, Grund, Vorschlag und Frist.',
        },
        {
          kind: 'text',
          heading: 'Buzzword-Bingo und Jargon beim falschen Publikum',
          body: 'Das Gegenteil der Weichmacher ist genauso schädlich: aufgeblasene Sprache ohne Substanz. Wer „synergetische End-to-End-Lösungen mit KI-getriebenem Mindset" anbietet, löst bei erfahrenen Prüfern Alarm aus – Buzzwords sind für sie ein Indikator für fehlende Tiefe. Die Regel: Jeder Fachbegriff, den du verwendest, muss einer Nachfrage standhalten („Was heißt das konkret bei Ihnen?").\n\nDie zweite Variante: richtiges Fachvokabular beim falschen Publikum. Wenn die Fachbereichsleiterin fragt, was du tun würdest, und du mit Entity Access, XPath-Constraints und OQL antwortest, verlierst du sie – und beweist gleichzeitig, dass du für Workshops mit Fachanwendern ungeeignet bist. Passe die Flughöhe ans Publikum an: Nutzen für den Fachbereich, Tiefe für die Techniker. Im Zweifel kurz fragen: „Wie technisch darf ich werden?"',
        },
        {
          kind: 'example',
          title: 'Antwort auf „Wie würden Sie unser Projekt angehen?" (Fachbereichsleiterin fragt)',
          bad: '„Ich würde erstmal sagen, wir sollten da eventuell ein bisschen ins Refinement gehen, also quasi das Domain Model aufsetzen, Entity Access sauber durchdeklinieren, und dann halt agil iterieren, Sprint-wise, mit einem MVP-Mindset sozusagen – das ist eigentlich Best Practice."',
          good: '„In den ersten zwei Wochen würde ich vor allem zuhören: ein Workshop mit Ihren Key-Usern, um die drei wichtigsten Prozesse zu verstehen. Daraus baue ich einen klickbaren Prototyp – an dem diskutiert es sich viel konkreter als an Konzeptpapieren. Danach legen wir gemeinsam fest, was in die erste Ausbaustufe kommt. So sehen Sie nach vier Wochen etwas Greifbares statt eines Lastenhefts."',
          note: 'Die erste Antwort mischt Weichmacher, Jargon und Schlagworte; die Fachbereichsleiterin kann sich danach nichts vorstellen. Die zweite beschreibt in Alltagssprache, was in welcher Woche passiert und was sie davon hat. Die technische Tiefe kommt, wenn der Architekt danach fragt.',
        },
        {
          kind: 'text',
          heading: 'Woran du deine Muster erkennst',
          body: 'Die eigenen Sprachgewohnheiten hörst du im Gespräch kaum. Am zuverlässigsten ist eine Aufnahme: Nimm eine Antwort von zwei Minuten mit dem Handy auf und hör sie dir an. Auf diese Zeichen kannst du dabei und im Gespräch achten:',
        },
        {
          kind: 'table',
          headers: ['Gewohnheit', 'Daran erkennst du sie', 'Gegenmittel'],
          rows: [
            [
              'Weichmacher-Ketten',
              'Du sagst „eigentlich" oder „ich würde sagen", obwohl du die Antwort sicher weißt.',
              'Den Satz mit „Ich habe …" oder einem Fakt beginnen.',
            ],
            [
              'Buzzwords',
              'Auf „Was heißt das konkret?" fällt dir kein Beispiel ein.',
              'Den Begriff streichen oder sofort ein Beispiel anhängen.',
            ],
            [
              'Jargon beim falschen Publikum',
              'Dein Gegenüber nickt, fragt aber nichts mehr.',
              'Den Nutzen in Alltagssprache sagen; fragen, wie technisch es werden darf.',
            ],
            [
              'Füllwörter und Endlossätze',
              'Du redest los, bevor du weißt, wo der Satz enden soll.',
              'Zwei Sekunden Pause, dann erst der erste Satz.',
            ],
            [
              'Flache Stimme im Remote-Call',
              'In der Aufnahme klingst du müder, als du dich gefühlt hast.',
              'Eine Stufe lebendiger sprechen, Kernaussagen langsamer und tiefer.',
            ],
          ],
        },
        {
          kind: 'text',
          heading: 'Tempo, Pausen und der Umgang mit Nervosität',
          body: 'Unter Anspannung sprechen viele Menschen schneller und höher – und füllen jede Denkpause mit „ähm" oder Endlossätzen. Dabei ist die Pause dein stärkstes Werkzeug: Wer nach einer Frage zwei Sekunden schweigt und dann strukturiert antwortet, wirkt souveräner als jemand, der sofort losredet. Erlaubt und professionell ist auch: „Gute Frage – lassen Sie mich kurz sortieren."\n\nIm Remote-Gespräch kommen eigene Fehlerquellen dazu: in die Bildschirmmitte statt in die Kamera schauen, monotone Stimme (der Bildschirm „schluckt" Energie – sprich bewusst eine Stufe lebendiger), und Unterbrechungen durch Latenz. Gegenmittel: Kamera auf Augenhöhe, nach Antworten bewusst einen Moment warten, und die wichtigsten Aussagen langsamer und tiefer sprechen als den Rest.',
        },
        {
          kind: 'example',
          title: 'Du brauchst nach einer Frage einen Moment zum Nachdenken',
          bad: '„Ähm, ja, also, das ist … da muss ich jetzt mal überlegen, also grundsätzlich würde ich sagen, dass man da im Prinzip verschiedene Möglichkeiten hat, je nachdem …"',
          good: '„Gute Frage – lassen Sie mich kurz sortieren." (zwei Sekunden Pause) „Ich würde in drei Schritten vorgehen. Erstens …"',
          note: 'Die Pause fühlt sich für dich länger an als für die Zuhörer. Sie hören danach einen geordneten Satz statt lautem Nachdenken.',
        },
        {
          kind: 'text',
          heading: 'Im Gespräch: fünf Handgriffe',
          body: '1. Nach der Frage zwei Sekunden warten, erst dann antworten.\n2. Den ersten Satz mit einem Fakt beginnen: Zeitraum, Zahl oder Projekt.\n3. Sicheres ohne Einschränkung sagen. Unsicheres genau einordnen, statt es abzuschwächen.\n4. Vor dem ersten Fachbegriff prüfen, wer zuhört. Im Zweifel fragen, wie technisch es werden darf.\n5. Wenn du den Faden verlierst: anhalten, es kurz ansagen und mit der Kernaussage neu ansetzen.',
        },
        {
          kind: 'phrases',
          title: 'Sätze zum Mitnehmen',
          items: [
            {
              situation: 'Du brauchst einen Moment zum Nachdenken',
              phrase: 'Gute Frage – lassen Sie mich kurz sortieren.',
            },
            {
              situation: 'Du weißt nicht, wie tief du einsteigen sollst',
              phrase: 'Wie technisch darf ich werden?',
            },
            {
              situation: 'Du kennst ein Thema nur in Grundzügen',
              phrase: 'Dazu kenne ich die Grundlagen; produktiv gebaut habe ich es noch nicht.',
            },
            {
              situation: 'Du willst Erfahrung belegen statt behaupten',
              phrase: 'Damit arbeite ich seit drei Jahren täglich, zuletzt im Projekt …',
            },
            {
              situation: 'Du hast den Faden verloren',
              phrase: 'Ich habe mittendrin angefangen. Lassen Sie mich den Punkt neu aufsetzen.',
            },
            {
              situation: 'Du hast einen Fachbegriff benutzt und siehst fragende Gesichter',
              phrase: 'Anders gesagt: Jeder sieht nur die Daten, die er für seine Arbeit braucht.',
            },
            {
              situation: 'Du musst schriftlich ein Risiko melden',
              phrase:
                'Der Termin am 15. ist gefährdet. Mein Vorschlag ist der 20. – passt das für Sie?',
            },
          ],
        },
        {
          kind: 'keypoints',
          title: 'Das Wichtigste in Kürze',
          points: [
            'Weichmacher streichen: „eigentlich", „relativ", „ich würde sagen" – Fakten und Belege statt Konjunktiv.',
            'Ehrliche Einordnung ist kein Weichmacher: „Grundlagen ja, produktiv noch nicht" ist stark, weil präzise.',
            'Jeder Buzzword-Satz muss die Nachfrage „Was heißt das konkret?" überleben – sonst weg damit.',
            'Flughöhe ans Publikum anpassen: Nutzen für den Fachbereich, Tiefe für Techniker. Im Zweifel fragen.',
            'Pausen statt Füllwörter: zwei Sekunden Denkpause wirken souverän, nicht unsicher.',
            'Remote: in die Kamera schauen, eine Stufe lebendiger sprechen, nach Antworten kurz warten.',
          ],
        },
      ],
      exercises: [
        {
          kind: 'quiz',
          id: 'mistakes-language-q1',
          question:
            'Was ist der Unterschied zwischen einem schädlichen Weichmacher und einer professionellen ehrlichen Einordnung?',
          options: [
            {
              text: 'Weichmacher machen sichere Aussagen grundlos vage („eigentlich ganz gut") – eine ehrliche Einordnung ist dagegen präzise über den tatsächlichen Stand („Grundlagen ja, produktiv noch nicht").',
              correct: true,
              explanation:
                'Richtig. Es geht nicht darum, alles maximal selbstbewusst zu behaupten – sondern darum, Sicheres sicher zu sagen und Unsicheres präzise einzuordnen. Vage ist das Problem, nicht ehrlich.',
            },
            {
              text: 'Es gibt keinen – jede Einschränkung der eigenen Aussage wirkt im Gespräch unsicher und sollte vermieden werden.',
              correct: false,
              explanation:
                'Doch: Wer alles in Superlativen behauptet, wirkt unglaubwürdig und fällt bei der ersten Tiefenprüfung. Präzise Selbsteinschätzung ist ein Seniority-Signal – schwammige Formulierungen sind das Problem.',
            },
            {
              text: 'Weichmacher sind nur in schriftlicher Kommunikation ein Problem, im Gespräch fallen sie nicht auf.',
              correct: false,
              explanation:
                'Gerade im Gespräch summieren sie sich hörbar: Zehn „eigentlich" und „ich würde sagen" in fünf Minuten prägen den Gesamteindruck stärker als jeder Inhalt.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'mistakes-language-q2',
          question:
            'Die Fachbereichsleiterin (nicht technisch) fragt nach deinem Vorgehen. Welche sprachliche Flughöhe ist richtig?',
          options: [
            {
              text: 'Nutzen- und ablauforientiert antworten (Workshop, Prototyp, greifbares Ergebnis) – technische Tiefe nur, wenn sie nachfragt oder die Techniker übernehmen.',
              correct: true,
              explanation:
                'Richtig. Die Flughöhe ans Publikum anzupassen ist selbst eine Kernkompetenz der Rolle – wer die Fachbereichsleiterin mit XPath und Entity Access abhängt, fällt durch die Workshop-Eignung.',
            },
            {
              text: 'Maximal technisch antworten – schließlich soll sie sehen, dass du ein echter Experte bist.',
              correct: false,
              explanation:
                'Fachjargon beim falschen Publikum beweist keine Expertise, sondern fehlendes Adressaten-Gespür. Ihre unausgesprochene Frage ist: „Versteht der mich und meine Leute?"',
            },
            {
              text: 'Bewusst einfach bleiben und alle Fachbegriffe vermeiden – auch wenn später die Techniker nachfragen.',
              correct: false,
              explanation:
                'Fast richtig – aber die Flughöhe muss WECHSELN können: Wenn danach der Architekt fragt, braucht er die technische Tiefe. Die Kunst ist der Wechsel je nach Gegenüber, nicht die Einfachheit an sich.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'mistakes-language-q3',
          question:
            'Welchen Test muss jeder Fachbegriff oder jedes Schlagwort bestehen, das du im Gespräch verwendest?',
          options: [
            {
              text: 'Die Nachfrage „Was heißt das konkret bei Ihnen?" – wer sie nicht beantworten kann, streicht den Begriff besser vorher.',
              correct: true,
              explanation:
                'Richtig. Erfahrene Prüfer stellen genau diese Nachfrage – und Buzzwords ohne Substanz („synergetisch", „End-to-End-Mindset") sind für sie ein Indikator für fehlende Tiefe, kein Kompetenzsignal.',
            },
            {
              text: 'Er muss aktuell und branchenüblich klingen – wer die neuesten Schlagworte kennt, zeigt, dass er am Puls der Zeit ist.',
              correct: false,
              explanation:
                'Genau umgekehrt: Je modischer das Schlagwort, desto wahrscheinlicher die Nachfrage – und desto härter der Absturz, wenn dahinter nichts Konkretes steht. Substanz schlägt Aktualität.',
            },
            {
              text: 'Er muss im eigenen Profil ebenfalls vorkommen, damit kein Widerspruch entsteht.',
              correct: false,
              explanation:
                'Konsistenz mit dem Profil ist ein anderes Thema. Der Buzzword-Test ist inhaltlich: Kannst du den Begriff konkret machen – mit einem Beispiel, einer Zahl, einem Vorgehen?',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'mistakes-language-q4',
          question: 'Was gilt für Stimme und Blick im Remote-Qualifizierungsgespräch?',
          options: [
            {
              text: 'Der Bildschirm schluckt Energie – deshalb bewusst eine Stufe lebendiger sprechen, in die Kamera (nicht auf die Gesichter) schauen und wegen der Latenz nach Antworten kurz warten.',
              correct: true,
              explanation:
                'Richtig. Remote wirken dieselben Worte flacher – die bewusst lebendigere Stimme gleicht das aus. Und Blickkontakt entsteht am Bildschirm nur über die Kameralinse, so kontraintuitiv sich das anfühlt.',
            },
            {
              text: 'Remote gelten exakt dieselben Regeln wie im Raum – wer etwas anpasst, wirkt unnatürlich.',
              correct: false,
              explanation:
                'Das Medium verändert die Wirkung: Energie kommt gedämpfter an, Blick auf die Bildschirmmitte wirkt wie Vorbeischauen, Latenz erzeugt Unterbrechungen. Wer nicht anpasst, wirkt müder und fahriger, als er ist.',
            },
            {
              text: 'Man schaut auf die Gesichter in der Bildschirmmitte – nur so sieht man die Reaktionen und hält echten Blickkontakt.',
              correct: false,
              explanation:
                'Die Reaktionen sehen ja – aber für dein Gegenüber schaust du dabei sichtbar nach unten oder zur Seite. Echter Blickkontakt entsteht remote nur durch den Blick in die Kameralinse, besonders bei deinen Kernaussagen.',
            },
          ],
        },
        {
          kind: 'scenario',
          id: 'mistakes-language-s1',
          situation:
            'Remote-Gespräch. Mitten in deiner Antwort merkst du: Du redest seit einer Minute schneller und schneller, hast dich zweimal verhaspelt und gerade den Faden verloren. Die drei Gesichter im Call schauen neutral.',
          choices: [
            {
              text: 'Kurz innehalten, lächeln, einen Schluck Wasser nehmen: „Ich merke gerade, ich fange mittendrin an – lassen Sie mich den Punkt kurz sortieren." Dann die Kernaussage in einem ruhigen Satz neu aufsetzen.',
              quality: 'best',
              feedback:
                'Sehr gut: Du unterbrichst die Eskalationsspirale aktiv, statt weiterzurasen. Ein offen eingestandener Neustart wirkt menschlich und souverän – und die bewusste Pause senkt Tempo und Stimme automatisch.',
            },
            {
              text: 'Einfach weiterreden und hoffen, dass der rote Faden von selbst zurückkommt – bloß keine Schwäche zeigen.',
              quality: 'bad',
              feedback:
                'Die Spirale dreht sich weiter: schneller, fahriger, mehr Füllwörter. Die Zuhörer haben den Faden längst verloren und erinnern am Ende nur den Eindruck „wirkte nervös und unstrukturiert".',
            },
            {
              text: '„Entschuldigung, ich bin heute etwas nervös, das ist ein wichtiges Gespräch für mich …" – und dann weiterreden.',
              quality: 'ok',
              feedback:
                'Ehrlichkeit ist sympathisch, aber du lenkst den Fokus auf deine Nervosität statt auf den Inhalt – und lieferst die Kernaussage immer noch nicht. Besser: kurz neu sortieren und inhaltlich stark zurückkommen, ohne Meta-Kommentar über dein Befinden.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'mistakes-language-f1',
          task: 'Entschlacke diese Aussage: Streiche alle Weichmacher und Buzzwords und formuliere sie stark und belegt neu.\n\n„Also ich würde mal sagen, ich bin eigentlich relativ fit in Mendix, habe da auch schon so einige Projekte gemacht, und mit meinem agilen Mindset und KI-Tools bin ich da eigentlich auch immer ganz gut unterwegs gewesen, denke ich."',
          placeholder: 'Deine starke Version …',
          sampleSolution:
            '„Ich entwickle seit drei Jahren mit Mendix und habe vier Anwendungen produktiv gebracht, zuletzt ein Lieferantenportal mit 800 Nutzern. Dabei nutze ich Claude als KI-Werkzeug für Code-Reviews und Dokumentation – das macht mich messbar schneller, und jedes Ergebnis prüfe ich selbst."\n\n(Gestrichen: „ich würde mal sagen", „eigentlich", „relativ", „so einige", „denke ich", „agiles Mindset". Ersetzt durch: Zahlen, Projekte, konkrete Tools und Effekte.)',
          checklist: [
            'Ich habe alle Weichmacher gestrichen (eigentlich, relativ, ich würde sagen, denke ich …).',
            'Ich habe Buzzwords ohne Substanz („agiles Mindset") durch Konkretes ersetzt.',
            'Meine Version enthält mindestens eine Zahl oder ein überprüfbares Faktum.',
            'Die Aussage bleibt ehrlich – nichts ist übertrieben, nur präzisiert.',
          ],
        },
        {
          kind: 'scenario',
          id: 'mistakes-language-s2',
          situation:
            'Sprint-Review mit dem Kunden. Die Key-Userin aus dem Einkauf fragt: „Ist das Problem mit den langen Ladezeiten in der Bestellübersicht jetzt gelöst?" Du kennst die Ursache und hast die Korrektur gebaut. Im Test läuft sie gut; der Lasttest mit der vollen Datenmenge steht erst am Donnerstag an.',
          choices: [
            {
              text: '„Das müsste eigentlich jetzt besser sein, denke ich. Wir haben da ein bisschen was an der Abfrage gemacht, und im Test sah das bisher relativ gut aus. Ich würde sagen, das sollte passen."',
              quality: 'ok',
              feedback:
                'Ehrlich, aber verschenkt: Was du sicher weißt (Ursache gefunden, Korrektur gebaut) klingt genauso wacklig wie das, was noch offen ist. Die Key-Userin kann nicht erkennen, worauf sie sich verlassen kann.',
            },
            {
              text: '„Ja, das ist gelöst. Wir haben den XPath-Constraint umgebaut, einen Index auf die Entität gelegt und das Retrieve optimiert. Damit ist das Thema erledigt, Sie können den Go-live so einplanen."',
              quality: 'bad',
              feedback:
                'Zwei Fehler auf einmal: Fachjargon, mit dem eine Einkäuferin nichts anfangen kann, und eine Zusage, die du vor dem Lasttest nicht geben kannst. Fällt der Test am Donnerstag durch, steht deine Glaubwürdigkeit für den ganzen Sprint in Frage.',
            },
            {
              text: '„Die Ursache ist gefunden und behoben, im Test lädt die Übersicht jetzt in zwei Sekunden. Offen ist der Test mit der vollen Datenmenge am Donnerstag. Danach sage ich Ihnen verbindlich Bescheid."',
              quality: 'best',
              feedback:
                'Sicheres sagst du sicher, Offenes ordnest du präzise ein, und alles in der Sprache der Key-Userin. Die Einschränkung ist kein Weichmacher, sondern eine genaue Auskunft: was fehlt und bis wann.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'mistakes-language-f2',
          task: 'Nimm eine Nachricht, die du in den letzten Tagen geschrieben hast (Statusmail, Chat an die Projektleitung, Angebotstext), oder einen Satz, den du in einem Termin der kommenden Tage sagen wirst. Schreibe die Originalfassung auf, markiere Weichmacher und Buzzwords und formuliere neu: sicher, wo du sicher bist, und präzise eingeordnet, wo du es nicht bist. Notiere dazu, für wen der Satz bestimmt ist und welche Flughöhe passt.',
          placeholder: 'Original: …\nMarkiert: …\nNeu: …\nAdressat und Flughöhe: …',
          sampleSolution:
            'Hier gibt es keine einzig richtige Lösung – es kommt darauf an, dass deine neue Fassung klarer ist und trotzdem stimmt. Ein Beispiel:\n\nOriginal (Chat an die Projektleiterin, gestern): „Ich denke, wir könnten eventuell bis Freitag relativ weit sein mit dem Export, wenn nichts dazwischenkommt."\n\nMarkiert: „ich denke", „eventuell", „relativ weit", „wenn nichts dazwischenkommt".\n\nNeu: „Der Export ist bis Freitag fertig gebaut. Offen ist der Test mit echten Daten; dafür brauche ich bis Mittwoch den Testzugang. Ohne Zugang wird es Dienstag nächster Woche."\n\nAdressat und Flughöhe: Die Projektleiterin ist nicht technisch. Sie braucht Termin, Bedingung und Folge, keine Details zum Export.',
          checklist: [
            'Ich habe einen echten eigenen Satz oder eine echte Nachricht verwendet.',
            'Alle Weichmacher und Buzzwords sind markiert und in der neuen Fassung gestrichen.',
            'Sicheres steht ohne Einschränkung da; Unsicheres ist präzise eingeordnet (was fehlt, bis wann).',
            'Die neue Fassung enthält mindestens ein überprüfbares Faktum (Zahl, Termin, Projekt).',
            'Die Flughöhe passt zu der Person, die es liest oder hört.',
          ],
        },
      ],
    },
    {
      id: 'mistakes-behavior',
      title: 'Verhaltens-No-Gos: vor, während und nach dem Gespräch',
      theory: [
        {
          kind: 'text',
          heading: 'Dreißig Sekunden am Handy',
          body: 'Angebotspräsentation bei einem Energieversorger. Dein Kollege Jonas stellt die Architektur vor, du sitzt daneben und bist erst in zehn Minuten dran. Dein Handy liegt auf dem Tisch und vibriert: eine Frage aus dem anderen Projekt. Du tippst eine kurze Antwort, dreißig Sekunden. Zwei Tage später erzählt eure Vertriebsleiterin, der Einkäufer habe nachgefragt, ob euer Team das Projekt überhaupt wolle.\n\nDreißig Sekunden haben mehr Eindruck hinterlassen als dreißig Folien. Inhalt und Sprache können perfekt sitzen – und trotzdem kippt ein Gespräch am Verhalten. Im Qualifizierungsgespräch wiegt das noch schwerer, weil dein Gegenüber dich nur aus dieser einen Stunde kennt. Diese Lektion geht die No-Gos vor, während und nach dem Gespräch durch und zeigt, was du tust, wenn doch etwas schiefgeht.',
        },
        {
          kind: 'text',
          heading: 'Warum ein kleiner Fehler alles einfärbt',
          body: 'Verhaltensfehler werden nicht als Ausrutscher gelesen, sondern als Charakter-Signal. Wer zu spät kommt, gilt als unzuverlässig. Wer das Handy checkt, als respektlos. Diese Urteile fallen in Sekunden, färben alles Folgende ein und lassen sich im Gespräch kaum noch korrigieren. Die Psychologie nennt das Halo-Effekt (der Begriff geht auf Edward Thorndike zurück): Ein einzelner auffälliger Eindruck überstrahlt die Beurteilung aller anderen Eigenschaften.',
        },
        {
          kind: 'circles',
          title: 'Halo-Effekt: wie ein Moment das ganze Gespräch einfärbt',
          rings: [
            {
              label: 'Ein sichtbarer Moment',
              items: ['zu spät ohne Nachricht', 'Blick aufs Handy'],
            },
            {
              label: 'Das schnelle Urteil',
              items: ['unzuverlässig', 'respektlos'],
            },
            {
              label: 'Was es einfärbt',
              items: [
                'alle weiteren Antworten',
                'dein Interesse am Projekt',
                'deine Eignung für Kundentermine',
              ],
            },
          ],
          caption:
            'Lies von innen nach außen: Der eine Moment sitzt in der Mitte, das Urteil legt sich über alles, was du sonst zeigst.',
        },
        {
          kind: 'text',
          body: 'Die gute Nachricht: Verhaltens-No-Gos sind die am leichtesten vermeidbaren Fehler überhaupt. Sie kosten keine Vorbereitung im eigentlichen Sinn – nur eine Checkliste und etwas Disziplin. Am einfachsten denkst du in drei Phasen.',
        },
        {
          kind: 'flow',
          title: 'Drei Phasen, in denen dein Verhalten zählt',
          steps: [
            { label: 'Vorher', text: 'Puffer, Recherche, Technik-Test, Profil parat.' },
            { label: 'Im Gespräch', text: 'Handy weg, ausreden lassen, alle ansprechen.' },
            { label: 'Danach', text: 'Einmal nachfassen, Absagen professionell nehmen.' },
          ],
          caption: 'Das Gespräch beginnt vor der Begrüßung und endet nicht mit dem Händedruck.',
        },
        {
          kind: 'table',
          headers: ['No-Go VOR dem Gespräch', 'Wirkung', 'Stattdessen'],
          rows: [
            [
              'Zu spät – ohne Nachricht',
              'Unzuverlässig. Für einen Externen, der Tagessätze abrechnet, das K.-o.-Signal schlechthin',
              '15 Minuten Puffer einplanen; wenn es doch eng wird: sofort anrufen, nicht erst mailen',
            ],
            [
              'Kunde nicht recherchiert',
              '„Der nimmt jedes Projekt" – Massenabfertigung statt Interesse',
              '15 Minuten reichen: Website, aktuelle News, LinkedIn der Gesprächspartner – zwei, drei Bezüge vorbereiten',
            ],
            [
              'Remote: Technik ungetestet',
              'Die ersten fünf Minuten gehen an „Hören Sie mich?" verloren – unprofessionell für einen IT-Berater',
              'Setup am Vortag testen, Kamera auf Augenhöhe, Headset, ruhiger Hintergrund, Telefonnummer als Plan B',
            ],
            [
              'Eigenes Profil nicht parat',
              'Wer beim eigenen CV blättern oder raten muss, wirkt unvorbereitet',
              'Profil ausgedruckt oder geöffnet, Notizblock und vorbereitete Rückfragen daneben',
            ],
          ],
        },
        {
          kind: 'example',
          title: 'Du stehst im Stau und schaffst den Termin um 10 Uhr nicht',
          bad: '(E-Mail um 10:02 Uhr) „Sorry, Verkehr. Bin gleich da."',
          good: '(Anruf um 9:40 Uhr) „Guten Morgen Frau Petersen, ich stehe im Stau und bin voraussichtlich um 10:15 Uhr bei Ihnen. Passt das noch, oder sollen wir remote starten und ich komme dazu?"',
          note: 'Die Verspätung ist dieselbe. Der Anruf vor dem Termin gibt Frau Petersen eine genaue Uhrzeit und eine Wahl. Die Mail danach lässt drei Leute im Besprechungsraum raten.',
        },
        {
          kind: 'table',
          headers: ['No-Go IM Gespräch', 'Wirkung', 'Stattdessen'],
          rows: [
            [
              'Handy auf dem Tisch / es klingelt',
              'Respektlosigkeit – und ein Vorgeschmack auf dein Verhalten in Kundenterminen',
              'Stumm und weg damit, schon vor dem Betreten des Raums',
            ],
            [
              'Gesprächspartner unterbrechen',
              '„Der hört im Projekt auch nicht zu" – fatal für eine Beraterrolle',
              'Ausreden lassen, kurze Pause, dann antworten – die Pause wirkt souverän, nicht langsam',
            ],
            [
              'Nur die ranghöchste Person adressieren',
              'HR und Einkauf merken es sofort – und jeder am Tisch hat ein Veto',
              'Blickkontakt und Antworten an alle verteilen, auch an die stillen Teilnehmer',
            ],
            [
              'Lästern über Ex-Kunden, Wettbewerber oder den Vermittler',
              '„So redet er später über uns" – zerstört Vertrauen irreversibel',
              'Neutral und faktisch bleiben, Learnings statt Schuldige',
            ],
            [
              'Ungefragt kumpelhaft werden (Duzen, Witzeleien)',
              'Distanzlos – gerade bei konservativen Kunden ein Ausschlusskriterium',
              'Den Ton des Gegenübers spiegeln; im Zweifel eine Stufe förmlicher als nötig',
            ],
            [
              'Remote: Kamera aus, Blick aufs zweite Fenster, Tippen nebenbei',
              'Sichtbares Desinteresse – Multitasking fällt am Bildschirm fast immer auf',
              'Kamera an, Benachrichtigungen aus, alle anderen Fenster geschlossen',
            ],
          ],
        },
        {
          kind: 'example',
          title:
            'Der Projektleiter startet das Gespräch zehn Minuten zu spät und entschuldigt sich',
          bad: '„Ja, ich habe es gemerkt. Ich sage es nur ungern, aber ich habe heute noch weitere Termine – können wir das jetzt bitte zügig durchziehen? Bei mir zahlt ja niemand die Wartezeit."',
          good: '„Kein Problem – ich habe die Zeit genutzt und mir Ihre Pressemitteilung zum neuen Kundenportal noch einmal angesehen. Da hätte ich später ohnehin eine Frage zu. Sollen wir direkt einsteigen?"',
          note: 'Die erste Antwort macht aus der Entschuldigung einen Vorwurf und stellt die eigene Zeit über das Gespräch. Die zweite nimmt die Entschuldigung an, zeigt nebenbei Vorbereitung und gibt dem Projektleiter die Gesprächsführung zurück.',
        },
        {
          kind: 'text',
          heading: 'Woran du es bei dir selbst merkst',
          body: 'Verhaltens-No-Gos passieren selten mit Absicht. Meist geht ihnen ein Gedanke voraus, der vernünftig klingt:\n\n„Die fünf Minuten merkt keiner." Du hast ohne Puffer geplant.\n„Ich schaue nur kurz, ob es dringend ist." Das Handy liegt in Reichweite.\n„Ich weiß schon, worauf die Frage hinausläuft." Du antwortest, bevor dein Gegenüber fertig ist.\n„Die Projektleiterin entscheidet sowieso." Du schaust nur noch eine Person an.\n„Die Stimmung ist doch locker." Du wirst vertraulicher, als dein Gegenüber es ist.\n\nWenn du einen dieser Sätze bei dir hörst, ist das der Moment für das Gegenmittel aus der Tabelle.',
        },
        {
          kind: 'text',
          heading: 'Körpersprache: die stillen No-Gos',
          body: 'Auch ohne Worte sendest du pausenlos: Dauerhaft verschränkte Arme werden leicht als Abwehr gelesen, fehlender Blickkontakt als Unsicherheit oder Desinteresse, Lümmeln im Stuhl als mangelnder Respekt, hektisches Klicken mit dem Kugelschreiber als Nervosität. Der Blick auf die Uhr ist der Klassiker: Er sagt „ich will hier weg" – egal, wie interessiert deine Worte klingen.\n\nDas Gegenprogramm ist einfach: aufrecht und dem Gegenüber zugewandt sitzen, Hände sichtbar und ruhig, Blickkontakt beim Zuhören und beim Sprechen, bewusst ruhig atmen. Nervosität selbst ist übrigens kein No-Go – jeder Prüfer kennt sie. Entscheidend ist, dass du handlungsfähig bleibst: lieber eine kurze Pause und ein Schluck Wasser als überspieltes Dauerreden.',
        },
        {
          kind: 'text',
          heading: 'Nach dem Gespräch: das vergessene Drittel',
          body: 'Das Gespräch endet nicht mit dem Händedruck. Zwei Fehler sind typisch: gar nicht nachfassen (wirkt desinteressiert, gerade wenn der Kunde zwischen zwei Kandidaten schwankt) – oder täglich nachbohren (wirkt verzweifelt). Professionell ist eine kurze Dank-Nachricht am selben oder nächsten Tag über den vereinbarten Kanal, mit einem inhaltlichen Bezug zum Gespräch, und danach Geduld bis zum genannten Entscheidungstermin.\n\nUnd wenn es eine Absage gibt: niemals beleidigt reagieren. Bedanke dich, frag nach dem ausschlaggebenden Punkt (ehrliches Feedback ist Gold) und halte die Tür offen. Der IT-Markt ist klein, Projektleiter wechseln die Firma – wer bei einer Absage professionell bleibt, hat gute Chancen auf einen zweiten Anruf.',
        },
        {
          kind: 'spectrum',
          title: 'Nachfassen nach dem Gespräch: wie oft ist richtig?',
          lowPole: 'gar nicht melden',
          highPole: 'täglich nachbohren',
          zones: [
            {
              label: 'Kein Nachfassen',
              text: 'Wirkt desinteressiert, gerade wenn der Kunde zwischen zwei Kandidaten schwankt.',
            },
            {
              label: 'Einmal, mit Bezug',
              text: 'Kurzer Dank am selben oder nächsten Tag, dann Geduld bis zum genannten Termin.',
              highlight: true,
            },
            {
              label: 'Ständiges Nachfragen',
              text: 'Wirkt verzweifelt und baut Druck auf.',
            },
          ],
          caption:
            'Eine Nachricht mit einem inhaltlichen Bezug zum Gespräch reicht. Danach gilt der Termin, den der Kunde genannt hat.',
        },
        {
          kind: 'example',
          title: 'Nachricht am Tag nach dem Gespräch',
          bad: '„Guten Tag Herr Dr. Albers, gibt es schon eine Entscheidung? Ich habe noch andere Anfragen und müsste das bald wissen."',
          good: '„Guten Tag Herr Dr. Albers, vielen Dank für das offene Gespräch gestern. Ihr Punkt zur Einarbeitung der Key-User ist mir nachgegangen: Ich würde dafür in den ersten zwei Wochen feste Sprechstunden anbieten. Ich freue mich auf Ihre Rückmeldung bis zum 20., wie besprochen."',
          note: 'Die erste Nachricht baut Druck auf und handelt nur von dir. Die zweite bedankt sich, denkt einen Punkt des Kunden weiter und hält sich an den Termin, den er selbst genannt hat.',
        },
        {
          kind: 'example',
          title: 'Der Vermittler ruft an: Der Kunde hat sich für jemand anderen entschieden',
          bad: '„Na gut, dann eben nicht. Ehrlich gesagt hatte ich bei denen sowieso kein gutes Gefühl."',
          good: '„Schade, aber danke für die schnelle Rückmeldung. Wissen Sie, was den Ausschlag gegeben hat? Das hilft mir für die nächsten Gespräche. Und richten Sie gern aus: Wenn sich dort wieder etwas ergibt, bin ich ansprechbar."',
          note: 'Der Vermittler entscheidet mit, wen er beim nächsten Projekt vorschlägt. Die zweite Antwort bringt dir verwertbares Feedback und lässt die Tür beim Kunden und beim Vermittler offen.',
        },
        {
          kind: 'text',
          heading: 'Wenn im Gespräch doch etwas schiefgeht',
          body: '1. Kurz benennen, nicht lange erklären: „Entschuldigung, das hätte aus sein sollen."\n2. Die Störung sofort abstellen: Handy aus und weg, Fenster zu.\n3. Zurück zum Inhalt, ohne das Thema noch einmal aufzumachen.\n4. Wenn dein Gegenüber stört (unterbricht, aufs Handy schaut): nicht spiegeln, nicht kommentieren, ruhig weitermachen.\n5. Remote bei Technikausfall: nicht minutenlang probieren, sondern Plan B nutzen und anrufen.',
        },
        {
          kind: 'phrases',
          title: 'Sätze zum Mitnehmen',
          items: [
            {
              situation: 'Du wirst dich verspäten',
              phrase:
                'Ich stehe im Stau und bin um 10:15 Uhr bei Ihnen. Passt das noch, oder sollen wir remote starten?',
            },
            {
              situation: 'Dein Gegenüber kommt zu spät und entschuldigt sich',
              phrase: 'Kein Problem. Sollen wir direkt einsteigen?',
            },
            {
              situation: 'Dein Handy meldet sich mitten im Gespräch',
              phrase: 'Entschuldigung, das hätte aus sein sollen. Jetzt ist es aus.',
            },
            {
              situation: 'Du bist jemandem ins Wort gefallen',
              phrase: 'Entschuldigung, ich habe Sie unterbrochen. Sie waren noch nicht fertig.',
            },
            {
              situation: 'Im Remote-Gespräch fällt dein Ton aus',
              phrase:
                'Mein Ton hakt. Ich rufe Sie in einer Minute unter der Nummer aus der Einladung an.',
            },
            {
              situation: 'Du fasst nach dem Gespräch nach',
              phrase:
                'Vielen Dank für das Gespräch gestern. Ihr Punkt zur Einarbeitung ist mir nachgegangen: …',
            },
            {
              situation: 'Du bekommst eine Absage',
              phrase: 'Danke für die offene Rückmeldung. Was hat den Ausschlag gegeben?',
            },
          ],
        },
        {
          kind: 'keypoints',
          title: 'Das Wichtigste in Kürze',
          points: [
            'Verhaltensfehler werden als Charakter-Signal gelesen und färben das ganze Gespräch (Halo-Effekt).',
            'Vorher: Puffer einplanen, Kunden recherchieren, Remote-Technik testen, eigenes Profil parat haben.',
            'Währenddessen: Handy weg, ausreden lassen, alle am Tisch adressieren, nie lästern, Ton des Gegenübers spiegeln.',
            'Körpersprache: zugewandt, Hände ruhig, Blickkontakt – und nie auf die Uhr schauen.',
            'Nachher: einmal professionell nachfassen, bei Absagen Feedback erfragen und die Tür offen halten.',
            'Wenn doch etwas passiert: kurz benennen, abstellen, zurück zum Inhalt.',
          ],
        },
      ],
      exercises: [
        {
          kind: 'quiz',
          id: 'mistakes-behavior-q1',
          question: 'Warum sind Verhaltensfehler im Gespräch überproportional schädlich?',
          options: [
            {
              text: 'Sie werden als stabile Charakter-Signale gelesen („unzuverlässig", „respektlos") und färben über den Halo-Effekt die Bewertung aller weiteren Aussagen ein.',
              correct: true,
              explanation:
                'Richtig. Ein inhaltlicher Fehler lässt sich korrigieren („da habe ich mich eben unklar ausgedrückt") – ein Verhaltensurteil wie „unzuverlässig" revidiert im Gespräch fast niemand mehr.',
            },
            {
              text: 'Weil sie in Protokollen festgehalten werden und bei späteren Ausschreibungen automatisch wieder auftauchen.',
              correct: false,
              explanation:
                'Formale Protokolle sind nicht der Mechanismus. Der Schaden entsteht psychologisch und sofort: Der erste Eindruck wirkt als Filter für alles, was danach kommt.',
            },
            {
              text: 'Sind sie gar nicht – am Ende zählt ausschließlich die fachliche Qualifikation, Verhalten ist Geschmackssache.',
              correct: false,
              explanation:
                'Gerade bei Consultant-Rollen mit Kundenkontakt ist das Verhalten Teil der fachlichen Prüfung: Wer sich im Quali-Gespräch nicht benehmen kann, wird nicht vor Stakeholder gestellt.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'mistakes-behavior-q2',
          question: 'Welche Kombination beschreibt die größten No-Gos in einem Remote-Gespräch?',
          options: [
            {
              text: 'Ungetestete Technik, Kamera aus und sichtbares Nebenbei-Arbeiten (Blick aufs zweite Fenster, Tippen).',
              correct: true,
              explanation:
                'Richtig. Alle drei senden dasselbe Signal: mangelnde Professionalität und Desinteresse. Für einen IT-Consultant wiegt die ungetestete Technik doppelt – sie ist dein Handwerkszeug.',
            },
            {
              text: 'Ein Headset tragen und einen neutralen Hintergrund verwenden – das wirkt distanziert und überinszeniert.',
              correct: false,
              explanation:
                'Im Gegenteil: Headset (klarer Ton) und ruhiger Hintergrund sind Standards professioneller Remote-Kommunikation und werden positiv wahrgenommen.',
            },
            {
              text: 'Fünf Minuten vor dem Termin in den Call einwählen – das wirkt übereifrig.',
              correct: false,
              explanation:
                'Früh im (Warte-)Raum zu sein ist nie ein Fehler – es gibt dir Puffer für Technikprobleme und signalisiert Verlässlichkeit.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'mistakes-behavior-q3',
          question: 'Wie fasst du nach einem Qualifizierungsgespräch professionell nach?',
          options: [
            {
              text: 'Eine kurze Dank-Nachricht am selben oder nächsten Tag mit einem inhaltlichen Bezug zum Gespräch – danach Geduld bis zum genannten Entscheidungstermin.',
              correct: true,
              explanation:
                'Richtig. Der inhaltliche Bezug („Ihr Punkt zur Teameinarbeitung ist mir nachgegangen …") zeigt echtes Interesse statt Floskel – und die Geduld danach unterscheidet Souveränität von Verzweiflung.',
            },
            {
              text: 'Gar nicht nachfassen – wer nachfragt, wirkt bedürftig. Der Kunde meldet sich schon, wenn er will.',
              correct: false,
              explanation:
                'Schwankt der Kunde zwischen zwei Kandidaten, kann fehlendes Nachfassen als Desinteresse gelesen werden – und das Zünglein an der Waage sein. Einmal kurz und professionell ist kein Betteln.',
            },
            {
              text: 'Alle ein, zwei Tage freundlich an die Entscheidung erinnern, damit du im Gedächtnis bleibst.',
              correct: false,
              explanation:
                'Tägliches Nachbohren wirkt verzweifelt und nervt genau die Person, die über dich entscheidet. Im Gedächtnis bleibst du durch das Gespräch und EINE gute Nachricht – nicht durch Frequenz.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'mistakes-behavior-q4',
          question:
            'Im Gespräch sitzen Projektleiterin, HR-Referentin und Einkäufer. Die Projektleiterin stellt fast alle Fragen. An wen richtest du deine Antworten?',
          options: [
            {
              text: 'An alle: Die Antwort beginnt beim Fragesteller, aber Blickkontakt und Erklärungen verteilen sich auf den ganzen Tisch – auch auf die Stillen, denn jeder dort hat ein Veto.',
              correct: true,
              explanation:
                'Richtig. HR und Einkauf merken sofort, wenn sie wie Luft behandelt werden – und ihr Eindruck fließt in die Entscheidung ein. Wer nur die ranghöchste oder aktivste Person adressiert, verliert die anderen als Fürsprecher.',
            },
            {
              text: 'Konsequent an die Projektleiterin – sie stellt die Fragen und trifft fachlich die Entscheidung, alles andere verwässert den Fokus.',
              correct: false,
              explanation:
                'Fachlich entscheidet sie vielleicht – aber HR prüft den Umgang und der Einkauf die Konditionen, und beide können dich blockieren. Das Ausblenden der anderen ist zudem genau das Verhalten, das man einem Berater im Stakeholder-Termin nicht durchgehen ließe.',
            },
            {
              text: 'An die Person mit dem freundlichsten Gesichtsausdruck – positive Resonanz gibt Sicherheit.',
              correct: false,
              explanation:
                'Verständlicher Reflex, aber damit tappst du in die Lieblingsgesichter-Falle: Die kritischeren Teilnehmer fühlen sich übergangen – und gerade sie musst du erreichen.',
            },
          ],
        },
        {
          kind: 'scenario',
          id: 'mistakes-behavior-s1',
          situation:
            'Mitten in deiner Antwort schaut der Einkäufer demonstrativ aufs Handy, und die Projektleiterin unterbricht dich mit einer ganz anderen Frage: „Sagen Sie – wie halten Sie es eigentlich mit Dokumentation?"',
          choices: [
            {
              text: 'Du nimmst die Unterbrechung sportlich, beantwortest die Dokumentationsfrage kurz und präzise – und bietest am Ende an: „Zu der Architektur-Frage von eben ergänze ich gern noch den letzten Punkt, falls das für Sie relevant ist."',
              quality: 'best',
              feedback:
                'Sehr gut: Du spiegelst nicht die Unhöflichkeit, sondern bleibst flexibel und souverän – und holst dir den offenen Punkt elegant zurück, ohne zu belehren. Genau diese Gelassenheit prüfen manche Interviewer mit solchen Situationen sogar bewusst.',
            },
            {
              text: 'Du sagst freundlich, aber bestimmt: „Einen Moment bitte, ich würde gern erst meinen Gedanken zu Ende führen" – und setzt deine ursprüngliche Antwort fort.',
              quality: 'ok',
              feedback:
                'In einem Workshop unter Kollegen wäre das legitim. Im Quali-Gespräch ist die Rollenverteilung aber asymmetrisch: Der Kunde steuert das Gespräch. Wer auf seinem Redefluss besteht, wirkt schnell unflexibel – besser kurz wechseln und den Punkt später anbieten.',
            },
            {
              text: 'Du redest einfach lauter weiter, bis dein Punkt fertig ist – wer sich unterbrechen lässt, zeigt Schwäche. Den Einkäufer mit dem Handy ignorierst du demonstrativ mit einem langen Blick.',
              quality: 'bad',
              feedback:
                'Doppelter Schaden: Gegen eine Unterbrechung anzureden wirkt rechthaberisch, und der strafende Blick macht aus einer kleinen Unhöflichkeit des Gegenübers DEIN Verhaltensproblem. Merke: Du gewinnst das Gespräch nicht gegen den Kunden.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'mistakes-behavior-f1',
          task: 'Erstelle deine persönliche Vor-dem-Gespräch-Checkliste mit mindestens fünf Punkten, die du ab jetzt vor jedem (Remote-)Qualifizierungsgespräch abhakst – von Recherche über Technik bis Handy.',
          placeholder: '1. …\n2. …\n3. …\n4. …\n5. …',
          sampleSolution:
            '1. Kunde recherchiert: Website, News, LinkedIn der Gesprächspartner – zwei, drei Bezüge notiert.\n2. Eigenes Profil durchgegangen, zu jeder Zeile eine mögliche Frage überlegt.\n3. Drei STAR-Projektgeschichten und drei Rückfragen parat.\n4. Remote-Setup am Vortag getestet: Kamera auf Augenhöhe, Headset, Hintergrund, Licht – Telefonnummer als Plan B notiert.\n5. 15 Minuten Puffer eingeplant; Einwahl fünf Minuten vor Beginn.\n6. Handy stumm und außer Reichweite, Benachrichtigungen am Rechner aus, alle anderen Fenster zu.',
          checklist: [
            'Meine Liste enthält mindestens fünf konkrete, abhakbare Punkte.',
            'Recherche zum Kunden und zu den Gesprächspartnern ist enthalten.',
            'Technik-Check (bei Remote) inklusive Plan B ist enthalten.',
            'Handy/Benachrichtigungen sind als eigener Punkt enthalten.',
            'Pufferzeit vor dem Termin ist eingeplant.',
          ],
        },
        {
          kind: 'scenario',
          id: 'mistakes-behavior-s2',
          situation:
            'Remote-Anforderungs-Workshop mit sechs Key-Usern, du moderierst. Während eine Key-Userin ihren Freigabeprozess erklärt, erscheint am Bildschirmrand eine Chat-Nachricht deines Kollegen aus dem anderen Projekt: „Hast du kurz? Frage zum Deployment heute Abend." Dringend ist es nicht, aber er wartet auf dich.',
          choices: [
            {
              text: 'Du sagst: „Einen Moment bitte, ich muss kurz eine Nachricht beantworten", tippst zwei Sätze und bittest die Key-Userin dann, weiterzumachen.',
              quality: 'ok',
              feedback:
                'Offen ist besser als heimlich. Trotzdem unterbrichst du sechs Leute für etwas, das zehn Minuten warten kann, und die Key-Userin erfährt nebenbei, dass ihr Prozess gerade nicht das Wichtigste ist.',
            },
            {
              text: 'Du tippst die Antwort nebenbei, während die Key-Userin spricht, und nickst dabei in die Kamera, damit es niemandem auffällt.',
              quality: 'bad',
              feedback:
                'Tippen und der Blick zur Seite fallen am Bildschirm auf, auch wenn du nickst. Dazu verpasst du als Moderator genau den Teil, den du gleich zusammenfassen sollst. Hängen bleibt: Der Berater hört uns nicht zu.',
            },
            {
              text: 'Du lässt die Nachricht liegen, stellst den Chat stumm und antwortest deinem Kollegen in der Pause in zehn Minuten.',
              quality: 'best',
              feedback:
                'Der Workshop hat deine ganze Aufmerksamkeit, und dein Kollege bekommt zehn Minuten später eine bessere Antwort. Für das nächste Mal: Benachrichtigungen schon vor dem Termin ausschalten, dann stellt sich die Frage gar nicht.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'mistakes-behavior-f2',
          task: 'Denk an einen Termin der letzten Wochen (Workshop, Jour fixe, Demo, Kundengespräch), in dem dein Verhalten nicht zu dem gepasst hat, was du zeigen wolltest – oder an einen Termin der kommenden Tage, bei dem du dieses Risiko siehst. Beschreibe: Was ist passiert oder könnte passieren? Welcher Gedanke ging voraus? Wie kam es vermutlich an? Was machst du beim nächsten Mal konkret anders – vorher, währenddessen, danach?',
          placeholder:
            'Situation: …\nGedanke davor: …\nWirkung: …\nBeim nächsten Mal (vorher / währenddessen / danach): …',
          sampleSolution:
            'Hier gibt es keine einzig richtige Lösung – es zählt, dass du ein echtes eigenes Muster erkennst und einen konkreten Gegenschritt festlegst. Ein Beispiel:\n\nSituation: Jour fixe mit dem Kunden letzten Dienstag, remote. Während der Projektleiter den Status vortrug, habe ich nebenbei ein Ticket kommentiert.\nGedanke davor: „Den Teil kenne ich schon, das merkt keiner."\nWirkung: Als der Kunde mich direkt etwas fragte, musste ich nachfragen, worum es ging. Das wirkte, als wäre mir sein Termin nicht wichtig.\nBeim nächsten Mal: Vorher schließe ich alle Fenster außer dem Call und stelle den Chat stumm. Währenddessen schreibe ich von Hand mit, das hält mich beim Thema. Danach schicke ich am selben Tag die zwei offenen Punkte per Mail, damit der Kunde sieht, dass ich zugehört habe.',
          checklist: [
            'Ich habe eine echte Situation beschrieben, keine erfundene.',
            'Ich habe den Gedanken benannt, der dem Verhalten vorausging.',
            'Ich habe beschrieben, wie es beim Gegenüber vermutlich ankam.',
            'Mein Gegenschritt ist konkret und abhakbar, kein Vorsatz wie „aufmerksamer sein".',
            'Ich habe mindestens zwei der drei Phasen (vorher, währenddessen, danach) bedacht.',
          ],
        },
      ],
    },
    {
      id: 'mistakes-questions',
      title: 'Tabu-Fragen – und wie du Heikles richtig ansprichst',
      theory: [
        {
          kind: 'text',
          heading: 'Die letzten fünf Minuten',
          body: 'Qualifizierungsgespräch bei einer Krankenkasse, 55 Minuten sind gut gelaufen. Dann sagt die Projektleiterin Frau Okafor: „Haben Sie noch Fragen an uns?" Du fragst: „Ja – wie sieht es eigentlich mit Homeoffice aus? Und wie schnell kommt man aus dem Vertrag wieder raus, falls es nicht passt?" Der Architekt schaut kurz zu Frau Okafor, die Antwort fällt knapp aus, die Verabschiedung auch.\n\nBeide Fragen waren berechtigt: Du wolltest wissen, wie die Zusammenarbeit aussieht und wie verbindlich die Laufzeit ist. Angekommen ist etwas anderes, nämlich Komfort vor Projekt und ein Ausstieg, der schon eingeplant ist. Deine Rückfragen verraten, wie du denkst. Gute Fragen zeigen Projektinteresse und Seniorität – die falschen Fragen können ein starkes Gespräch in den letzten fünf Minuten kippen. Diese Lektion zeigt dir, welches Thema wohin gehört und wie du Heikles so ansprichst, dass du deine Antwort bekommst und der Eindruck stimmt.',
        },
        {
          kind: 'text',
          heading: 'Die Faustregel: Im Fachgespräch zählt das Projekt',
          body: 'Die wenigsten Themen sind wirklich tabu; meistens ist es eine Frage von Zeitpunkt und Formulierung.\n\nDie Faustregel: Im Fachgespräch zählt das Projekt. Alles, was primär deinen Komfort oder dein Absicherungsbedürfnis betrifft, gehört in den Vertragsprozess mit dem Vermittler oder in ein späteres Gespräch – nicht in die ersten Rückfragen vor dem Fachpublikum.',
        },
        {
          kind: 'table',
          headers: ['Nicht (so) fragen', 'Warum', 'Stattdessen'],
          rows: [
            [
              '„Was macht Ihre Firma eigentlich genau?"',
              'Beweist Null-Vorbereitung – das steht auf der Website',
              'Vorbereitetes Wissen zeigen: „Ich habe gesehen, dass Sie X – welche Rolle spielt das fürs Projekt?"',
            ],
            [
              '„Wie viel Urlaub/Spesen/Homeoffice bekomme ich?" (als erste Frage)',
              'Signal: Komfort vor Projekt – vor Fachpublikum fatal',
              'Konditionen über den Vermittler klären; Arbeitsmodell neutral erfragen: „Wie arbeitet das Team – remote, vor Ort, hybrid?"',
            ],
            [
              '„Kann die Rate später noch nachverhandelt werden?"',
              'Geldfragen gehören nicht ins Fachgespräch – und „später mehr" schreckt ab',
              'Rate vorab mit dem Vermittler festlegen; im Gespräch gar nicht anfassen',
            ],
            [
              '„Wie schnell kann man den Vertrag kündigen?"',
              'Klingt nach geplantem Absprung – Gift bei einem Langfrist-Engagement',
              '„Wie ist die Laufzeit geplant, und gibt es eine Verlängerungsoption?"',
            ],
            [
              '„Warum ist mein Vorgänger gegangen?" (frontal)',
              'Drängt den Kunden in die Defensive, klingt nach Misstrauen',
              '„Ist die Rolle neu geschaffen oder eine Nachbesetzung – und was soll diesmal anders laufen?"',
            ],
            [
              '„Habe ich den Auftrag denn jetzt?" (Druck)',
              'Erzeugt Druck und wirkt bedürftig',
              '„Wie geht es weiter – bis wann wollen Sie entscheiden, und was brauchen Sie noch von mir?"',
            ],
          ],
        },
        {
          kind: 'text',
          heading: 'Das Prinzip dahinter: Projektbrille statt Ich-Brille',
          body: 'Alle guten Umformulierungen folgen demselben Muster: Sie stellen dieselbe Frage aus der Projektperspektive statt aus der Ich-Perspektive. „Wie viel Homeoffice bekomme ich?" fragt nach deinem Vorteil. „Wie arbeitet das Team – remote, vor Ort, hybrid?" fragt nach der Zusammenarbeit – und liefert dir trotzdem die Antwort, die du brauchst.\n\nDas Umformulieren lässt sich in vier Schritten üben, bis es von selbst geht.',
        },
        {
          kind: 'flow',
          title: 'Von der Ich-Frage zur Projektfrage',
          steps: [
            { label: 'Anliegen klären', text: 'Was will ich wirklich wissen?' },
            { label: 'Ort wählen', text: 'Fachgespräch oder Vermittler?' },
            { label: 'Projektbezug finden', text: 'Was hat die Zusammenarbeit davon?' },
            { label: 'Offen fragen', text: 'Mit „Wie" oder „Was" beginnen.' },
          ],
          caption:
            'Bleibt beim dritten Schritt kein Projektbezug übrig, gehört die Frage zum Vermittler.',
        },
        {
          kind: 'example',
          title: 'Du willst wissen, wie viel Remote-Arbeit möglich ist',
          bad: '„Also, ich sage es mal direkt: Mehr als einen Tag pro Woche vor Ort mache ich grundsätzlich nicht, das lohnt sich für mich sonst nicht. Ist das ein Problem?"',
          good: '„Wie arbeitet das Team heute – vor Ort, remote, hybrid? Und wie stellen Sie sich das für diese Rolle vor, gerade mit Blick auf Workshops und Pre-Sales-Termine? Für Workshops und wichtige Termine bin ich selbstverständlich gern vor Ort."',
          note: 'Die erste Fassung stellt eine Bedingung, bevor der Kunde sein Modell überhaupt beschrieben hat. Die zweite holt dieselbe Information und zeigt dabei, dass du die Rolle vom Projekt her denkst. Liegt die Antwort weit von deiner Grenze entfernt, klärst du das danach über den Vermittler.',
        },
        {
          kind: 'text',
          heading: 'Heikles, das auf den Tisch gehört',
          body: 'Die Projektbrille gilt auch für heikle Themen, die du ansprechen solltest: Wenn du z.B. nur vier Tage pro Woche verfügbar bist, gehört das auf den Tisch – aber als Rahmenbedingung mit Lösungsangebot („Ich bin vier Tage verfügbar und würde den Freitag als festen Fokus-Tag für Doku und Reviews vorschlagen"), nicht als Beichte am Ende oder Verschweigen bis zum Vertragsentwurf. Ehrlichkeit zu Rahmenbedingungen ist professionell; sie zu verstecken rächt sich immer.',
        },
        {
          kind: 'spectrum',
          title: 'Wann du eine eigene Rahmenbedingung ansprichst',
          lowPole: 'früh im Gespräch',
          highPole: 'erst im Vertragsentwurf',
          zones: [
            {
              label: 'Früh, mit Vorschlag',
              text: 'Klingt wie eine geklärte Arbeitsweise. Der Kunde kann sofort planen.',
              highlight: true,
            },
            {
              label: 'Beiläufig beim Verabschieden',
              text: 'Klingt wie ein Geständnis, als wüsstest du selbst, dass etwas nicht passt.',
            },
            {
              label: 'Verschweigen bis zum Vertrag',
              text: 'Der Kunde fühlt sich getäuscht, das Vertrauen aus dem Gespräch ist weg.',
            },
          ],
          caption:
            'Die Information ist in allen drei Fällen dieselbe. Je später sie kommt, desto mehr kostet sie.',
        },
        {
          kind: 'example',
          title: 'Du bist nur vier Tage pro Woche verfügbar',
          bad: '(beim Verabschieden) „Ach so, eins noch, das hätte ich fast vergessen: Fünf Tage die Woche schaffe ich übrigens nicht. Ich hoffe, das ist kein Problem."',
          good: '(früh im Gespräch) „Eine Rahmenbedingung möchte ich gleich nennen: Ich bin vier Tage pro Woche für Sie verfügbar. Mein Vorschlag: drei Tage für Workshops und Abstimmungen, ein fester Tag für Doku und Reviews. Passt das zu Ihrem Sprint-Rhythmus?"',
          note: 'Die Information ist dieselbe. Beiläufig am Ende klingt sie wie ein Geständnis, früh und mit Vorschlag wie eine geklärte Arbeitsweise. Der Kunde kann sofort prüfen, ob es zu seiner Planung passt.',
        },
        {
          kind: 'table',
          headers: ['Gewohnheit', 'Daran erkennst du sie', 'Gegenmittel'],
          rows: [
            [
              'Komfortfragen zuerst',
              'Deine ersten Rückfragen enthalten „bekomme ich", „muss ich" oder „lohnt sich für mich".',
              'Mit zwei Projektfragen beginnen; Konditionen über den Vermittler klären.',
            ],
            [
              'Fragen aus Verlegenheit',
              'Auf „Haben Sie noch Fragen?" fällt dir nur etwas ein, das auf der Website steht.',
              'Drei Fragen vorbereiten und aufschreiben, jede mit einem Bezug zum Kunden.',
            ],
            [
              'Heikles aufschieben',
              'Du hoffst, dass ein Thema wie deine Verfügbarkeit nicht zur Sprache kommt.',
              'Früh und von dir aus ansprechen, mit einem Vorschlag.',
            ],
            [
              'Frontal fragen',
              'Deine Frage beginnt mit „Warum" und enthält schon eine Vermutung.',
              'Offen mit „Wie" oder „Was" fragen, ohne Unterstellung.',
            ],
            [
              'Mit Interna glänzen',
              'Du willst mit Wissen über frühere Kunden Eindruck machen.',
              'Vertraulichkeit benennen und allgemeine Erfahrung anbieten.',
            ],
          ],
        },
        {
          kind: 'text',
          heading: 'Auch Antworten kennen Tabus',
          body: 'Neben Tabu-Fragen gibt es Tabu-Antworten – vor allem bei Standardfragen: Auf „Warum haben Sie Kapazität frei?" nie klagen („Der letzte Kunde hat alle Externen rausgeworfen"), sondern neutral-positiv („Das Projekt ist planmäßig ausgelaufen; ich suche gezielt ein längerfristiges Engagement – deshalb bin ich hier"). Auf „Was ist Ihre Schwäche?" nie die kokette Pseudo-Schwäche („Ich bin zu perfektionistisch") und nie Arroganz („Fällt mir keine ein"). Nenne stattdessen eine echte, überschaubare Schwäche und sag dazu, wie du mit ihr umgehst.\n\nUnd bei Fragen nach Wettbewerbern oder anderen Kunden: Verschwiegenheit demonstrieren. „Da bin ich zur Vertraulichkeit verpflichtet – so würde ich später auch mit Ihren Informationen umgehen" ist keine verweigerte Antwort, sondern ein Vertrauensbeweis.',
        },
        {
          kind: 'example',
          title: 'Die Projektleiterin fragt: „Was ist Ihre größte Schwäche?"',
          bad: '„Ich bin wohl einfach zu perfektionistisch. Ich kann erst aufhören, wenn wirklich alles stimmt."',
          good: '„Ich beiße mich an technischen Problemen manchmal zu lange allein fest. Deshalb habe ich mir eine Grenze gesetzt: Nach einer Stunde ohne Fortschritt hole ich jemanden dazu."',
          note: 'Die Pseudo-Schwäche hat jeder Prüfer oft gehört; sie wirkt wie ein Ausweichen. Die zweite Antwort nennt etwas Echtes und zeigt im selben Atemzug, dass du es im Griff hast.',
        },
        {
          kind: 'example',
          title: 'Konditionen klären: per E-Mail, aber an wen und wann?',
          bad: '(nach dem Gespräch, direkt an den Projektleiter des Kunden) „Eine Frage noch, die ich vorhin vergessen habe: Werden Reisekosten extra bezahlt, und ließe sich beim Tagessatz noch etwas machen?"',
          good: '(vor dem Gespräch, an den Vermittler) „Bitte klären Sie vor dem Termin am Donnerstag drei Punkte mit dem Kunden: Tagessatz wie besprochen, Reisekosten nach Aufwand, zwei Tage pro Woche remote. Dann kann ich mich im Gespräch ganz auf das Projekt konzentrieren."',
          note: 'Über Geld wird gesprochen, nur im richtigen Kanal. Sind die Konditionen vorher über den Vermittler geklärt, musst du sie im Fachgespräch nicht anfassen und auch nicht hinterherschieben.',
        },
        {
          kind: 'text',
          heading: 'Wenn dir eine heikle Frage auf der Zunge liegt',
          body: '1. Kurz prüfen: Geht es um das Projekt oder um meine Konditionen?\n2. Konditionen: notieren und danach mit dem Vermittler klären.\n3. Projekt: mit „Wie" oder „Was" beginnen und an etwas anknüpfen, das im Gespräch gesagt wurde.\n4. Eigene Rahmenbedingung: früh nennen, mit einem Vorschlag.\n5. Als letzte Frage klären, wie es weitergeht.',
        },
        {
          kind: 'phrases',
          title: 'Sätze zum Mitnehmen',
          items: [
            {
              situation: 'Du willst wissen, wie viel Remote-Arbeit möglich ist',
              phrase: 'Wie arbeitet das Team heute – vor Ort, remote, hybrid?',
            },
            {
              situation: 'Du willst wissen, wie verbindlich die Laufzeit ist',
              phrase: 'Wie ist die Laufzeit geplant, und gibt es eine Verlängerungsoption?',
            },
            {
              situation: 'Du willst die Vorgeschichte der Rolle erfahren',
              phrase:
                'Ist die Rolle neu geschaffen oder eine Nachbesetzung – und was soll diesmal anders laufen?',
            },
            {
              situation: 'Du musst eine eigene Einschränkung ansprechen',
              phrase: 'Eine Rahmenbedingung möchte ich gleich nennen: … Mein Vorschlag dazu ist …',
            },
            {
              situation: 'Du wirst nach Interna eines früheren Kunden gefragt',
              phrase:
                'Da bin ich zur Vertraulichkeit verpflichtet – so würde ich später auch mit Ihren Informationen umgehen.',
            },
            {
              situation: 'Du wirst gefragt, warum du gerade frei bist',
              phrase:
                'Das Projekt ist planmäßig ausgelaufen; ich suche gezielt ein längerfristiges Engagement.',
            },
            {
              situation: 'Das Gespräch geht zu Ende und du willst wissen, woran du bist',
              phrase:
                'Wie geht es weiter – bis wann wollen Sie entscheiden, und was brauchen Sie noch von mir?',
            },
          ],
        },
        {
          kind: 'keypoints',
          title: 'Das Wichtigste in Kürze',
          points: [
            'Kaum ein Thema ist tabu – aber Zeitpunkt und Formulierung entscheiden: Projektbrille statt Ich-Brille.',
            'Konditionen (Rate, Spesen, Urlaub) gehören zum Vermittler-/Vertragsprozess, nicht ins Fachgespräch.',
            'Nie fragen, was die Website beantwortet – Vorbereitung zeigen statt Grundlagen erfragen.',
            'Eigene Rahmenbedingungen (Verfügbarkeit, Remote-Bedarf) ehrlich und mit Lösungsvorschlag ansprechen.',
            'Vertraulichkeit über frühere Kunden ist ein Vertrauensbeweis, keine Antwortverweigerung.',
            'Bei Standardfragen (freie Kapazität, Schwäche): nicht klagen, nicht kokettieren, sachlich und echt antworten.',
          ],
        },
      ],
      exercises: [
        {
          kind: 'quiz',
          id: 'mistakes-questions-q1',
          question:
            'Warum sollte die Rate im Qualifizierungsgespräch mit dem Fachbereich kein Thema sein?',
          options: [
            {
              text: 'Konditionen laufen über den Vermittler- bzw. Vertragsprozess – im Fachgespräch signalisiert das Thema „Geld vor Projekt" und beschädigt den fachlichen Eindruck.',
              correct: true,
              explanation:
                'Richtig. Das Fachgespräch soll die inhaltliche Passung klären. Die Rate ist idealerweise vorher über den Vermittler abgestimmt – wer sie im Fachtermin verhandelt, verschiebt den Fokus auf das Falsche.',
            },
            {
              text: 'Weil man über Geld grundsätzlich nie sprechen darf – das wäre in jedem Kontext unhöflich.',
              correct: false,
              explanation:
                'Über Geld wird selbstverständlich gesprochen – nur am richtigen Ort: im Vertrags- und Vermittlerprozess. Es ist eine Frage des Kanals, nicht des Anstands.',
            },
            {
              text: 'Weil der Fachbereich die Rate ohnehin nicht kennt und die Frage deshalb ins Leere läuft.',
              correct: false,
              explanation:
                'Oft kennt er sie sogar. Das Problem ist nicht fehlendes Wissen, sondern das Signal: Die erste Priorität des Kandidaten scheint der eigene Verdienst zu sein, nicht das Projekt.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'mistakes-questions-q2',
          question:
            'Du willst herausfinden, ob die Stelle eine riskante Nachbesetzung ist (Vorgänger im Streit gegangen?). Wie fragst du am besten?',
          options: [
            {
              text: '„Ist die Rolle neu geschaffen oder eine Nachbesetzung – und was soll diesmal anders laufen als bisher?"',
              correct: true,
              explanation:
                'Richtig. Die Frage ist offen, projektorientiert und nicht anklagend – und die Antwort (plus die Art, WIE geantwortet wird) verrät dir meist alles, was du über die Vorgeschichte wissen musst.',
            },
            {
              text: '„Warum ist mein Vorgänger gegangen? Gab es da Probleme mit dem Team oder mit der Bezahlung?"',
              correct: false,
              explanation:
                'Frontal und mit Unterstellung („Probleme") – das drängt den Kunden in die Defensive und du bekommst eine Schutzantwort statt der Wahrheit. Offene Formulierungen liefern mehr Information.',
            },
            {
              text: 'Gar nicht fragen – solche Themen findet man nach Vertragsunterschrift früh genug heraus.',
              correct: false,
              explanation:
                'Bei einem längerfristigen Vertrag ist die Vorgeschichte der Rolle eine legitime und wichtige Information. Nicht zu fragen heißt, ein vermeidbares Risiko einzugehen – es kommt nur auf die Formulierung an.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'mistakes-questions-q3',
          question:
            'Du bist nur vier Tage pro Woche verfügbar – eine Rahmenbedingung, die dem Kunden wichtig sein dürfte. Wie gehst du damit um?',
          options: [
            {
              text: 'Offen ansprechen, aber als Rahmenbedingung mit Lösungsangebot: „Ich bin vier Tage verfügbar und würde den Freitag als festen Fokus-Tag für Doku und Reviews vorschlagen."',
              correct: true,
              explanation:
                'Richtig. Ehrlichkeit zu Rahmenbedingungen ist professionell – entscheidend ist die Verpackung: nicht als Beichte oder Forderung, sondern als geklärte Bedingung mit einem Vorschlag, wie es für das Projekt funktioniert.',
            },
            {
              text: 'Bis zum Vertragsentwurf verschweigen – im Gespräch würde es nur unnötig Zweifel säen.',
              correct: false,
              explanation:
                'Verstecken rächt sich immer: Kommt die Bedingung erst beim Vertrag auf den Tisch, fühlt sich der Kunde getäuscht – und das Vertrauen aus dem Gespräch ist dahin. Rahmenbedingungen gehören früh und sachlich geklärt.',
            },
            {
              text: 'Ganz am Ende beiläufig erwähnen und hoffen, dass es im positiven Gesamteindruck untergeht.',
              correct: false,
              explanation:
                'Die Beiläufigkeit macht es schlimmer: Es wirkt, als wüsstest du selbst, dass etwas nicht passt. Dieselbe Information, früh und mit Lösungsvorschlag präsentiert, wirkt dagegen souverän.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'mistakes-questions-q4',
          question: '„Warum haben Sie aktuell Kapazität frei?" – Welche Antwort-Linie ist richtig?',
          options: [
            {
              text: 'Neutral-positiv: „Das Projekt ist planmäßig ausgelaufen; ich suche gezielt ein längerfristiges Engagement – deshalb bin ich hier."',
              correct: true,
              explanation:
                'Richtig. Die Frage prüft, ob hinter der freien Kapazität ein Problem steckt. Die sachliche Erklärung plus die bewusste Suche nach genau dieser Art Projekt dreht sie ins Positive – ohne Klage, ohne Rechtfertigung.',
            },
            {
              text: 'Ehrlich klagen, wenn es so war: „Der letzte Kunde hat aus Kostengründen alle Externen rausgeworfen – das war ein ziemliches Chaos."',
              correct: false,
              explanation:
                'Auch wenn es stimmt: Die Klage macht dich zum Opfer der Umstände und redet schlecht über einen früheren Kunden – doppelt schädlich. Dieselbe Tatsache geht neutral: „Das Programm wurde kundenseitig beendet; mein Teil war abgeschlossen."',
            },
            {
              text: 'Ausweichen und schnell das Thema wechseln – die Frage ist eine Falle, auf die man gar nicht eingeht.',
              correct: false,
              explanation:
                'Das Ausweichen bestätigt den Verdacht, den die Frage prüft. Sie ist Standard in fast jedem Gespräch mit Externen – bereite die neutrale Zwei-Satz-Antwort einfach vor, dann verliert sie jeden Schrecken.',
            },
          ],
        },
        {
          kind: 'scenario',
          id: 'mistakes-questions-s1',
          situation:
            'Gegen Ende des Gesprächs fragt der Interviewer freundlich: „Sie waren ja zuletzt bei einem unserer direkten Wettbewerber im Projekt. Wie machen die denn das Thema Portallösungen – da würde uns Ihre Einschätzung sehr interessieren."',
          choices: [
            {
              text: '„Da bitte ich um Verständnis: Zu Interna früherer Kunden sage ich nichts – genauso vertraulich würde ich später auch mit Ihren Informationen umgehen. Was ich gern teile, ist meine allgemeine Erfahrung, welche Portal-Architekturen sich in der Branche bewährt haben."',
              quality: 'best',
              feedback:
                'Sehr gut: Du lehnst höflich und klar ab, drehst die Vertraulichkeit in einen Vertrauensbeweis für den NEUEN Kunden und bietest einen legitimen Mehrwert (Branchenerfahrung) an. Viele Interviewer stellen diese Frage genau als diesen Test.',
            },
            {
              text: 'Ein paar unverfängliche Details erzählen – schließlich willst du den Auftrag, und ein bisschen Insiderwissen macht dich wertvoller.',
              quality: 'bad',
              feedback:
                'Kurzfristig interessant, langfristig fatal: Der Kunde lernt vor allem eines – dass du auch SEINE Interna beim nächsten Kunden ausplaudern wirst. Dazu kommen mögliche NDA-Verstöße. Diese „Wertsteigerung" disqualifiziert dich.',
            },
            {
              text: '„Dazu darf ich nichts sagen." – und du wechselst abrupt das Thema.',
              quality: 'ok',
              feedback:
                'Inhaltlich korrekt, aber verschenkt: Ohne die Brücke („so vertraulich wäre ich auch mit Ihren Daten") wirkt es schroff, und ohne das Alternativangebot bleibt die Chance ungenutzt, deine Branchenkompetenz zu zeigen.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'mistakes-questions-f1',
          task: 'Formuliere diese drei Ich-Brille-Fragen in starke Projektbrille-Fragen um:\n1. „Wie viel Homeoffice ist drin?"\n2. „Muss ich auch außerhalb der Projektzeit für Pre-Sales-Termine zur Verfügung stehen?"\n3. „Wie sicher ist es, dass der Vertrag nach sechs Monaten verlängert wird?"',
          placeholder: '1. …\n2. …\n3. …',
          sampleSolution:
            '1. „Wie arbeitet das Team heute – vor Ort, remote, hybrid? Und was wünschen Sie sich für diese Rolle, gerade bei Workshops und Pre-Sales-Terminen?"\n2. „Wie ist der Pre-Sales-Anteil organisatorisch eingeplant – ist das Teil des vereinbarten Kontingents, und mit welchem Vorlauf werden solche Termine üblicherweise angesetzt?"\n3. „Wie ist das Engagement langfristig gedacht – gibt es nach der ersten Laufzeit eine Verlängerungsoption, und wovon machen Sie die abhängig?"',
          checklist: [
            'Alle drei Fragen sind aus der Projekt-/Zusammenarbeitsperspektive formuliert.',
            'Keine Frage klingt nach Komfort-Maximierung oder Absprungplanung.',
            'Jede Frage liefert mir trotzdem die Information, die ich wirklich brauche.',
            'Mindestens eine Frage zeigt zusätzlich Engagement (z.B. Bereitschaft für Vor-Ort-Termine).',
          ],
        },
        {
          kind: 'scenario',
          id: 'mistakes-questions-s2',
          situation:
            'Kick-off bei einem neuen Kunden. Du übernimmst eine halbfertige Mendix-App von einem anderen Dienstleister, von dem sich der Kunde nach einem Jahr getrennt hat. Du willst wissen, was schiefgelaufen ist, damit dir nicht dasselbe passiert. Am Tisch sitzen die Projektleiterin und zwei Key-User.',
          choices: [
            {
              text: '„Warum hat das mit dem alten Dienstleister eigentlich nicht funktioniert? Lag es eher an der Qualität oder an den Leuten dort?"',
              quality: 'bad',
              feedback:
                'Frontal und mit zwei Unterstellungen. Die Projektleiterin müsste vor ihren Key-Usern über einen Dritten urteilen und wird ausweichen. Außerdem zeigst du, wie du über Vorgänger sprichst – und irgendwann bist du selbst einer.',
            },
            {
              text: '„Was soll mit uns anders laufen als bisher – und woran merken Sie in drei Monaten, dass es besser läuft?"',
              quality: 'best',
              feedback:
                'Dieselbe Information, aus der Projektbrille gefragt: Der Kunde beschreibt, was ihm gefehlt hat, ohne jemanden anklagen zu müssen. Du bekommst dazu einen Maßstab, an dem du deine eigene Arbeit ausrichten kannst.',
            },
            {
              text: 'Du fragst im Termin nichts dazu und versuchst später, die Vorgeschichte aus alten Tickets, Protokollen und der Dokumentation herauszulesen.',
              quality: 'ok',
              feedback:
                'Du vermeidest den Fettnapf, aber auch die Antwort. Tickets zeigen, was gebaut wurde, selten, was den Kunden gestört hat. Die Vorgeschichte ist eine berechtigte Frage; es kommt nur auf die Formulierung an.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'mistakes-questions-f2',
          task: 'Welche heikle Frage oder Rahmenbedingung schiebst du gerade vor dir her – gegenüber einem Kunden, der Projektleitung oder einem Vermittler? (Zum Beispiel: Verfügbarkeit, Urlaub in der Go-live-Phase, unklare Beauftragung, Zusatzaufwand, Remote-Anteil.) Schreibe auf:\n1. Was willst du wirklich wissen oder klären?\n2. Wohin gehört das Thema – in welchen Termin, zu welcher Person, in welchen Kanal?\n3. Wie formulierst du es aus der Projektbrille, mit einem eigenen Vorschlag?',
          placeholder: '1. Mein Anliegen: …\n2. Ort, Person, Kanal: …\n3. Meine Formulierung: …',
          sampleSolution:
            'Hier gibt es keine einzig richtige Lösung – wichtig ist, dass Ort und Formulierung zu deinem Anliegen passen. Ein Beispiel:\n\n1. Mein Anliegen: Ich habe in der zweiten Augustwoche Urlaub gebucht, und der Go-live ist gerade auf den 12. August gerutscht.\n2. Ort, Person, Kanal: Mit der Projektleiterin im Jour fixe am Donnerstag. Nicht erst in der Woche davor und nicht nebenbei im Chat.\n3. Meine Formulierung: „Ein Punkt zur Go-live-Planung: Ich bin vom 10. bis 14. August nicht da, das steht seit März fest. Mein Vorschlag: Ich schließe die Schnittstellentests bis zum 7. ab, und Timo begleitet die Go-live-Woche; ich arbeite ihn vorher zwei Tage ein. Passt das für Sie, oder sollen wir den Termin noch einmal ansehen?"',
          checklist: [
            'Ich habe ein echtes eigenes Thema gewählt, das ich bisher nicht angesprochen habe.',
            'Ich habe benannt, was ich wirklich wissen oder klären will.',
            'Ort, Person und Kanal sind bewusst gewählt.',
            'Meine Formulierung zeigt den Bezug zum Projekt und enthält einen eigenen Vorschlag.',
            'Nichts ist beschönigt oder verschwiegen.',
          ],
        },
      ],
    },
  ],
}
