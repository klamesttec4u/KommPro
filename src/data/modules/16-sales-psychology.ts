import type { Module } from '@/types/content'

export const salesPsychology: Module = {
  id: 'sales-psychology',
  title: 'Verkaufspsychologie: die Tricks der Top-Vertriebler',
  description:
    'Warum Menschen Ja sagen: die sechs Überzeugungsprinzipien, Bedarfsanalyse wie im Pre-Sales – und wie du dieselben Techniken im Vorstellungsgespräch für dich einsetzt.',
  category: 'consulting',
  lessons: [
    {
      id: 'sales-principles',
      title: 'Warum Menschen Ja sagen: die sechs Überzeugungsprinzipien',
      theory: [
        {
          kind: 'text',
          heading: 'Der Satz mit dem Freitag',
          body: 'Angebotstermin bei einem Großhändler für Elektrobedarf. Du hast gezeigt, wie Reklamationen künftig in einer Mendix-App statt in E-Mail-Ketten laufen. Frau Petersen, die Leiterin der Auftragsabwicklung, nickt und fragt nach dem Zeitplan. Dann sagt dein Vertriebskollege Jens: „Den Preis kann ich Ihnen allerdings nur bis Freitag halten." Frau Petersen legt den Stift hin: „Was passiert denn am Freitag?" Jens hat keine Antwort. Das Gespräch endet höflich und ohne Folgetermin.\n\nFrau Petersen war fast überzeugt. Bekommen hat sie Druck, der sich mit einer Rückfrage als erfunden herausstellte – und damit stand auch alles in Frage, was vorher gestimmt hatte. Diese Lektion zeigt dir die sechs Muster, nach denen Menschen Ja sagen, wie du sie mit wahren Aussagen nutzt und wo die Grenze zur Manipulation liegt.',
        },
        {
          kind: 'text',
          heading: 'Sechs Prinzipien, nach denen Menschen Ja sagen',
          body: 'Top-Vertriebler verkaufen nicht durch Druck und nicht durch Gerede – sie nutzen Muster, nach denen Menschen Entscheidungen treffen. Die bekannteste Sammlung dieser Muster stammt vom Psychologen Robert Cialdini. Für sein Buch „Influence" (1984, deutsch „Die Psychologie des Überzeugens") hat er sich jahrelang verdeckt bei Verkäufern, Spendensammlern und Werbern ausbilden lassen und daraus sechs Prinzipien abgeleitet, die in Studien immer wieder belegt wurden. Später hat er ein siebtes ergänzt, das Wir-Gefühl („Unity"); diese Lektion bleibt bei den sechs klassischen.\n\nVorab das Wichtigste: Diese Prinzipien wirken – genau deshalb gehören sie in verantwortungsvolle Hände. Für dich als Consultant gilt: Überzeugen ja, manipulieren nein. Manipulation fliegt auf, spätestens im Projekt, und dein wichtigstes Kapital ist Vertrauen. Seriös eingesetzt sind die Prinzipien nichts anderes als gute Kommunikation: Du machst es dem Gegenüber leichter, eine Entscheidung zu treffen, die ohnehin in seinem Interesse liegt.',
        },
        {
          kind: 'text',
          heading: 'Reziprozität, Sympathie, soziale Bewährtheit',
          body: 'Reziprozität: Wer etwas bekommt, will etwas zurückgeben – dieses Urprinzip menschlichen Zusammenlebens nutzen gute Verkäufer, indem sie zuerst liefern. Im Pre-Sales heißt das: Gib im Erstgespräch echten Mehrwert, bevor du etwas willst – eine Beobachtung zum Prozess des Kunden, eine kleine Analyse, ein konkreter Tipp. Wer schon vor dem Vertrag hilfreich war, dem traut man auch das Projekt zu.\n\nSympathie: Menschen kaufen von Menschen, die sie mögen – und Sympathie entsteht vor allem durch Gemeinsamkeiten und ehrliches Interesse. Deshalb beginnen gute Verkaufsgespräche nie mit dem Produkt, sondern mit dem Gegenüber. Wichtig: Gespielte Herzlichkeit kippt ins Gegenteil; echtes Interesse an den Problemen des Kunden reicht völlig.\n\nSoziale Bewährtheit (Social Proof): Bei Unsicherheit orientieren sich Menschen daran, was andere – möglichst Ähnliche – tun. „Ein Maschinenbauer Ihrer Größe hat mit diesem Ansatz die Durchlaufzeit halbiert" wirkt stärker als jedes Eigenlob, weil es das Risiko gefühlt senkt: Andere sind den Weg schon gegangen.',
        },
        {
          kind: 'example',
          title: 'Erstgespräch mit einem potenziellen Kunden (Pre-Sales)',
          bad: '„Wir sind der führende Mendix-Partner mit über 100 zufriedenen Kunden, und ich sage Ihnen gleich: Ein Angebot wie heute kann ich Ihnen nur bis Freitag halten, danach ziehen die Preise an. Wollen wir direkt über die Vertragslaufzeit sprechen?"',
          good: '„Ich habe mir vor dem Termin Ihr Bestellportal angesehen – mir sind zwei Dinge aufgefallen, die Sie vermutlich Zeit kosten; die zeige ich Ihnen gleich kurz, egal wie unser Gespräch ausgeht. Ein Logistiker Ihrer Größe hat genau diesen Prozess mit uns in acht Wochen automatisiert – die Projektleiterin dort können Sie gern anrufen. Sehen Sie die zwei Punkte auch als Ihre größten Zeitfresser, oder liegt der Schmerz woanders?"',
          note: 'Die bessere Fassung gibt zuerst (Reziprozität), nennt eine nachprüfbare Referenz (soziale Bewährtheit) und holt eine Bestätigung ab (Konsistenz). Die schwächere behauptet Größe, erfindet eine Frist und springt zum Vertrag.',
        },
        {
          kind: 'text',
          heading: 'Autorität, Konsistenz, Knappheit',
          body: 'Autorität: Menschen folgen erkennbarer Expertise. Der Trick der Profis: Autorität wird gezeigt, nicht behauptet. Statt „Ich bin Experte für Integration" sagt der Profi „Bei der letzten OData-Anbindung sind wir über drei typische Fallstricke gestolpert – die prüfe ich bei Ihnen zuerst." Die Präzision belegt die Expertise nebenbei.\n\nKonsistenz: Menschen wollen zu dem stehen, was sie gesagt und entschieden haben. Verkäufer sammeln deshalb kleine Jas: „Sehen Sie das Problem auch bei sich?" – „Wäre es wertvoll, das zu lösen?" Wer dreimal zugestimmt hat, trägt die große Entscheidung eher mit. Seriös eingesetzt heißt das: Hol dir Zwischen-Bestätigungen, statt am Ende mit einem Gesamtpaket zu überfallen.\n\nKnappheit: Was begrenzt verfügbar ist, wirkt wertvoller. Hier liegt die größte Manipulationsgefahr – künstliche Deadlines und erfundene Konkurrenzangebote zerstören Vertrauen, wenn sie auffliegen. Die seriöse Variante: echte Knappheit transparent machen. „Ich kann ab März starten, ab Mai bin ich für ein anderes Projekt angefragt" ist keine Drohung, sondern eine ehrliche Information – und sie wirkt trotzdem.',
        },
        {
          kind: 'flow',
          title: 'Konsistenz: kleine Jas vor der großen Entscheidung',
          steps: [
            {
              label: 'Problem bestätigen lassen',
              text: '„Sehen Sie das Problem auch bei sich?"',
            },
            {
              label: 'Wert bestätigen lassen',
              text: '„Wäre es wertvoll, das zu lösen?"',
            },
            {
              label: 'Vorschlag machen',
              text: 'Wer vorher zugestimmt hat, trägt die große Entscheidung eher mit.',
            },
          ],
          caption:
            'Seriös eingesetzt heißt das: Zwischen-Bestätigungen holen, statt am Ende mit einem Gesamtpaket zu überfallen.',
        },
        {
          kind: 'example',
          title: 'Lenkungsausschuss: Du empfiehlst, den Go-live um vier Wochen zu verschieben',
          bad: '„Ich gehe jetzt die 18 Folien durch, und am Ende bitte ich Sie um Zustimmung zum neuen Termin."',
          good: '„Bevor ich zum Termin komme: Sind wir uns einig, dass die Schnittstelle zum Lager vor dem Start fehlerfrei laufen muss? … Gut. Und dass wir dafür einen Lasttest mit echten Daten brauchen? … Dann schlage ich vor, den Go-live um vier Wochen zu verschieben."',
          note: 'Wer den Voraussetzungen einzeln zugestimmt hat, trägt die Folgerung eher mit. Seriös bleibt das, weil jede Frage ehrlich gemeint ist: Ein Nein zeigt dir den Einwand vor der Entscheidung statt danach.',
        },
        {
          kind: 'table',
          headers: ['Prinzip', 'Kern', 'Seriöser Einsatz im Beratungsalltag'],
          rows: [
            [
              'Reziprozität',
              'Wer etwas bekommt, will zurückgeben',
              'Im Erstgespräch echten Mehrwert liefern: Beobachtung, Tipp, Mini-Analyse',
            ],
            [
              'Sympathie',
              'Menschen kaufen von Menschen, die sie mögen',
              'Ehrliches Interesse am Gegenüber, Gemeinsamkeiten finden – ohne Anbiederei',
            ],
            [
              'Soziale Bewährtheit',
              'Bei Unsicherheit zählt, was Ähnliche tun',
              'Referenzen mit vergleichbaren Kunden und konkretem Ergebnis nennen',
            ],
            [
              'Autorität',
              'Erkennbarer Expertise wird gefolgt',
              'Expertise durch Präzision zeigen („drei typische Fallstricke"), nicht behaupten',
            ],
            [
              'Konsistenz',
              'Menschen stehen zu ihren Aussagen',
              'Kleine Jas sammeln: Problem bestätigen lassen, bevor die Lösung kommt',
            ],
            [
              'Knappheit',
              'Begrenztes wirkt wertvoller',
              'Echte Verfügbarkeit transparent machen – nie künstliche Deadlines erfinden',
            ],
          ],
        },
        {
          kind: 'text',
          heading: 'Wo Überzeugen aufhört und Manipulation anfängt',
          body: 'Die Prinzipien selbst sind neutral. Ob du überzeugst oder manipulierst, entscheiden zwei Fragen:\n\n1. Stimmt, was ich sage? Eine erfundene Frist, eine ausgedachte Referenz oder gespielte Herzlichkeit sind Täuschung, auch wenn das Projekt dem Kunden nützen würde.\n2. Kann die Entscheidung im Interesse des Kunden liegen? Auch mit wahren Aussagen lässt sich jemand in etwas hineindrängen, das er nicht braucht.\n\nNur bei zweimal Ja überzeugst du. Eine schnelle Probe: Könntest du dem Kunden offen sagen, was du gerade tust? „Ich nenne Ihnen die Referenz, weil Sie das Risiko scheuen" kannst du aussprechen, „Ich erfinde eine Frist, damit Sie schneller unterschreiben" nicht.',
        },
        {
          kind: 'matrix',
          title: 'Überzeugen oder manipulieren?',
          xAxis: { label: 'Was du sagst', low: 'erfunden oder verzerrt', high: 'wahr und prüfbar' },
          yAxis: { label: 'Die Entscheidung nützt', low: 'nur dir', high: 'auch dem Kunden' },
          cells: {
            topLeft: {
              label: 'Täuschen in guter Absicht',
              text: 'Erfundene Frist für ein sinnvolles Projekt.',
            },
            topRight: {
              label: 'Überzeugen',
              text: 'Echte Referenz, echte Verfügbarkeit, ehrliches Interesse.',
              highlight: true,
            },
            bottomLeft: {
              label: 'Betrügen',
              text: 'Ausgedachte Belege für ein unnötiges Projekt.',
            },
            bottomRight: {
              label: 'Überrumpeln',
              text: 'Wahre Aussagen als Druckmittel.',
            },
          },
          caption:
            'Die sechs Prinzipien wirken in allen vier Feldern. Seriös ist nur das Feld oben rechts.',
        },
        {
          kind: 'example',
          title: 'E-Mail nach dem Angebot: Der Kunde hat sich zwei Wochen nicht gemeldet',
          bad: '„Bitte geben Sie mir bis Freitag Bescheid. Danach kann ich Ihnen weder den Preis noch das Team garantieren."',
          good: '„Eine Information für Ihre Planung: Die beiden Entwickler aus dem Angebot sind bis zum 14. März für Sie reserviert. Danach sind sie für ein anderes Projekt angefragt, und wir könnten erst im Mai starten. Fehlt Ihnen für die Entscheidung noch etwas von mir?"',
          note: 'Beide Mails arbeiten mit Knappheit. Die bessere nennt den echten Grund und ein prüfbares Datum, und die Schlussfrage zeigt, dass es um seine Entscheidung geht und nicht um deine Auslastung.',
        },
        {
          kind: 'text',
          heading: 'Vier Gewohnheiten, die Vertrauen kosten',
          body: 'Die meisten Fehler entstehen aus Gewohnheit, nicht aus böser Absicht. Wer aus der Entwicklung kommt, kennt vor allem die zweite Zeile: aus Sorge, aufdringlich zu wirken, gar nicht erst überzeugen.',
        },
        {
          kind: 'table',
          headers: ['Gewohnheit', 'Daran erkennst du sie', 'Gegenmittel'],
          rows: [
            [
              'Eigenlob statt Beleg',
              'Du sagst „erfahren" oder „kundenorientiert" und nennst weder Projekt noch Ergebnis.',
              'Jedes Adjektiv durch ein Beispiel ersetzen: welcher Kunde, was kam heraus.',
            ],
            [
              'Nur Fakten, keine Einordnung',
              'Du zählst korrekt auf, was die Lösung kann. Am Ende heißt es „Wir melden uns".',
              'Sagen, was die Fakten für diesen Kunden bedeuten, und es belegen.',
            ],
            [
              'Vorleistung mit Rechnung',
              'Du erinnerst an Geliefertes: „Nach der Analyse, die ich Ihnen gemacht habe …"',
              'Geben, ohne aufzurechnen. Nur eine freie Vorleistung wirkt.',
            ],
            [
              'Fangfragen statt Zwischen-Bestätigung',
              'Deine Fragen lassen nur Ja zu: „Sie wollen doch auch Kosten sparen, oder?"',
              'Fragen stellen, auf die ein Nein möglich ist, und es ernst nehmen.',
            ],
          ],
        },
        {
          kind: 'text',
          heading: 'Im Termin: vier Handgriffe',
          body: 'Du musst im Gespräch nicht alle sechs Prinzipien im Kopf haben. Vier Handgriffe reichen:\n\n1. Vorher etwas vorbereiten, das du verschenken kannst: eine Beobachtung, einen Tipp, eine kleine Analyse.\n2. Jede Behauptung über dich durch einen Beleg ersetzen: ein Projektdetail oder eine Referenz zum Anrufen.\n3. Zwischendurch fragen, ob du richtig liegst, statt am Ende alles auf einmal vorzulegen.\n4. Vor jeder Frist, Referenz oder Zahl prüfen: Stimmt das, und könnte ich den Grund dazusagen? Wenn nicht, lass den Satz weg.',
        },
        {
          kind: 'phrases',
          title: 'Sätze zum Mitnehmen',
          items: [
            {
              situation: 'Du willst im Erstgespräch zuerst etwas geben',
              phrase:
                'Mir sind bei der Vorbereitung zwei Dinge aufgefallen. Die zeige ich Ihnen kurz, egal wie wir heute verbleiben.',
            },
            {
              situation: 'Der Kunde zweifelt, ob der Ansatz bei ihm trägt',
              phrase:
                'Ein Kunde mit einem ähnlichen Prozess hat das in acht Wochen umgestellt. Ich stelle gern den Kontakt her.',
            },
            {
              situation: 'Du willst Erfahrung zeigen, ohne dich zu loben',
              phrase:
                'An dieser Stelle hakt es in solchen Projekten oft. Deshalb prüfe ich das bei Ihnen zuerst.',
            },
            {
              situation: 'Deine Verfügbarkeit ist wirklich begrenzt',
              phrase:
                'Zur Planung: Ich kann im März starten. Ab Mai bin ich für ein anderes Projekt angefragt.',
            },
            {
              situation: 'Du wirst etwas gefragt, das du nicht sicher weißt',
              phrase:
                'Da bin ich nicht der Richtige. Ich frage unseren Architekten und melde mich bis Donnerstag.',
            },
            {
              situation: 'Ein Kollege hat im Termin übertrieben',
              phrase:
                'Ich ergänze kurz: Der Preis gilt bis Quartalsende. Knapp ist das Team, das ist ab Mitte März verplant.',
            },
          ],
        },
        {
          kind: 'keypoints',
          title: 'Das Wichtigste in Kürze',
          points: [
            'Sechs Prinzipien erklären, warum Menschen Ja sagen: Reziprozität, Sympathie, soziale Bewährtheit, Autorität, Konsistenz, Knappheit.',
            'Erst geben, dann wollen: Mehrwert vor Vertrag ist das stärkste Vertrauenssignal (Reziprozität).',
            'Social Proof schlägt Eigenlob: vergleichbarer Kunde + konkretes Ergebnis statt Selbstbeschreibung.',
            'Autorität wird durch Präzision gezeigt, nicht behauptet – Details belegen Expertise nebenbei.',
            'Die Grenze zur Manipulation: Alles, was auffliegen kann (falsche Knappheit, gespielte Sympathie), zerstört das Kapital des Beraters – Vertrauen.',
            'Zwei Prüffragen ziehen die Grenze: Stimmt, was ich sage? Kann die Entscheidung im Interesse des Kunden liegen?',
          ],
        },
      ],
      exercises: [
        {
          kind: 'quiz',
          id: 'sales-principles-q1',
          question:
            '„Ein Automobilzulieferer Ihrer Größe hat mit diesem Ansatz die Freigabezeiten von fünf Tagen auf vier Stunden gesenkt – den Ansprechpartner dort nenne ich Ihnen gern." Welches Überzeugungsprinzip wird hier vor allem genutzt?',
          options: [
            {
              text: 'Soziale Bewährtheit: Ein vergleichbarer Kunde ist den Weg schon erfolgreich gegangen – das senkt das gefühlte Risiko.',
              correct: true,
              explanation:
                'Richtig. Die Referenz wirkt, weil sie von einem ähnlichen Unternehmen stammt und ein konkretes, nachprüfbares Ergebnis nennt. Das Angebot, den Ansprechpartner zu nennen, macht den Social Proof glaubwürdig statt behauptet.',
            },
            {
              text: 'Knappheit: Das Angebot wird künstlich verknappt, um Druck zu erzeugen.',
              correct: false,
              explanation:
                'Hier wird nichts verknappt – es gibt weder Deadline noch begrenzte Plätze. Die Wirkung entsteht durch das Vorbild eines vergleichbaren Kunden: soziale Bewährtheit.',
            },
            {
              text: 'Reziprozität: Der Kunde bekommt ein Geschenk und fühlt sich zur Gegenleistung verpflichtet.',
              correct: false,
              explanation:
                'Es wird nichts gegeben, das eine Gegenleistung auslösen könnte. Der Satz arbeitet mit dem Erfolg eines ähnlichen Kunden – das ist Social Proof, nicht Reziprozität.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'sales-principles-q2',
          question:
            'Wo verläuft die Grenze zwischen seriösem Einsatz der Prinzipien und Manipulation?',
          options: [
            {
              text: 'Manipulation beginnt, wo Fakten erfunden oder verzerrt werden – etwa künstliche Deadlines oder ausgedachte Referenzen. Seriös ist, echte Fakten wirksam zu kommunizieren.',
              correct: true,
              explanation:
                'Genau. Die Prinzipien selbst sind neutral – entscheidend ist die Wahrheit dahinter. Echte Verfügbarkeit transparent zu machen ist Information; eine erfundene Deadline ist Täuschung und zerstört beim Auffliegen das wichtigste Kapital des Beraters: Vertrauen.',
            },
            {
              text: 'Jeder bewusste Einsatz von Überzeugungsprinzipien ist bereits Manipulation – wer überzeugen will, sollte nur Fakten aufzählen.',
              correct: false,
              explanation:
                'Dann wäre jede gute Kommunikation Manipulation. Fakten brauchen Verpackung, um verstanden und gewichtet zu werden – unseriös wird es erst, wenn die Fakten selbst nicht stimmen oder Schaden für das Gegenüber in Kauf genommen wird.',
            },
            {
              text: 'Manipulation ist alles, was funktioniert – wirksame Techniken sind per Definition unfair.',
              correct: false,
              explanation:
                'Wirksamkeit ist kein Unwerturteil: Auch eine klar erklärte Diagnose beim Arzt ist wirksam. Es kommt darauf an, ob die Entscheidung des Gegenübers auf wahren Informationen beruht und in seinem Interesse liegen kann.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'sales-principles-q3',
          question: 'Wie zeigen Profis Autorität im Kundengespräch?',
          options: [
            {
              text: 'Durch Präzision statt Behauptung: „Bei der letzten OData-Anbindung sind wir über drei typische Fallstricke gestolpert – die prüfe ich bei Ihnen zuerst."',
              correct: true,
              explanation:
                'Richtig. Autorität wird gezeigt, nicht behauptet: Konkrete Details und Erfahrungsmuster belegen Expertise nebenbei – glaubwürdiger als jedes „Ich bin Experte für …".',
            },
            {
              text: 'Durch das Aufzählen aller Titel, Zertifikate und Berufsjahre gleich zu Gesprächsbeginn.',
              correct: false,
              explanation:
                'Formale Nachweise haben ihren Platz im Profil – im Gespräch wirken sie aufgesagt. Was wirklich überzeugt, ist gezeigte Expertise: präzise Beobachtungen, typische Fallstricke, konkrete Erfahrungswerte.',
            },
            {
              text: 'Durch dominantes Auftreten: lauter sprechen, Einwände schnell abbügeln, keine Unsicherheit zeigen.',
              correct: false,
              explanation:
                'Dominanz ist keine Autorität – sie erzeugt Widerstand statt Vertrauen. Echte Autorität darf sogar Grenzen zugeben („da bin ich nicht der Richtige") und wird dadurch glaubwürdiger.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'sales-principles-q4',
          question:
            'Ein Verkäufer fragt: „Sehen Sie das Problem auch bei sich?" – „Wäre es wertvoll, das zu lösen?" Welches Prinzip nutzt er, und warum wirkt es?',
          options: [
            {
              text: 'Konsistenz: Er sammelt kleine Jas – wer dem Problem und dem Wert der Lösung zugestimmt hat, trägt die große Entscheidung am Ende eher mit.',
              correct: true,
              explanation:
                'Richtig. Menschen wollen zu ihren eigenen Aussagen stehen. Die Zwischen-Bestätigungen bauen eine Linie auf, zu der die Abschlussentscheidung konsistent ist – seriös, solange die Fragen ehrlich gemeint sind.',
            },
            {
              text: 'Knappheit: Die Fragen setzen den Kunden unter Zeitdruck.',
              correct: false,
              explanation:
                'Hier gibt es keinerlei Verknappung – keine Frist, kein begrenztes Angebot. Der Mechanismus ist die Selbstverpflichtung durch eigene Zustimmung: das Konsistenz-Prinzip.',
            },
            {
              text: 'Reziprozität: Der Verkäufer schenkt dem Kunden Aufmerksamkeit und erwartet dafür Zustimmung.',
              correct: false,
              explanation:
                'Zuhören allein löst noch keine Gegenleistungspflicht aus. Die Wirkung entsteht daraus, dass der Kunde selbst Ja gesagt hat – und Menschen zu ihren Aussagen stehen wollen: Konsistenz.',
            },
          ],
        },
        {
          kind: 'scenario',
          id: 'sales-principles-s1',
          situation:
            'Du bist als Mendix-Consultant zu einem Pre-Sales-Termin eingeladen. Der Kunde zögert: „Low-Code klingt interessant, aber wir haben Sorge, dass das bei unserer Komplexität nicht trägt." Dein Vertriebskollege flüstert dir zu: „Sag ihm, dass drei Wettbewerber von denen schon bei uns unterschrieben haben – stimmt zwar nicht, aber das zieht immer." Was tust du?',
          choices: [
            {
              text: 'Du bleibst bei echten Fakten und nutzt sie gezielt: Du nennst ein reales Referenzprojekt mit vergleichbarer Komplexität samt konkretem Ergebnis und bietest an, einen Proof of Concept an genau ihrem komplexesten Prozess zu machen – das Risiko trägt ihr.',
              quality: 'best',
              feedback:
                'Sehr gut: Echter Social Proof (reale Referenz, konkretes Ergebnis) plus Reziprozität (PoC als Vorleistung) adressiert die Sorge direkt – ohne eine einzige Unwahrheit. Die erfundene Wettbewerber-Story wäre beim Nachfragen aufgeflogen und hätte den Deal und deinen Ruf gekostet.',
            },
            {
              text: 'Du folgst dem Kollegen – die Wettbewerber-Story ist nicht nachprüfbar, und im Vertrieb gehört Übertreiben nun mal dazu.',
              quality: 'bad',
              feedback:
                'Riskant und unseriös: Gerade in Branchen kennt man sich – ein Anruf des Kunden bei einem der angeblichen Wettbewerber, und du bist als Lügner verbrannt, dauerhaft. Erfundener Social Proof ist Manipulation im Wortsinn und das Gegenteil von beratender Glaubwürdigkeit.',
            },
            {
              text: 'Du weichst dem Einwand aus und lenkst auf die Produktvorteile: Du zählst die Mendix-Features auf, die für Enterprise-Tauglichkeit sprechen.',
              quality: 'ok',
              feedback:
                'Nicht falsch, aber schwach: Eine Feature-Liste beantwortet eine Vertrauensfrage nicht – der Kunde hat keine Wissenslücke, sondern eine Sorge. Dagegen helfen Belege (echte Referenz) und Risikoübernahme (PoC), nicht Argumente. Einwand ernst nehmen statt übertönen.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'sales-principles-f1',
          task: 'Wähle zwei der sechs Prinzipien und formuliere für dein eigenes Angebot als Consultant je einen konkreten, ehrlichen Satz, den du im nächsten Kundengespräch verwenden könntest. Benenne jeweils das Prinzip.',
          placeholder: 'Prinzip 1 (…): „…"\nPrinzip 2 (…): „…"',
          sampleSolution:
            'Prinzip 1 (Reziprozität): „Ich habe mir Ihre öffentlich einsehbaren Formulare angesehen und drei Stellen notiert, an denen Medienbrüche entstehen – die Notizen lasse ich Ihnen unabhängig von unserem Gespräch da."\nPrinzip 2 (Autorität durch Präzision): „Bei Freigabeprozessen prüfe ich immer zuerst die Vertretungsregeln – das ist in neun von zehn Projekten die Stelle, an der es später klemmt."',
          checklist: [
            'Beide Sätze beruhen auf wahren, belegbaren Fakten aus meiner Erfahrung.',
            'Ich habe das jeweilige Prinzip korrekt benannt und bewusst eingesetzt.',
            'Kein Satz erzeugt künstlichen Druck oder behauptet Unprüfbares.',
            'Die Sätze klingen nach mir – ich könnte sie morgen wirklich sagen.',
          ],
        },
        {
          kind: 'scenario',
          id: 'sales-principles-s2',
          situation:
            'Discovery Call mit einem Ersatzteilhändler. Der IT-Leiter fragt: „Haben Sie schon einmal eine Mendix-App an unser Lagerverwaltungssystem angebunden?" Mit genau diesem System hast du noch nie gearbeitet. Zwei vergleichbare Lagersysteme hast du über REST angebunden.',
          choices: [
            {
              text: 'Zusagen: „Ja, solche Anbindungen haben wir schon mehrfach gemacht, das ist für uns Routine. Technisch sehe ich bei Ihrem Lagersystem kein Risiko, da können Sie ganz beruhigt sein."',
              quality: 'bad',
              feedback:
                'Das ist eine erfundene Referenz. Spätestens wenn der IT-Leiter nach dem Projekt fragt oder die Anbindung länger dauert, als „Routine" erwarten lässt, zählt dein Wort nicht mehr – auch dort nicht, wo es stimmt.',
            },
            {
              text: 'Abgrenzen: „Mit genau diesem System noch nicht. Zwei vergleichbare Lagersysteme habe ich über REST angebunden. Heikel waren dort die Bestandsbuchungen, die würde ich bei Ihnen zuerst prüfen."',
              quality: 'best',
              feedback:
                'Die Grenze zuzugeben macht dich glaubwürdiger, nicht schwächer. Das Detail zu den Bestandsbuchungen zeigt Erfahrung genauer als jedes Ja (Autorität durch Präzision), und der Kunde weiß, worauf er sich einlässt.',
            },
            {
              text: 'Allgemein bleiben: „Mendix bringt für solche Anbindungen fertige Konnektoren mit, und unser Team hat sehr viel Erfahrung mit Integrationen aller Art. Das bekommen wir bei Ihnen ganz sicher auch hin."',
              quality: 'ok',
              feedback:
                'Nichts davon ist gelogen, aber die Frage bleibt unbeantwortet. Der IT-Leiter merkt, dass du ausweichst, und behauptete Erfahrung („sehr viel") überzeugt weniger als ein einziges konkretes Projekt.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'sales-principles-f2',
          task: 'Transfer auf deinen Alltag: Nimm ein Gespräch aus den kommenden Tagen, in dem du jemanden für etwas gewinnen willst – ein Erstgespräch, eine Demo, einen Zusatzaufwand im Jour fixe, eine Empfehlung im Lenkungsausschuss. Bereite es vor: Was willst du erreichen, und welche Sorge hat dein Gegenüber vermutlich? Was gibst du zuerst, womit belegst du, welche Zwischen-Bestätigung holst du? Prüfe am Ende jeden Satz mit den beiden Fragen aus der Lektion.',
          placeholder:
            'Gespräch und Ziel: …\nVermutliche Sorge: …\nDas gebe ich zuerst: …\nMein Beleg: „…"\nMeine Zwischenfrage: „…"\nPrüfung (wahr? im Interesse des anderen?): …',
          sampleSolution:
            'Für dein Gespräch gibt es keine einzig richtige Lösung. So kann eine vollständige Vorbereitung aussehen:\n\nGespräch und Ziel: Jour fixe am Donnerstag. Ich will, dass die Projektleitung zwei Tage für automatisierte Tests freigibt.\nVermutliche Sorge: Der Go-live-Termin rutscht.\nDas gebe ich zuerst: eine Liste der drei Fehler aus dem letzten Sprint, jeweils mit der Zeit, die das Nachtesten gekostet hat.\nMein Beleg: „Im letzten Sprint haben wir fünf Stunden mit Nachtesten verbracht. Im Portal-Projekt vom Vorjahr war es nach der Umstellung noch eine Stunde."\nMeine Zwischenfrage: „Sehen Sie das Nachtesten auch als das, was uns gerade am meisten aufhält?"\nPrüfung: Beide Zahlen stammen aus der Zeiterfassung. Die zwei Tage kosten jetzt Zeit und sparen sie erst ab dem übernächsten Sprint – das sage ich dazu.',
          checklist: [
            'Ich habe ein echtes, bevorstehendes Gespräch gewählt und mein Ziel in einem Satz benannt.',
            'Ich habe die vermutliche Sorge meines Gegenübers aufgeschrieben, nicht nur meine Argumente.',
            'Mein Beleg nennt ein konkretes Projekt, eine Zahl oder eine Person, die man fragen kann.',
            'Meine Zwischenfrage lässt auch ein Nein zu.',
            'Jeder Satz besteht beide Prüffragen: Er stimmt, und die Entscheidung kann im Interesse des anderen liegen.',
          ],
        },
      ],
    },
    {
      id: 'sales-discovery',
      title: 'Erst der Bedarf, dann die Lösung: Verkaufen heißt zuhören',
      theory: [
        {
          kind: 'text',
          heading: 'Zwanzig Minuten Demo, dann die eigentliche Frage',
          body: 'Discovery Call per Video mit einem Maschinenbauer. Dein Vertrieb hat dir mitgegeben: „Die wollen eine App für ihre Serviceaufträge." Du teilst den Bildschirm und zeigst zwanzig Minuten lang, was du vorbereitet hast: Auftragsliste, Dashboard, Offline-Modus, Workflow-Editor. Dann sagt der Serviceleiter, Herr Aydin: „Schön. Unser Problem ist, dass die Techniker beim Kunden in der Halle kein Netz haben und die Berichte erst Tage später im Büro ankommen. Geht das damit auch?" Es geht, du hattest es in Minute vier gezeigt. Die Zeit ist um, man verbleibt mit „Schicken Sie uns gern Unterlagen".\n\nDie passende Funktion war da. Herr Aydin hat sie nicht als Antwort erkannt, weil sein Problem bis dahin niemand ausgesprochen hatte. Diese Lektion zeigt dir, mit welchen Fragen du den Bedarf vor der Lösung klärst und wie daraus eine Demo wird, in der der Kunde sein Problem wiedererkennt.',
        },
        {
          kind: 'text',
          heading: 'Erst verstehen, dann zeigen',
          body: 'Der häufigste Fehler im Vertrieb ist derselbe wie in der Beratung: pitchen, bevor man verstanden hat. Wer mit der Lösung ins Gespräch geht, redet über sich – wer mit Fragen beginnt, redet über den Kunden. Der Verkaufsforscher Neil Rackham hat für sein Buch „SPIN Selling" (1988) mit seinem Team eine große Zahl von Verkaufsgesprächen beobachtet. Ein klares Muster daraus: In erfolgreichen Gesprächen bestreitet der Kunde den Großteil – die besten Verkäufer reden deutlich weniger als der Durchschnitt und steuern über Fragen. Eine feste Quote gibt es nicht; in der Bedarfsphase soll der Kunde klar überwiegen.\n\nDas ist kein Trick, sondern Logik: Niemand kauft eine Lösung, solange ihm das Problem nicht bewusst und wichtig ist. Die eigentliche Verkaufsarbeit passiert deshalb in der Bedarfsanalyse – die Fragetechniken dafür kennst du aus dem Modul „Aktives Zuhören & Fragetechniken"; hier geht es darum, sie gezielt zum Verkaufen einzusetzen.',
        },
        {
          kind: 'text',
          heading: 'Vom Problem zum Schmerz: die Fragetreppe des Vertriebs',
          body: 'Profi-Verkäufer führen den Kunden über eine Treppe aus vier Frage-Typen, die Rackham unter dem Kürzel SPIN beschrieben hat. Situationsfragen klären den Ist-Zustand: „Wie läuft die Freigabe heute?" Sparsam einsetzen – was du recherchieren kannst, fragst du nicht. Problemfragen machen Schwierigkeiten explizit: „Wo hakt es dabei am meisten?" Jetzt spricht der Kunde selbst sein Problem aus – das wirkt stärker, als wenn du es ihm erzählst (Konsistenz-Prinzip!).\n\nDer entscheidende Schritt sind Auswirkungsfragen: „Was bedeutet das für Ihre Liefertermine? Was kostet Sie das pro Monat?" Sie verwandeln ein benanntes Problem in einen spürbaren Schmerz mit Preisschild – erst jetzt ist das Problem wichtig genug, um Geld für die Lösung auszugeben. Den Abschluss machen Nutzenfragen: „Angenommen, die Freigabe liefe in vier Stunden statt fünf Tagen – was würde das für Sie ändern?" Der Kunde beschreibt den Nutzen deiner Lösung selbst, in seinen Worten. Besser kann kein Verkäufer argumentieren.\n\nAuch hier gilt die Grenze aus der letzten Lektion: Du fragst nach Folgen, die es gibt, und redest keine herbei. Kostet das Problem den Kunden wenig, dann sag ihm das. Es bringt dir mehr Vertrauen als jede Demo.',
        },
        {
          kind: 'flow',
          title: 'Die Fragetreppe: vom Ist-Zustand zum selbst formulierten Nutzen',
          steps: [
            { marker: 'S', label: 'Situation', text: 'Wie läuft es heute?' },
            { marker: 'P', label: 'Problem', text: 'Wo hakt es?' },
            { marker: 'A', label: 'Auswirkung', text: 'Was kostet Sie das?' },
            { marker: 'N', label: 'Nutzen', text: 'Was würde sich ändern, wenn es gelöst wäre?' },
          ],
          caption:
            'Nach Neil Rackham, „SPIN Selling" (1988). Im englischen Original: Situation, Problem, Implication, Need-payoff.',
        },
        {
          kind: 'table',
          headers: ['Frage-Typ', 'Zweck', 'Beispiel'],
          rows: [
            [
              'Situationsfrage',
              'Ist-Zustand verstehen (sparsam – Recherche ersetzt Fragen)',
              '„Wie läuft der Freigabeprozess heute bei Ihnen?"',
            ],
            [
              'Problemfrage',
              'Der Kunde benennt die Schwierigkeit selbst',
              '„Wo verlieren Sie dabei am meisten Zeit?"',
            ],
            [
              'Auswirkungsfrage',
              'Aus dem Problem wird spürbarer Schmerz mit Preisschild',
              '„Was kostet Sie diese Woche Verzögerung pro Auftrag?"',
            ],
            [
              'Nutzenfrage',
              'Der Kunde formuliert den Wert der Lösung selbst',
              '„Was würde es ändern, wenn das in vier Stunden liefe?"',
            ],
          ],
        },
        {
          kind: 'example',
          title: 'Discovery Call: „Wir brauchen eine App für unsere Serviceaufträge"',
          bad: '„Da sind Sie bei uns richtig. So etwas bauen wir mit Mendix in wenigen Wochen, inklusive Offline-Modus und Dashboard. Ich teile mal meinen Bildschirm."',
          good: '„Erzählen Sie mir bitte zuerst, wo es heute hakt. … Die Berichte kommen also erst nach Tagen im Büro an. Was heißt das für die Rechnung an Ihren Kunden? … Drei Wochen später. Über wie viele Einsätze im Monat reden wir?"',
          note: 'Die bessere Fassung zeigt noch nichts und erreicht mehr: Nach drei Fragen hat der Kunde selbst gesagt, dass ihn die späten Berichte Geld kosten. Darauf kannst du in Demo und Angebot zurückkommen.',
        },
        {
          kind: 'iceberg',
          title: 'Herr Aydins Wunsch und der Bedarf darunter',
          above: {
            label: 'Was der Kunde sagt',
            items: ['„Wir brauchen eine App für unsere Serviceaufträge."'],
          },
          below: {
            label: 'Was erst die Fragen zeigen',
            items: [
              'Techniker haben in der Halle kein Netz',
              'Berichte kommen erst nach Tagen im Büro an',
              'Die Rechnung geht drei Wochen später raus',
            ],
          },
          caption:
            'Eine Demo, die nur den Wunsch über der Wasserlinie bedient, trifft den Bedarf höchstens zufällig.',
        },
        {
          kind: 'text',
          heading: 'Die Demo: zeige die Lösung ihres Problems, nicht dein Produkt',
          body: 'Mit dem ermittelten Bedarf ändert sich alles Folgende. Die Nutzenargumentation – Merkmal, Vorteil, Nutzen aus dem Modul „Verhandeln & Überzeugen" – koppelst du jetzt an den konkret ausgesprochenen Schmerz: nicht irgendein Nutzen, sondern genau der, den der Kunde selbst benannt hat, möglichst in seinen eigenen Worten und mit seinen Zahlen.\n\nDasselbe gilt für die Produkt-Demo, das Herzstück im Pre-Sales: Die schlechte Demo ist ein Feature-Rundflug („und hier kann man auch noch …"). Die gute Demo erzählt die Geschichte des Kunden: Sie beginnt bei seinem Prozess, zeigt die zwei, drei Stellen, an denen sein benannter Schmerz verschwindet, und benutzt seine Begriffe, seine Beispiele, idealerweise seine Daten. Faustregel der Profis: Jede gezeigte Funktion muss sich auf einen im Gespräch ermittelten Bedarf zurückführen lassen – alles andere ist Eitelkeit und kostet Aufmerksamkeit.',
        },
        {
          kind: 'example',
          title: 'Pre-Sales-Demo einer Mendix-App beim Fachbereich',
          bad: '„Ich zeige Ihnen mal, was Mendix alles kann: Hier ist der Modeler mit den Microflows, das ist unser Widget-Katalog – über 200 Stück –, hier könnte man auch Machine Learning integrieren, und besonders stolz sind wir auf das neue Theming-Modul. Ach, und Offline-Fähigkeit haben wir natürlich auch …"',
          good: '„Sie sagten vorhin: Das Schlimmste sind die fünf Tage, bis ein Auftrag freigegeben ist – rund 2.000 Euro Verzugskosten pro Fall. Genau diesen Weg gehen wir jetzt einmal durch: Hier kommt Ihr Auftrag rein, hier sehen Sie, wie die Vertretungsregel greift, wenn Herr Maier im Urlaub ist – und hier ist der Auftrag freigegeben. Vier Minuten. Rechnen Sie das gern auf Ihre 300 Fälle pro Monat hoch."',
          note: 'Die bessere Demo beginnt mit dem Satz und den Zahlen des Kunden und zeigt genau einen Weg: seinen. Jede Funktion hängt an einem Problem, das er selbst genannt hat. Die schwächere zeigt, was das Produkt kann, und überlässt ihm die Suche nach dem Nutzen.',
        },
        {
          kind: 'text',
          heading: 'Vier Gewohnheiten, die den Bedarf verdecken',
          body: 'Für Entwickler ist die erste Zeile die schwerste: Wer Lösungen baut, hat beim ersten Stichwort eine im Kopf. Prüfe an deinem letzten Kundentermin, welche Zeile auf dich zutrifft.',
        },
        {
          kind: 'table',
          headers: ['Gewohnheit', 'Daran erkennst du sie', 'Gegenmittel'],
          rows: [
            [
              'Lösung im Kopf',
              'Beim ersten Stichwort baust du innerlich schon die App und hörst nur noch halb zu.',
              'Die Idee notieren und weiterfragen. Zeigen kannst du sie später.',
            ],
            [
              'Beim Problem stehen bleiben',
              'Der Kunde nennt ein Problem, du sagst „Das können wir lösen" und fragst nicht, was es ihn kostet.',
              'Erst eine Auswirkungsfrage stellen, dann über die Lösung sprechen.',
            ],
            [
              'Den Nutzen selbst vortragen',
              'Du rechnest dem Kunden vor, was er spart. Er hört zu und sagt wenig.',
              'Fragen, was sich für ihn ändern würde, und seine Antwort wörtlich notieren.',
            ],
            [
              'Feature-Rundflug',
              'In der Demo sagst du mehrmals „und hier kann man auch noch …".',
              'Vorher zu jeder Funktion den Bedarf notieren. Ohne Bedarf fliegt sie raus.',
            ],
          ],
        },
        {
          kind: 'example',
          title: 'E-Mail nach dem Discovery Call',
          bad: '„Vielen Dank für das angenehme Gespräch. Anbei finden Sie unsere Unternehmenspräsentation und die Funktionsübersicht. Für einen Demo-Termin stehe ich gern zur Verfügung."',
          good: '„Danke für das Gespräch. Ich habe mitgenommen: Ihre Serviceberichte kommen im Schnitt vier Tage nach dem Einsatz im Büro an. Dadurch gehen die Rechnungen rund drei Wochen später raus, bei etwa 250 Einsätzen im Monat. Habe ich das richtig verstanden? Dann zeige ich Ihnen am Dienstag genau diesen Weg: vom Einsatz bis zur Rechnung."',
          note: 'Die bessere Mail gibt dem Kunden seinen Bedarf in seinen eigenen Zahlen zurück und lässt ihn bestätigen. Er kann sie intern weiterleiten, und die Demo hat damit schon ihre Tagesordnung.',
        },
        {
          kind: 'text',
          heading: 'Im Termin: fünf Schritte',
          body: '1. Vorher recherchieren, was sich recherchieren lässt, und drei Problemfragen aufschreiben.\n2. Die Reihenfolge ankündigen: erst verstehen, dann zeigen.\n3. Zu jedem genannten Problem eine Auswirkungsfrage stellen und die Zahlen des Kunden mitschreiben.\n4. Den Bedarf in seinen Worten zusammenfassen und bestätigen lassen.\n5. Erst dann zeigen – und nur, was auf einen bestätigten Punkt einzahlt.',
        },
        {
          kind: 'phrases',
          title: 'Sätze zum Mitnehmen',
          items: [
            {
              situation: 'Jemand will sofort die Demo sehen',
              phrase:
                'Bevor ich etwas zeige, möchte ich 15 Minuten verstehen, wo es bei Ihnen hakt. Dann zeige ich Ihnen genau das.',
            },
            {
              situation: 'Der Kunde hat ein Problem genannt',
              phrase:
                'Was bedeutet das für Ihre Liefertermine? Und was kostet es Sie im Monat, grob geschätzt?',
            },
            {
              situation: 'Der Kunde soll den Nutzen selbst beschreiben',
              phrase:
                'Angenommen, das liefe in vier Stunden statt in fünf Tagen. Was würde sich für Sie ändern?',
            },
            {
              situation: 'Du willst prüfen, ob du den Bedarf richtig verstanden hast',
              phrase:
                'Ich fasse zusammen, was ich verstanden habe. Korrigieren Sie mich bitte, wenn etwas nicht stimmt.',
            },
            {
              situation: 'In der Demo fragt jemand nach einer Funktion ohne Bezug zum Bedarf',
              phrase:
                'Das geht, ja. Wofür würden Sie es brauchen? Dann zeige ich es an Ihrem Fall.',
            },
            {
              situation: 'Das Problem ist kleiner als gedacht',
              phrase: 'Ehrlich gesagt: Bei 20 Fällen im Jahr lohnt sich dafür keine eigene App.',
            },
          ],
        },
        {
          kind: 'keypoints',
          title: 'Das Wichtigste in Kürze',
          points: [
            'Wer pitcht, bevor er versteht, redet über sich – Verkaufen beginnt mit Fragen, nicht mit der Lösung.',
            'Die Fragetreppe: Situation → Problem → Auswirkung → Nutzen. Der Kunde spricht Problem und Nutzen selbst aus.',
            'Auswirkungsfragen sind der Hebel: Sie geben dem Problem ein Preisschild und machen die Lösung dringlich.',
            'Nutzenargumentation an den ermittelten Schmerz koppeln – in den Worten und Zahlen des Kunden.',
            'Demo-Regel: Jede gezeigte Funktion muss auf einen benannten Bedarf einzahlen – kein Feature-Rundflug.',
            'Fragen decken echte Folgen auf und reden keine herbei. Ist der Schmerz klein, sag es dem Kunden.',
          ],
        },
      ],
      exercises: [
        {
          kind: 'quiz',
          id: 'sales-discovery-q1',
          question:
            'Warum sind Auswirkungsfragen („Was kostet Sie das pro Monat?") der entscheidende Hebel im Verkaufsgespräch?',
          options: [
            {
              text: 'Sie verwandeln ein benanntes Problem in einen spürbaren Schmerz mit Preisschild – erst dann ist das Problem wichtig genug, um Geld für eine Lösung auszugeben.',
              correct: true,
              explanation:
                'Richtig. Ein Problem zu kennen reicht nicht zum Kauf – es muss dringlich sein. Die Auswirkungsfrage lässt den Kunden die Konsequenzen selbst beziffern, und gegen die eigene Zahl argumentiert niemand.',
            },
            {
              text: 'Sie zeigen dem Kunden, dass man sich mit Betriebswirtschaft auskennt.',
              correct: false,
              explanation:
                'Das ist höchstens ein Nebeneffekt. Der Kern: Die Frage macht die Folgen des Problems für den Kunden selbst spürbar und bezifferbar – sie erzeugt die Dringlichkeit, ohne die niemand kauft.',
            },
            {
              text: 'Sie bringen den Kunden in Verlegenheit, wodurch er schneller unterschreibt.',
              correct: false,
              explanation:
                'Verlegenheit wäre kontraproduktiv – unter Druck gesetzte Kunden ziehen sich zurück. Die Frage wirkt, weil der Kunde die Tragweite seines Problems selbst erkennt und ausspricht.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'sales-discovery-q2',
          question: 'Was unterscheidet eine gute Pre-Sales-Demo von einer schlechten?',
          options: [
            {
              text: 'Die gute Demo erzählt den Prozess des Kunden mit seinen Begriffen und zeigt nur Funktionen, die auf einen im Gespräch benannten Bedarf einzahlen.',
              correct: true,
              explanation:
                'Genau. Die Demo ist kein Produktkatalog, sondern der Beweis, dass der konkrete Schmerz des Kunden verschwindet – je näher an seinem Prozess, seinen Begriffen und Zahlen, desto stärker die Wirkung.',
            },
            {
              text: 'Die gute Demo zeigt möglichst viele Features, damit der Kunde den vollen Funktionsumfang sieht.',
              correct: false,
              explanation:
                'Der Feature-Rundflug ist der klassische Demo-Fehler: Er überfordert, langweilt und zeigt vor allem, dass der Anbieter den Bedarf nicht verstanden hat. Relevanz schlägt Vollständigkeit.',
            },
            {
              text: 'Die gute Demo dauert mindestens eine Stunde, um Gründlichkeit zu zeigen.',
              correct: false,
              explanation:
                'Länge ist kein Qualitätsmerkmal – im Gegenteil: Eine fokussierte Demo auf die zwei, drei benannten Schmerzpunkte wirkt stärker als jeder Rundumschlag und lässt Zeit für das wichtigere Gespräch danach.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'sales-discovery-q3',
          question:
            'Warum sollen Situationsfragen („Wie läuft der Prozess heute?") sparsam eingesetzt werden?',
          options: [
            {
              text: 'Was sich vorab recherchieren lässt, fragt man nicht – zu viele Grundlagenfragen langweilen den Kunden und zeigen mangelnde Vorbereitung.',
              correct: true,
              explanation:
                'Richtig. Situationsfragen liefern dir Kontext, dem Kunden aber nichts Neues. Je mehr davon du durch Recherche ersetzt, desto schneller bist du bei den wertvollen Problem- und Auswirkungsfragen.',
            },
            {
              text: 'Weil Situationsfragen zu persönlich sind und als aufdringlich empfunden werden.',
              correct: false,
              explanation:
                'Aufdringlich sind sie nicht – nur ermüdend in Masse: Der Kunde erzählt Dinge, die auf seiner Website stehen. Das Problem ist verschenkte Gesprächszeit, nicht Indiskretion.',
            },
            {
              text: 'Weil die Antworten darauf meist gelogen sind und keine verwertbaren Informationen liefern.',
              correct: false,
              explanation:
                'Die Antworten sind in der Regel ehrlich und durchaus nützlich. Sparsamkeit gilt, weil Recherche sie oft ersetzen kann – und die Gesprächszeit den wirkungsvolleren Frage-Typen gehört.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'sales-discovery-q4',
          question: 'Wie verteilt sich der Redeanteil in erfolgreichen Verkaufsgesprächen?',
          options: [
            {
              text: 'Der Kunde bestreitet den Großteil des Gesprächs – die besten Verkäufer reden deutlich weniger als der Durchschnitt und steuern über Fragen.',
              correct: true,
              explanation:
                'Richtig. Niemand kauft, solange ihm das Problem nicht bewusst und wichtig ist – und das wird es durch eigenes Reden, nicht durch Zuhören. Wer fragt, führt; wer dauerredet, pitcht am Bedarf vorbei.',
            },
            {
              text: 'Der Verkäufer muss den Großteil reden – wer überzeugen will, braucht Redezeit für seine Argumente.',
              correct: false,
              explanation:
                'Das Gegenteil ist belegt: Hohe Verkäufer-Redeanteile korrelieren mit schlechteren Abschlussquoten. Die Überzeugung entsteht beim Kunden, wenn er Problem und Nutzen selbst ausspricht.',
            },
            {
              text: 'Exakt 50:50 – ein ausgewogenes Gespräch ist das Ziel professioneller Verkäufer.',
              correct: false,
              explanation:
                'Es gibt keine Gleichverteilungs-Regel: In der Bedarfsphase soll der Kunde klar überwiegen. Dein Anteil konzentriert sich auf gute Fragen und die gezielte Nutzenargumentation danach.',
            },
          ],
        },
        {
          kind: 'scenario',
          id: 'sales-discovery-s1',
          situation:
            'Du begleitest deinen Vertriebskollegen zu einem Ersttermin bei einem Logistikunternehmen. Nach der Begrüßung sagt der Kollege: „Dann leg mal los mit der Demo – zeig denen, was Mendix alles kann." Du hast aber noch keine einzige Frage zum Prozess des Kunden stellen können. Wie verhältst du dich?',
          choices: [
            {
              text: 'Du schlägst eine kurze Umkehr vor: „Bevor ich etwas zeige, würde ich gern 15 Minuten verstehen, wo es bei Ihnen hakt – dann zeige ich Ihnen genau das statt einer Standard-Tour." Du stellst Problem- und Auswirkungsfragen und schneidest die Demo live auf die zwei größten Schmerzpunkte zu.',
              quality: 'best',
              feedback:
                'Sehr gut: Du drehst die Reihenfolge zurück auf Bedarf vor Lösung – und kündigst dem Kunden den Gewinn dabei an (relevante statt generische Demo). Die 15 Minuten Fragen machen die anschließende Demo doppelt so wirksam, weil jeder gezeigte Schritt an einem benannten Problem hängt.',
            },
            {
              text: 'Du startest die vorbereitete Standard-Demo – der Kollege kennt den Kunden schließlich besser, und widersprechen wirkt unprofessionell.',
              quality: 'ok',
              feedback:
                'Verständlich, aber du verschenkst den Termin: Eine generische Demo trifft den Bedarf nur zufällig, und du erfährst nie, wofür sich der Kunde wirklich interessiert. Mindestens solltest du die Demo mit zwei, drei Problemfragen eröffnen („Was müsste diese App können, damit sich Ihr Tag verbessert?") und unterwegs anpassen.',
            },
            {
              text: 'Du zeigst konsequent den kompletten Funktionsumfang – je mehr der Kunde sieht, desto größer die Chance, dass etwas dabei ist, das ihn überzeugt.',
              quality: 'bad',
              feedback:
                'Das Schrotflinten-Prinzip funktioniert in Demos nicht: Nach 20 Minuten Feature-Rundflug ist die Aufmerksamkeit weg, und beim Kunden bleibt „ganz nett, aber was bringt uns das?" hängen. Ohne Bedarfsbezug ist jede gezeigte Funktion nur Lärm.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'sales-discovery-f1',
          task: 'Baue eine Fragetreppe für ein Pre-Sales-Gespräch zu einem Prozess deiner Wahl (z.B. Urlaubsfreigabe, Rechnungsprüfung, Onboarding): je eine Situations-, Problem-, Auswirkungs- und Nutzenfrage, die du wirklich stellen würdest.',
          placeholder: 'Situationsfrage: …\nProblemfrage: …\nAuswirkungsfrage: …\nNutzenfrage: …',
          sampleSolution:
            'Situationsfrage: „Wie läuft die Rechnungsprüfung heute ab – wer ist beteiligt, welche Systeme nutzen Sie?"\nProblemfrage: „An welcher Stelle bleiben Rechnungen am längsten liegen?"\nAuswirkungsfrage: „Was passiert, wenn dadurch Skontofristen verfallen – über welche Summe reden wir da im Jahr?"\nNutzenfrage: „Angenommen, jede Rechnung wäre in 24 Stunden geprüft: Was würde das für Ihr Verhältnis zu den Lieferanten und für die Skonti bedeuten?"',
          checklist: [
            'Die vier Fragen bauen aufeinander auf – vom Ist-Zustand zum selbst formulierten Nutzen.',
            'Die Auswirkungsfrage zielt auf eine bezifferbare Konsequenz (Zeit, Geld, Risiko).',
            'Die Nutzenfrage lässt den Kunden den Wert der Lösung selbst beschreiben.',
            'Keine Frage lässt sich durch zehn Minuten Recherche vorab beantworten.',
          ],
        },
        {
          kind: 'scenario',
          id: 'sales-discovery-s2',
          situation:
            'Discovery Call mit der Einkaufsleiterin eines Möbelherstellers. Sie hat ihr Problem genannt: Auftragsbestätigungen der Lieferanten kommen per E-Mail und werden von Hand ins System abgetippt. Du fragst, was das im Monat kostet. Sie antwortet: „Schwer zu sagen. Es nervt halt."',
          choices: [
            {
              text: 'Weitergehen: Du nimmst „es nervt" als Bedarf, wechselst zur Demo und zeigst ausführlich, wie die Bestätigungen künftig automatisch im System landen, ohne dass jemand noch etwas abtippen muss.',
              quality: 'ok',
              feedback:
                'Die Demo passt zum Thema, aber dem Problem fehlt das Preisschild. Spätestens wenn sie intern ein Budget begründen muss, hat sie nur „es nervt" in der Hand – und das reicht selten für eine Freigabe.',
            },
            {
              text: 'Gemeinsam schätzen: „Lassen Sie uns grob rechnen: Wie viele Bestätigungen sind es pro Woche, und wie lange dauert das Abtippen einer einzelnen?" Du rechnest laut mit und lässt sie das Ergebnis bestätigen.',
              quality: 'best',
              feedback:
                'Aus „es nervt" wird eine Zahl, die von ihr stammt und die sie intern vertreten kann. Kleine, leicht zu beantwortende Fragen ersetzen die große, auf die sie keine Antwort hatte. Kommt wenig heraus, weißt du es vor dem Angebot.',
            },
            {
              text: 'Selbst beziffern: „Aus Erfahrung kostet so etwas schnell 50.000 Euro im Jahr." Du stellst die Zahl in den Raum, damit das Problem endlich Gewicht bekommt, und baust darauf anschließend dein Angebot auf.',
              quality: 'bad',
              feedback:
                'Eine Zahl ohne Grundlage ist erfunden, auch wenn sie plausibel klingt. Fragt sie nach, woher die 50.000 kommen, hast du keine Antwort. Und an einer fremden Zahl zweifelt ein Kunde sofort, an seiner eigenen nicht.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'sales-discovery-f2',
          task: 'Transfer auf deinen Alltag: Nimm den nächsten Termin, in dem du etwas zeigst oder vorschlägst – eine Demo, ein Sprint-Review, ein Angebot. Schreibe auf: Welchen Bedarf hat dein Gegenüber selbst ausgesprochen, möglichst wörtlich und mit seinen Zahlen? Was vermutest du nur? Welche zwei Fragen stellst du, bevor du etwas zeigst? Was zeigst du, und was lässt du weg?',
          placeholder:
            'Termin: …\nAusgesprochener Bedarf (wörtlich): „…"\nNur vermutet: …\nMeine zwei Fragen vorab: …\nDas zeige ich: …\nDas lasse ich weg: …',
          sampleSolution:
            'Für deinen Termin gibt es keine einzig richtige Lösung. So kann eine vollständige Vorbereitung aussehen:\n\nTermin: Sprint-Review am Mittwoch mit dem Fachbereich Einkauf.\nAusgesprochener Bedarf: „Wir tippen jede Auftragsbestätigung von Hand ab, das sind rund 60 pro Woche."\nNur vermutet: dass auch die Rückfragen bei Lieferanten Zeit kosten. Danach hat bisher niemand gefragt.\nMeine zwei Fragen vorab: „Ist das Abtippen noch Ihr größter Zeitfresser?" und „Was passiert heute, wenn eine Bestätigung vom Auftrag abweicht?"\nDas zeige ich: den Eingang einer Bestätigung, den automatischen Abgleich mit dem Auftrag, die Liste der Abweichungen.\nDas lasse ich weg: das neue Rollenkonzept und die Exportfunktion. Beides ist fertig, zahlt aber auf keinen genannten Bedarf ein und kommt in die Release-Notiz.',
          checklist: [
            'Ich habe einen echten Termin aus den kommenden Tagen gewählt.',
            'Der Bedarf steht in den Worten und Zahlen meines Gegenübers da, nicht in meinen.',
            'Ich habe getrennt, was gesagt wurde und was ich nur vermute.',
            'Meine Fragen vorab sind Problem- oder Auswirkungsfragen, keine Situationsfragen.',
            'Zu jedem Punkt, den ich zeige, kann ich den Bedarf nennen, auf den er einzahlt.',
          ],
        },
      ],
    },
    {
      id: 'sales-interview',
      title: 'Verkauf dich selbst: Vertriebstechniken im Vorstellungsgespräch',
      theory: [
        {
          kind: 'text',
          heading: 'Acht Minuten Profil, keine Minute Bedarf',
          body: 'Qualifizierungsgespräch per Video mit Herrn Lorenz, Projektleiter beim Kunden, und Frau Haas, der Architektin. Auf „Erzählen Sie mal etwas über sich" gehst du acht Minuten lang Zertifikate, Projekte und Technik durch. Herr Lorenz erwähnt zweimal, dass der Fachbereich die letzte Anwendung nie richtig angenommen hat und die Key-User weiter mit Excel arbeiten. Du antwortest kurz und kommst zurück zur Technik. Am Ende sagst du: „Sie melden sich dann, oder?" Zwei Tage später kommt die Absage, mit der Rückmeldung: „Fachlich stark, aber wir hatten nicht das Gefühl, dass er unser Problem verstanden hat."\n\nDu hast verkauft wie ein schwacher Verkäufer: Merkmale aufgezählt, ohne den Bedarf zu kennen, und ohne nächsten Schritt aufgehört. Diese Lektion überträgt Bedarfsanalyse und Überzeugungsprinzipien auf das Gespräch über dich selbst – und zeigt, wo Überzeugen aufhört und Manipulation anfängt.',
        },
        {
          kind: 'text',
          heading: 'Du bist Produkt und Vertriebler',
          body: 'Im Vorstellungs- oder Qualifizierungsgespräch bist du beides zugleich: das Produkt und der Vertriebler. Genau deshalb funktioniert dort alles, was du in den letzten beiden Lektionen gelernt hast – die Überzeugungsprinzipien ebenso wie die Regel „Bedarf vor Lösung". Die besten Kandidaten verkaufen sich nicht lauter, sondern genau wie gute Verkäufer: Sie verstehen zuerst, was der Kunde braucht, und zeigen dann präzise, wie sie genau das liefern.\n\nDer Perspektivwechsel ist der Kern: Die meisten Kandidaten fragen sich „Wie präsentiere ich mich gut?". Die Vertriebsfrage lautet: „Welches Problem will mein Gegenüber lösen, und wie werde ich sichtbar zur Lösung?"',
        },
        {
          kind: 'flow',
          title: 'Das Vorstellungsgespräch als Verkaufsgespräch',
          steps: [
            { label: 'Vorbereiten', text: 'Die Stellenbeschreibung als Lastenheft lesen.' },
            { label: 'Bedarf hören', text: 'Merken, was betont und nachgefragt wird.' },
            { label: 'Nutzen belegen', text: 'Zum Bedarf den passenden Beleg erzählen.' },
            { label: 'Abschließen', text: 'Interesse sagen, nach dem nächsten Schritt fragen.' },
          ],
          caption: 'Dieselbe Reihenfolge wie im Kundengespräch: erst der Bedarf, dann die Lösung.',
        },
        {
          kind: 'text',
          heading: 'Bedarfsanalyse: Die Stellenbeschreibung ist dein Lastenheft',
          body: 'Ein guter Verkäufer recherchiert vor dem Termin und hört im Termin. Übertragen heißt das: Die Projekt- oder Stellenbeschreibung ist dein Lastenheft, also die Liste der Anforderungen des Auftraggebers. Markiere die drei Anforderungen, die dem Kunden offensichtlich am wichtigsten sind, und bereite zu jeder einen Beleg aus deiner Erfahrung vor. Das Material dafür liefern dir SEAT und STAR aus dem Modul zum Qualifizierungsgespräch.\n\nIm Gespräch selbst gilt: Höre, was dein Gegenüber betont und nachfragt – das ist der echte Bedarf, der im Text oft nicht steht. Wenn die Projektleiterin dreimal auf Teameinarbeitung zu sprechen kommt, ist ihr Schmerz vermutlich ein überlastetes Team, nicht die Technologie. Antworte auf diesen Bedarf statt dein vorbereitetes Skript abzuspulen. Und nutze deine Rückfragen als Bedarfsermittlung: „Was wäre aus Ihrer Sicht in den ersten drei Monaten der wichtigste Erfolg?" – die Antwort sagt dir, wofür du eingekauft wirst, und gibt dir die Vorlage, genau dazu deinen stärksten Beleg zu platzieren.',
        },
        {
          kind: 'example',
          title: 'Herr Lorenz erwähnt die Key-User, die bei Excel bleiben',
          bad: '„Verstehe. Technisch würde ich das sauber aufsetzen: Domänenmodell, Microflows, CI/CD-Pipeline, Performance-Tests. Darin habe ich viel Erfahrung."',
          good: '„Das kenne ich. Im Lieferantenportal habe ich die Key-User deshalb ab dem zweiten Sprint in jedes Review geholt und selbst testen lassen. Nach dem Go-live hat der Einkauf seine Excel-Listen abgeschaltet. Woran ist die letzte Anwendung aus Ihrer Sicht gescheitert?"',
          note: 'Die erste Antwort beantwortet eine Frage, die niemand gestellt hat. Die zweite koppelt einen Beleg an den genannten Schmerz und fragt nach, was dahintersteckt.',
        },
        {
          kind: 'table',
          headers: ['Vertriebstechnik', 'Im Kundengespräch', 'Im Vorstellungsgespräch'],
          rows: [
            [
              'Bedarfsanalyse',
              'Fragetreppe: Problem und Schmerz ermitteln',
              'Stellenbeschreibung als Lastenheft; hören, was betont wird; Rückfragen als Bedarfsermittlung',
            ],
            [
              'Nutzenargumentation',
              'Merkmal – Vorteil – Nutzen am Schmerz des Kunden',
              'Nicht Skills aufzählen, sondern belegen, welches Problem du damit für SIE löst',
            ],
            [
              'Soziale Bewährtheit',
              'Referenzkunden mit konkretem Ergebnis',
              'Ergebnisse und Reaktionen Dritter erzählen statt Eigenlob',
            ],
            [
              'Reziprozität',
              'Mehrwert vor Vertrag: Tipp, Analyse, PoC',
              'Schon im Gespräch eine Idee oder Beobachtung zum Vorhaben schenken',
            ],
            [
              'Konsistenz',
              'Kleine Jas sammeln auf dem Weg zum Abschluss',
              'Zwischen-Bestätigungen holen: „Deckt sich das mit Ihrem Bild?"',
            ],
            [
              'Abschlusstechnik',
              'Nächsten Schritt verbindlich vereinbaren',
              'Interesse klar aussprechen + Prozessfrage: „Was ist der nächste Schritt?"',
            ],
          ],
        },
        {
          kind: 'text',
          heading: 'Die Prinzipien am Gesprächstisch',
          body: 'Soziale Bewährtheit: Lass Ergebnisse und Dritte für dich sprechen statt Eigenlob – „Der Fachbereich hat das Portal nach zwei Wochen ohne Support genutzt; der Kunde hat die Zusammenarbeit danach verlängert" wirkt stärker als jedes „Ich bin sehr kundenorientiert". Autorität durch Präzision: Details belegen Expertise nebenbei („Wir sind damals über die Vertretungsregeln gestolpert – das prüfe ich seitdem zuerst").\n\nReziprozität funktioniert auch hier: Gib schon im Gespräch Mehrwert – eine Beobachtung zu ihrem Vorhaben, eine Idee, ein Hinweis auf einen Stolperstein, den du aus ähnlichen Projekten kennst. Wer im Interview schon wie ein Berater handelt, wird als Berater eingekauft. Konsistenz: Hol dir kleine Bestätigungen ab („Deckt sich das mit dem, was Sie vorhaben?") – wer mehrmals zugestimmt hat, sieht dein Profil eher als passend. Und Knappheit nur ehrlich: Deine reale Verfügbarkeit und laufende Anfragen darfst du transparent nennen – als Information, nie als Druckmittel.',
        },
        {
          kind: 'example',
          title: 'Am Ende: „Haben Sie noch Fragen an uns?"',
          bad: '„Nein, eigentlich ist alles klar. Vielleicht noch: Wie viel Homeoffice ist möglich?"',
          good: '„Ja, zwei. Was wäre aus Ihrer Sicht in den ersten drei Monaten der wichtigste Erfolg? … Und ein Hinweis aus einem ähnlichen Projekt: Die Vertretungsregeln in der Freigabe haben uns damals drei Wochen gekostet. Ist das bei Ihnen schon geklärt?"',
          note: 'Die erste Frage ist Bedarfsermittlung: Die Antwort sagt dir, wofür du eingekauft wirst. Der Hinweis auf den Stolperstein ist Reziprozität und Autorität zugleich.',
        },
        {
          kind: 'text',
          heading: 'Wo Überzeugen aufhört und Manipulation anfängt',
          body: 'Die Prinzipien wirken, weil sie Abkürzungen im Denken nutzen, und lassen sich deshalb missbrauchen. Die Grenze ziehst du mit zwei Fragen an jeden Satz: Ist er wahr und hält er einer Nachfrage stand? Würde er auch dann noch wirken, wenn dein Gegenüber wüsste, warum du ihn sagst? Zweimal Ja heißt: Du überzeugst. Ein Nein heißt: Du manipulierst – und das fliegt spätestens im Projekt auf.',
        },
        {
          kind: 'table',
          headers: ['Prinzip', 'Überzeugen', 'Manipulieren'],
          rows: [
            [
              'Soziale Bewährtheit',
              'Echte Ergebnisse, die sich nachfragen lassen',
              'Referenzen aufblasen, Erfolge des Teams als eigene ausgeben',
            ],
            [
              'Autorität',
              'Präzise Details aus eigener Erfahrung',
              'Fachbegriffe streuen, um Wissen vorzutäuschen',
            ],
            [
              'Reziprozität',
              'Eine Idee oder einen Hinweis schenken, der dem Kunden nützt',
              'Ein großes Gratis-Konzept liefern, um Verpflichtung zu erzeugen',
            ],
            [
              'Konsistenz',
              'Fragen, ob dein Beleg zu ihrem Vorhaben passt',
              'Suggestivfragen stellen, bis der andere Ja sagen muss',
            ],
            [
              'Knappheit',
              'Reale Verfügbarkeit und laufende Anfragen als Information nennen',
              'Konkurrenzangebote erfinden oder Fristen setzen, um Druck zu machen',
            ],
          ],
        },
        {
          kind: 'example',
          title: 'Verfügbarkeit nennen, ohne Druck zu machen',
          bad: '„Ich habe noch zwei andere Angebote. Sie müssten sich bis Freitag entscheiden, sonst bin ich weg."',
          good: '„Zur Planung: Ich bin ab 1. Februar verfügbar. Bei einer anderen Anfrage soll ich mich Ende nächster Woche entscheiden. Dauert Ihr Prozess länger, sagen Sie es mir einfach."',
          note: 'Die erste Fassung macht aus der Lage ein Ultimatum, die zweite eine Information, mit der der Kunde planen kann. Sie besteht beide Prüffragen.',
        },
        {
          kind: 'text',
          heading: 'Der Abschluss: kein Gespräch ohne nächsten Schritt',
          body: 'Kein Verkäufer verlässt einen Termin ohne vereinbarten nächsten Schritt – Kandidaten tun es ständig. Dabei ist der Gesprächsabschluss deine letzte und oft am besten erinnerte Wirkungschance.\n\nDrei Elemente gehören hinein: Erstens ein ehrliches Interessensignal – wenn du das Projekt willst, sag es klar („Das Projekt reizt mich aus zwei Gründen …"); Zurückhaltung wird oft als Desinteresse gelesen, nicht als Coolness. Zweitens die Prozessfrage: „Wie geht es von Ihrer Seite weiter – was ist der nächste Schritt, und bis wann entscheiden Sie?" Das ist die höfliche Form der Abschlussfrage: Sie zeigt Verbindlichkeit und gibt dir Planbarkeit. Drittens, wenn es passt, ein konkretes Angebot als Brücke: „Wenn es hilft, skizziere ich Ihnen gern auf einer Seite, wie ich die ersten 30 Tage angehen würde." Das ist Reziprozität, Eigeninitiative und ein Vorgeschmack auf die Zusammenarbeit in einem Satz. Was du weglässt: jede Form von Hard-Closing, also Abschluss unter Druck („Ich habe noch zwei andere Angebote, Sie müssten sich diese Woche entscheiden") – was beim Autokauf schon unangenehm ist, disqualifiziert einen Berater endgültig.',
        },
        {
          kind: 'spectrum',
          title: 'Wie viel Nachdruck am Gesprächsende?',
          lowPole: 'kein Abschluss',
          highPole: 'Abschluss unter Druck',
          zones: [
            {
              label: 'Verpuffen lassen',
              text: '„Sie melden sich dann, oder?" Zurückhaltung wird als Desinteresse gelesen.',
            },
            {
              label: 'Interesse und Prozessfrage',
              text: '„Das Projekt reizt mich. Wie geht es von Ihrer Seite weiter?"',
              highlight: true,
            },
            {
              label: 'Hard-Closing',
              text: '„Sie müssten sich diese Woche entscheiden." Disqualifiziert einen Berater.',
            },
          ],
          caption:
            'Die Mitte zeigt Verbindlichkeit ohne Druck: Du sagst, dass du das Projekt willst, und fragst nach dem nächsten Schritt.',
        },
        {
          kind: 'example',
          title: 'Die letzten zwei Minuten des Gesprächs',
          bad: '„Ja, dann … danke für das Gespräch. Sie melden sich dann einfach, wenn es was wird, oder? Ach so, und falls es relevant ist: Ich habe noch zwei andere Anfragen laufen, lange kann ich Ihnen den Slot nicht freihalten."',
          good: '„Ich will zum Schluss klar sagen: Das Projekt reizt mich – wegen der Kombination aus Neuaufbau und Team-Enablement, genau dafür bin ich gut. Wenn es Ihnen hilft, skizziere ich Ihnen gern auf einer Seite, wie ich die ersten 30 Tage angehen würde. Wie geht es denn von Ihrer Seite weiter – was ist der nächste Schritt, und bis wann wollen Sie entscheiden?"',
          note: 'Die gute Fassung enthält alle drei Elemente: Interessensignal mit Begründung, Angebot als Brücke, Prozessfrage. Die schlechte lässt das Gespräch verpuffen und hängt ein Druckmittel an.',
        },
        {
          kind: 'text',
          heading: 'Woran du merkst, dass du am Bedarf vorbeiverkaufst',
          body: 'Vier Gewohnheiten verraten es. Du erkennst sie an deinem eigenen Verhalten:',
        },
        {
          kind: 'table',
          headers: ['Gewohnheit', 'Daran erkennst du sie', 'Gegenmittel'],
          rows: [
            [
              'Profil abspulen',
              'Deine Vorstellung dauert mehrere Minuten und endet ohne Frage.',
              'Kurz, mit einem Beleg zum vermuteten Bedarf, dann nachfragen.',
            ],
            [
              'Am Bedarf vorbeireden',
              'Ein Thema kommt zum zweiten Mal, und du bist schon beim nächsten Punkt.',
              'Aufgreifen, passenden Beleg bringen, fragen, ob er trifft.',
            ],
            [
              'Alles zusagen',
              'Du versprichst Schulungen, Videos und Pairing auf einmal.',
              'Ein, zwei Formate nennen, die du schon geleistet hast.',
            ],
            [
              'Abschluss verpuffen lassen',
              'Dein letzter Satz ist „Sie melden sich dann, oder?"',
              'Interesse aussprechen und nach dem nächsten Schritt fragen.',
            ],
          ],
        },
        {
          kind: 'text',
          heading: 'Im Moment: das Gespräch wie ein Verkaufsgespräch führen',
          body: '1. Vorher: drei Anforderungen markieren, zu jeder einen Beleg mit Ergebnis.\n2. Zu Beginn: kurz vorstellen, mit einem passenden Beleg, und mit einer Frage enden.\n3. Zuhören: Was zweimal vorkommt, ist der Bedarf.\n4. Antworten: den passenden Beleg erzählen und fragen, ob er trifft.\n5. Jeden Satz prüfen: wahr, und fair, auch wenn der andere wüsste, warum du ihn sagst?\n6. Zum Schluss: Interesse aussprechen, nach dem nächsten Schritt fragen.',
        },
        {
          kind: 'phrases',
          title: 'Sätze zum Mitnehmen',
          items: [
            {
              situation: 'Du stellst dich zu Beginn vor',
              phrase:
                'Kurz gesagt: Ich baue Mendix-Anwendungen, die der Fachbereich auch wirklich benutzt. Darf ich Ihnen ein Beispiel geben?',
            },
            {
              situation: 'Dein Gegenüber kommt auf ein Thema zurück',
              phrase:
                'Das haben Sie jetzt zweimal angesprochen. Was ist da beim letzten Mal passiert?',
            },
            {
              situation: 'Du willst prüfen, ob dein Beleg trifft',
              phrase: 'Deckt sich das mit dem, was Sie vorhaben?',
            },
            {
              situation: 'Dir fehlt eine geforderte Erfahrung',
              phrase:
                'Damit habe ich direkt noch nicht gearbeitet. Am nächsten dran ist ein Projekt, in dem ich …',
            },
            {
              situation: 'Du schließt das Gespräch ab',
              phrase:
                'Das Projekt reizt mich. Wie geht es von Ihrer Seite weiter, und bis wann wollen Sie entscheiden?',
            },
          ],
        },
        {
          kind: 'keypoints',
          title: 'Das Wichtigste in Kürze',
          points: [
            'Perspektivwechsel: Nicht „Wie präsentiere ich mich?", sondern „Welches Problem will mein Gegenüber lösen?"',
            'Stellenbeschreibung als Lastenheft: Zu den drei wichtigsten Anforderungen je einen Beleg vorbereiten (SEAT/STAR als Material).',
            'Im Gespräch auf den gehörten Bedarf antworten, nicht das Skript abspulen – was betont wird, ist der Schmerz.',
            'Social Proof statt Eigenlob: Ergebnisse und Dritte sprechen lassen; Autorität durch Präzision zeigen.',
            'Abschluss wie ein Profi: Interesse klar aussprechen, Prozessfrage stellen, ggf. Mehrwert anbieten – nie Hard-Closing.',
            'Die Grenze zur Manipulation: Jeder Satz ist wahr, hält einer Nachfrage stand und wirkt auch dann, wenn das Gegenüber weiß, warum du ihn sagst.',
          ],
        },
      ],
      exercises: [
        {
          kind: 'quiz',
          id: 'sales-interview-q1',
          question:
            'Was ist der zentrale Perspektivwechsel, wenn man Vertriebstechniken auf das Vorstellungsgespräch überträgt?',
          options: [
            {
              text: 'Von „Wie präsentiere ich mich gut?" zu „Welches Problem will mein Gegenüber lösen – und wie werde ich sichtbar zur Lösung?"',
              correct: true,
              explanation:
                'Richtig. Wie im Verkauf zählt nicht das Produkt, sondern der Bedarf: Wer die Anforderungen des Gegenübers versteht und seine Erfahrung gezielt daran koppelt, wirkt relevanter als jeder noch so polierte Selbstdarsteller.',
            },
            {
              text: 'Von ehrlichen Antworten zu taktisch optimierten Antworten, die dem Interviewer gefallen.',
              correct: false,
              explanation:
                'Vertriebstechniken seriös einzusetzen heißt nicht zu schauspielern – erfundene Passung fliegt spätestens im Projekt auf. Es geht darum, die wahren eigenen Stärken am echten Bedarf des Gegenübers auszurichten.',
            },
            {
              text: 'Von Zuhören zu Reden: Wer verkauft, muss den Großteil des Gesprächs bestreiten.',
              correct: false,
              explanation:
                'Das Gegenteil stimmt: Gute Verkäufer hören mehr zu, als sie reden – auch im Interview. Wer hört, was betont wird, erkennt den echten Bedarf und antwortet darauf statt am Thema vorbei.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'sales-interview-q2',
          question: 'Wie sieht ein professioneller Gesprächsabschluss im Vorstellungsgespräch aus?',
          options: [
            {
              text: 'Ehrliches Interesse klar aussprechen, nach dem weiteren Prozess und Zeitrahmen fragen – und optional einen konkreten Mehrwert anbieten (z.B. eine 30-Tage-Skizze).',
              correct: true,
              explanation:
                'Genau – das ist die Berater-Version der Abschlusstechnik: Verbindlichkeit zeigen, Planbarkeit gewinnen, Vorgeschmack auf die Zusammenarbeit geben. Ohne Druck, aber auch ohne das Gespräch einfach verpuffen zu lassen.',
            },
            {
              text: 'Druck aufbauen: auf andere laufende Angebote verweisen und eine Entscheidungsfrist setzen, damit die Firma schneller zusagt.',
              correct: false,
              explanation:
                'Hard-Closing disqualifiziert: Was schon beim Autokauf unangenehm ist, zerstört beim Berater das Vertrauensverhältnis, bevor es begonnen hat. Echte Verfügbarkeit darfst du transparent nennen – als Information, nie als Ultimatum.',
            },
            {
              text: 'Bewusst distanziert bleiben und kein Interesse zeigen – wer sich rar macht, wirkt begehrter.',
              correct: false,
              explanation:
                'Gespielte Gleichgültigkeit wird im Business selten als Coolness gelesen, sondern als Desinteresse – und bei zwei ähnlich starken Kandidaten gewinnt der, der das Projekt erkennbar will.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'sales-interview-q3',
          question: 'Wie nutzt du die Stellen- oder Projektbeschreibung wie ein Verkäufer?',
          options: [
            {
              text: 'Als Lastenheft: die drei Anforderungen markieren, die dem Kunden offensichtlich am wichtigsten sind, und zu jeder einen konkreten Beleg aus der eigenen Erfahrung vorbereiten.',
              correct: true,
              explanation:
                'Richtig. Das ist Bedarfsanalyse vor dem Termin: Du antwortest auf das, was der Kunde sucht – mit STAR-tauglichen Belegen statt Selbstbeschreibung. Im Gespräch hörst du dann, welche Anforderung wirklich drückt.',
            },
            {
              text: 'Gar nicht – die Beschreibung ist meist von HR formuliert und hat mit dem echten Projekt wenig zu tun.',
              correct: false,
              explanation:
                'Auch eine unscharfe Beschreibung verrät Prioritäten (was zuerst steht, was mehrfach vorkommt). Und ihre Lücken liefern dir die besten Rückfragen – ignorieren verschenkt beides.',
            },
            {
              text: 'Jede einzelne der fünfzehn Anforderungen im Gespräch aktiv abhaken, damit nichts unerwähnt bleibt.',
              correct: false,
              explanation:
                'Der Vollständigkeits-Ansatz verwässert: Bei fünfzehn abgehakten Punkten bleibt keiner hängen. Verkäufer priorisieren – drei starke, belegte Treffer schlagen fünfzehn behauptete.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'sales-interview-q4',
          question: 'Wie setzt du Social Proof im Vorstellungsgespräch ein, ohne anzugeben?',
          options: [
            {
              text: 'Ergebnisse und Dritte sprechen lassen: „Der Fachbereich hat das Portal nach zwei Wochen ohne Support genutzt; der Kunde hat danach verlängert" – statt „Ich bin sehr kundenorientiert".',
              correct: true,
              explanation:
                'Richtig. Die Reaktion Dritter und messbare Ergebnisse sind belegtes Fremdlob – sie transportieren dieselbe Aussage wie Eigenlob, aber glaubwürdig. Genau so funktionieren Referenzen im Vertrieb.',
            },
            {
              text: 'Gar nicht – über eigene Erfolge zu sprechen wirkt immer arrogant, Bescheidenheit gewinnt.',
              correct: false,
              explanation:
                'Wer seine Erfolge verschweigt, macht sie unsichtbar – der Kunde kann nicht einkaufen, was er nicht erfährt. Die Kunst ist die Form: Ergebnisse berichten statt Eigenschaften behaupten.',
            },
            {
              text: 'Mit Superlativen arbeiten: „Alle meine Kunden waren restlos begeistert, so jemanden wie mich finden Sie nicht noch einmal."',
              correct: false,
              explanation:
                'Unbelegte Superlative sind Eigenlob in Reinform – nicht nachprüfbar und deshalb wertlos. Social Proof lebt von Konkretem: welcher Kunde, welches Ergebnis, welche Reaktion.',
            },
          ],
        },
        {
          kind: 'scenario',
          id: 'sales-interview-s1',
          situation:
            'Im Qualifizierungsgespräch merkst du: Die Projektleiterin kommt immer wieder auf ein Thema zurück – das interne Team sei überlastet und frühere Externe hätten „nur geliefert und nichts erklärt". Dein vorbereiteter Pitch dreht sich aber hauptsächlich um deine technische Mendix-Tiefe. Was tust du?',
          choices: [
            {
              text: 'Du erkennst den echten Bedarf und passt dich an: Du bestätigst das Thema („Das höre ich öfter – Externe, die Wissen mitnehmen statt dalassen"), bringst deinen stärksten Beleg für Enablement (Pairing, Doku, Schulung) und fragst nach: „Wäre das die Art Zusammenarbeit, die Sie suchen?"',
              quality: 'best',
              feedback:
                'Sehr gut: Du hast gehört, was betont wird – der Schmerz ist das überlastete Team und schlechte Erfahrungen, nicht die Technologie. Deine Antwort koppelt deine Erfahrung genau daran und holt mit der Rückfrage eine Bestätigung ab (Konsistenz-Prinzip). So verkauft ein Profi.',
            },
            {
              text: 'Du ziehst deinen vorbereiteten technischen Pitch durch – er ist stark, und am Ende entscheidet ohnehin die fachliche Qualifikation.',
              quality: 'bad',
              feedback:
                'Du beantwortest eine Frage, die niemand gestellt hat: Die fachliche Eignung bezweifelt hier offenbar niemand – die Sorge gilt der Zusammenarbeit. Wer am gehörten Bedarf vorbeipitcht, wirkt wie der Vorgänger, über den sich die Projektleiterin gerade beschwert hat.',
            },
            {
              text: 'Du versprichst spontan, zusätzlich zur Entwicklung wöchentliche Schulungen, ausführliche Videos und tägliche Pairing-Sessions – was immer sie will.',
              quality: 'ok',
              feedback:
                'Die Richtung stimmt (du gehst auf den Bedarf ein), aber Überversprechen ist die Vertriebsfalle: Alles zuzusagen wirkt beliebig und rächt sich im Projekt. Stärker: ein, zwei konkrete, belegte Formate nennen, die du wirklich geleistet hast – Qualität des Belegs schlägt Menge der Zusagen.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'sales-interview-f1',
          task: 'Nimm eine reale Projekt- oder Stellenbeschreibung (oder dein nächstes Zielprojekt) und erstelle deine Verkaufs-Vorbereitung: die drei wichtigsten Anforderungen aus Sicht des Kunden, je ein konkreter Beleg aus deiner Erfahrung – und dein Abschluss-Satz mit Interessensignal und Prozessfrage.',
          placeholder:
            'Anforderung 1: … → Mein Beleg: …\nAnforderung 2: … → Mein Beleg: …\nAnforderung 3: … → Mein Beleg: …\nMein Abschluss: „…"',
          sampleSolution:
            'Anforderung 1: Mendix-Entwicklung auf Senior-Niveau → Beleg: Lieferantenportal, 8 Wochen bis Go-live, seitdem wartungsarm im Betrieb.\nAnforderung 2: Fachbereiche einbinden → Beleg: Anforderungsworkshops im Logistikprojekt; der Fachbereich hat die App ab Woche 2 selbst getestet.\nAnforderung 3: Team-Enablement → Beleg: Zwei interne Entwickler per Pairing eingearbeitet; nach drei Monaten haben sie Features eigenständig geliefert.\nMein Abschluss: „Das Vorhaben reizt mich – genau die Mischung aus Bauen und Befähigen liegt mir. Wie geht es von Ihrer Seite weiter, und bis wann wollen Sie entscheiden?"',
          checklist: [
            'Die drei Anforderungen stammen aus der Beschreibung bzw. dem vermuteten Schmerz des Kunden – nicht aus meinem Wunsch-Selbstbild.',
            'Jeder Beleg ist konkret: Projekt, Handlung, nachprüfbares Ergebnis (STAR-tauglich).',
            'Mein Abschluss enthält ein klares Interessensignal und die Prozessfrage.',
            'Nichts davon ist übertrieben oder erfunden – jeder Satz hält einer Nachfrage stand.',
          ],
        },
        {
          kind: 'scenario',
          id: 'sales-interview-s2',
          situation:
            'Gegen Ende des Qualifizierungsgesprächs fragt die Architektin: „Haben Sie Erfahrung mit der SAP-Anbindung über OData?" Du hast OData-Dienste in einem Logistikprojekt angebunden, aber nicht an SAP. In der Projektbeschreibung steht SAP-Erfahrung ausdrücklich als Anforderung.',
          choices: [
            {
              text: '„Mit SAP direkt nicht, aber OData-Dienste habe ich im Logistikprojekt angebunden. Wie viel davon ist bei Ihnen SAP-spezifisch?"',
              quality: 'best',
              feedback:
                'Ehrlich und trotzdem stark: Du benennst die Lücke, bringst den nächstliegenden echten Beleg und fragst nach dem Bedarf. Die Antwort hält jeder Nachfrage stand, und die Rückfrage zeigt, ob die Lücke überhaupt ins Gewicht fällt.',
            },
            {
              text: '„Ja, OData-Anbindungen habe ich schon mehrfach gebaut. Das ist bei SAP im Prinzip dasselbe Protokoll, kein Problem für mich."',
              quality: 'ok',
              feedback:
                'Nicht gelogen, aber geschönt: Das „Ja" lässt die Architektin SAP-Erfahrung hören, die du nicht hast, und „kein Problem" ist eine Zusage ohne Beleg. Fragt sie nach SAP-Details, kippt der Eindruck. Die Lücke offen zu benennen wirkt souveräner.',
            },
            {
              text: '„Ja, im Logistikprojekt haben wir genau so eine SAP-Anbindung gebaut. Das war damals einer meiner Schwerpunkte."',
              quality: 'bad',
              feedback:
                'Das ist Manipulation: Ein erfundener Beleg wirkt nur, solange niemand nachfragt. Spätestens im Projekt fliegt er auf, und dann geht es nicht mehr um eine fehlende Erfahrung, sondern um deine Glaubwürdigkeit.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'sales-interview-f2',
          task: 'Transfer auf deinen Alltag: Denk an ein Gespräch, in dem du dich selbst verkaufen musstest – ein Vorstellungs- oder Qualifizierungsgespräch, eine Projektvorstellung beim Kunden oder ein Gespräch über eine neue Rolle im eigenen Haus. Was hat dein Gegenüber betont oder mehrfach angesprochen? Worauf hast du stattdessen geantwortet? Schreibe auf, welchen Beleg du heute an diesen Bedarf koppeln würdest, und formuliere den Abschluss, der damals gefehlt hat.',
          placeholder:
            'Das Gespräch: …\nBetont wurde: …\nGeantwortet habe ich: …\nMein Beleg heute: „…"\nMeine Rückfrage dazu: „…"\nMein Abschluss: „…"',
          sampleSolution:
            'Für dein eigenes Gespräch gibt es keine einzig richtige Lösung. So kann eine vollständige Auswertung aussehen:\n\nDas Gespräch: Vorstellung bei einem neuen Kunden, der eine alte Access-Anwendung ablösen will.\nBetont wurde: Die Teamleiterin hat zweimal gesagt, dass nur noch ein Kollege die alte Anwendung versteht und dass er in einem Jahr in Rente geht.\nGeantwortet habe ich: mit der Architektur der neuen Lösung und meinen Zertifikaten.\nMein Beleg heute: „Die Lage kenne ich aus einem Projekt in der Disposition. Dort habe ich die Regeln der Altanwendung zusammen mit dem einzigen Kenner dokumentiert, bevor wir eine Zeile gebaut haben. Zwei Kolleginnen pflegen die neue Anwendung seitdem selbst."\nMeine Rückfrage dazu: „Wie viel Zeit hat Ihr Kollege, um sein Wissen weiterzugeben?"\nMein Abschluss: „Das Vorhaben reizt mich, gerade wegen der Wissensübergabe. Wie geht es von Ihrer Seite weiter, und bis wann wollen Sie entscheiden?"',
          checklist: [
            'Ich habe aufgeschrieben, was mein Gegenüber betont hat, nicht was ich gern gehört hätte.',
            'Mein Beleg antwortet auf genau diesen Bedarf und nennt Projekt, Handlung und Ergebnis.',
            'Meine Rückfrage holt mehr über den Bedarf heraus, statt nur Zustimmung abzufragen.',
            'Mein Abschluss enthält ein klares Interessensignal und die Frage nach dem nächsten Schritt.',
            'Jeder Satz ist wahr und hält einer Nachfrage stand.',
          ],
        },
      ],
    },
  ],
}
