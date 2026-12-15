import type { Module } from '@/types/content'

export const consultantQualification: Module = {
  id: 'consultant-qualification',
  title: 'Qualifizierungsgespräch: IT-Consultant',
  description:
    'Souverän durchs Quali-Gespräch beim Kunden: Vorbereitung, Selbstpräsentation nach SEAT, Projekt-Storys nach STAR, KI-Einsatz (Claude) positionieren, die klassischen Interviewfragen im Ideal/Fehler-Format und das komplette Referenzgespräch.',
  category: 'consulting',
  lessons: [
    {
      id: 'quali-basics',
      title: 'Das Qualifizierungsgespräch verstehen & vorbereiten',
      theory: [
        {
          kind: 'text',
          heading: 'Die Absage nach einem guten Gespräch',
          body: 'Donnerstag, 10 Uhr, Videocall mit einem Versicherer, der einen Mendix-Entwickler für sein Maklerportal sucht. Den Termin hat der Vermittler am Vorabend bestätigt, also gehst du mit dem rein, was du ohnehin kannst. Fachlich läuft es ordentlich. Dann fragt der Architekt nach dem Berechtigungskonzept aus einem Projekt, das in deinem Profil steht und drei Jahre zurückliegt, und du musst erst überlegen, was du damals gebaut hast. Auf „Was wissen Sie über unser Vorhaben?" fällt dir nur der Text der Ausschreibung ein. Zwei Tage später kommt die Absage: Ein anderes Profil habe besser gepasst.\n\nDas andere Profil war vermutlich nicht besser. Der andere Kandidat hatte zu jeder Zeile der Ausschreibung ein Beispiel parat und wusste, warum der Kunde auf Low-Code setzt. In dieser Lektion lernst du, was ein Qualifizierungsgespräch prüft, wer dir gegenübersitzt und wie du dich so vorbereitest, dass dir im Gespräch kein Beleg fehlt.',
        },
        {
          kind: 'text',
          body: 'Ein Qualifizierungsgespräch ist kein klassisches Bewerbungsgespräch: Der Kunde prüft dich als externen Consultant für ein konkretes Projekt oder einen längerfristigen Vertrag. Es geht nicht um deine komplette Biografie, sondern um eine einzige Frage: „Kann diese Person ab Tag eins in unserem Projekt liefern – fachlich, methodisch und menschlich?"\n\nDie Rahmenbedingungen sind anders als bei einer Festanstellung: Die Entscheidung fällt oft schnell (manchmal noch am selben Tag), es gibt meist nur ein bis zwei Gespräche, und du konkurrierst mit anderen Profilen, die der Kunde parallel sieht. Dafür ist das Gespräch kürzer und fokussierter – typischerweise 45 bis 60 Minuten. Jede Minute zählt.',
        },
        {
          kind: 'text',
          heading: 'Wer sitzt dir gegenüber – und was prüft er?',
          body: 'Typische Runde: eine Führungskraft oder Projektleitung aus dem Fachbereich, ein technischer Ansprechpartner (Architekt, Lead Developer) und manchmal jemand aus Einkauf oder HR. Jeder prüft etwas anderes: Die Projektleitung will wissen, ob du selbstständig arbeitest und mit Stakeholdern umgehen kannst. Der Techniker testet, ob deine Mendix-Erfahrung echt ist. Der Einkauf achtet auf Verfügbarkeit und Konditionen.\n\nBei einer Rolle wie deiner – Entwicklung plus Pre-Sales- und Workshop-Unterstützung – kommt eine Besonderheit dazu: Das Gespräch selbst ist deine Arbeitsprobe. Wer dich für Kundentermine und Workshops einsetzen will, beobachtet genau, wie du dich präsentierst, wie strukturiert du antwortest und wie du mit kritischen Nachfragen umgehst. Deine Kommunikation im Gespräch IST der Beleg für deine Pre-Sales-Tauglichkeit.',
        },
        {
          kind: 'pyramid',
          title: 'Eine Kernfrage, drei Prüfer: wer worauf achtet',
          top: 'Kann diese Person ab Tag eins in unserem Projekt liefern?',
          levels: ['Kernfrage', 'Prüfer', 'Prüfpunkt'],
          branches: [
            {
              label: 'Projektleitung',
              points: ['Arbeitest du selbstständig?', 'Kommst du mit Stakeholdern zurecht?'],
            },
            {
              label: 'Architekt oder Lead Developer',
              points: ['Ist deine Mendix-Erfahrung echt?'],
            },
            {
              label: 'Einkauf oder HR',
              points: ['Verfügbarkeit', 'Konditionen'],
            },
          ],
          caption:
            'Alle drei entscheiden über dieselbe Frage, aber jeder achtet auf etwas anderes.',
        },
        {
          kind: 'table',
          headers: ['Prüfkriterium', 'Was der Kunde wissen will', 'Dein Beleg'],
          rows: [
            [
              'Fachlichkeit (Mendix)',
              'Kann die Person wirklich entwickeln – oder nur Buzzwords?',
              'Konkrete Projektbeispiele: Domain Model, Microflows, Integrationen, Security, Deployment',
            ],
            [
              'Arbeitsweise & KI-Einsatz',
              'Arbeitet sie modern und effizient – aber kontrolliert?',
              'Wie du Claude & Co. nutzt: wofür, mit welchen Leitplanken, mit welchem Qualitätsgewinn',
            ],
            [
              'Kommunikation & Auftreten',
              'Können wir die Person vor unsere Stakeholder und Kunden stellen?',
              'Das Gespräch selbst: Struktur, Klarheit, Ruhe bei Nachfragen',
            ],
            [
              'Beratungs- & Workshop-Kompetenz',
              'Kann sie Anforderungen erheben, moderieren, präsentieren?',
              'Beispiele für Workshops, Demos, PoCs – mit Ergebnis',
            ],
            [
              'Fit & Verlässlichkeit',
              'Passt sie ins Team? Bleibt sie über die Vertragslaufzeit?',
              'Ehrliche Verfügbarkeit, Interesse am Projekt, konkrete Rückfragen',
            ],
          ],
        },
        {
          kind: 'text',
          heading: 'Typische Fehler in der Vorbereitung – und woran du sie bei dir erkennst',
          body: 'Die meisten Kandidaten bereiten sich vor, nur auf das Falsche: Sie lesen die Ausschreibung einmal, schauen sich die Website an und verlassen sich im Gespräch auf ihr Gedächtnis. Ob dir das auch passiert, erkennst du nicht an dem, was du dir vorgenommen hattest, sondern an dem, was dir im letzten Gespräch gefehlt hat. Die vier häufigsten Lücken und was du dagegen tust:',
        },
        {
          kind: 'table',
          headers: ['Lücke', 'Daran erkennst du sie bei dir', 'Gegenmittel'],
          rows: [
            [
              'Nur die Ausschreibung gelesen',
              'Auf „Was wissen Sie über unser Vorhaben?" fällt dir nur der Text der Ausschreibung ein.',
              'Vorher zwei Bezüge zum Kunden heraussuchen: Branche, aktuelles Vorhaben, Grund für Mendix oder Low-Code.',
            ],
            [
              'Das eigene Profil nicht parat',
              'Bei einem Projekt aus deinem CV musst du erst überlegen, was du dort gebaut hast.',
              'Jedes Projekt im Profil kurz durchgehen: deine Rolle, das Ergebnis, eine technische Entscheidung.',
            ],
            [
              'Erfahrung ohne Beleg',
              'Zu jeder Zeile der Ausschreibung glaubst du, etwas mitzubringen, aber auf Nachfrage fällt dir kein Projekt ein.',
              'Pro Anforderung ein Projekt mit Ergebnis aufschreiben. Wo keines da ist, die Lücke und die Überbrückung vorbereiten.',
            ],
            [
              'Technik und Rahmen offen',
              'Du loggst dich fünf Minuten vorher ein und suchst noch Link, Headset oder einen ruhigen Raum.',
              'Technik am Vortag testen, Link und Namen der Gesprächspartner bereithalten.',
            ],
          ],
        },
        {
          kind: 'example',
          title: 'Einstieg: „Erzählen Sie doch kurz etwas über sich"',
          good: '„Gern – in zwei Minuten: Ich bin seit sechs Jahren IT-Consultant mit Schwerpunkt Low-Code. Die letzten drei Jahre habe ich hauptsächlich Mendix-Anwendungen gebaut, zuletzt ein Self-Service-Portal mit SAP-Anbindung für einen Maschinenbauer. Neben der Entwicklung übernehme ich regelmäßig Anforderungs-Workshops und unterstütze im Pre-Sales mit Demos und PoCs – das ist genau die Kombination, die Sie suchen. In der Entwicklung arbeite ich KI-gestützt, etwa mit Claude für Code-Reviews und Dokumentation. Deshalb hat mich Ihre Ausschreibung sofort angesprochen."',
          bad: '„Also, angefangen habe ich 2012 nach dem Abi mit einer Ausbildung, dann habe ich erstmal bei einer kleinen Firma Support gemacht, danach bin ich zu einem Systemhaus gewechselt, da war ich dreieinhalb Jahre, dann kam Corona, da habe ich mich umorientiert … [acht Minuten chronologischer Lebenslauf, die Rolle kommt nicht vor]"',
          note: 'Die gute Antwort kündigt ihre Länge an, nennt Rolle und letztes Projekt und stellt selbst die Verbindung zur Ausschreibung her. Die schlechte erzählt den Lebenslauf der Reihe nach, und die Rolle, um die es geht, kommt nicht vor.',
        },
        {
          kind: 'example',
          title: 'Der Architekt fragt: „Was wissen Sie über unser Vorhaben?"',
          good: '„Ich habe gesehen, dass Sie Ihr Maklerportal gerade auf Mendix neu aufsetzen und Teile der Altanwendung ablösen wollen. Mich interessiert, ob Sie auf einer bestehenden Mendix-Landschaft aufbauen oder ganz neu starten. Davon hängt ab, welche meiner Projekte für Sie am meisten hergeben."',
          bad: '„Also, ich habe die Ausschreibung gelesen. Da steht, Sie suchen einen Mendix-Entwickler mit Erfahrung in Integrationen. Das passt ganz gut zu mir."',
          note: 'Die gute Antwort nennt zwei Beobachtungen, die nicht in der Ausschreibung stehen, und stellt daraus eine Frage, die zeigt, wie du denkst. Die schlechte gibt den Text zurück, den der Architekt selbst geschrieben hat.',
        },
        {
          kind: 'example',
          title:
            'Der Architekt fragt nach einem Projekt aus deinem Profil: „Wie war dort das Berechtigungskonzept aufgebaut?"',
          good: '„Das habe ich mir zur Vorbereitung gerade noch einmal angesehen: zwei Modulrollen, Sachbearbeiter und Administrator, die Zugriffe über Entity Access geregelt und die Daten pro Region über einen XPath-Constraint eingegrenzt. Aus heutiger Sicht würde ich die Rollen feiner schneiden. Soll ich das vertiefen?"',
          bad: '„Moment, das ist schon drei Jahre her. Ich glaube, da gab es irgendwelche Rollen, aber die Details müsste ich nachschauen."',
          note: 'Die gute Antwort hängt nicht vom Gedächtnis ab, sondern von der Vorbereitung: Du hast dein Profil vorher durchgesehen. Wer sein eigenes Projekt nicht erklären kann, weckt beim Architekten die Frage, was davon wirklich seins war.',
        },
        {
          kind: 'example',
          title:
            'Der Vermittler ruft am Vorabend an: „Brauchen Sie vor dem Termin noch etwas von mir?"',
          good: '„Ja, zwei Dinge. Wer sitzt morgen im Gespräch, und in welcher Rolle? Und starten die mit Mendix neu, oder gibt es schon eine Landschaft, auf der ich aufbauen würde? Dann kann ich mir die passenden Projekte zurechtlegen."',
          bad: '„Nein, passt schon. Ich schaue mir die Ausschreibung morgen früh noch einmal an."',
          note: 'Der Vermittler kennt den Kunden und ist die schnellste Informationsquelle, die du hast. Zwei gezielte Fragen am Vorabend ersetzen eine halbe Stunde Raten.',
        },
        {
          kind: 'text',
          heading: 'Die Vorbereitung entscheidet',
          body: 'Recherchiere den Kunden: Branche, Produkte, aktuelle Themen – und vor allem: Warum setzt er auf Mendix bzw. Low-Code? Gibt es eine bestehende Mendix-Landschaft oder startet er neu? Schon zwei, drei fundierte Bezüge („Ich habe gesehen, dass Sie …") heben dich von Kandidaten ab, die nur ihr Profil runterbeten.\n\nZerlege dann das Anforderungsprofil der Ausschreibung Zeile für Zeile und ordne jeder Anforderung einen konkreten Beleg aus deiner Erfahrung zu. Bereite drei bis vier Projektgeschichten nach der STAR-Methode vor (Situation, Task, Action, Result), die zusammen alle Kernanforderungen abdecken. Und: Kenne dein eigenes Profil auswendig – alles, was in deinem CV steht, darf abgefragt werden. Bei Remote-Gesprächen gilt zusätzlich: Technik vorher testen, Kamera auf Augenhöhe, ruhiger Hintergrund, Headset.',
        },
        {
          kind: 'flow',
          title: 'Vorbereitung in fünf Schritten',
          steps: [
            {
              label: 'Kunden recherchieren',
              text: 'Branche, aktuelle Themen, Grund für Mendix oder Low-Code.',
            },
            {
              label: 'Ausschreibung zerlegen',
              text: 'Jede Anforderung in eine eigene Zeile schreiben.',
            },
            {
              label: 'Belege zuordnen',
              text: 'Pro Zeile ein Projekt mit Ergebnis aus deiner Erfahrung.',
            },
            {
              label: 'Geschichten vorbereiten',
              text: 'Drei bis vier Projekte nach STAR, die alle Kernanforderungen abdecken.',
            },
            {
              label: 'Profil und Technik prüfen',
              text: 'Den eigenen CV durchgehen, bei Remote-Terminen Kamera, Ton und Raum testen.',
            },
          ],
          caption:
            'Schritt zwei und drei bilden das Mapping: Zu jeder Anforderung liegt ein Beleg bereit, bevor das Gespräch beginnt.',
        },
        {
          kind: 'phrases',
          title: 'Sätze zum Mitnehmen',
          items: [
            {
              situation: 'Der Vermittler meldet sich mit einem Gesprächstermin',
              phrase:
                'Wer sitzt im Gespräch, und welche Rolle hat jeder? Dann kann ich mich gezielt vorbereiten.',
            },
            {
              situation: 'Du willst zeigen, dass du dich mit dem Kunden beschäftigt hast',
              phrase:
                'Ich habe gesehen, dass Sie Ihr Kundenportal gerade auf Mendix umstellen. Geht es bei der Rolle um diesen Ausbau?',
            },
            {
              situation: 'Du kennst die Mendix-Landschaft des Kunden noch nicht',
              phrase:
                'Starten Sie mit Mendix neu, oder gibt es schon Anwendungen, auf denen ich aufbauen würde?',
            },
            {
              situation: 'Du beantwortest eine Frage nach deiner Erfahrung',
              phrase:
                'Ein Beispiel dazu: Im letzten Projekt habe ich genau das gemacht, und zwar …',
            },
            {
              situation: 'Eine Anforderung aus der Ausschreibung deckst du nur zum Teil ab',
              phrase:
                'Da ordne ich ehrlich ein: Das habe ich einmal gemacht. Mein Schwerpunkt liegt bei …, und das ist eng verwandt.',
            },
            {
              situation: 'Einkauf oder HR fragt nach deiner Verfügbarkeit',
              phrase:
                'Ich bin ab dem 1. verfügbar, vier Tage pro Woche. Zwei Wochen Urlaub im August sind schon geplant.',
            },
          ],
        },
        {
          kind: 'keypoints',
          title: 'Das Wichtigste in Kürze',
          points: [
            'Das Quali-Gespräch prüft: Kann diese Person ab Tag eins in DIESEM Projekt liefern?',
            'Bei einer Rolle mit Pre-Sales- und Workshop-Anteil ist das Gespräch selbst deine Arbeitsprobe.',
            'Anforderungsprofil zerlegen und jede Anforderung mit einem konkreten Beleg verknüpfen.',
            'Drei bis vier STAR-Projektgeschichten vorbereiten, die die Kernanforderungen abdecken.',
            'Kunden recherchieren: Warum Mendix/Low-Code? Bestehende Landschaft oder Neustart?',
          ],
        },
      ],
      exercises: [
        {
          kind: 'quiz',
          id: 'quali-basics-q1',
          question:
            'Was unterscheidet ein Qualifizierungsgespräch für einen Consultant-Vertrag am stärksten von einem klassischen Bewerbungsgespräch?',
          options: [
            {
              text: 'Der Kunde prüft die Lieferfähigkeit für ein konkretes Projekt – die Entscheidung fällt schnell, und das Gespräch selbst gilt als Arbeitsprobe.',
              correct: true,
              explanation:
                'Richtig. Es zählt der Projekt-Fit ab Tag eins, nicht die Langzeit-Biografie. Und gerade bei Rollen mit Kundenkontakt wird dein Auftreten im Gespräch direkt als Beleg deiner Beratungskompetenz gewertet.',
            },
            {
              text: 'Es ist lockerer, weil man als Externer ja nicht fest eingestellt wird – Smalltalk reicht meist aus.',
              correct: false,
              explanation:
                'Das Gegenteil ist der Fall: Der Kunde zahlt Tagessätze und erwartet sofortige Produktivität. Die Prüfung ist oft härter und fokussierter als in Festanstellungs-Interviews.',
            },
            {
              text: 'Der Unterschied liegt vor allem darin, dass keine fachlichen Fragen gestellt werden – das klärt der Vermittler vorab.',
              correct: false,
              explanation:
                'Fachliche Tiefenprüfung ist der Kern fast jedes Quali-Gesprächs – gerade bei Entwicklerrollen sitzt dafür meist ein Architekt oder Lead Developer mit am Tisch.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'quali-basics-q2',
          question: 'Was ist der wirksamste Vorbereitungsschritt auf ein Qualifizierungsgespräch?',
          options: [
            {
              text: 'Das Anforderungsprofil Zeile für Zeile zerlegen und jede Anforderung mit einem konkreten eigenen Beleg (Projekt, Ergebnis) verknüpfen.',
              correct: true,
              explanation:
                'Richtig. Dieses Mapping sorgt dafür, dass du zu jeder Anforderung sofort ein passendes Beispiel parat hast – und der Kunde hört genau das, was er sucht.',
            },
            {
              text: 'Möglichst viele allgemeine Interviewfragen auswendig lernen und Standardantworten einstudieren.',
              correct: false,
              explanation:
                'Auswendig gelernte Standardantworten wirken unecht und passen selten zur konkreten Rolle. Entscheidend ist der Bezug zwischen DIESEM Projekt und DEINER Erfahrung.',
            },
            {
              text: 'Den eigenen Tagessatz gut begründen können – darum dreht sich das Gespräch am Ende ohnehin.',
              correct: false,
              explanation:
                'Konditionen laufen meist über den Vermittler oder Einkauf und sind selten Kern des Fachgesprächs. Wer primär über den Preis redet, weckt Zweifel an der inhaltlichen Substanz.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'quali-basics-q3',
          question:
            'Warum gilt bei einer Rolle mit Pre-Sales- und Workshop-Anteil das Gespräch selbst als Arbeitsprobe?',
          options: [
            {
              text: 'Wer dich später vor Kunden und Stakeholder stellen will, beobachtet im Gespräch genau das: Struktur, Klarheit und den Umgang mit kritischen Nachfragen.',
              correct: true,
              explanation:
                'Richtig. Deine Kommunikation im Interview IST der Beleg für deine Pre-Sales-Tauglichkeit – eine fahrige, unstrukturierte Vorstellung widerlegt jede behauptete Workshop-Erfahrung.',
            },
            {
              text: 'Weil im Gespräch meist eine praktische Programmieraufgabe in Mendix gelöst werden muss.',
              correct: false,
              explanation:
                'Live-Coding ist im Quali-Gespräch die Ausnahme. Die Arbeitsprobe liegt subtiler: in der Art, WIE du antwortest – strukturiert, nutzenorientiert, souverän bei Nachfragen.',
            },
            {
              text: 'Weil der Kunde das Gespräch aufzeichnet und später als Schulungsmaterial verwendet.',
              correct: false,
              explanation:
                'Darum geht es nicht. Gemeint ist: Die Prüfer schließen von deinem Auftreten im Gespräch direkt auf dein späteres Auftreten vor ihren Kunden und Fachbereichen.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'quali-basics-q4',
          question:
            'Was gehört zur Kundenrecherche vor einem Qualifizierungsgespräch unbedingt dazu?',
          options: [
            {
              text: 'Branche und aktuelle Themen des Kunden – und vor allem: Warum setzt er auf Mendix/Low-Code, und gibt es schon eine bestehende Landschaft oder startet er neu?',
              correct: true,
              explanation:
                'Richtig. Zwei, drei fundierte Bezüge („Ich habe gesehen, dass Sie …") heben dich sofort von Kandidaten ab, die nur ihr Profil runterbeten – und die Landschafts-Frage bestimmt, welche deiner Erfahrungen relevant sind.',
            },
            {
              text: 'Die privaten Social-Media-Profile der Gesprächspartner studieren, um persönliche Gemeinsamkeiten einstreuen zu können.',
              correct: false,
              explanation:
                'Das wirkt schnell übergriffig statt vorbereitet. Recherchiere das Unternehmen und seine fachlichen Themen – berufliche Profile der Gesprächspartner kurz einzuordnen ist ok, private Details sind tabu.',
            },
            {
              text: 'Vor allem die üblichen Tagessätze der Branche, um in der Konditionsverhandlung nicht unter Wert zu verkaufen.',
              correct: false,
              explanation:
                'Marktkenntnis schadet nicht, aber Konditionen laufen meist über den Vermittler. Im Fachgespräch zählt die inhaltliche Vorbereitung: Projekt, Landschaft, Anforderungen – daran scheitern Kandidaten, nicht am Tagessatz-Wissen.',
            },
          ],
        },
        {
          kind: 'scenario',
          id: 'quali-basics-s1',
          situation:
            'In der Ausschreibung steht „Erfahrung mit OData-Integrationen wünschenswert". Du hast in Mendix bisher vor allem REST-Schnittstellen gebaut, OData nur einmal am Rande genutzt. Im Gespräch fragt der Architekt: „Wie fit sind Sie in OData?"',
          choices: [
            {
              text: '„Ehrlich gesagt: REST ist mein Schwerpunkt – damit habe ich mehrere produktive Integrationen gebaut, zum Beispiel an SAP. OData habe ich bisher einmal konsumiert. Die Konzepte sind verwandt, und ich arbeite mich erfahrungsgemäß schnell ein – das war bei mir zuletzt mit der Workflow-Engine genauso."',
              quality: 'best',
              feedback:
                'Stark: ehrlich zur Lücke stehen, verwandte echte Stärke belegen und die Einarbeitungsfähigkeit mit einem Beispiel untermauern. Genau so gewinnt man Vertrauen – Consultants werden selten wegen einer Teillücke abgelehnt, aber fast immer wegen Bluffs, die auffliegen.',
            },
            {
              text: '„OData? Kein Problem, mache ich ständig." – und du hoffst, dass keine Detailfrage kommt.',
              quality: 'bad',
              feedback:
                'Sehr riskant: Ein Architekt stellt fast sicher eine Nachfrage (z.B. zu Query-Optionen oder zum Unterschied published/consumed OData in Mendix). Fliegt der Bluff auf, ist nicht nur diese Antwort entwertet, sondern deine gesamte Glaubwürdigkeit.',
            },
            {
              text: '„Dazu kann ich nicht viel sagen, OData hatte ich noch nicht wirklich." – und du wartest auf die nächste Frage.',
              quality: 'ok',
              feedback:
                'Ehrlich, aber verschenkt: Du lässt die Lücke unkommentiert stehen, statt deine verwandte REST-Erfahrung und deine Lernfähigkeit anzubieten. Eine Lücke zuzugeben ist gut – sie aktiv zu überbrücken ist besser.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'quali-basics-f1',
          task: 'Übungs-Mapping: Eine Ausschreibung nennt diese drei Anforderungen:\n1. „Mehrjährige Erfahrung in der Mendix-Entwicklung"\n2. „Unterstützung bei Pre-Sales-Terminen und Kunden-Workshops"\n3. „Moderne, effiziente Arbeitsweise (gern mit KI-Unterstützung)"\n\nSchreibe zu jeder Anforderung einen konkreten Beleg aus deiner (ggf. fiktiven) Erfahrung – je ein bis zwei Sätze mit Projekt und Ergebnis.',
          placeholder: '1. Mendix: …\n2. Pre-Sales/Workshops: …\n3. KI-gestützte Arbeitsweise: …',
          sampleSolution:
            '1. Mendix: „Drei Jahre Mendix-Entwicklung in vier Projekten, zuletzt ein Lieferantenportal mit ca. 800 Nutzern: Domain Model, Microflows, REST-Anbindung an SAP, Rollen-/Rechtekonzept – von der ersten User Story bis zum Go-live."\n2. Pre-Sales/Workshops: „Ich habe in sechs Pre-Sales-Terminen die technische Demo übernommen und zweitägige Anforderungs-Workshops moderiert; aus drei dieser Termine wurden Aufträge."\n3. KI: „Ich nutze Claude täglich für Code-Reviews meiner Java-Actions, Testfall-Entwürfe und Dokumentation – das spart mir rund 20 % Zeit, und jedes Ergebnis wird von mir geprüft, Kundendaten bleiben außen vor."',
          checklist: [
            'Ich habe zu jeder der drei Anforderungen einen eigenen Beleg formuliert.',
            'Jeder Beleg enthält ein konkretes Projekt oder eine konkrete Situation (nicht nur „habe ich Erfahrung mit").',
            'Mindestens ein Beleg enthält ein messbares oder sichtbares Ergebnis.',
            'Beim KI-Punkt habe ich auch den verantwortungsvollen Umgang (Prüfung, Datenschutz) erwähnt.',
          ],
        },
        {
          kind: 'scenario',
          id: 'quali-basics-s2',
          situation:
            'Qualifizierungsgespräch für ein Zwölf-Monats-Projekt. Die Ausschreibung verlangt Vollzeit ab dem 1. des nächsten Monats. Du betreust aber noch bis Quartalsende einen Bestandskunden an einem Tag pro Woche. Kurz vor Schluss fragt der Einkäufer: „Sie stehen uns ab dem 1. in Vollzeit zur Verfügung, richtig?"',
          choices: [
            {
              text: '„Grundsätzlich ja. Es gibt in den ersten Wochen noch eine Kleinigkeit aus einem alten Projekt, aber die Details kläre ich am besten mit dem Vermittler, das kriegen wir sicher hin."',
              quality: 'ok',
              feedback:
                'Du lügst nicht, aber du lässt den Einkäufer raten, wie groß die „Kleinigkeit" ist. Er notiert Vollzeit und erfährt den Rest später vom Vermittler. Das wirkt, als hättest du es im Gespräch umgangen. Nenne Umfang und Enddatum selbst.',
            },
            {
              text: '„Nicht ganz: Bis Quartalsende bin ich vier Tage pro Woche bei Ihnen, danach in Vollzeit. Den fünften Tag brauche ich für die Übergabe bei einem Bestandskunden. Passt das für Ihren Start?"',
              quality: 'best',
              feedback:
                'Der Kunde prüft an dieser Stelle Verlässlichkeit, nicht nur den Kalender. Du nennst die Einschränkung mit Umfang, Enddatum und Grund und gibst die Entscheidung zurück. Vier Tage für wenige Wochen sind selten ein Problem. Eine Zusage, die sich später als falsch herausstellt, ist immer eines.',
            },
            {
              text: '„Ja, ab dem 1. bin ich voll für Sie da." Den einen Tag für den Bestandskunden willst du abends und am Wochenende nachholen, das muss in diesem Gespräch ja niemand erfahren.',
              quality: 'bad',
              feedback:
                'Die Zusage hält nur, solange nichts dazwischenkommt. Sobald beim alten Kunden ein Termin tagsüber nötig wird, fliegt sie auf, und dann steht nicht ein fehlender Tag im Raum, sondern eine falsche Auskunft aus dem Gespräch. Ehrliche Verfügbarkeit gehört zu den Belegen, an denen der Kunde Fit und Verlässlichkeit festmacht.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'quali-basics-f2',
          task: 'Transfer auf dein nächstes Gespräch: Nimm eine echte Ausschreibung – die für dein anstehendes Qualifizierungsgespräch oder die letzte, die dir ein Vermittler geschickt hat. Schreibe die vier wichtigsten Anforderungen heraus und ordne jeder einen echten Beleg aus deiner Erfahrung zu (Projekt, dein Beitrag, Ergebnis). Markiere die Anforderung, bei der dein Beleg am dünnsten ist, und schreibe auf, wie du diese Lücke im Gespräch überbrückst. Ergänze zwei Dinge, die du über den Kunden herausgefunden hast.',
          placeholder:
            'Ausschreibung: …\nAnforderung 1: … → Beleg: …\nAnforderung 2: … → Beleg: …\nAnforderung 3: … → Beleg: …\nAnforderung 4: … → Beleg: …\nDünnste Stelle und meine Überbrückung: …\nZwei Bezüge zum Kunden: …',
          sampleSolution:
            'Für deine Ausschreibung gibt es keine einzig richtige Lösung. So kann ein vollständiges Mapping aussehen:\n\nAusschreibung: Mendix-Entwickler für ein Händlerportal bei einem Großhändler, zwölf Monate.\nAnforderung 1 „Mehrjährige Mendix-Entwicklung" → Beleg: drei Jahre Mendix in vier Projekten, zuletzt ein Lieferantenportal als Lead Developer, live nach vier Monaten.\nAnforderung 2 „Anbindung an SAP" → Beleg: im Lieferantenportal Bestellungen und Stammdaten per REST an SAP angebunden, seit dem Go-live stabil im Betrieb.\nAnforderung 3 „Workshops mit dem Fachbereich" → Beleg: zweitägiger Anforderungs-Workshop mit acht Key-Usern, Ergebnis war ein priorisiertes Backlog.\nAnforderung 4 „Erfahrung mit OData" → Beleg: bisher einmal konsumiert. Das ist meine dünnste Stelle.\nÜberbrückung: „OData habe ich einmal genutzt. Mein Schwerpunkt ist REST mit mehreren produktiven Schnittstellen, die Konzepte sind verwandt, und in die Workflow-Engine habe ich mich zuletzt in zwei Wochen eingearbeitet."\nZwei Bezüge zum Kunden: Das Unternehmen hat im Frühjahr ein Kundenportal auf Mendix gestartet. Jetzt sollen die Händler folgen, es gibt also schon eine Landschaft, auf der ich aufbaue.',
          checklist: [
            'Ich habe eine echte Ausschreibung verwendet, keine erfundene.',
            'Jede der vier Anforderungen hat einen eigenen Beleg mit Projekt und Ergebnis.',
            'Ich habe meine dünnste Stelle benannt und einen Satz, mit dem ich sie überbrücke.',
            'Ich habe zwei konkrete Bezüge zum Kunden notiert, die ich im Gespräch nennen kann.',
            'Zu jedem Beleg könnte ich auf Nachfrage zwei Minuten frei erzählen.',
          ],
        },
      ],
    },
    {
      id: 'quali-pitch',
      title: 'Selbstpräsentation: Mendix, Beratung & KI überzeugend erzählen',
      theory: [
        {
          kind: 'text',
          heading: 'Vierzig Microflows und ein Blick auf die Uhr',
          body: 'Erstgespräch für ein Projekt bei einem Logistikunternehmen. Die Bereichsleiterin sagt: „Erzählen Sie doch kurz, was Sie zuletzt gemacht haben." Du legst los: Domain Model mit vierzig Entitäten, rund vierzig Microflows, drei Java Actions, REST-Schnittstellen, Deployment in der Mendix Cloud. Nach vier Minuten schaut sie auf die Uhr und fragt: „Und was hatte der Kunde am Ende davon?" Darauf hast du keine fertige Antwort.\n\nAlles, was du gesagt hast, war richtig. Es war nur die Antwort für einen Architekten, und gefragt hatte die Bereichsleiterin. Sie wollte wissen, ob du zur Rolle passt und was deine Arbeit bewirkt. In dieser Lektion baust du einen Zwei-Minuten-Pitch, erzählst Projekte als Geschichte mit Ergebnis und lernst, wann der Nutzen und wann die Technik an der Reihe ist.',
        },
        {
          kind: 'text',
          heading: 'Der 2-Minuten-Pitch: Rolle – Relevanz – Beweis',
          body: 'Fast jedes Quali-Gespräch beginnt mit „Erzählen Sie etwas über sich". Diese zwei bis drei Minuten entscheiden über den ersten Eindruck – und sie sind komplett planbar. Baue den Pitch von der Rolle her: Nicht dein Lebenslauf ist der rote Faden, sondern das Anforderungsprofil.\n\nBewährte Struktur: (1) Wer du bist, in einem Satz („IT-Consultant mit Schwerpunkt Mendix und Low-Code"). (2) Was dich für genau diese Rolle qualifiziert – die zwei, drei wichtigsten Übereinstimmungen mit dem Profil. (3) Ein konkreter Beweis, etwa dein letztes relevantes Projekt mit Ergebnis. (4) Warum dich diese Aufgabe reizt. Danach: aufhören und den Ball zurückgeben. Wer nach drei Minuten noch redet, verliert.',
        },
        {
          kind: 'flow',
          title: 'Der 2-Minuten-Pitch in vier Schritten',
          steps: [
            { label: 'Wer du bist', text: 'Ein Satz zu Rolle und Schwerpunkt.' },
            {
              label: 'Was zur Rolle passt',
              text: 'Zwei, drei Übereinstimmungen mit dem Profil.',
            },
            { label: 'Ein Beweis', text: 'Dein letztes relevantes Projekt mit Ergebnis.' },
            { label: 'Warum diese Aufgabe', text: 'Ein Satz dazu, was dich daran reizt.' },
          ],
          caption:
            'Danach aufhören und den Ball zurückgeben. Der rote Faden ist das Anforderungsprofil, nicht der Lebenslauf.',
        },
        {
          kind: 'text',
          heading: 'Projektgeschichten mit STAR erzählen',
          body: 'Auf „Erzählen Sie von einem Projekt" antworten viele mit einer Technologie-Aufzählung. Besser ist eine Geschichte nach STAR: Situation (Kontext in ein, zwei Sätzen), Task (deine konkrete Aufgabe und Verantwortung), Action (was DU getan hast – hier gehören die Mendix-Details hin), Result (das Ergebnis, möglichst messbar: Nutzerzahlen, eingesparte Zeit, eingehaltener Go-live).\n\nZwei Feinheiten: Sage „ich", wo du es warst, und „wir", wo es das Team war – Dauer-„wir" macht deinen Beitrag unsichtbar, Dauer-„ich" wirkt unkollegial. Und wähle die Geschichte passend zur Frage: Für die Technikrunde eine mit Architektur-Tiefe, für die Projektleitung eine mit Stakeholder-Management.',
        },
        {
          kind: 'flow',
          title: 'STAR: eine Projektgeschichte in vier Teilen',
          steps: [
            { marker: 'S', label: 'Situation', text: 'Der Kontext in ein, zwei Sätzen.' },
            { marker: 'T', label: 'Task', text: 'Deine Aufgabe und Verantwortung.' },
            { marker: 'A', label: 'Action', text: 'Was du getan hast, mit den Mendix-Details.' },
            { marker: 'R', label: 'Result', text: 'Das Ergebnis, möglichst mit Zahl.' },
          ],
          caption:
            'Situation und Task bleiben kurz. Die Action zeigt deinen Beitrag, das Result den Nutzen.',
        },
        {
          kind: 'text',
          heading: 'Mendix konkret – aber nutzenorientiert',
          body: 'Der technische Prüfer will Substanz hören: Domain Model und Assoziationen, Microflows vs. Nanoflows, Security (Modulrollen, Entity Access, XPath-Constraints), Integrationen (REST, OData, Java Actions), Deployment (Mendix Cloud, CI/CD). Lass diese Begriffe natürlich in deine Projektgeschichten einfließen, statt sie als Liste aufzusagen.\n\nDie Projektleitung dagegen will Nutzen hören: „Wir haben den Antragsprozess von zwei Wochen auf zwei Tage verkürzt" schlägt „Ich habe 40 Microflows gebaut". Die Kunst ist die Verbindung: erst der Nutzen, dann auf Nachfrage die technische Tiefe. Das ist exakt die Fähigkeit, die du später im Pre-Sales brauchst – und genau so wird sie im Gespräch wahrgenommen.',
        },
        {
          kind: 'text',
          heading: 'Claude & KI: als Stärke positionieren, nicht als Risiko',
          body: 'KI-gestützte Entwicklung ist ein Differenzierungsmerkmal – wenn du sie richtig erzählst. Konkrete, glaubwürdige Einsatzfelder rund um Mendix: Code-Review und Generierung von Java Actions, komplexe XPath- und OQL-Ausdrücke, Testfall-Entwürfe, technische Dokumentation, Aufbereitung von User Stories und Workshop-Agenden. Benenne den Effekt („schneller, weniger Fehler, bessere Doku") statt nur das Tool.\n\nEntscheidend: Adressiere die unausgesprochene Sorge des Kunden, bevor er sie ausspricht. Also immer im selben Atemzug die Leitplanken nennen: Jedes KI-Ergebnis wird von dir geprüft und verantwortet, sensible Kundendaten landen nicht in beliebigen Tools, und du richtest dich nach den KI-Richtlinien des Kunden. So wird aus „Der lässt die KI arbeiten" ein „Der arbeitet moderner als andere – und hat es im Griff".',
        },
        {
          kind: 'pyramid',
          title: 'Die KI-Aussage: Einsatzfelder, Effekt, Leitplanken',
          top: '„Der arbeitet moderner als andere – und hat es im Griff."',
          levels: ['Wirkung', 'Bausteine', 'Konkret'],
          branches: [
            {
              label: 'Einsatzfelder',
              points: [
                'Java Actions entwerfen und reviewen',
                'XPath- und OQL-Ausdrücke',
                'Testfälle und Dokumentation',
              ],
            },
            {
              label: 'Effekt',
              points: ['schneller', 'weniger Fehler', 'bessere Doku'],
            },
            {
              label: 'Leitplanken',
              points: [
                'Jedes Ergebnis von dir geprüft',
                'Keine sensiblen Kundendaten',
                'KI-Richtlinien des Kunden gelten',
              ],
            },
          ],
          caption:
            'Fehlt die rechte Säule, füllt der Kunde die Lücke mit seiner Sorge. Nenne alle drei im selben Atemzug.',
        },
        {
          kind: 'text',
          heading: 'Typische Fehler beim Erzählen – und woran du sie bei dir erkennst',
          body: 'Wer sein Projekt kennt, erzählt es noch lange nicht gut. Die vier häufigsten Muster merkst du meist erst am Gesicht des Gegenübers, deshalb hier die Erkennungszeichen, die du schon beim Üben selbst bemerken kannst:',
        },
        {
          kind: 'table',
          headers: ['Fehler', 'Daran erkennst du ihn bei dir', 'Gegenmittel'],
          rows: [
            [
              'Technikvortrag statt Nutzen',
              'Du zählst Entitäten, Microflows und Module auf, und dein Gegenüber schaut auf die Uhr oder fragt: „Und wozu das Ganze?"',
              'Mit dem Ergebnis für den Kunden beginnen und die Technik auf Nachfrage anbieten.',
            ],
            [
              'Dauer-„wir"',
              'Auf die Frage „Was war Ihr Anteil?" fällt dir zuerst „das Team" ein.',
              'Zu jedem Projekt drei Sätze aufschreiben, die mit „Ich habe …" beginnen.',
            ],
            [
              'Ein Pitch ohne Ende',
              'Du hörst auf, wenn dir nichts mehr einfällt, nicht weil der Gedanke abgeschlossen ist. Laut gesprochen merkst du, dass es deutlich über drei Minuten geht.',
              'Einen festen Schlusssatz bauen („So viel im Überblick. Wo möchten Sie tiefer einsteigen?") und mit der Stoppuhr üben.',
            ],
            [
              'KI nur als Tool-Name',
              'Du sagst „Ich nutze Claude" und machst eine Pause. Der Kunde füllt sie mit seiner Sorge: Kontrollverlust, Datenschutz.',
              'Einsatzfeld, Effekt und Leitplanke im selben Atemzug nennen.',
            ],
          ],
        },
        {
          kind: 'example',
          title: 'Projektfrage: „Was war Ihr letztes Mendix-Projekt?"',
          good: '„Ein Lieferantenportal für einen Maschinenbauer – Ausgangslage: Bestellanfragen liefen per E-Mail und Excel, Durchlaufzeit zwei Wochen. Meine Aufgabe: die Anwendung als Lead Developer konzipieren und bauen. Ich habe das Domain Model entworfen, die Prozesslogik in Microflows umgesetzt, SAP per REST angebunden und das Rechtekonzept über Modulrollen und XPath-Constraints abgebildet. Ergebnis: Go-live nach vier Monaten, Durchlaufzeit heute unter zwei Tagen, rund 800 aktive Nutzer. Gern erzähle ich mehr zur SAP-Anbindung – das war der kniffligste Teil."',
          bad: '„Wir haben da ein Portal gemacht. Also mit Mendix halt, Standard-Sachen: Microflows, Domain Model, bisschen REST. Lief eigentlich ganz gut, war ein größeres Team, ich hab so verschiedene Sachen gemacht."',
          note: 'Die gute Antwort folgt STAR: Ausgangslage, eigene Aufgabe, eigener Beitrag in der Ich-Form, Ergebnis mit Zahlen. Der letzte Satz bietet Tiefe an, statt sie aufzudrängen. In der schlechten Antwort bleibt offen, was du selbst gemacht hast und was dabei herauskam.',
        },
        {
          kind: 'example',
          title: 'Die Bereichsleiterin fragt: „Und was hatte der Kunde am Ende davon?"',
          good: '„Vorher haben die Disponenten Transportaufträge per Mail und Excel weitergegeben, und jeder Auftrag wurde mehrfach abgetippt. Jetzt erfassen die Kunden ihre Aufträge selbst im Portal, und die Disponenten übernehmen sie mit einem Klick ins SAP. Die Erfassung dauert pro Auftrag statt rund zehn Minuten etwa zwei. Wenn Sie wollen, erkläre ich, wie wir die Übernahme ins SAP gelöst haben."',
          bad: '„Wir haben vierzig Microflows und drei Java Actions gebaut, dazu REST-Schnittstellen. Das Ganze läuft in der Mendix Cloud, mit Pipeline und allem, was dazugehört."',
          note: 'Die Bereichsleiterin fragt nach der Wirkung und nicht nach dem Bauplan. Die gute Antwort beschreibt vorher und nachher in ihrer Sprache und hebt sich die Technik für die Nachfrage auf. Die schlechte wiederholt die Aufzählung, die schon die Frage ausgelöst hat.',
        },
        {
          kind: 'example',
          title: 'Der Lead Developer fragt: „Was war an der SAP-Anbindung schwierig?"',
          good: '„Die Stammdaten aus SAP hatten Felder ohne saubere Entsprechung in Mendix, zum Beispiel Materialnummern mit führenden Nullen. Ich habe das Mapping in eine eigene Schicht gelegt, damit das Domain Model sauber bleibt und Änderungen in SAP nur an einer Stelle auffallen. Der Preis dafür: ein zusätzlicher Konvertierungsschritt bei jedem Aufruf."',
          bad: '„Die SAP-Anbindung war schon anspruchsvoll, da muss man sich einfach auskennen. Das ist ein bisschen kompliziert zu erklären."',
          note: 'Hier ist die Technik an der Reihe, weil der Techniker sie angefordert hat. Die gute Antwort nennt ein konkretes Problem, deine Entscheidung und deren Preis. „Kompliziert zu erklären" lässt offen, ob du es verstanden hast.',
        },
        {
          kind: 'example',
          title: 'Der Projektleiter fragt: „Wofür nutzen Sie Claude konkret?"',
          good: '„Für drei Dinge: Entwürfe für Java Actions, die ich Zeile für Zeile prüfe, XPath-Ausdrücke, wenn die Constraints verschachtelt werden, und Testfälle aus den Akzeptanzkriterien. Die gewonnene Zeit gehört den Gesprächen mit dem Fachbereich. Kundendaten gebe ich nicht ein, und was Claude liefert, kommt nie ungeprüft ins Modell."',
          bad: '„Ja, ich nutze Claude schon, ist ziemlich praktisch. Gerade für so Sachen. Wie jeder heute eigentlich."',
          note: 'Drei konkrete Einsatzfelder, der Nutzen für den Kunden und die Leitplanken kommen in einem Atemzug. Bei „wie jeder heute" bleibt offen, was du tust und ob du es unter Kontrolle hast.',
        },
        {
          kind: 'phrases',
          title: 'Sätze zum Mitnehmen',
          items: [
            {
              situation: 'Du beginnst deine Vorstellung',
              phrase:
                'Gern, in zwei Minuten: Ich bin IT-Consultant mit Schwerpunkt Mendix und Low-Code.',
            },
            {
              situation: 'Du stellst die Verbindung zur Rolle her',
              phrase:
                'Sie suchen jemanden, der entwickelt und vor Kunden steht. Genau diese Kombination mache ich heute schon.',
            },
            {
              situation: 'Du beendest den Pitch und gibst das Wort zurück',
              phrase: 'So viel im Überblick. Wo möchten Sie tiefer einsteigen?',
            },
            {
              situation: 'Die Projektleitung fragt nach einem Projekt',
              phrase:
                'Der Antragsprozess dauerte zwei Wochen, heute sind es zwei Tage. Wie wir das gebaut haben, erzähle ich gern.',
            },
            {
              situation: 'Du hast das Ergebnis genannt und willst Technik anbieten',
              phrase:
                'Wenn Sie mögen, gehe ich bei der SAP-Anbindung ins Detail. Das war der kniffligste Teil.',
            },
            {
              situation: 'Du trennst deinen Beitrag von dem des Teams',
              phrase:
                'Das Domain Model habe ich entworfen. Die Oberflächen haben wir im Team gebaut.',
            },
            {
              situation: 'Du erwähnst deinen KI-Einsatz',
              phrase:
                'Ich nutze Claude für Reviews, Testfälle und Doku. Jedes Ergebnis prüfe ich selbst, und Kundendaten bleiben draußen.',
            },
            {
              situation: 'Der Kunde fragt skeptisch nach, was die KI bei dir macht',
              phrase: 'Die KI beschleunigt mich. Verantwortlich für das Ergebnis bleibe ich.',
            },
          ],
        },
        {
          kind: 'keypoints',
          title: 'Das Wichtigste in Kürze',
          points: [
            'Pitch-Struktur: Wer bin ich – was passt zur Rolle – ein Beweis – warum reizt mich das. Maximal drei Minuten.',
            'Projektgeschichten nach STAR erzählen, Ergebnisse quantifizieren, „ich" und „wir" bewusst einsetzen.',
            'Erst Nutzen, dann Technik-Tiefe auf Nachfrage – das ist zugleich die Pre-Sales-Arbeitsprobe.',
            'Mendix-Substanz zeigen: Domain Model, Microflows/Nanoflows, Security, Integrationen, Deployment.',
            'KI-Einsatz offensiv und mit Leitplanken erzählen: geprüfte Ergebnisse, Datenschutz, Kunden-Richtlinien.',
          ],
        },
      ],
      exercises: [
        {
          kind: 'quiz',
          id: 'quali-pitch-q1',
          question:
            'Wofür steht STAR bei Projektbeispielen – und warum ist die Methode im Quali-Gespräch so wirksam?',
          options: [
            {
              text: 'Situation, Task, Action, Result – sie erzwingt eine Geschichte mit deinem konkreten Beitrag und einem Ergebnis statt einer Technologie-Aufzählung.',
              correct: true,
              explanation:
                'Richtig. STAR gibt deiner Antwort einen Spannungsbogen und stellt sicher, dass der Kunde hört, was ER wissen will: Was hast DU getan, und was kam dabei heraus?',
            },
            {
              text: 'Skills, Tools, Architecture, Requirements – die vier Themenblöcke, die man in technischen Interviews abdecken muss.',
              correct: false,
              explanation:
                'Nein – STAR strukturiert Erfahrungsgeschichten: Situation, Task, Action, Result. Es geht um erzählte Projekte, nicht um Themenblöcke.',
            },
            {
              text: 'Die Methode besagt, dass man bei jeder Antwort mit dem Resultat beginnen und die Situation weglassen sollte.',
              correct: false,
              explanation:
                'Ohne kurze Situation fehlt dem Zuhörer der Kontext, um das Resultat einzuordnen. Die Reihenfolge Situation → Task → Action → Result erzeugt genau die Nachvollziehbarkeit, die überzeugt.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'quali-pitch-q2',
          question:
            'Wie positionierst du deinen KI-Einsatz (z.B. Claude) im Qualifizierungsgespräch am besten?',
          options: [
            {
              text: 'Offensiv mit konkreten Einsatzfeldern und messbarem Effekt – und im selben Atemzug mit Leitplanken: geprüfte Ergebnisse, kein Abfluss von Kundendaten, Kunden-Richtlinien.',
              correct: true,
              explanation:
                'Richtig. So wird KI vom Risikothema zum Differenzierungsmerkmal: Du wirkst moderner als andere Kandidaten UND nimmst die Governance-Sorge des Kunden vorweg.',
            },
            {
              text: 'Lieber gar nicht erwähnen – viele Kunden sind skeptisch, und was sie nicht wissen, kann nicht gegen dich verwendet werden.',
              correct: false,
              explanation:
                'Verschweigen verschenkt ein Differenzierungsmerkmal – und wirkt fatal, wenn es später auffällt. Außerdem stand die moderne Arbeitsweise hier sogar im Anforderungsprofil.',
            },
            {
              text: 'Groß herausstellen, dass die KI inzwischen den Großteil der Entwicklung übernimmt und du dadurch deutlich günstiger anbieten kannst.',
              correct: false,
              explanation:
                'Das weckt genau die falschen Assoziationen: Kontrollverlust, Qualitätsrisiko, austauschbare Leistung. Die KI ist dein Werkzeug und Hebel – verantwortlich für das Ergebnis bist du.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'quali-pitch-q3',
          question: 'Wie ist der 2-Minuten-Pitch auf „Erzählen Sie etwas über sich" aufgebaut?',
          options: [
            {
              text: 'Wer ich bin (1 Satz) → was mich für DIESE Rolle qualifiziert → ein konkreter Beweis mit Ergebnis → warum mich die Aufgabe reizt. Danach den Ball zurückgeben.',
              correct: true,
              explanation:
                'Richtig. Der rote Faden ist das Anforderungsprofil, nicht der Lebenslauf – und wer nach drei Minuten noch redet, verliert. Aufhören können ist Teil der Struktur.',
            },
            {
              text: 'Chronologisch vom Berufseinstieg bis heute, damit der Kunde den kompletten Werdegang lückenlos nachvollziehen kann.',
              correct: false,
              explanation:
                'Der chronologische Lebenslauf-Monolog ist der klassische Einstiegs-Fehler: Nach acht Minuten Stationen-Aufzählung weiß der Kunde immer noch nicht, warum du zu SEINER Rolle passt.',
            },
            {
              text: 'Möglichst alle Skills und Technologien aufzählen, damit nichts Relevantes unerwähnt bleibt.',
              correct: false,
              explanation:
                'Eine Skill-Liste bleibt nicht hängen und setzt keine Prioritäten. Zwei, drei Übereinstimmungen mit dem Profil plus ein Beweisprojekt wirken stärker als zwanzig Schlagworte.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'quali-pitch-q4',
          question: 'Wann sagst du in Projektgeschichten „ich" – und wann „wir"?',
          options: [
            {
              text: '„Ich" für den eigenen Beitrag, „wir" für Teamleistungen – bewusst gemischt: Dauer-„wir" macht deinen Anteil unsichtbar, Dauer-„ich" wirkt unkollegial.',
              correct: true,
              explanation:
                'Richtig. Der Prüfer will deinen konkreten Beitrag erkennen können, ohne dass du das Team wegwischst. Die bewusste Mischung zeigt beides: Verantwortung und Teamfähigkeit.',
            },
            {
              text: 'Immer „wir" – Bescheidenheit kommt in Interviews grundsätzlich besser an als Selbstdarstellung.',
              correct: false,
              explanation:
                'Dauer-„wir" ist falsch verstandene Bescheidenheit: Der Kunde kauft DICH, nicht dein früheres Team – und kann bei „wir haben gebaut" nicht beurteilen, was du davon tatsächlich kannst.',
            },
            {
              text: 'Immer „ich" – schließlich geht es im Gespräch ausschließlich um deine Qualifikation.',
              correct: false,
              explanation:
                'Wer ein Vier-Monats-Projekt komplett als Ein-Mann-Show erzählt, wirkt unglaubwürdig und unkollegial. Teamleistungen als solche zu benennen macht die „ich"-Anteile erst glaubhaft.',
            },
          ],
        },
        {
          kind: 'scenario',
          id: 'quali-pitch-s1',
          situation:
            'Du erwähnst im Gespräch, dass du KI-gestützt entwickelst. Der Projektleiter lehnt sich zurück und fragt spitz: „Das heißt, die KI schreibt Ihren Code – wofür bezahlen wir dann eigentlich Sie?"',
          choices: [
            {
              text: '„Gute Frage – Sie bezahlen für das Ergebnis und die Verantwortung. Die KI beschleunigt mich bei Routinearbeit: Java-Action-Entwürfe, Testfälle, Doku. Architektur, Domain Model und jede fachliche Entscheidung bleiben bei mir, und jedes generierte Artefakt prüfe ich, bevor es ins Projekt geht. Unterm Strich bekommen Sie dadurch mehr geprüfte Leistung pro Tag – und Kundendaten gebe ich grundsätzlich nicht in KI-Tools, ohne dass Ihre Richtlinien das ausdrücklich erlauben."',
              quality: 'best',
              feedback:
                'Sehr gut: Du nimmst die Provokation sportlich, verschiebst den Fokus auf Ergebnis und Verantwortung, nennst konkrete Einsatzfelder und adressierst Qualität und Datenschutz unaufgefordert. Genau diese Souveränität sucht der Kunde auch für Pre-Sales-Situationen.',
            },
            {
              text: '„Nein, nein, so viel nutze ich die KI gar nicht – das meiste mache ich natürlich klassisch von Hand."',
              quality: 'bad',
              feedback:
                'Du knickst ein und entwertest deine eigene Aussage von vorhin – das wirkt unsicher und inkonsistent. Außerdem verlierst du das Differenzierungsmerkmal, das du gerade erst aufgebaut hast.',
            },
            {
              text: '„Die KI ist nur ein Werkzeug, so wie eine IDE auch. Das machen heute doch alle so."',
              quality: 'ok',
              feedback:
                'Die Richtung stimmt (Werkzeug-Framing), aber die Antwort bleibt defensiv und pauschal: kein konkreter Nutzen, keine Leitplanken, keine Verantwortungsübernahme. Die Chance, aus der kritischen Frage einen Punktgewinn zu machen, bleibt liegen.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'quali-pitch-f1',
          task: 'Schreibe deinen eigenen 2-Minuten-Pitch für die Rolle „Consultant & Mendix-Entwickler mit Pre-Sales- und Workshop-Anteil" auf – nach der Struktur: Wer bin ich / Was passt zur Rolle / Ein Beweis / Warum reizt mich das. Sprich ihn danach am besten einmal laut (Trainingscenter: Pitch-Timer, 90 Sekunden).',
          placeholder:
            'Wer ich bin: …\nWas zur Rolle passt: …\nMein Beweis: …\nWarum mich die Rolle reizt: …',
          sampleSolution:
            'Wer ich bin: „Ich bin IT-Consultant mit Schwerpunkt Low-Code und entwickle seit drei Jahren hauptsächlich mit Mendix."\nWas zur Rolle passt: „Ihre Rolle verbindet Entwicklung, Workshops und Pre-Sales – genau diese Kombination lebe ich heute schon: Ich baue Anwendungen selbst und stehe gleichzeitig regelmäßig vor Kunden."\nMein Beweis: „Zuletzt habe ich ein Lieferantenportal mit SAP-Anbindung als Lead Developer verantwortet – Go-live nach vier Monaten, 800 Nutzer – und parallel die Pre-Sales-Demos gehalten, aus denen zwei Folgeaufträge entstanden sind. In der Entwicklung nutze ich Claude als KI-Werkzeug für Reviews, Tests und Doku – mit klaren Leitplanken."\nWarum die Rolle: „Mich reizt, dass ich hier beides einbringen kann – und ein längerfristiges Engagement gibt mir die Möglichkeit, nicht nur zu bauen, sondern Ihre Mendix-Landschaft wirklich mitzugestalten."',
          checklist: [
            'Ich habe alle vier Bausteine (Wer – Passung – Beweis – Motivation) abgedeckt.',
            'Mein Beweis enthält ein konkretes Projekt mit einem Ergebnis.',
            'Die Kombination Entwicklung + Pre-Sales/Workshops kommt explizit vor.',
            'Der KI-Einsatz ist erwähnt – inklusive Leitplanken.',
            'Laut gesprochen bleibe ich unter drei Minuten.',
          ],
        },
        {
          kind: 'scenario',
          id: 'quali-pitch-s2',
          situation:
            'Kick-off bei einem neuen Kunden, einem Stadtwerk. Am Tisch sitzen zwölf Leute aus Fachbereich, IT und Einkauf, die meisten kennen dich nicht. Die Projektleiterin sagt: „Stellen Sie sich doch bitte kurz vor, damit alle wissen, wer Sie sind." Du hast etwa eine halbe Minute.',
          choices: [
            {
              text: '„Zu mir gibt es nicht viel zu sagen, ich bin der Entwickler. Die Details stehen im Projektsteckbrief, den Sie alle bekommen haben. Von mir aus können wir direkt in die Agenda einsteigen."',
              quality: 'bad',
              feedback:
                'Bescheiden gemeint, aber du verschenkst den ersten Eindruck vor zwölf Leuten, mit denen du monatelang arbeiten wirst. Wer sich nicht vorstellt, wird als „der Externe" einsortiert. Dreißig Sekunden mit Rolle, Beweis und Ausblick reichen.',
            },
            {
              text: '„Ich mache seit sechs Jahren IT-Beratung, davon drei Jahre Mendix, bin Advanced-zertifiziert und habe Erfahrung mit REST, OData, Java Actions und CI/CD. Ich freue mich auf das Projekt."',
              quality: 'ok',
              feedback:
                'Alles richtig, aber es ist eine Skill-Liste für einen Architekten. Der Fachbereich kann mit OData und CI/CD wenig anfangen und erfährt nicht, was du für ihn tust. Ein Projekt mit Ergebnis bleibt besser hängen als sechs Fachbegriffe.',
            },
            {
              text: '„Ich baue Ihr Portal in Mendix. Zuletzt habe ich ein ähnliches für einen Maschinenbauer gebaut, das läuft heute mit 800 Nutzern. Mit Ihnen kläre ich ab nächster Woche die Abläufe im Workshop."',
              quality: 'best',
              feedback:
                'Die Bausteine des Pitchs funktionieren auch in dreißig Sekunden und außerhalb des Interviews: wer du in diesem Projekt bist, ein Beweis mit Zahl und was die Runde von dir zu erwarten hat. Der Fachbereich weiß danach, wofür er dich ansprechen kann.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'quali-pitch-f2',
          task: 'Transfer auf deinen Alltag: Nimm das Projekt, an dem du gerade arbeitest oder zuletzt gearbeitet hast, und erzähle es so, wie du es einer Bereichsleiterin erzählen würdest, die nicht aus der IT kommt: Ausgangslage, dein Beitrag, Ergebnis für den Kunden – in höchstens vier Sätzen und ohne Fachbegriffe. Ergänze danach die eine technische Entscheidung, die du auf Nachfrage erklären würdest, mit Grund und Preis.',
          placeholder:
            'Mein Projekt: …\nAusgangslage: …\nMein Beitrag: „Ich habe …"\nErgebnis für den Kunden: …\nBei Nachfrage – Entscheidung, Grund, Preis: …',
          sampleSolution:
            'Für dein Projekt gibt es keine einzig richtige Lösung. So kann eine Antwort aussehen:\n\nMein Projekt: ein Kundenportal für einen Großhändler.\nAusgangslage: „Händler haben ihre Bestellungen per Telefon und Fax aufgegeben, im Innendienst wurde alles von Hand erfasst."\nMein Beitrag: „Ich habe die Anwendung als Lead Developer konzipiert und gebaut und die Anbindung an das Warenwirtschaftssystem verantwortet."\nErgebnis für den Kunden: „Die Händler bestellen jetzt rund um die Uhr selbst, und der Innendienst erfasst nichts mehr von Hand."\nBei Nachfrage: „Ich habe die Preisberechnung nicht im Portal nachgebaut, sondern bei jeder Bestellung aus dem Warenwirtschaftssystem abgefragt. Grund: Es gibt nur eine Wahrheit für die Preise. Preis dafür: Das Portal ist bei einem Ausfall der Schnittstelle eingeschränkt."',
          checklist: [
            'Meine vier Sätze kommen ohne Fachbegriffe aus.',
            'Das Ergebnis beschreibt, was sich für den Kunden geändert hat, nicht was ich gebaut habe.',
            'Mein Beitrag ist als „Ich habe …" formuliert.',
            'Die technische Entscheidung enthält einen Grund und einen Preis.',
            'Laut gesprochen brauche ich für die vier Sätze unter einer Minute.',
          ],
        },
      ],
    },
    {
      id: 'quali-projects',
      title: 'Struktur-Methoden: SEAT für dich, STAR für deine Projekte',
      theory: [
        {
          kind: 'text',
          heading: 'Ein paar Sätze für den Bereichsleiter',
          body: 'Zweites Gespräch bei einem Energieversorger, die Runde läuft seit zwanzig Minuten gut. Dann kommt der Bereichsleiter dazu, setzt sich und sagt: „Entschuldigung, ich komme aus einem anderen Termin und habe Ihr Profil nicht gelesen. Wer sind Sie, in ein paar Sätzen?" Du fängst bei deinem Studium an, springst zum aktuellen Projekt, erwähnst zwei Technologien, kommst auf dein erstes Systemhaus zurück und endest mit: „Ja, so ungefähr."\n\nDu kennst deinen Werdegang besser als jeder andere im Raum. Gefehlt hat ein Gerüst, das auch dann trägt, wenn die Frage unerwartet kommt. Diese Lektion gibt dir zwei davon: SEAT für die Vorstellung deiner Person und STAR für jede Projektgeschichte, dazu die Regeln, an denen die meisten Vorstellungen scheitern.',
        },
        {
          kind: 'text',
          body: 'Unter Druck fällt jeder auf seine Struktur zurück – oder auf das Fehlen einer. In der vorigen Lektion hast du gelernt, WAS in deinen Pitch gehört. Diese Lektion gibt dir zwei Gerüste an die Hand, mit denen du Inhalte jederzeit abrufbar machst: SEAT für deine Selbstpräsentation als Ganzes und STAR für jede einzelne Projektgeschichte.\n\nDer Unterschied: SEAT ist dein Gerüst für die Antwort auf „Erzählen Sie etwas über sich" – und in der Vorbereitung zugleich ein Vollständigkeits-Check. STAR ist ein Erzählmuster – es gibt jeder Projektantwort live im Gespräch einen Anfang, eine Mitte und ein Ende.',
        },
        {
          kind: 'text',
          heading: 'Die SEAT-Methode nach Richard McMunn',
          body: 'SEAT stammt vom britischen Interview-Coach Richard McMunn (How2Become), der die Methode auf seinem YouTube-Kanal für die häufigste Einstiegsfrage überhaupt lehrt: „Tell me about yourself". SEAT steht für Skills, Experience, Achievements und Type of Person:\n\nS – Skills: Steig mit den zwei, drei Fähigkeiten und Qualitäten ein, die DIESE Rolle laut Ausschreibung braucht.\nE – Experience: Wo hast du das angewendet? Hierher gehören auch Ausbildung, Zertifizierungen und aktuelle Weiterbildungen.\nA – Achievements: Ein konkreter Erfolg, möglichst mit Zahl – Zahlen bleiben hängen und zeigen das Ausmaß deines Einflusses.\nT – Type of Person: Was für ein Mensch bist du bei der Arbeit – passend zu dem, was der Kunde sucht – und was bekommt er konkret, wenn er dich einsetzt? Das ist dein Schlusssatz.\n\nDie Reihenfolge S-E-A-T ist ein guter roter Faden, weil sie mit dem Nutzen für den Kunden endet. Lerne aber keinen Text auswendig, sondern die vier Bausteine – dann klingt es frei statt abgelesen. In der Vorbereitung dient SEAT zugleich als Check: Fehlt ein Baustein, wirkt die Vorstellung unvollständig. Am häufigsten fehlen das Achievement (ein messbares Ergebnis) und der T-Abschluss – viele hören einfach auf zu reden, statt zu sagen, was der Kunde von ihnen hat.\n\nWichtig beim T: „Type of Person" heißt nicht, Adjektive aufzuzählen. „Teamfähig und belastbar" behauptet jeder. Stark wird der T-Satz erst, wenn er sich auf das stützt, was du bei S, E und A gerade belegt hast.',
        },
        {
          kind: 'flow',
          title: 'SEAT: deine Vorstellung in vier Bausteinen',
          steps: [
            {
              marker: 'S',
              label: 'Skills',
              text: 'Zwei, drei Fähigkeiten, die diese Rolle braucht.',
            },
            {
              marker: 'E',
              label: 'Experience',
              text: 'Wo du sie angewendet hast, dazu Ausbildung und Zertifikate.',
            },
            {
              marker: 'A',
              label: 'Achievements',
              text: 'Ein konkreter Erfolg, möglichst mit Zahl.',
            },
            {
              marker: 'T',
              label: 'Type of Person',
              text: 'Wie du arbeitest und was der Kunde davon hat.',
            },
          ],
          caption:
            'SEAT nach Richard McMunn. Die Reihenfolge endet mit dem Nutzen für den Kunden: Das T ist dein Schlusssatz.',
        },
        {
          kind: 'table',
          headers: ['SEAT-Baustein', 'Leitfrage', 'Beispiel Consultant & Mendix'],
          rows: [
            [
              'Skills (Fähigkeiten)',
              'Was kann ich, das DIESE Rolle braucht?',
              'Mendix-Entwicklung (Domain Model, Microflows, Integrationen), Anforderungs-Workshops moderieren, Pre-Sales-Demos, KI-gestütztes Arbeiten mit Claude',
            ],
            [
              'Experience (Erfahrung & Ausbildung)',
              'Wo und wie lange habe ich es angewendet – und was belegt meine Qualifikation?',
              'Sechs Jahre IT-Consulting, davon drei Jahre Mendix in Fertigung und Handel – als Lead Developer und im direkten Kundenkontakt; Mendix-Advanced-Zertifizierung, laufende Weiterbildung zu KI-gestützter Entwicklung',
            ],
            [
              'Achievements (Erfolg)',
              'Welcher eine Erfolg kam messbar dabei heraus?',
              'Lieferantenportal live nach vier Monaten, 800 Nutzer, Durchlaufzeit von zwei Wochen auf zwei Tage; zwei Folgeaufträge aus Pre-Sales-Demos',
            ],
            [
              'Type of Person (Typ & Nutzen)',
              'Wie arbeite ich – und was bekommt der Kunde, wenn er mich einsetzt?',
              '„Ich bin jemand, der Technik und Fachbereich zusammenbringt und Anforderungen schnell in lauffähige Prototypen übersetzt. Für Ihr Projekt heißt das: früh sichtbare Ergebnisse und ein Fachbereich, der mitzieht."',
            ],
          ],
        },
        {
          kind: 'text',
          heading: 'Richards Regeln für die Selbstvorstellung',
          body: 'Neben dem SEAT-Gerüst gibt Richard McMunn eine Handvoll Regeln mit, an denen die meisten Vorstellungen scheitern:\n\n1. Maßschneidern statt Standardtext: Lies die Ausschreibung, markiere die wichtigsten Anforderungen und wähle Skills und Achievement genau danach aus. Dieselbe Vorstellung für jeden Kunden ist eine schwache Vorstellung.\n2. Kurz bleiben: rund zwei Minuten, als Kurzfassung 60 Sekunden. Danach aufhören und den Ball zurückgeben.\n3. Kein Lebenslauf-Vortrag: „Das meiste steht ja in meinem Lebenslauf" plus ein paar unbelegte Adjektive wie „fleißig" und „teamfähig" bringt laut Richard null Punkte. Der Interviewer hat den Lebenslauf gelesen – er will hören, was du daraus machst.\n4. Keine Lebensgeschichte: Chronologisch von der Schule bis heute zu erzählen, versteckt die relevanten Punkte in der Masse.\n5. Privates nur am Rand: Hobbys höchstens in einem Satz und nur, wenn sie etwas über dich in der Rolle aussagen (etwa Weiterbildung oder Teamsport).\n6. Mit dem Nutzen enden: Der letzte Satz sagt, was der Kunde bekommt, wenn er dich einsetzt – das ist der T-Baustein.\n7. Laut üben: mehrmals, vor dem Spiegel, mit einer vertrauten Person oder mit der Aufnahme-Funktion im Trainingscenter. Was du nie laut gesagt hast, klingt im Gespräch holprig.',
        },
        {
          kind: 'text',
          heading: 'Typische Fehler – woran du sie bei dir erkennst',
          body: 'Richards Regeln lesen sich leicht und sind im Gespräch schwer einzuhalten. Diese vier Muster zeigen sich meist beim lauten Üben:',
        },
        {
          kind: 'table',
          headers: ['Fehler', 'Daran erkennst du ihn bei dir', 'Gegenmittel'],
          rows: [
            [
              'SEAT ohne Beleg',
              'Dein T-Satz besteht aus „teamfähig" und „belastbar", und auf Nachfrage fällt dir kein Beispiel ein.',
              'Den T-Satz aus Experience und Achievement ableiten: Was davon kann der Kunde nachprüfen?',
            ],
            [
              'STAR ohne Ergebnis',
              'Situation und Action erzählst du ausführlich, das Ergebnis kommt als Nebensatz oder gar nicht.',
              'Vor dem Erzählen die Zahl für das Result festlegen und die Geschichte darauf zulaufen lassen.',
            ],
            [
              'Nur die lange Version',
              'Auf „Was war Ihr letztes Projekt?" folgt ein Vortrag von fünf Minuten, und das Gegenüber setzt zum Unterbrechen an.',
              'Jede Geschichte in einer 60-Sekunden-Fassung üben und danach Tiefe anbieten.',
            ],
            [
              'Projekte ohne Learning',
              'Auf „Was würden Sie heute anders machen?" sagst du „eigentlich nichts" oder nennst einen Schuldigen.',
              'Zu jedem Projekt ein echtes Learning aufschreiben, mit dem, was du seitdem anders machst.',
            ],
          ],
        },
        {
          kind: 'example',
          title: 'Frage: „Erzählen Sie doch etwas über sich" – SEAT statt Lebenslauf',
          good: '„Gern. [S] Ich bin IT-Consultant mit Schwerpunkt Mendix – meine Stärken sind die Entwicklung selbst und die Arbeit direkt mit dem Fachbereich, also Workshops und Demos. [E] Das mache ich seit sechs Jahren, die letzten drei fast ausschließlich mit Mendix in Fertigung und Handel, zuletzt als Lead Developer; die Advanced-Zertifizierung habe ich letztes Jahr abgelegt. [A] Mein letztes Projekt war ein Lieferantenportal mit SAP-Anbindung: live nach vier Monaten, heute rund 800 Nutzer, und die Durchlaufzeit für Bestellanfragen ist von zwei Wochen auf zwei Tage gesunken. [T] Ich bin jemand, der Technik und Fachbereich zusammenbringt – für Ihr Projekt heißt das: früh sichtbare Ergebnisse und Anwender, die mitziehen. Genau deshalb reizt mich die Rolle."',
          bad: '„Also, das meiste steht ja schon in meinem Lebenslauf. Ich habe nach dem Abi Informatik studiert, war dann drei Jahre bei einem Systemhaus, danach bei einer Beratung, und seit 2023 mache ich eben Mendix. Ich bin fleißig, teamfähig und belastbar. In meiner Freizeit fahre ich gern Rennrad und koche viel. Ja, das wär\'s eigentlich."',
          note: 'In der guten Antwort ist jeder der vier Bausteine zu hören, und der T-Satz stützt sich auf das, was davor belegt wurde. Die schlechte Antwort macht mehrere von Richards Fehlern auf einmal: Verweis auf den Lebenslauf, Chronologie, unbelegte Adjektive und Hobbys ohne Bezug zur Rolle.',
        },
        {
          kind: 'text',
          heading: 'Dein Projekt-Portfolio: drei Geschichten reichen',
          body: 'Du brauchst nicht zwanzig Projekte parat – du brauchst drei bis vier, die zusammen alle Kernanforderungen der Rolle abdecken. Wähle sie gezielt: eines mit technischer Tiefe (für den Architekten), eines mit Stakeholder- oder Workshop-Anteil (für die Projektleitung), eines mit sichtbarem Geschäftsnutzen (für alle).\n\nBereite jedes als STAR-One-Pager vor: Situation in ein, zwei Sätzen, deine Aufgabe, dein konkreter Beitrag, das messbare Ergebnis – plus ein Learning. Und übe zwei Versionen: die 60-Sekunden-Kurzfassung für den Gesprächsfluss und den Deep-Dive für Nachfragen. Wer nur die lange Version kann, erzählt Monologe; wer nur die kurze kann, wirkt bei Nachfragen hohl.',
        },
        {
          kind: 'text',
          heading: 'Der Deep-Dive: wenn der Architekt tiefer bohrt',
          body: 'Im Deep-Dive überzeugst du nicht mit Vollständigkeit, sondern mit Entscheidungen: „Wir standen vor der Wahl, die SAP-Anbindung über REST oder über eine Middleware zu lösen. Ich habe REST direkt gewählt, weil …, der Preis dafür war …" Wer Trade-offs benennen kann, hat das Projekt wirklich verantwortet – das lässt sich nicht vortäuschen.\n\nZwei Grenzen gehören dazu: Erstens ehrlich sagen, was du heute anders machen würdest – ein reflektiertes Learning wirkt stärker als behauptete Fehlerlosigkeit. Zweitens Vertraulichkeit wahren: Kundennamen nur nennen, wenn sie öffentlich bekannt oder freigegeben sind, Zahlen notfalls als Größenordnung („ein dreistelliger Nutzerkreis"). Diskretion ist kein Hindernis, sondern ein Qualitätssignal – der Kunde sieht daran, wie du später über IHN sprechen wirst.',
        },
        {
          kind: 'flow',
          title: 'Eine Entscheidung im Deep-Dive erzählen',
          steps: [
            { label: 'Die Wahl', text: 'Zwischen welchen Wegen ihr standet.' },
            { label: 'Deine Entscheidung', text: 'Was du gewählt hast und warum.' },
            { label: 'Der Preis', text: 'Was diese Entscheidung gekostet hat.' },
            { label: 'Das Learning', text: 'Was du heute anders machen würdest.' },
          ],
          caption:
            'Wer Alternative, Grund und Preis nennen kann, hat das Projekt verantwortet und nicht nur begleitet.',
        },
        {
          kind: 'example',
          title:
            'Der Architekt fragt: „Warum haben Sie die SAP-Anbindung direkt über REST gebaut?"',
          good: '„Wir standen vor der Wahl: REST direkt oder über eine Middleware. Ich habe REST gewählt, weil der Kunde keine Middleware hatte und es nur vier Schnittstellen waren. Der Preis dafür: Fehlerbehandlung und Wiederholungen liegen im Mendix-Modell und nicht in einer eigenen Schicht. Bei zehn Schnittstellen würde ich anders entscheiden."',
          bad: '„REST ist einfach der Standard, da gibt es keine Alternative. Das macht man in Mendix halt so."',
          note: 'Alternative, Grund, Preis und die Grenze der eigenen Entscheidung: So klingt jemand, der das Projekt verantwortet hat. „Da gibt es keine Alternative" ist falsch, und der Architekt kennt mindestens eine.',
        },
        {
          kind: 'example',
          title: 'Frage: „Was bringen Sie konkret für diese Rolle mit?"',
          good: '„Drei Dinge: Erstens die Mendix-Entwicklung selbst – Domain Model, Microflows, Integrationen, zuletzt als Lead Developer. Zweitens Erfahrung vor dem Kunden: Ich moderiere regelmäßig Anforderungs-Workshops und halte Pre-Sales-Demos, aus den letzten beiden sind Folgeaufträge entstanden. Drittens eine moderne Arbeitsweise: KI-gestützt mit Claude, mit klaren Leitplanken. Fachlich halte ich mich über die Mendix-Zertifizierungspfade aktuell – die Advanced-Prüfung habe ich letztes Jahr gemacht."',
          bad: '„Ich bin sehr teamfähig, belastbar und lernbereit. Ich arbeite strukturiert und eigenverantwortlich, und ich würde sagen, ich bin ein kommunikativer Mensch. Technisch kenne ich mich gut aus, da müssen Sie sich keine Sorgen machen."',
          note: 'Drei angekündigte Punkte, jeder mit einem Beleg, den der Kunde nachprüfen könnte. Die schlechte Antwort besteht aus Eigenschaften, die jeder Kandidat von sich behauptet, und „da müssen Sie sich keine Sorgen machen" ersetzt keinen Beleg.',
        },
        {
          kind: 'phrases',
          title: 'Sätze zum Mitnehmen',
          items: [
            {
              situation: 'Jemand fragt unerwartet: „Wer sind Sie?"',
              phrase:
                'Ich bin IT-Consultant mit Schwerpunkt Mendix. Meine Stärken sind die Entwicklung und die Arbeit direkt mit dem Fachbereich.',
            },
            {
              situation: 'Du nennst deinen Erfolg, das A in SEAT',
              phrase:
                'Das Portal war nach vier Monaten live, heute arbeiten rund 800 Nutzer damit.',
            },
            {
              situation: 'Du schließt die Vorstellung mit dem T-Satz',
              phrase:
                'Ich bin jemand, der Technik und Fachbereich zusammenbringt. Für Ihr Projekt heißt das: früh sichtbare Ergebnisse.',
            },
            {
              situation: 'Du hast ein Projekt in 60 Sekunden erzählt',
              phrase: 'Das war die Kurzfassung. An welcher Stelle soll ich ins Detail gehen?',
            },
            {
              situation: 'Der Architekt fragt, warum du etwas so gelöst hast',
              phrase:
                'Wir standen vor der Wahl: REST direkt oder über eine Middleware. Ich habe REST gewählt, weil … Der Preis dafür war …',
            },
            {
              situation: 'Frage, was du heute anders machen würdest',
              phrase:
                'Ich würde die Schnittstelle früher gegen echte Daten testen. Im Folgeprojekt habe ich das ab dem ersten Sprint so gemacht.',
            },
            {
              situation: 'Du darfst den Namen eines früheren Kunden nicht nennen',
              phrase:
                'Den Namen kann ich nicht nennen. Es war ein Maschinenbauer mit einem dreistelligen Nutzerkreis.',
            },
          ],
        },
        {
          kind: 'keypoints',
          title: 'Das Wichtigste in Kürze',
          points: [
            'SEAT nach Richard McMunn (Skills, Experience, Achievements, Type of Person) als Gerüst für „Erzählen Sie etwas über sich" – Bausteine lernen, keinen Text.',
            'Der T-Baustein ist dein Schlusssatz: wie du arbeitest und was der Kunde davon hat – belegt durch S, E und A statt durch Adjektive.',
            'Maßgeschneidert auf die Ausschreibung, rund zwei Minuten, kein Lebenslauf-Vortrag, keine Lebensgeschichte – und vorher laut üben.',
            'Drei bis vier Projekte als Portfolio, die zusammen alle Kernanforderungen abdecken – je als 60-Sekunden- und als Deep-Dive-Version.',
            'Jede Projektgeschichte nach STAR, mit messbarem Ergebnis und einem Learning.',
            'Im Deep-Dive Entscheidungen und Trade-offs erzählen – das unterscheidet Verantwortung von Mitgelaufen-Sein.',
            'Vertraulichkeit wahren: Diskretion über frühere Kunden ist deine Arbeitsprobe für den Umgang mit diesem Kunden.',
          ],
        },
      ],
      exercises: [
        {
          kind: 'quiz',
          id: 'quali-projects-q1',
          question: 'Wofür steht SEAT – und wie setzt du die Methode am wirksamsten ein?',
          options: [
            {
              text: 'Skills, Experience, Achievements, Type of Person – als roter Faden für „Erzählen Sie etwas über sich", der mit dem Nutzen für den Kunden endet. Gelernt werden die Bausteine, nicht ein Wortlaut.',
              correct: true,
              explanation:
                'Richtig. SEAT gibt deiner Vorstellung eine Struktur und dient in der Vorbereitung als Check. Am häufigsten fehlen das Achievement (ein messbares Ergebnis) und der T-Abschluss (was der Kunde von dir hat).',
            },
            {
              text: 'Situation, Evidence, Action, Transfer – ein Erzählmuster, mit dem man jede Interviewfrage live strukturiert.',
              correct: false,
              explanation:
                'Nein – das Erzählmuster für Geschichten ist STAR (Situation, Task, Action, Result). SEAT steht für Skills, Experience, Achievements, Type of Person und strukturiert deine Selbstvorstellung.',
            },
            {
              text: 'Ein Text, den man Wort für Wort auswendig lernt und in jedem Gespräch identisch vorträgt.',
              correct: false,
              explanation:
                'Auswendig gelernte Texte klingen abgelesen und passen nie genau auf die Rolle. Lerne die vier Bausteine und schneide Skills und Achievement jedes Mal auf die Ausschreibung zu.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'quali-projects-q5',
          question: 'Was gehört in den T-Baustein („Type of Person") deiner Selbstvorstellung?',
          options: [
            {
              text: 'Wie du arbeitest – passend zu dem, was der Kunde sucht – und was er konkret bekommt, wenn er dich einsetzt. Gestützt auf das, was du bei S, E und A belegt hast.',
              correct: true,
              explanation:
                'Richtig. Der T-Satz ist dein Abschluss und beantwortet die unausgesprochene Frage „Was haben wir davon?". Glaubwürdig wird er, weil du ihn vorher mit Erfahrung und Erfolg belegt hast.',
            },
            {
              text: 'Eine Liste positiver Eigenschaften: fleißig, teamfähig, belastbar, lernbereit.',
              correct: false,
              explanation:
                'Unbelegte Adjektive sagt jeder – laut Richard McMunn bringen sie null Punkte. Der Interviewer will einen Typ sehen, der zur Rolle passt, und einen Nutzen, keinen Selbstlob-Katalog.',
            },
            {
              text: 'Deine Hobbys und dein Privatleben, damit der Interviewer dich als Mensch kennenlernt.',
              correct: false,
              explanation:
                'Privates gehört höchstens in einen Nebensatz und nur, wenn es etwas über dich in der Rolle aussagt. Der T-Baustein beschreibt dich bei der Arbeit und deinen Nutzen für den Kunden.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'quali-projects-q2',
          question:
            'Wie stellst du dein Projekt-Portfolio für das Qualifizierungsgespräch zusammen?',
          options: [
            {
              text: 'Drei bis vier Projekte, die zusammen die Kernanforderungen abdecken – jedes als 60-Sekunden-Kurzfassung UND als Deep-Dive vorbereitet.',
              correct: true,
              explanation:
                'Richtig. Gezielte Auswahl schlägt Masse: eine Geschichte mit Technik-Tiefe, eine mit Workshop-/Stakeholder-Anteil, eine mit Geschäftsnutzen – und jede in zwei Längen abrufbar.',
            },
            {
              text: 'Möglichst alle Projekte chronologisch durchgehen, damit der Kunde den kompletten Werdegang nachvollziehen kann.',
              correct: false,
              explanation:
                'Das ist der klassische Lebenslauf-Monolog: Der Zuhörer steigt aus, und die relevanten Projekte gehen in der Masse unter. Der Kunde will Passung sehen, nicht Vollständigkeit.',
            },
            {
              text: 'Nur das technisch beeindruckendste Projekt in voller Tiefe – Qualität schlägt Quantität.',
              correct: false,
              explanation:
                'Ein einziges Projekt deckt selten alle Prüfkriterien ab: Die Projektleitung will auch Stakeholder-Kompetenz sehen, der Vertrieb Pre-Sales-Nähe. Außerdem wirkt ein Ein-Projekt-Profil schnell schmal.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'quali-projects-q3',
          question: 'Womit überzeugst du im technischen Deep-Dive am stärksten?',
          options: [
            {
              text: 'Mit Entscheidungen und Trade-offs: „Wir standen vor der Wahl X oder Y, ich habe X gewählt, weil …, der Preis dafür war …" – das lässt sich nicht vortäuschen.',
              correct: true,
              explanation:
                'Richtig. Wer Alternativen, Gründe und Konsequenzen benennen kann, hat das Projekt wirklich verantwortet. Vollständige Feature-Aufzählungen dagegen kann auch jemand liefern, der nur dabeisaß.',
            },
            {
              text: 'Mit maximaler Vollständigkeit: jedes verwendete Modul, jede Bibliothek und jede Einstellung des Projekts aufzählen können.',
              correct: false,
              explanation:
                'Vollständigkeit beweist Gedächtnis, nicht Verantwortung. Der Architekt will erkennen, ob du Entscheidungen getroffen und ihre Konsequenzen getragen hast – genau da trennt sich Lead von Mitläufer.',
            },
            {
              text: 'Mit dem Beharren darauf, dass im Projekt alles fehlerfrei lief und es nichts zu verbessern gab.',
              correct: false,
              explanation:
                'Behauptete Fehlerlosigkeit wirkt unreflektiert oder unehrlich. Ein echtes Learning („heute würde ich früher gegen reale Daten testen") ist im Deep-Dive ein Stärke-Signal, kein Makel.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'quali-projects-q4',
          question:
            'Wie gehst du in Projektgeschichten mit Kundennamen und vertraulichen Zahlen um?',
          options: [
            {
              text: 'Namen nur, wenn öffentlich bekannt oder freigegeben; Zahlen notfalls als Größenordnung – Diskretion ist ein Qualitätssignal, denn der Kunde sieht daran, wie du über IHN sprechen wirst.',
              correct: true,
              explanation:
                'Richtig. Vertraulichkeit ist kein Hindernis beim Erzählen, sondern eine Arbeitsprobe: „Ein Maschinenbauer, dreistelliger Nutzerkreis" transportiert alles Nötige – ohne Projektgeheimnisse preiszugeben.',
            },
            {
              text: 'Möglichst viele bekannte Kundennamen nennen – Name-Dropping belegt die Qualität deiner Referenzen am besten.',
              correct: false,
              explanation:
                'Unfreigegebenes Name-Dropping beeindruckt kurz und schadet dauerhaft: Der Zuhörer denkt unweigerlich „so redet der später auch über uns". Ergebnisse überzeugen, nicht Logos.',
            },
            {
              text: 'Interna früherer Kunden gezielt teilen, wenn danach gefragt wird – schließlich zeigt das Insiderwissen und Marktkenntnis.',
              correct: false,
              explanation:
                'Genau das ist die Falle bei Fragen nach früheren Kunden oder Wettbewerbern: Wer Interna ausplaudert, disqualifiziert sich sofort. Die souveräne Antwort: Interna bleiben vertraulich – geteilt wird allgemeine Branchenerfahrung.',
            },
          ],
        },
        {
          kind: 'scenario',
          id: 'quali-projects-s1',
          situation:
            'Im Deep-Dive zu deinem Lieferantenportal fragt der Architekt: „Klingt rund. Und was würden Sie heute anders machen, wenn Sie das Projekt noch einmal starten könnten?"',
          choices: [
            {
              text: '„Zwei Dinge: Ich würde die SAP-Schnittstelle früher gegen reale Daten testen – wir haben zu lange mit Mock-Daten gearbeitet und dadurch am Ende zwei Wochen verloren. Und ich würde das Berechtigungskonzept von Anfang an mit dem Fachbereich durchspielen statt es nachträglich zu verfeinern. Beides habe ich im Folgeprojekt so gemacht, das lief deutlich glatter."',
              quality: 'best',
              feedback:
                'Sehr gut: konkrete Entscheidungen, ehrliche Einordnung der Konsequenz und der Beleg, dass aus dem Learning geänderte Praxis wurde. Genau diese Reflexionsfähigkeit prüft die Frage – sie ist ein Geschenk, kein Angriff.',
            },
            {
              text: '„Hm, gute Frage – im Großen und Ganzen war das Projekt eigentlich optimal aufgesetzt. Vielleicht hätte man insgesamt noch ein bisschen mehr testen können."',
              quality: 'ok',
              feedback:
                'Ausweichend: „mehr testen" ohne Konkretes ist eine Floskel, und „eigentlich optimal" wirkt unreflektiert. Erfahrene Prüfer haken hier nach – und dann wird es unangenehm. Bereite auf diese Standardfrage eine echte Antwort vor.',
            },
            {
              text: '„Ehrlich gesagt nichts – das Projekt war ein voller Erfolg, da gab es keine Fehler. Probleme kamen höchstens von außen, der Fachbereich hat ständig die Anforderungen geändert."',
              quality: 'bad',
              feedback:
                'Doppelt schädlich: Behauptete Fehlerlosigkeit wirkt unglaubwürdig oder unreflektiert – und die Schuld beim Fachbereich abzuladen ist genau das Lästern über frühere Kunden, das sofort auf dich zurückfällt.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'quali-projects-f1',
          task: 'Erstelle den STAR-One-Pager für DEIN wichtigstes Projekt: Situation (1–2 Sätze), Task (deine Aufgabe), Action (dein konkreter Beitrag), Result (messbar) – plus ein Learning. Das ist die Kurzfassung, die du im Gespräch in 60 Sekunden erzählen kannst.',
          placeholder:
            'Situation: …\nTask: …\nAction (mein Beitrag): …\nResult (messbar): …\nLearning: …',
          sampleSolution:
            'Situation: „Beim Maschinenbauer X liefen Bestellanfragen per E-Mail und Excel – Durchlaufzeit zwei Wochen, keine Transparenz."\nTask: „Ich sollte als Lead Developer ein Lieferantenportal mit Mendix konzipieren und bauen, Team: drei Personen."\nAction: „Ich habe das Domain Model entworfen, die Prozesslogik in Microflows umgesetzt, SAP per REST angebunden und das Rechtekonzept über Modulrollen und XPath-Constraints abgebildet."\nResult: „Go-live nach vier Monaten, rund 800 aktive Nutzer, Durchlaufzeit heute unter zwei Tagen."\nLearning: „Schnittstellen so früh wie möglich gegen reale Daten testen – das habe ich im Folgeprojekt von Sprint 1 an so gemacht."',
          checklist: [
            'Die Situation ist in maximal zwei Sätzen beschrieben.',
            'Mein eigener Beitrag ist klar als „ich" formuliert, nicht nur als „wir".',
            'Das Ergebnis enthält mindestens eine Zahl oder einen messbaren Effekt.',
            'Ein echtes Learning ist enthalten – mit Bezug, was ich seitdem anders mache.',
            'Laut erzählt dauert die Geschichte etwa eine Minute.',
          ],
        },
        {
          kind: 'scenario',
          id: 'quali-projects-s2',
          situation:
            'Pre-Sales-Termin bei einem Hersteller von Medizintechnik. Du hast gerade den Prototyp gezeigt, da fragt der IT-Leiter: „Haben Sie so ein Serviceportal schon einmal für jemanden gebaut? Für wen?" Dein passendstes Projekt hat der damalige Kunde nicht als Referenz freigegeben.',
          choices: [
            {
              text: '„Ja, für einen Maschinenbauer, den Namen darf ich nicht nennen. Dort liefen Anfragen per E-Mail, ich habe das Portal als Lead Developer gebaut, heute nutzen es rund 800 Anwender. Soll ich zeigen, was davon auf Ihren Fall passt?"',
              quality: 'best',
              feedback:
                'Eine STAR-Geschichte in der Kurzfassung: Ausgangslage, deine Rolle, Ergebnis mit Zahl. Branche und Größenordnung reichen als Beleg, der Name fehlt niemandem. Der IT-Leiter sieht nebenbei, wie du später über sein Projekt sprechen wirst.',
            },
            {
              text: '„Ja, das war für einen Maschinenbauer bei Stuttgart, den Namen kennen Sie bestimmt. Die hatten anfangs große Probleme mit ihren Stammdaten, das hat uns Wochen gekostet. Ich kann Ihnen gern ein paar Screenshots von dort schicken."',
              quality: 'bad',
              feedback:
                'Du machst den Kunden erkennbar, erzählst von seinen Problemen und bietest Screenshots aus seinem System an. Der IT-Leiter hört daraus, was du in einem Jahr über ihn erzählen wirst. Die Erfahrung ist damit belegt, das Vertrauen ist weg.',
            },
            {
              text: '„Ja, so etwas haben wir schon mehrfach gemacht, in verschiedenen Branchen. Details zu den Kunden kann ich leider nicht nennen, da bitte ich um Verständnis. Aber Sie können sicher sein, dass wir die nötige Erfahrung dafür mitbringen."',
              quality: 'ok',
              feedback:
                'Diskret, aber leer. „Mehrfach gemacht" und „Sie können sicher sein" sind Behauptungen ohne Beleg. Vertraulichkeit verbietet den Namen, nicht die Geschichte: Branche, deine Aufgabe und ein Ergebnis darfst du erzählen.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'quali-projects-f2',
          task: 'Schreib DEINE Antwort auf „Erzählen Sie etwas über sich" nach SEAT – zugeschnitten auf eine konkrete Ausschreibung (eine echte oder die aus dem Referenzgespräch). Pro Baustein ein bis drei Sätze, der T-Baustein ist dein Schlusssatz. Lies sie danach einmal laut und stopp die Zeit.',
          placeholder:
            'S – Skills (passend zur Ausschreibung): …\nE – Experience (inkl. Ausbildung/Zertifizierung): …\nA – Achievement (mit Zahl): …\nT – Type of Person + Nutzen für den Kunden: …',
          sampleSolution:
            'S: „Ich bin IT-Consultant mit Schwerpunkt Mendix – meine Stärken sind die Entwicklung selbst und die Arbeit direkt mit dem Fachbereich, also Workshops und Demos."\nE: „Das mache ich seit sechs Jahren, die letzten drei fast ausschließlich mit Mendix in Fertigung und Handel, zuletzt als Lead Developer. Die Advanced-Zertifizierung habe ich letztes Jahr abgelegt."\nA: „Zuletzt habe ich ein Lieferantenportal mit SAP-Anbindung verantwortet: live nach vier Monaten, heute rund 800 Nutzer, Durchlaufzeit von zwei Wochen auf zwei Tage."\nT: „Ich bin jemand, der Technik und Fachbereich zusammenbringt – für Ihr Projekt heißt das: früh sichtbare Ergebnisse und Anwender, die mitziehen."',
          checklist: [
            'Die Skills stammen aus der Ausschreibung, nicht aus meinem Standard-Profil.',
            'Das Achievement enthält mindestens eine Zahl oder einen messbaren Effekt.',
            'Der T-Satz sagt, was der Kunde von mir hat – und kommt ohne unbelegte Adjektive aus.',
            'Kein Lebenslauf-Vortrag, keine Chronologie, Privates höchstens in einem Satz.',
            'Laut gesprochen bleibe ich bei rund zwei Minuten oder darunter.',
          ],
        },
      ],
    },
    {
      id: 'quali-questions',
      title: 'Typische Fragen, starke Rückfragen & Pre-Sales-Kompetenz zeigen',
      theory: [
        {
          kind: 'text',
          heading: 'Sechs Fragen geplant, drei geschafft',
          body: 'Telefoninterview mit dem Lead-Architekten eines Handelsunternehmens. Er hat eine halbe Stunde und eine Liste mit sechs Fragen. Die erste lautet: „Wie sichern Sie Qualität in Ihren Apps?" Du willst zeigen, was du weißt, und erzählst acht Minuten lang von Modellrichtlinien, Reviews, Testdaten und einem Bug aus dem vorletzten Projekt. Nach der dritten Frage ist die Zeit fast um. Es bleibt gerade noch Platz für „Haben Sie Fragen an uns?", und du sagst: „Nein, alles klar."\n\nDer Architekt hat danach drei Antworten statt sechs und kann dich schlechter einschätzen als die Kandidatin vor dir, die knapp geantwortet hat. Dass du keine Rückfrage hattest, notiert er als fehlendes Interesse. In dieser Lektion lernst du, die vier Fragetypen zu erkennen, kurz zu antworten und Tiefe anzubieten, Pre-Sales-Kompetenz zu belegen und das Gespräch mit eigenen Fragen zu beenden.',
        },
        {
          kind: 'text',
          body: 'Die Fragen im Quali-Gespräch lassen sich vier Typen zuordnen: fachliche Fragen (Mendix-Konzepte, Architektur, Best Practices), methodische Fragen (Vorgehen, Scrum, Anforderungserhebung, Workshops), situative Fragen („Was tun Sie, wenn …?") und kritische Fragen (Lücken im Profil, Verfügbarkeit, Wechselhistorie). Wer die Typen erkennt, kann gezielt antworten: Bei fachlichen Fragen zählt Präzision, bei situativen dein Vorgehen, bei kritischen deine Souveränität.\n\nEine Grundregel für alle Typen: erst kurz und klar antworten, dann vertiefen, wenn Interesse besteht. Prüfer schätzen Kandidaten, die eine Frage in zwei Sätzen beantworten können – und misstrauen denen, die zu jeder Frage einen Monolog starten. Kurz heißt dabei nicht einsilbig: Wer nur „Ja, habe ich gemacht" sagt, wirkt desinteressiert und lässt seine Erfahrung unsichtbar. Zur Kernaussage gehört ein Beleg.',
        },
        {
          kind: 'spectrum',
          title: 'Wie lang eine Antwort im Gespräch sein darf',
          lowPole: 'wortkarg',
          highPole: 'Monolog',
          zones: [
            {
              label: 'Ein Satz ohne Beleg',
              text: 'Wirkt desinteressiert, deine Erfahrung bleibt unsichtbar.',
            },
            {
              label: 'Kurz und belegt',
              text: 'Kernaussage in zwei Sätzen, ein Beleg, dann Tiefe anbieten.',
              highlight: true,
            },
            {
              label: 'Vortrag zu jeder Frage',
              text: 'Der Fragende unterbricht, und für seine übrigen Fragen fehlt die Zeit.',
            },
          ],
          caption:
            'Kurz heißt nicht einsilbig: Die mittlere Zone beantwortet die Frage und überlässt dem Gegenüber, wo es tiefer geht.',
        },
        {
          kind: 'table',
          headers: ['Typische Frage', 'Worauf es ankommt'],
          rows: [
            [
              '„Was ist der Unterschied zwischen Microflows und Nanoflows?"',
              'Präzise und knapp: Microflows laufen serverseitig (Transaktionen, DB-Zugriff), Nanoflows clientseitig – wichtig für Offline-Szenarien und schnelle UI-Logik. Ein Einsatzbeispiel nennen.',
            ],
            [
              '„Wie gehen Sie mit unklaren Anforderungen um?"',
              'Vorgehen zeigen: Workshop/Interviews, User Stories mit Akzeptanzkriterien, früher Prototyp in Mendix als Diskussionsgrundlage – Low-Code als Stärke nutzen.',
            ],
            [
              '„Wie sichern Sie Qualität in Ihren Mendix-Apps?"',
              'Mehrere Ebenen: Modellrichtlinien, Code-Reviews (auch KI-gestützt), Unit-Tests für Microflows, Testfälle je Story, SonarQube/QSM falls bekannt.',
            ],
            [
              '„Warum sollten wir uns für Sie entscheiden?"',
              'Kein Superlativ-Monolog, sondern Profil-Match: die zwei, drei Anforderungen nennen, die du nachweislich am besten abdeckst – plus ein Satz zum Fit.',
            ],
            [
              '„Wo sind Ihre Grenzen / Schwächen?"',
              'Echte, aber unkritische Lücke nennen plus Umgang damit („Natives Mobile habe ich erst einmal gemacht – dafür arbeite ich mich schnell ein, zuletzt bei X bewiesen"). Nie: „Ich habe keine Schwächen."',
            ],
          ],
        },
        {
          kind: 'flow',
          title: 'Wenn du die Antwort nicht sicher weißt',
          steps: [
            { label: 'Einordnen', text: 'Kurz sagen, was du weißt und was nicht.' },
            { label: 'Herleiten', text: 'Laut überlegen, wie du es herausfinden würdest.' },
            {
              label: 'Verwandtes anbieten',
              text: 'Eine sichere Erfahrung nennen, die nah am Thema liegt.',
            },
            {
              label: 'Einarbeitung belegen',
              text: 'Ein Beispiel, bei dem du dich schnell eingearbeitet hast.',
            },
          ],
          caption:
            'Prüfer testen oft bewusst die Grenze deines Wissens. Sie wollen sehen, wie du mit ihr umgehst.',
        },
        {
          kind: 'text',
          heading: 'Pre-Sales- und Workshop-Kompetenz belegen',
          body: 'Wenn die Rolle Pre-Sales und Workshops umfasst, brauchst du dafür eigene Belege – „kann ich bestimmt auch" reicht nicht. Gute Belege: eine Demo oder ein PoC, den du vor Entscheidern gehalten hast; ein Anforderungs-Workshop, den du moderiert hast (mit Teilnehmerzahl und Ergebnis); eine Situation, in der du Fachbereich und IT zusammengebracht hast.\n\nZeige dabei, dass du die Pre-Sales-Denkweise verstanden hast: Es geht nicht darum, Features zu zeigen, sondern das Problem des Kunden zu verstehen und den Nutzen der Lösung erlebbar zu machen – etwa mit einem klickbaren Mendix-Prototyp statt Folien. Wer im Gespräch so argumentiert, beweist Pre-Sales-Kompetenz, ohne sie behaupten zu müssen.',
        },
        {
          kind: 'text',
          heading: 'Deine Rückfragen: das unterschätzte Signal',
          body: 'Am Ende kommt fast immer: „Haben Sie noch Fragen?" Das ist keine Höflichkeitsfloskel, sondern deine Chance, Seniorität zu zeigen. Starke Rückfragen richten sich auf das Projekt und die Zusammenarbeit: Was ist das wichtigste Ziel der nächsten sechs Monate? Woran messen Sie den Erfolg der Rolle? Wie sieht die bestehende Mendix-Landschaft aus – Version, Anzahl Apps, Governance, DevOps? Wie groß ist der erwartete Pre-Sales-Anteil wirklich? Wie arbeitet das Team – Scrum, Review-Prozesse, Remote-Anteil?\n\nUngünstig als Erstes: Fragen zu Urlaub, Spesen oder Ratenerhöhung – das gehört in den Vertragsprozess, nicht ins Fachgespräch. Und ganz zum Schluss: aktiv den nächsten Schritt erfragen („Wie geht es weiter, bis wann entscheiden Sie?") – das zeigt Verbindlichkeit und gibt dir Planungssicherheit.',
        },
        {
          kind: 'text',
          heading: 'Typische Fehler im Frage-Antwort-Spiel – und woran du sie bei dir erkennst',
          body: 'Die meisten Fehler in dieser Phase sind keine Wissenslücken, sondern Fehler in der Form. Du erkennst sie an dem, was nach deiner Antwort passiert: Der Fragende unterbricht, hakt am selben Punkt noch einmal nach oder fragt nach etwas ganz anderem. Die vier häufigsten:',
        },
        {
          kind: 'table',
          headers: ['Fehler', 'Daran erkennst du ihn bei dir', 'Gegenmittel'],
          rows: [
            [
              'Alles sagen, was du weißt',
              'Auf eine Frage folgt ein Vortrag, und der Fragende schaut weg oder unterbricht.',
              'Zwei Sätze, ein Beleg, dann Tiefe anbieten.',
            ],
            [
              'Den Fragetyp verfehlen',
              'Auf eine kritische Frage nach einer Lücke antwortest du mit Fachdetails, auf eine fachliche mit einer Geschichte.',
              'Vor der Antwort kurz den Typ benennen: fachlich, methodisch, situativ oder kritisch.',
            ],
            [
              'Bluffen statt einordnen',
              'Du antwortest schneller, als du nachdenkst, und hoffst, dass keine Nachfrage kommt.',
              'Einordnen, herleiten, Verwandtes anbieten, Einarbeitung belegen.',
            ],
            [
              'Ohne Fragen ins Ende gehen',
              'Du sagst „Nein, alles klar", oder deine erste Frage gilt Urlaub und Spesen.',
              'Drei Rückfragen zu Zielen, Landschaft und Rolle vorbereiten und am Ende den nächsten Schritt erfragen.',
            ],
          ],
        },
        {
          kind: 'example',
          title: 'Fachliche Frage: „Wie schützen Sie in Mendix Daten vor unberechtigtem Zugriff?"',
          good: '„Auf drei Ebenen: Modulrollen und Entity Access im Modell, XPath-Constraints für datensatzbezogene Rechte und bei Integrationen nur authentifizierte Endpunkte. Im Portalprojekt haben wir damit jedem Lieferanten nur seine eigenen Anfragen angezeigt. Soll ich das vertiefen?"',
          bad: '„Sicherheit ist in Mendix ein großes Thema, da gibt es sehr viel. Man muss da ganz genau aufpassen, das ist wirklich komplex."',
          note: 'Bei einer fachlichen Frage zählt Präzision: drei Ebenen, ein Beleg, ein Angebot. Die schlechte Antwort klingt nach Wissen und enthält keinen einzigen Begriff, an dem der Architekt es prüfen könnte.',
        },
        {
          kind: 'example',
          title:
            'Kritische Frage: „In den letzten drei Jahren haben Sie viermal das Projekt gewechselt. Warum?"',
          good: '„Drei davon waren Projekte mit einem von Anfang an vereinbarten Ende. Das vierte hat der Kunde nach dem Pilot verkürzt, weil das Budget gestrichen wurde. Ich suche deshalb ein längeres Engagement wie Ihres, in dem ich etwas aufbauen kann."',
          bad: '„Das lag immer an den Kunden. Mal war das Projekt schlecht organisiert, mal hat mir niemand zugehört. Auf Dauer-Streit habe ich keine Lust."',
          note: 'Eine kritische Frage verlangt Souveränität: ein sachlicher Befund, kurz, und ein Bezug zur ausgeschriebenen Rolle. Die schlechte Antwort sucht Schuldige und macht aus der Frage nach der Vergangenheit eine Warnung für die Zukunft.',
        },
        {
          kind: 'example',
          title:
            'Situative Frage: „Der Geschäftsführer fragt in der Demo, ob die App auch offline funktioniert, und Sie sind nicht sicher. Was tun Sie?"',
          good: '„Ich sage ihm offen, dass ich das genau prüfen will, bevor ich etwas Falsches sage. Offline-Szenarien gibt es in Mendix für mobile Apps, ob sie seinen Fall abdecken, hängt von den Daten ab. Ich melde mich bis morgen Mittag mit einer klaren Antwort."',
          bad: '„Ja, das geht, kein Problem." [Du bist nicht sicher und hoffst, dass niemand nachfragt.]',
          note: 'Bei einer situativen Frage zählt dein Vorgehen: ehrlich einordnen, eine Frist nennen, liefern. Ein falsches Ja in der Demo wird zu einer Zusage, die im Projekt jemand einlösen muss.',
        },
        {
          kind: 'example',
          title: 'Schlussfrage: „Haben Sie noch Fragen an uns?"',
          good: '„Ja, drei: Woran würden Sie nach sechs Monaten festmachen, dass die Besetzung ein Erfolg war? Wie sieht Ihre Mendix-Landschaft heute aus – wie viele Apps, welche Version, gibt es schon Entwicklungsrichtlinien? Und wie hoch ist der Pre-Sales-Anteil realistisch – reden wir über gelegentliche Termine oder einen festen Teil der Woche?"',
          bad: '„Nein, eigentlich ist alles klar. Ach doch: Wie viele Urlaubstage kann ich nehmen, und wird das Hotel bei Vor-Ort-Terminen gestellt?"',
          note: 'Die drei Fragen drehen sich um Erfolgskriterien, die Mendix-Landschaft und den Zuschnitt der Rolle. So fragt jemand, der sich schon im Projekt sieht. Urlaub und Hotel sind berechtigte Themen, gehören aber in den Vertragsprozess und nicht an die erste Stelle.',
        },
        {
          kind: 'phrases',
          title: 'Sätze zum Mitnehmen',
          items: [
            {
              situation: 'Du hast kurz geantwortet und willst Tiefe anbieten',
              phrase: 'Das ist die Kurzfassung. Soll ich an einer Stelle tiefer gehen?',
            },
            {
              situation: 'Du merkst, dass du zu lange redest',
              phrase: 'Ich mache hier einen Punkt. Beantwortet das Ihre Frage?',
            },
            {
              situation: 'Du weißt die Antwort auf eine Detailfrage nicht sicher',
              phrase: 'Das weiß ich nicht sicher. Ich würde es so herleiten: …',
            },
            {
              situation: 'Eine Frage beginnt mit „Was tun Sie, wenn …?"',
              phrase: 'Zuerst würde ich klären, … Danach …',
            },
            {
              situation: 'Du sollst deine Pre-Sales-Erfahrung belegen',
              phrase:
                'Ein Beispiel: Vor einem halben Jahr habe ich einem Einkaufsleiter einen klickbaren Prototyp zu seinem Bestellprozess gezeigt.',
            },
            {
              situation: 'Frage: „Warum sollten wir uns für Sie entscheiden?"',
              phrase:
                'Sie suchen Entwicklung plus Workshops. Beides mache ich seit Jahren, und zu beidem habe ich Ihnen heute ein Beispiel genannt.',
            },
            {
              situation: 'Schlussfrage: „Haben Sie noch Fragen an uns?"',
              phrase:
                'Ja, drei. Die erste: Woran machen Sie nach sechs Monaten fest, dass die Besetzung ein Erfolg war?',
            },
            {
              situation: 'Du willst wissen, wie es weitergeht',
              phrase: 'Wie geht es nach heute weiter, und bis wann wollen Sie entscheiden?',
            },
          ],
        },
        {
          kind: 'keypoints',
          title: 'Das Wichtigste in Kürze',
          points: [
            'Vier Fragetypen: fachlich, methodisch, situativ, kritisch – erkenne den Typ und antworte passend.',
            'Erst kurz und klar antworten, dann auf Nachfrage vertiefen – keine Monologe.',
            'Bei Wissenslücken: ehrlich sein, verwandte Stärke anbieten, Einarbeitungsfähigkeit belegen.',
            'Pre-Sales-Kompetenz mit konkreten Demos, PoCs und Workshops belegen – und durch nutzenorientiertes Antworten im Gespräch selbst zeigen.',
            'Rückfragen vorbereiten (Ziele, Erfolgskriterien, Mendix-Landschaft, Teamarbeit) und den nächsten Schritt aktiv erfragen.',
          ],
        },
      ],
      exercises: [
        {
          kind: 'quiz',
          id: 'quali-questions-q1',
          question:
            'Der Architekt stellt eine Mendix-Detailfrage, deren Antwort du nicht sicher weißt. Was ist die beste Strategie?',
          options: [
            {
              text: 'Kurz und ehrlich einordnen, was du weißt und was nicht, laut strukturiert herleiten, wie du es herausfinden würdest – und eine verwandte, sichere Erfahrung anbieten.',
              correct: true,
              explanation:
                'Richtig. Prüfer testen oft bewusst die Grenze deines Wissens – sie wollen sehen, WIE du mit der Grenze umgehst. Strukturiertes Herleiten plus Ehrlichkeit wirkt stärker als jede geratene Antwort.',
            },
            {
              text: 'Selbstbewusst eine plausible Antwort geben – Unsicherheit zeigen wäre im Quali-Gespräch ein K.-o.-Kriterium.',
              correct: false,
              explanation:
                'Gefährlich: Der Fragende kennt die richtige Antwort fast immer. Eine falsche, aber selbstbewusst vorgetragene Antwort ist das eigentliche K.-o.-Kriterium, weil sie alle anderen Aussagen entwertet.',
            },
            {
              text: 'Die Frage elegant umschiffen und auf ein Thema umlenken, das du gut beherrschst.',
              correct: false,
              explanation:
                'Auffälliges Ausweichen registrieren erfahrene Interviewer sofort – und haken dann erst recht nach. Die Lücke kurz einzuräumen und zu überbrücken ist souveräner als jedes Ablenkungsmanöver.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'quali-questions-q2',
          question: 'Welche Rückfrage am Gesprächsende hinterlässt den stärksten Eindruck?',
          options: [
            {
              text: '„Woran würden Sie nach sechs Monaten festmachen, dass die Besetzung dieser Rolle ein Erfolg war?"',
              correct: true,
              explanation:
                'Richtig. Die Frage zeigt Ergebnisorientierung und Consultant-Denke: Du interessierst dich für den Erfolgsmaßstab des Kunden – genau die Haltung, die er auch in Workshops und Pre-Sales von dir erwartet.',
            },
            {
              text: '„Wie sind denn die Arbeitszeiten geregelt, und ab wann kann man freitags ins Homeoffice?"',
              correct: false,
              explanation:
                'Legitime Themen – aber als zentrale Rückfrage im Fachgespräch senden sie das Signal „Komfort vor Projekt". Solche Punkte gehören in den Vertrags- bzw. Vermittlerprozess.',
            },
            {
              text: 'Gar keine Rückfrage stellen – das signalisiert, dass das Gespräch alle Punkte vollständig geklärt hat.',
              correct: false,
              explanation:
                'Keine Fragen zu haben wirkt nicht vorbereitet oder desinteressiert. Ein Consultant, der später Anforderungen erheben soll, beweist genau hier, dass er gute Fragen stellen kann.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'quali-questions-q3',
          question:
            'Die Fragen im Quali-Gespräch lassen sich vier Typen zuordnen. Warum hilft es, den Typ zu erkennen?',
          options: [
            {
              text: 'Jeder Typ verlangt etwas anderes: fachlich → Präzision, methodisch → Vorgehen, situativ → dein Handeln im Szenario, kritisch → Souveränität. Wer den Typ erkennt, antwortet passend.',
              correct: true,
              explanation:
                'Richtig. Eine fachliche Frage mit einem Vorgehens-Monolog zu beantworten wirkt ausweichend, eine kritische Frage mit Fachdetails zu kontern verfehlt den Punkt – der erkannte Typ steuert die Antwortform.',
            },
            {
              text: 'Weil man auf als „kritisch" erkannte Fragen grundsätzlich nicht antworten muss.',
              correct: false,
              explanation:
                'Kritische Fragen (Lücken, Verfügbarkeit, Wechselhistorie) sind legitim und kommen fast sicher. Der Typ hilft dir, ruhig und kurz zu antworten – nicht, die Antwort zu verweigern.',
            },
            {
              text: 'Weil pro Fragetyp eine auswendig gelernte Standardantwort existiert, die man nur abspielen muss.',
              correct: false,
              explanation:
                'Standardantworten wirken mechanisch und passen selten zur konkreten Rolle. Der Typ gibt dir die FORM der Antwort vor – der Inhalt kommt aus deiner echten Erfahrung.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'quali-questions-q4',
          question: 'Welche Grundregel gilt für die Antwortlänge im Qualifizierungsgespräch?',
          options: [
            {
              text: 'Erst kurz und klar antworten (zwei, drei Sätze), dann vertiefen, wenn Interesse besteht – Tiefe anbieten statt aufdrängen.',
              correct: true,
              explanation:
                'Richtig. Prüfer schätzen Kandidaten, die eine Frage auf den Punkt beantworten können – und misstrauen Dauer-Monologen. Das Vertiefungsangebot („gern mehr dazu") lässt dem Gegenüber die Steuerung.',
            },
            {
              text: 'Jede Antwort möglichst ausführlich gestalten – wer viel redet, demonstriert Kompetenz und füllt die Gesprächszeit sinnvoll.',
              correct: false,
              explanation:
                'Monologe wirken unsicher und nehmen dem Gespräch den Dialogcharakter. Außerdem verhinderst du damit die Nachfragen, über die der Prüfer dort vertiefen will, wo es IHN interessiert.',
            },
            {
              text: 'So einsilbig wie möglich bleiben – im Quali-Gespräch zählt nur, dass die Fakten stimmen.',
              correct: false,
              explanation:
                'Reine Ein-Satz-Antworten ohne Beleg und Kontext wirken desinteressiert und lassen deine Erfahrung unsichtbar. Kurz heißt: Kernaussage plus Beleg – nicht: wortkarg.',
            },
          ],
        },
        {
          kind: 'scenario',
          id: 'quali-questions-s1',
          situation:
            'Mitten im Gespräch sagt die Projektleiterin: „Angenommen, Sie sind bei uns an Bord. Der Vertrieb nimmt Sie nächste Woche zu einem Erstgespräch mit – ein Interessent überlegt, ob Low-Code für ihn taugt, ist aber skeptisch: ‚Spielzeug, skaliert nicht, Vendor-Lock-in.‘ Wie treten Sie da auf?"',
          choices: [
            {
              text: '„Zuerst würde ich verstehen wollen, woher die Skepsis kommt und welches Problem der Kunde eigentlich lösen will – danach richtet sich alles Weitere. Auf die Einwände würde ich ehrlich eingehen: Wo Low-Code stark ist, wo die Grenzen liegen und wie man Lock-in-Risiken architektonisch begrenzt. Wenn möglich, zeige ich lieber einen kleinen Prototyp zu seinem konkreten Fall als zwanzig Folien – erleben überzeugt mehr als behaupten."',
              quality: 'best',
              feedback:
                'Sehr gut: Erst Bedarf und Skepsis verstehen, Einwände ernst nehmen statt wegreden, Grenzen ehrlich benennen (das schafft Glaubwürdigkeit!) und der Prototyp-Ansatz nutzt die Stärke von Mendix im Pre-Sales optimal aus. Diese Antwort IST die Arbeitsprobe.',
            },
            {
              text: '„Ich würde dem Kunden die Mendix-Plattform präsentieren: Studio Pro, Marketplace, Cloud-Deployment, alle Features einmal durch – dann sieht er ja, was alles geht."',
              quality: 'ok',
              feedback:
                'Engagiert, aber Feature-zentriert: Ein skeptischer Interessent wird von einer Funktions-Tour selten überzeugt, weil sie sein Problem nicht adressiert. Erst Bedarf verstehen, dann gezielt zeigen – sonst bestätigt die Demo sogar das „Spielzeug"-Vorurteil.',
            },
            {
              text: '„Ich bin in erster Linie Entwickler – fürs Verkaufen wäre dann ja der Vertriebskollege zuständig, ich würde mich auf die technischen Fragen beschränken."',
              quality: 'bad',
              feedback:
                'Damit lehnst du einen zentralen Teil der ausgeschriebenen Rolle ab. Der Kunde sucht ausdrücklich jemanden, der Pre-Sales unterstützt – diese Antwort stellt die Passung grundsätzlich in Frage.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'quali-questions-f1',
          task: 'Formuliere drei starke Rückfragen, die du am Ende deines Qualifizierungsgesprächs stellen würdest – mindestens eine zur Mendix-Landschaft/Arbeitsweise und eine zu Zielen oder Erfolgskriterien der Rolle.',
          placeholder: '1. …\n2. …\n3. …',
          sampleSolution:
            '1. „Woran machen Sie nach sechs Monaten fest, dass diese Rolle erfolgreich besetzt wurde – was muss bis dahin sichtbar geworden sein?"\n2. „Wie sieht Ihre Mendix-Landschaft heute aus: wie viele Anwendungen, welche Version, gibt es Entwicklungsrichtlinien und eine CI/CD-Pipeline – und wo drückt aktuell der Schuh?"\n3. „Wie hoch ist der Pre-Sales- und Workshop-Anteil realistisch über das Jahr gesehen – und wer bereitet diese Termine heute vor, mit wem würde ich da zusammenarbeiten?"\n(Abschluss: „Und wie geht es nach heute weiter – bis wann wollen Sie entscheiden?")',
          checklist: [
            'Ich habe drei konkrete, projektbezogene Rückfragen formuliert.',
            'Mindestens eine Frage betrifft die Mendix-Landschaft oder die Arbeitsweise des Teams.',
            'Mindestens eine Frage betrifft Ziele oder Erfolgskriterien der Rolle.',
            'Keine meiner Fragen dreht sich primär um Komfort-Themen (Urlaub, Spesen, Rate).',
            'Ich habe daran gedacht, den nächsten Schritt im Prozess zu erfragen.',
          ],
        },
        {
          kind: 'scenario',
          id: 'quali-questions-s2',
          situation:
            'Lenkungsausschuss bei einem Kunden aus dem Großhandel, du vertrittst heute die Projektleitung. Der Geschäftsführer hat zehn Minuten für euren Punkt und fragt: „Schaffen wir den Go-live am 1. Oktober?" Der Termin ist haltbar, wenn der Fachbereich die Testdaten bis Ende nächster Woche liefert.',
          choices: [
            {
              text: '„Ich gehe einmal durch, wo wir stehen: Sprint 6 ist abgeschlossen, die Schnittstelle läuft, offen sind die Tests und die Schulung, und bei den Testdaten gibt es noch eine Abhängigkeit zum Fachbereich."',
              quality: 'ok',
              feedback:
                'Der Inhalt stimmt, aber gefragt war Ja oder Nein. Der Geschäftsführer muss sich die Antwort aus einem Statusbericht selbst zusammensetzen, und die entscheidende Abhängigkeit steht am Ende als Nebensatz. Erst die Antwort, dann der Stand.',
            },
            {
              text: '„Stand heute sieht es grundsätzlich gut aus, wir sind zuversichtlich. Es gibt wie in jedem Projekt noch ein paar offene Punkte, aber das Team arbeitet mit Hochdruck daran, und wir halten Sie auf dem Laufenden."',
              quality: 'bad',
              feedback:
                'Klingt beruhigend und sagt nichts. „Grundsätzlich" und „zuversichtlich" beantworten die Frage nicht, und die Bedingung, an der der Termin hängt, fehlt ganz. Kommen die Testdaten nicht, hast du im Lenkungsausschuss einen Termin bestätigt, den du nicht halten kannst.',
            },
            {
              text: '„Ja, wenn der Fachbereich bis Ende nächster Woche die Testdaten liefert. Daran hängt der Termin, alles andere liegt im Plan. Soll ich kurz zeigen, was wir dafür von wem brauchen?"',
              quality: 'best',
              feedback:
                'Die Grundregel aus dem Interview gilt hier genauso: erst kurz und klar antworten, dann Vertiefung anbieten. Die Antwort kommt im ersten Wort, die Bedingung im selben Satz. Der Geschäftsführer weiß nach zehn Sekunden, woran der Termin hängt, und entscheidet selbst, ob er mehr hören will.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'quali-questions-f2',
          task: 'Transfer auf deinen Alltag: Nimm eine Frage aus den letzten Wochen, bei der du zu lang, zu ungenau oder ausweichend geantwortet hast – im Kundentermin, im Jour fixe, im Gespräch mit einem Vermittler. Schreibe die Frage wörtlich auf, bestimme ihren Typ (fachlich, methodisch, situativ, kritisch) und formuliere die Antwort neu: Kernaussage in höchstens zwei Sätzen, ein Beleg, ein Angebot zur Vertiefung.',
          placeholder:
            'Die Frage: „…" (wer, wo)\nFragetyp: …\nSo habe ich geantwortet: …\nNeue Antwort, Kernaussage: „…"\nBeleg: „…"\nVertiefungsangebot: „…"',
          sampleSolution:
            'Für deine eigene Frage gibt es keine einzig richtige Lösung. So kann eine vollständige Bearbeitung aussehen:\n\nDie Frage: „Wie stellen Sie sicher, dass wir nach dem Projekt nicht von Ihnen abhängig sind?" (IT-Leiter im Angebotsgespräch)\nFragetyp: kritisch. Gefragt ist Souveränität, kein Fachvortrag.\nSo habe ich geantwortet: fünf Minuten über Dokumentation, Schulungen und unsere Übergabeprozesse, ohne dass er einmal nachfragen konnte.\nNeue Antwort, Kernaussage: „Indem Ihr Team von Anfang an mitbaut. Am Ende können zwei Ihrer Leute die Anwendung selbst weiterentwickeln."\nBeleg: „Beim letzten Kunden haben wir das so gemacht. Seit der Übergabe pflegt das interne Team die Anwendung allein."\nVertiefungsangebot: „Wenn Sie mögen, zeige ich Ihnen, wie wir die Einarbeitung über die Sprints verteilen."',
          checklist: [
            'Ich habe die Frage wörtlich aufgeschrieben und ihren Typ bestimmt.',
            'Meine Kernaussage beantwortet die Frage in höchstens zwei Sätzen.',
            'Die Antwort enthält einen Beleg aus meiner eigenen Erfahrung.',
            'Am Ende steht ein Angebot zur Vertiefung statt weiterer Details.',
            'Laut gesprochen dauert die neue Antwort unter einer Minute.',
          ],
        },
      ],
    },
    {
      id: 'quali-classic-questions',
      title: 'Die Klassiker: jede Standardfrage mit Ideal- und Fehler-Antwort',
      theory: [
        {
          kind: 'text',
          heading: 'Eine ehrliche Antwort auf die falsche Frage',
          body: 'Qualifizierungsgespräch bei einem Automobilzulieferer, ausgeschrieben sind achtzehn Monate. Nach einer guten halben Stunde fragt der Abteilungsleiter freundlich: „Wo sehen Sie sich denn in fünf Jahren?" Du antwortest offen: „Ich will mir ein eigenes kleines Beratungsteam aufbauen, die ersten zwei Leute möchte ich nächstes Jahr einstellen." Er nickt und schreibt etwas auf. Die Absage kommt mit dem Satz, man suche jemanden, der über die ganze Laufzeit bleibt.\n\nDeine Antwort war ehrlich und passte zur gestellten Frage. Geprüft wurde aber etwas anderes: Springt uns dieser Consultant nach einem halben Jahr ab? In dieser Lektion lernst du, bei zehn klassischen Standardfragen die Frage dahinter zu hören, und siehst für jede eine Antwort, die trägt, und eine, die scheitert.',
        },
        {
          kind: 'text',
          body: 'Neben den fachlichen und situativen Fragen aus der vorigen Lektion gibt es einen festen Kanon von Klassikern, die in fast jedem Interview auftauchen – von „Was sind Ihre Stärken?" bis zur Tagessatz-Frage. Der Schlüssel zu jeder dieser Fragen: Hinter der gestellten Frage steckt eine verdeckte Frage. Wer die erkennt, antwortet automatisch richtig.\n\nUnten findest du die Klassiker im bewährten Format: erst die verdeckte Frage verstehen, dann jede Frage mit einer Ideal-Antwort (grün) und einer typischen Fehler-Antwort (rot) – angepasst an deine Situation als externer Consultant. Zum lauten Üben gibt es die Fragen zusätzlich als eigenes Frageset im Trainingscenter (Interview-Trainer).',
        },
        {
          kind: 'iceberg',
          title: 'Gestellte Frage und verdeckte Frage',
          above: {
            label: 'Was gefragt wird',
            items: [
              '„Was sind Ihre Schwächen?"',
              '„Wo sehen Sie sich in fünf Jahren?"',
              '„Geht beim Tagessatz noch was?"',
            ],
          },
          below: {
            label: 'Was geprüft wird',
            items: [
              'Geht er ehrlich mit Lücken um?',
              'Bleibt er über die ganze Laufzeit?',
              'Kennt er seinen Wert?',
              'Wie verhandelt er später für uns?',
            ],
          },
          caption:
            'Wer nur die gestellte Frage beantwortet, antwortet an der eigentlichen Prüfung vorbei.',
        },
        {
          kind: 'table',
          headers: ['Gestellte Frage', 'Verdeckte Frage dahinter'],
          rows: [
            [
              '„Was sind Ihre Stärken?"',
              'Kennt er sich selbst – und passen die Stärken zu DIESER Rolle?',
            ],
            [
              '„Was sind Ihre Schwächen?"',
              'Geht er ehrlich und souverän mit Defiziten um – oder blufft er?',
            ],
            [
              '„Warum sollten wir uns für Sie entscheiden?"',
              'Kann er seinen Nutzen für UNSER Problem auf den Punkt bringen?',
            ],
            [
              '„Warum arbeiten Sie freiberuflich?"',
              'Ist er aus Überzeugung Consultant – oder nur, bis etwas Festes kommt?',
            ],
            [
              '„Wo sehen Sie sich in fünf Jahren?"',
              'Wie hoch ist das Risiko, dass er uns mitten im Projekt abspringt?',
            ],
            [
              '„Die Lücke in Ihrem Profil – was war da?"',
              'Geht er offen mit Brüchen um – oder vertuscht er unangenehme Wahrheiten?',
            ],
            [
              '„Wie gehen Sie mit Druck und Deadlines um?"',
              'Bleibt er im Projektstress handlungsfähig – oder wird er zum Risiko?',
            ],
            [
              '„Ihr Tagessatz liegt über dem Budget."',
              'Kennt er seinen Wert – und wie verhandelt er später für UNS?',
            ],
            [
              '„Erzählen Sie von einem Konflikt."',
              'Wie verhält er sich, wenn es im Projekt kracht – sachlich oder nachtragend?',
            ],
            [
              '„Was wissen Sie über uns?"',
              'Hat er sich vorbereitet – oder nimmt er jedes Projekt, das zahlt?',
            ],
          ],
        },
        {
          kind: 'text',
          heading: 'Typische Fehler bei den Klassikern – und woran du sie bei dir erkennst',
          body: 'Die Klassiker scheitern selten an fehlendem Wissen. Sie scheitern an vier Mustern, die du an dir selbst bemerkst, wenn du deine Antworten einmal laut aufnimmst und dir anhörst:',
        },
        {
          kind: 'table',
          headers: ['Fehler', 'Daran erkennst du ihn bei dir', 'Gegenmittel'],
          rows: [
            [
              'Nur die gestellte Frage beantworten',
              'Du antwortest ehrlich und vollständig, und die Absage kommt trotzdem mit einem Grund, der nichts mit deiner Antwort zu tun hat.',
              'Vor der Antwort die verdeckte Frage benennen: Was will er eigentlich wissen?',
            ],
            [
              'Adjektive statt Belege',
              'Deine Antworten bestehen aus „teamfähig", „belastbar" und „zuverlässig".',
              'Zu jeder Eigenschaft ein Projekt mit Ergebnis nennen.',
            ],
            [
              'Klischee-Antworten',
              'Auf die Schwächen-Frage antwortest du „Perfektionist", auf die Fünf-Jahres-Frage „Mal sehen, was kommt".',
              'Eine echte, unkritische Lücke mit Gegenmaßnahme nennen. Beim Zeithorizont ein fachliches Ziel und die Zusage für die Laufzeit.',
            ],
            [
              'Rechtfertigen und Lästern',
              'Bei Lücke, Projektende oder Konflikt erklärst du, wer schuld war.',
              'Den Sachverhalt nennen, den eigenen Anteil benennen, ein Learning anfügen.',
            ],
          ],
        },
        {
          kind: 'example',
          title: '„Was sind Ihre größten Stärken?"',
          good: '„Ich nenne Ihnen die zwei, die für diese Rolle am meisten zählen: Erstens die Verbindung aus Entwicklung und Kundenkontakt – ich kann eine Anwendung bauen UND sie dem Fachbereich erklären, das zeigt sich in meinen Workshops und Demos. Zweitens Struktur unter Zeitdruck: Auch im Lieferantenportal-Projekt mit hartem Go-live-Termin habe ich priorisiert statt hektisch zu werden – wir sind pünktlich live gegangen."',
          bad: '„Ich bin teamfähig, zuverlässig, belastbar und sehr kommunikativ. Außerdem bin ich ein absoluter Perfektionist – ich gebe immer 120 Prozent."',
          note: 'Zwei Stärken statt einer Liste, beide aus dem Anforderungsprofil und beide mit einem Projekt belegt. Die Adjektive der schlechten Antwort könnte jeder Kandidat aufsagen, und den „Perfektionisten" hat jeder Interviewer schon oft gehört.',
        },
        {
          kind: 'example',
          title: '„Und Ihre Schwächen?"',
          good: '„Natives Mobile mit Mendix habe ich erst in einem Projekt gemacht – da bin ich noch nicht auf dem Niveau wie bei Web-Apps. Ich gleiche das gezielt aus: Beim letzten Mal habe ich mich über die Mendix-Academy-Module eingearbeitet und einen erfahrenen Kollegen reviewen lassen – nach drei Wochen lief das Modul produktiv. Wenn Mobile bei Ihnen zentral ist, sage ich das lieber jetzt als im Sprint 3."',
          bad: '„Puh … eigentlich fällt mir da nichts ein. Vielleicht, dass ich manchmal zu gründlich bin? Meine Kollegen sagen immer, ich arbeite zu viel."',
          note: 'Die Schwäche ist echt, trifft keine Kernanforderung und kommt mit einer belegten Gegenmaßnahme. Der letzte Satz macht daraus ein Angebot: Der Kunde kann jetzt entscheiden, ob Mobile für ihn wichtig ist.',
        },
        {
          kind: 'example',
          title:
            '„Warum sollten wir uns für Sie entscheiden – und nicht für einen der anderen Kandidaten?"',
          good: '„Die anderen Kandidaten kenne ich nicht – aber ich kann Ihnen sagen, was Sie bei mir sicher bekommen: die Kombination aus Mendix-Entwicklung auf Lead-Niveau und echter Pre-Sales-Erfahrung, beides belegbar. Dazu eine moderne, KI-gestützte Arbeitsweise mit klaren Leitplanken. Wenn genau diese Kombination Ihr Engpass ist, bin ich eine sichere Wahl."',
          bad: '„Ich bin einfach der Beste für den Job, das spüre ich. Die anderen können bestimmt auch was, aber so eine Erfahrung wie meine findet man selten am Markt."',
          note: 'Die gute Antwort lehnt den Vergleich mit Unbekannten ab und nennt stattdessen, was der Kunde sicher bekommt. „Der Beste" lässt sich nicht belegen, die Kombination aus Entwicklung und Pre-Sales schon.',
        },
        {
          kind: 'example',
          title: '„Warum arbeiten Sie als externer Consultant und nicht in Festanstellung?"',
          good: '„Eine bewusste Entscheidung: Ich arbeite am liebsten dort, wo ein konkretes Vorhaben Tempo braucht – dafür ist das externe Modell ideal. Für Sie hat es einen Vorteil: Sie bekommen jemanden, der vom ersten Tag an liefern muss und will, ohne lange Einarbeitungsgarantien. Und innerhalb eines Vertrags bin ich voll committed – gerade bei einem längerfristigen Engagement wie diesem."',
          bad: '„Ehrlich gesagt verdient man als Freiberufler einfach deutlich mehr. Und ich bin ungern von einem einzigen Arbeitgeber abhängig – wer weiß, wie lange es die Firma gibt."',
          note: 'Die verdeckte Frage ist, ob du aus Überzeugung extern arbeitest. Die gute Antwort bejaht das und übersetzt es in einen Vorteil für den Kunden. Geld und Unabhängigkeit sind verständliche Gründe, aber sie handeln nur von dir.',
        },
        {
          kind: 'example',
          title: '„Wo sehen Sie sich in fünf Jahren?" / „Wie lange bleiben Sie uns erhalten?"',
          good: '„Fachlich will ich in fünf Jahren der sein, den man holt, wenn eine Mendix-Landschaft strategisch aufgebaut werden soll – Architektur, Governance, Team-Enablement. Genau deshalb reizt mich ein längerfristiges Engagement wie Ihres: Hier kann ich das aufbauen statt nur zuzuliefern. Für die Vertragslaufzeit können Sie fest mit mir planen – Zusagen halte ich, das können Ihnen auch meine bisherigen Kunden bestätigen."',
          bad: '„Och, so weit plane ich nicht. Im Projektgeschäft weiß man ja nie – wenn nächstes Jahr was Spannenderes kommt, schaue ich mir das natürlich an. Man muss ja flexibel bleiben."',
          note: 'Die Antwort nennt ein fachliches Ziel, das zu diesem Engagement passt, und gibt dann die Zusage, um die es eigentlich geht: Für die Laufzeit kann der Kunde planen. „Man muss flexibel bleiben" bestätigt genau die Sorge hinter der Frage.',
        },
        {
          kind: 'example',
          title: '„In Ihrem Profil ist eine Lücke von acht Monaten – was war da?"',
          good: '„Das war eine bewusste Pause nach einem intensiven Großprojekt: drei Monate Auszeit mit Reisen, danach habe ich die Zeit für die Mendix-Advanced-Zertifizierung und den Aufbau meines KI-Workflows genutzt. Seit ich wieder im Projekt bin, profitiere ich jeden Tag davon."',
          bad: '„Äh, da war … Moment, welche Lücke meinen Sie? Ach so, da. Ja, da war der Markt halt schwierig, es kam einfach nichts Passendes rein. Lag nicht an mir."',
          note: 'Kurz, ohne Zögern und mit einem Nutzen, der bis heute wirkt. Eine Lücke im Profil schadet selten. Was schadet, sind das Stocken, die Ausrede mit dem Markt und der Satz „Lag nicht an mir".',
        },
        {
          kind: 'example',
          title:
            '„Erzählen Sie von einem Konflikt in einem Projekt – und wie Sie ihn gelöst haben."',
          good: '„Im Portalprojekt wollte der Fachbereich kurz vor Go-live noch eine Workflow-Änderung, der Projektleiter wollte den Termin halten – ich saß dazwischen. Ich habe beide an einen Tisch geholt und den Konflikt auf die Sachfrage zurückgeführt: Was kostet die Änderung jetzt, was kostet sie nach Go-live? Ergebnis: Go-live wie geplant, die Änderung kam zwei Wochen später als erstes Update. Beide Seiten konnten damit leben – und ich habe gelernt, solche Wünsche früher aktiv abzufragen."',
          bad: '„Konflikte habe ich eigentlich nie – ich komme mit allen klar. Also außer einmal, da war ein Projektleiter komplett beratungsresistent, aber den habe ich dann einfach machen lassen, war ja sein Projekt."',
          note: 'Ein echter Konflikt, erzählt als Ablauf: Ausgangslage, Rückführung auf die Sachfrage, Lösung, Learning. Niemand wird schlechtgemacht. Die schlechte Antwort behauptet erst Konfliktfreiheit und lästert dann über einen früheren Projektleiter.',
        },
        {
          kind: 'example',
          title: '„Wie gehen Sie mit Druck und engen Deadlines um?"',
          good: '„Mit Priorisierung und Transparenz: Wenn es eng wird, kläre ich mit dem Product Owner, was wirklich zum Termin muss und was danach kommen kann – und sage früh Bescheid, wenn etwas kippt, nicht erst am Tag der Deadline. Beim Portal-Go-live haben wir so zwei Nice-to-have-Features bewusst geschoben und den Termin gehalten. Dauerstress durch schlechte Planung spreche ich dagegen an, bevor er zum Normalzustand wird."',
          bad: '„Druck macht mir gar nichts aus, ich arbeite dann einfach mehr. Nachtschichten, Wochenende – was eben nötig ist. Irgendwie ging es am Ende immer gut."',
          note: 'Die Antwort beschreibt ein Vorgehen statt einer Eigenschaft: priorisieren, früh informieren, bewusst schieben. „Ich arbeite dann einfach mehr" klingt nach Einsatz, zeigt dem Kunden aber, dass du Engpässe mit Überstunden zudeckst, statt sie zu melden.',
        },
        {
          kind: 'example',
          title: '„Ihr Tagessatz liegt über unserem Budget – geht da noch was?"',
          good: '„Ich verstehe, dass Sie aufs Budget schauen. Der Satz spiegelt, dass Sie zwei Profile in einem bekommen – Entwicklung auf Lead-Niveau plus Pre-Sales- und Workshop-Unterstützung – und dass ich ab Tag eins produktiv bin. Beim Preis selbst habe ich wenig Spielraum, aber reden wir über das Paket: Bei einer längeren Laufzeit mit planbarer Auslastung kann ich Ihnen entgegenkommen. Was wäre denn für Sie ein tragfähiger Rahmen?"',
          bad: '„Okay, was hatten Sie sich denn vorgestellt? Also wenn es daran scheitert, gehe ich auch 20 Prozent runter – Hauptsache, wir kommen zusammen."',
          note: 'Erst Verständnis, dann der Wert, dann ein Angebot über das Paket und zum Schluss eine Frage, die den Ball zurückspielt. Wer sofort zwanzig Prozent nachgibt, erklärt seinen eigenen Preis für überhöht.',
        },
        {
          kind: 'example',
          title: '„Was wissen Sie über uns – und warum gerade dieses Projekt?"',
          good: '„Ich habe gesehen, dass Sie seit zwei Jahren eine Mendix-Landschaft aufbauen und zuletzt das Kundenportal gelauncht haben – und Ihrer Ausschreibung entnehme ich, dass jetzt mehr Apps und mehr interne Enablement-Arbeit anstehen. Genau diese Phase finde ich spannend: nicht die erste App bauen, sondern die Plattform skalieren. Dazu kommt die Pre-Sales-Komponente – die Mischung bietet kaum eine Ausschreibung."',
          bad: '„Ehrlich gesagt bin ich noch nicht dazu gekommen, mich einzulesen – der Vermittler hat mir den Termin erst gestern bestätigt. Aber erzählen Sie doch mal: Was machen Sie eigentlich genau?"',
          note: 'Zwei konkrete Bezüge zum Kunden und ein Grund, warum gerade diese Projektphase reizt. Das zeigt Vorbereitung und eine bewusste Wahl. Die schlechte Antwort schiebt die fehlende Vorbereitung auf den Vermittler und lässt den Kunden die Arbeit machen.',
        },
        {
          kind: 'flow',
          title: 'Eine Klassiker-Frage im Moment: vier Schritte',
          steps: [
            {
              label: 'Frage hören',
              text: 'Atmen und den Wortlaut aufnehmen, bevor du antwortest.',
            },
            { label: 'Verdeckte Frage benennen', text: 'Was will er eigentlich wissen?' },
            { label: 'Kurz antworten', text: 'Kernaussage in ein, zwei Sätzen, dazu ein Beleg.' },
            { label: 'Abschließen', text: 'Zusage oder Angebot, dann den Ball zurückgeben.' },
          ],
          caption:
            'Eine Antwort, die nach einer Minute noch läuft, hat die verdeckte Frage meist nicht gefunden.',
        },
        {
          kind: 'text',
          heading: 'So übst du die Klassiker',
          body: 'Lesen reicht bei diesen Fragen nicht – sie müssen sitzen, wenn der Puls oben ist. Im Trainingscenter findest du die Klassiker als eigenes Frageset im Interview-Trainer: Frage für Frage laut beantworten, mit Timer und auf Wunsch mit Aufnahme, erst danach erscheint die Musterantwort. Zwei Durchläufe vor dem echten Gespräch machen einen hörbaren Unterschied.',
        },
        {
          kind: 'phrases',
          title: 'Sätze zum Mitnehmen',
          items: [
            {
              situation: 'Frage nach deinen Stärken',
              phrase: 'Ich nenne Ihnen die zwei, die für diese Rolle am meisten zählen.',
            },
            {
              situation: 'Frage nach deinen Schwächen',
              phrase: 'Da bin ich noch nicht so weit wie bei … Ich gleiche das so aus: …',
            },
            {
              situation: 'Du sollst dich mit anderen Kandidaten vergleichen',
              phrase:
                'Die anderen kenne ich nicht. Ich kann Ihnen sagen, was Sie bei mir sicher bekommen.',
            },
            {
              situation: 'Der Kunde zweifelt, ob du über die Laufzeit bleibst',
              phrase:
                'Für die Vertragslaufzeit können Sie fest mit mir planen. Über eine Verlängerung sprechen wir rechtzeitig vorher.',
            },
            {
              situation: 'Frage nach einer Lücke im Profil',
              phrase: 'Das war eine bewusste Pause. Ich habe die Zeit für … genutzt.',
            },
            {
              situation: 'Du sollst von einem Konflikt erzählen',
              phrase:
                'Ein Beispiel aus dem letzten Projekt: Der Fachbereich wollte …, die Projektleitung wollte … Ich habe beide an einen Tisch geholt.',
            },
            {
              situation: 'Der Tagessatz ist dem Kunden zu hoch',
              phrase:
                'Beim Satz habe ich wenig Spielraum. Reden wir über das Paket: Laufzeit und Auslastung.',
            },
            {
              situation: 'Du brauchst einen Moment zum Nachdenken',
              phrase:
                'Gute Frage. Ich überlege kurz, damit ich Ihnen ein passendes Beispiel nenne.',
            },
          ],
        },
        {
          kind: 'keypoints',
          title: 'Das Wichtigste in Kürze',
          points: [
            'Hinter jeder Standardfrage steckt eine verdeckte Frage – beantworte die verdeckte, nicht nur die gestellte.',
            'Stärken: zwei statt fünf, passend zur Rolle, je mit Beleg. Schwächen: echt, unkritisch für die Rolle, mit Gegenmaßnahme.',
            'Commitment-Fragen (fünf Jahre, Laufzeit) ehrlich beantworten – und Verlässlichkeit für die Vertragslaufzeit zusichern.',
            'Beim Tagessatz nie sofort nachgeben: erst den Wert begründen, dann über das Paket (Laufzeit, Auslastung) verhandeln.',
            'Konflikt-Frage: einen echten Konflikt als Prozess erzählen (Sachebene, Lösung, Learning) – nie „ich habe keine Konflikte".',
          ],
        },
      ],
      exercises: [
        {
          kind: 'quiz',
          id: 'quali-classic-q1',
          question: 'Was prüft die Frage „Was sind Ihre Schwächen?" wirklich?',
          options: [
            {
              text: 'Ob du ehrlich und souverän mit eigenen Defiziten umgehst – erkennbar an einer echten, für die Rolle unkritischen Schwäche plus konkreter Gegenmaßnahme.',
              correct: true,
              explanation:
                'Richtig. Niemand erwartet Fehlerlosigkeit – geprüft wird Selbstreflexion. Die Formel: echte Schwäche, die die Kernanforderungen nicht trifft, plus belegter Umgang damit.',
            },
            {
              text: 'Ob du geschickt genug bist, eine Stärke als Schwäche zu tarnen („Ich bin Perfektionist").',
              correct: false,
              explanation:
                'Die getarnte Stärke ist der bekannteste Interview-Klischee-Fehler überhaupt – jeder Prüfer hat sie hundertmal gehört. Sie signalisiert: Dieser Kandidat weicht aus.',
            },
            {
              text: 'Dein Fachwissen: Wer eine Schwäche zugibt, disqualifiziert sich für anspruchsvolle Rollen.',
              correct: false,
              explanation:
                'Das Gegenteil stimmt: Eine ehrlich benannte Lücke mit Einarbeitungsplan wirkt professioneller als behauptete Allkompetenz – und schützt dich vor einem Projekt, in dem die Lücke zum Problem würde.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'quali-classic-q2',
          question:
            'Der Einkauf sagt: „Ihr Tagessatz liegt über unserem Budget." Was ist die beste Reaktion?',
          options: [
            {
              text: 'Erst den Wert begründen (zwei Profile in einem, produktiv ab Tag eins), dann über das Paket verhandeln – etwa Entgegenkommen bei längerer Laufzeit und planbarer Auslastung.',
              correct: true,
              explanation:
                'Richtig. Wert vor Preis, Paket vor Rabatt: So bleibst du verhandlungsfähig, ohne dich zu entwerten. Nebenbei beobachtet der Kunde hier, wie du später in SEINEM Namen verhandeln würdest.',
            },
            {
              text: 'Sofort einen deutlichen Nachlass anbieten – der Auftrag ist wichtiger als der Satz, und Flexibilität kommt gut an.',
              correct: false,
              explanation:
                'Wer auf den ersten Druck 20 Prozent nachlässt, sagt damit: Mein ursprünglicher Preis war Fantasie. Das entwertet dich – und lädt zu weiteren Nachforderungen ein.',
            },
            {
              text: 'Klarstellen, dass über Konditionen ausschließlich der Vermittler spricht, und das Thema komplett abblocken.',
              correct: false,
              explanation:
                'Formal oft korrekt – aber ein komplettes Abblocken wirkt unflexibel und nimmt dir die Chance, deinen Wert zu begründen. Besser: Wert argumentieren und die Detailverhandlung dann an den Vermittlungsprozess übergeben.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'quali-classic-q3',
          question:
            'Welche verdeckte Frage steckt hinter „Wo sehen Sie sich in fünf Jahren?" – und wie antwortest du als externer Consultant am besten?',
          options: [
            {
              text: 'Verdeckt gefragt ist: „Wie hoch ist das Risiko, dass Sie uns mitten im Projekt abspringen?" – also fachliche Richtung skizzieren UND Verlässlichkeit für die Vertragslaufzeit zusichern.',
              correct: true,
              explanation:
                'Richtig. Der Kunde will kein Karriere-Horoskop, sondern Planungssicherheit. Die starke Antwort verbindet beides: ein glaubwürdiges fachliches Ziel, das zum Engagement passt, plus die belastbare Zusage für die Laufzeit.',
            },
            {
              text: 'Der Kunde will Ambition sehen – am besten antwortet man mit einem möglichst steilen Karriereplan, etwa der eigenen Beratungsfirma mit zwanzig Mitarbeitern.',
              correct: false,
              explanation:
                'Genau das erhöht in den Ohren des Kunden das Abspringrisiko: Wer in zwei Jahren skalieren will, ist für ein längerfristiges Engagement eine Wette. Die verdeckte Frage zielt auf Verlässlichkeit, nicht auf Ehrgeiz.',
            },
            {
              text: 'Die Frage ist eine Höflichkeitsfloskel ohne Prüfabsicht – ein lockeres „Mal sehen, was kommt" reicht völlig.',
              correct: false,
              explanation:
                '„Mal sehen, was kommt" bestätigt die Sorge, die hinter der Frage steckt: Beliebigkeit und Wechselbereitschaft. Kaum eine Klassiker-Frage wird so unterschätzt wie diese.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'quali-classic-q4',
          question: 'Wie beantwortest du „Erzählen Sie von einem Konflikt im Projekt" richtig?',
          options: [
            {
              text: 'Einen echten Konflikt als Prozess erzählen: Ausgangslage, wie du ihn auf die Sachebene zurückgeführt hast, die Lösung – und ein Learning. Ohne über Beteiligte zu lästern.',
              correct: true,
              explanation:
                'Richtig. Geprüft wird, wie du dich verhältst, wenn es kracht: sachlich oder nachtragend. Die Struktur Konflikt → Sachfrage → Lösung → Learning zeigt genau die Souveränität, die der Kunde im Projekt braucht.',
            },
            {
              text: '„Konflikte habe ich eigentlich nie – ich komme mit allen Menschen gut klar."',
              correct: false,
              explanation:
                'Konfliktfreiheit glaubt dir niemand, der je in Projekten gearbeitet hat – die Antwort wirkt ausweichend oder naiv. Und sie verschenkt die Chance, deine Konfliktkompetenz mit einem Beispiel zu belegen.',
            },
            {
              text: 'Einen Konflikt wählen, bei dem die Gegenseite klar im Unrecht war, und detailliert schildern, wie unmöglich sich der andere verhalten hat.',
              correct: false,
              explanation:
                'Damit beantwortest du die verdeckte Frage („sachlich oder nachtragend?") in die falsche Richtung: Wer über frühere Konfliktpartner herzieht, wird das – so die Annahme des Prüfers – später auch hier tun.',
            },
          ],
        },
        {
          kind: 'scenario',
          id: 'quali-classic-s1',
          situation:
            'Die Projektleiterin fragt: „Ganz offen – Sie sind Freiberufler. Woher wissen wir, dass Sie nicht in sechs Monaten zum nächsten, besser zahlenden Projekt weiterziehen?"',
          choices: [
            {
              text: '„Eine faire Frage. Zwei Antworten darauf: Erstens ist Verlässlichkeit mein Geschäftsmodell – ich lebe von Folgeaufträgen und Referenzen, ein geplatzter Vertrag würde mich mehr kosten als er bringt. Zweitens suche ich gezielt ein längerfristiges Engagement wie Ihres, weil ich lieber eine Landschaft mit aufbaue als alle vier Monate das Projekt zu wechseln. Innerhalb der Laufzeit können Sie fest mit mir planen – und eine Verlängerung besprechen wir rechtzeitig vor Ablauf, nicht danach."',
              quality: 'best',
              feedback:
                'Sehr gut: Du nimmst die Sorge ernst statt sie wegzulächeln, lieferst ein strukturelles Argument (Reputation als Geschäftsmodell) plus ein persönliches (Präferenz für langfristige Engagements) und machst eine konkrete, belastbare Zusage.',
            },
            {
              text: '„Das kann ich Ihnen zu 100 Prozent garantieren, ich bin absolut loyal. Geld spielt für mich ehrlich gesagt gar keine so große Rolle."',
              quality: 'ok',
              feedback:
                'Gut gemeint, aber unglaubwürdig: Absolute Garantien und „Geld ist mir egal" nimmt dir niemand ab – du bist Unternehmer. Stärker ist das strukturelle Argument: Verlässlichkeit ist dein Geschäftsmodell, weil dein Markt von Reputation lebt.',
            },
            {
              text: '„Na ja, das ist eben das Risiko bei Externen – das haben Sie bei jedem Freiberufler. Dafür können Sie mich ja auch jederzeit loswerden."',
              quality: 'bad',
              feedback:
                'Du bestätigst die Sorge, statt sie zu entkräften, und das „Loswerden"-Argument rückt die Zusammenarbeit in ein Misstrauensverhältnis. Nach dieser Antwort ist das Abspringrisiko für die Projektleiterin real – und spricht gegen dich.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'quali-classic-f1',
          task: 'Formuliere deine persönlichen Antworten auf die zwei wichtigsten Klassiker: (1) „Was sind Ihre größten Stärken?" – zwei Stärken, passend zur Rolle, je mit Beleg. (2) „Was ist Ihre größte Schwäche?" – echt, unkritisch für die Rolle, mit Gegenmaßnahme.',
          placeholder:
            'Stärke 1 (+ Beleg): …\nStärke 2 (+ Beleg): …\nSchwäche (+ Gegenmaßnahme): …',
          sampleSolution:
            'Stärke 1: „Die Verbindung aus Entwicklung und Kundenkontakt – ich baue die Anwendung und kann sie dem Fachbereich erklären. Beleg: Anforderungs-Workshops und Pre-Sales-Demos, aus den letzten beiden entstanden Folgeaufträge."\nStärke 2: „Struktur unter Zeitdruck – beim Portal-Go-live habe ich priorisiert statt Nachtschichten zu schieben, wir waren pünktlich live."\nSchwäche: „Natives Mobile habe ich erst einmal gemacht – da bin ich noch nicht auf Web-App-Niveau. Mein Umgang damit: Mendix-Academy-Module plus Review durch einen erfahrenen Kollegen, so lief das Modul nach drei Wochen produktiv."',
          checklist: [
            'Meine zwei Stärken passen erkennbar zu den Kernanforderungen der Rolle.',
            'Jede Stärke hat einen konkreten Beleg (Projekt, Ergebnis) statt eines Adjektivs.',
            'Meine Schwäche ist echt und keine getarnte Stärke („Perfektionist").',
            'Die Schwäche trifft keine Kernanforderung der Rolle – und hat eine Gegenmaßnahme.',
          ],
        },
        {
          kind: 'scenario',
          id: 'quali-classic-s2',
          situation:
            'Erster Anforderungs-Workshop bei einer Krankenkasse. In der Pause fragt dich die Leiterin des Fachbereichs: „Sagen Sie, haben Sie eigentlich schon einmal für eine Krankenkasse gearbeitet?" Hast du nicht. Deine Projekte kamen bisher aus Fertigung und Handel.',
          choices: [
            {
              text: '„Direkt für eine Kasse nicht, aber das Gesundheitswesen kenne ich gut, und am Ende sind die Prozesse überall dieselben. Ob Antrag oder Bestellung, technisch macht das für uns keinen Unterschied."',
              quality: 'bad',
              feedback:
                '„Überall dieselben Prozesse" hört der Fachbereich als: Unsere Regeln interessieren ihn nicht. Dazu kommt eine behauptete Branchenkenntnis, die bei der ersten Fachfrage auffliegt. Die Sorge hinter der Frage ist danach größer als vorher.',
            },
            {
              text: '„Nein, Sie sind die erste. Aus Fertigung und Handel kenne ich Antragsprozesse mit vielen Prüfschritten, das ist verwandt. Ihre Fachregeln lerne ich von Ihnen, deshalb frage ich im Workshop so genau nach."',
              quality: 'best',
              feedback:
                'Auch im Projektalltag steckt hinter einer Frage oft eine zweite. Hier lautet sie: Müssen wir ihm alles erklären, und nimmt er unsere Besonderheiten ernst? Du antwortest ehrlich, nennst eine verwandte Erfahrung und zeigst, wie du die Lücke schließt. Das ist dasselbe Muster wie bei der Schwächen-Frage im Interview.',
            },
            {
              text: '„Nein, für eine Krankenkasse noch nicht. Bisher war ich in der Fertigung und im Handel unterwegs, unter anderem bei einem Maschinenbauer und zwei Großhändlern, jeweils mit Portalen und SAP-Anbindung."',
              quality: 'ok',
              feedback:
                'Ehrlich und sachlich richtig, aber du beantwortest nur die gestellte Frage. Die Leiterin weiß jetzt, wo du warst, und nicht, ob du ihr Geschäft verstehen wirst. Es fehlt die Brücke von deiner Erfahrung zu ihrem Fachbereich.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'quali-classic-f2',
          task: 'Transfer auf deinen Alltag: Wähle den Klassiker, bei dem du in einem echten Gespräch am meisten ins Schwimmen gekommen bist oder vor dem du dich im nächsten am meisten fürchtest. Schreibe die Frage wörtlich auf, benenne die verdeckte Frage dahinter, halte deine bisherige Antwort in einem Satz fest und formuliere eine neue Antwort mit Beleg.',
          placeholder:
            'Die Frage: „…" (wer, wo)\nVerdeckte Frage: …\nSo habe ich bisher geantwortet: …\nNeue Antwort: „…"\nBeleg: …',
          sampleSolution:
            'Für deine eigene Frage gibt es keine einzig richtige Lösung. So kann eine Bearbeitung aussehen:\n\nDie Frage: „Warum wechseln Sie schon nach einem Jahr wieder das Projekt?" (Abteilungsleiter, Quali-Gespräch)\nVerdeckte Frage: Wird er uns nach einem halben Jahr verlassen?\nSo habe ich bisher geantwortet: „Das ergibt sich im Projektgeschäft eben so." Das bestätigt die Sorge.\nNeue Antwort: „Das erste Projekt war mit zwölf Monaten Laufzeit vereinbart, das zweite habe ich nach dem Pilot beendet, weil das Budget gestrichen wurde. Deshalb suche ich ein längeres Engagement wie Ihres. Für die Laufzeit können Sie fest mit mir planen."\nBeleg: „Mein letztes Projekt habe ich bis zum Vertragsende begleitet und sauber übergeben."',
          checklist: [
            'Ich habe die Frage wörtlich aufgeschrieben, nicht meine Erinnerung daran.',
            'Ich habe die verdeckte Frage dahinter benannt.',
            'Meine neue Antwort beantwortet die verdeckte Frage und nicht nur die gestellte.',
            'Die Antwort enthält einen Beleg statt einer Eigenschaft.',
            'Sie kommt ohne Rechtfertigung und ohne Lästern über Dritte aus.',
          ],
        },
      ],
    },
    {
      id: 'quali-reference-call',
      title: 'Referenzgespräch: 45 Minuten Telefon-Interview (Ideal vs. Fehler)',
      theory: [
        {
          kind: 'text',
          heading: 'Fünfunddreißig gute Minuten und eine lockere Frage',
          body: 'Telefoninterview, 14 Uhr, ein Handelsunternehmen sucht einen Mendix-Entwickler mit Pre-Sales-Anteil. Projektleiter Herr Aydin führt das Gespräch. Fünfunddreißig Minuten lang läuft es für dich: knappe Selbstvorstellung, ein Portalprojekt mit Zahlen, bei OData eine ehrliche Einordnung. Dann sagt er entspannt: „Zum Schluss noch eine lockere Frage: Warum ist Ihr letztes Projekt eigentlich ausgelaufen?" Du bist erleichtert, die Anspannung ist weg, und du antwortest: „Ehrlich gesagt war ich froh darüber. Der Projektleiter war überfordert, und das Budget war sowieso gestrichen." Herr Aydin sagt „Verstehe" und kommt zu den Schlussformalien. Zwei Tage später kommt die Absage: Man habe sich für ein anderes Profil entschieden.\n\nFachlich hast du nichts falsch gemacht. Aber ein Gespräch wird bis zur Verabschiedung bewertet, und gerade die Fragen, bei denen du dich sicher fühlst, prüfen oft deine Haltung. In dieser Lektion hörst du ein komplettes 45-Minuten-Gespräch mit. Jede Frage ist zweimal beantwortet, einmal ideal und einmal mit dem typischen Fehler. So erkennst du die Fehler, bevor sie dir passieren, und baust dir die Antworten der grünen Spur für dein eigenes Gespräch nach.',
        },
        {
          kind: 'text',
          body: 'So könnte dein Qualifizierungsgespräch tatsächlich ablaufen: ein 45-minütiges Telefon-Interview für die Rolle „Consultant & Mendix-Entwickler mit Pre-Sales-Anteil", geführt von der Projektleiterin (Frau Berg) und einem Lead-Architekten (Herr Costa). Jede Frage siehst du zweimal beantwortet: links die ideale Muster-Antwort, rechts eine typische Fehler-Antwort.\n\nLies das Gespräch am besten zweimal: einmal die grüne Spur am Stück (so klingt ein starkes Gespräch) und einmal die rote (so klingen die typischen Fehler aus der Tabelle unten in Aktion – Monologe, Weichmacher, Bluffen, Ich-Brille). Die Zeitangaben zeigen dir nebenbei, wie wenig Zeit pro Antwort wirklich bleibt.',
        },
        {
          kind: 'flow',
          title: 'Die 45 Minuten im Überblick',
          steps: [
            {
              marker: '0',
              label: 'Begrüßung und Rahmen',
              text: 'Vorstellungsrunde, Agenda, Ton und Technik.',
            },
            {
              marker: '5',
              label: 'Kennenlernen',
              text: 'Selbstvorstellung und die Frage nach deiner Kapazität.',
            },
            {
              marker: '10',
              label: 'Fachlicher Teil',
              text: 'Der Architekt prüft Projekt, Konzepte und Details.',
            },
            {
              marker: '20',
              label: 'Arbeitsweise und KI',
              text: 'Vorgehen bei unklaren Anforderungen, KI-Einsatz.',
            },
            {
              marker: '27',
              label: 'Pre-Sales und Workshops',
              text: 'Deine Belege und eine Szenariofrage.',
            },
            {
              marker: '35',
              label: 'Kritische Fragen',
              text: 'Grenzen und die Wettbewerber-Frage.',
            },
            {
              marker: '40',
              label: 'Rückfragen und Abschluss',
              text: 'Deine Fragen und der nächste Schritt.',
            },
          ],
          caption: 'Die Zahl im Kreis ist die Minute, in der der Abschnitt beginnt.',
        },
        {
          kind: 'text',
          heading: 'Typische Fehler der roten Spur – und woran du sie bei dir erkennst',
          body: 'Die roten Antworten im Gespräch stammen von keinem schlechten Kandidaten. Sie sind das, was jedem passiert, der nicht vorbereitet ist oder dem die Anspannung ausgeht. Prüfe beim Lesen und beim lauten Üben, welche der folgenden Muster du von dir kennst:',
        },
        {
          kind: 'table',
          headers: ['Muster der roten Spur', 'Daran erkennst du es bei dir', 'Gegenmittel'],
          rows: [
            [
              'Monolog',
              'Deine Antworten dauern über eine Minute, und der Interviewer setzt zweimal zum Nachfragen an.',
              'Zwei Sätze, ein Beleg, dann Tiefe anbieten.',
            ],
            [
              'Dauer-„wir"',
              'Auf „Was war Ihr Anteil?" erzählst du, was das Team gemacht hat.',
              'Pro Projekt drei Sätze mit „Ich habe …" vorbereiten.',
            ],
            [
              'Weichmacher',
              'Du sagst „so ein bisschen", „eigentlich" und „würde ich mir zutrauen", wo du etwas konkret kannst.',
              'Zahlen und klare Verben: „Ich habe sechs Termine begleitet."',
            ],
            [
              'Bluff',
              'Du sagst „mache ich ständig", bevor du überlegt hast, wie tief du wirklich bist.',
              'Ehrlich einordnen, Verwandtes nennen, Einarbeitung belegen.',
            ],
            [
              'Lästern und Ausreden',
              'Bei früheren Kunden und Lücken erklärst du, wer schuld war.',
              'Sachverhalt, eigener Anteil, Learning. Vertraulichkeit als Versprechen.',
            ],
            [
              'Ich-Brille',
              'Deine Rückfragen drehen sich um Homeoffice, Spesen und Ausstieg aus dem Vertrag.',
              'Rückfragen zu Erfolgskriterien, Landschaft und Rollenzuschnitt stellen.',
            ],
          ],
        },
        {
          kind: 'text',
          heading: 'Minute 0–5 · Begrüßung & Gesprächsrahmen',
          body: 'Frau Berg eröffnet: Vorstellungsrunde, Agenda („erst lernen wir Sie kennen, dann ein paar fachliche Fragen, am Ende Ihre Fragen"), Dauer 45 Minuten. Hier wird noch nichts geprüft – außer Pünktlichkeit, Erreichbarkeit und Ton. Schon „Können Sie mich gut hören? Ich sitze in einem ruhigen Raum und habe mir die 45 Minuten freigehalten" setzt ein professionelles Signal. Wer verspätet, mit Straßenlärm oder „Moment, ich such kurz meine Unterlagen" startet, verschenkt den ersten Eindruck, bevor es losgeht.',
        },
        {
          kind: 'example',
          title:
            'Min. 05 · Frau Berg: „Erzählen Sie doch zum Einstieg etwas über sich und Ihren Werdegang."',
          good: '„Gern, in zwei Minuten: Ich bin IT-Consultant mit Schwerpunkt Low-Code und entwickle seit drei Jahren hauptsächlich mit Mendix – davor klassisch Java. Zuletzt habe ich ein Lieferantenportal mit SAP-Anbindung als Lead Developer verantwortet: Go-live nach vier Monaten, heute rund 800 Nutzer. Daneben übernehme ich regelmäßig Anforderungs-Workshops und unterstütze im Pre-Sales mit Demos – diese Kombination aus Bauen und Beraten ist genau das, was Sie ausgeschrieben haben. In der Entwicklung arbeite ich KI-gestützt, unter anderem mit Claude für Reviews und Doku. Deshalb bin ich heute hier: Die Rolle passt ziemlich genau auf mein Profil."',
          bad: '„Oh, wo fange ich da an … Also, ursprünglich komme ich ja aus dem Support, das war 2012, dann habe ich mich weitergebildet, war dann bei drei verschiedenen Systemhäusern, da habe ich alles Mögliche gemacht, Java, bisschen PHP, dann kam irgendwann Low-Code dazu … [nach sechs Minuten] … ach so, und Mendix mache ich natürlich auch, das hatte ich noch gar nicht erwähnt."',
          note: 'Rolle, Beweis, Passung zur Ausschreibung und ein klarer Schluss, alles in der angekündigten Zeit. In der roten Antwort fällt das Wort Mendix erst nach sechs Minuten.',
        },
        {
          kind: 'example',
          title: 'Min. 09 · Frau Berg: „Warum haben Sie aktuell Kapazität frei?"',
          good: '„Mein letztes Projekt ist Ende des Monats planmäßig ausgelaufen – das Portal ist live und übergeben. Ich suche jetzt gezielt ein längerfristiges Engagement, in dem ich nicht nur entwickle, sondern eine Mendix-Landschaft mitgestalten kann. Genau deshalb hat mich Ihre Ausschreibung angesprochen."',
          bad: '„Ehrlich gesagt war das ein ziemliches Chaos beim letzten Kunden – die haben von heute auf morgen alle Externen rausgeworfen, Budgetpanik, Sie kennen das ja. Der Projektleiter dort war auch, na ja, sagen wir: schwierig. Da war ich am Ende froh, dass es vorbei war."',
          note: 'Hinter der Frage steht: Gab es beim letzten Kunden Ärger? Die grüne Antwort nennt ein planmäßiges Ende und ein Ziel. Die rote lästert über den früheren Kunden und zeigt damit, wie du später über diesen sprechen würdest.',
        },
        {
          kind: 'text',
          heading: 'Minute 10–20 · Fachlicher Teil: Herr Costa übernimmt',
          body: 'Der Architekt prüft jetzt die Substanz. Typisch: Er steigt mit einer offenen Projektfrage ein und bohrt dann gezielt nach – erst Konzepte, dann Details. Hier entscheidet sich, ob deine Projektgeschichten STAR-Struktur haben und ob dein Profil der Tiefenprüfung standhält.',
        },
        {
          kind: 'example',
          title:
            'Min. 10 · Herr Costa: „Beschreiben Sie Ihr letztes Mendix-Projekt – was war Ihr Anteil?"',
          good: '„Das Lieferantenportal beim Maschinenbauer: Ausgangslage waren Bestellanfragen per E-Mail und Excel mit zwei Wochen Durchlaufzeit. Ich war Lead Developer in einem Dreier-Team: Ich habe das Domain Model entworfen, die Prozesslogik in Microflows gebaut und die SAP-Anbindung über REST umgesetzt. Das Rechtekonzept lief über Modulrollen und XPath-Constraints. Ergebnis: Durchlaufzeit unter zwei Tagen, 800 Nutzer. Der kniffligste Teil war die SAP-Schnittstelle – da gehe ich gern tiefer rein, wenn Sie mögen."',
          bad: '„Wir haben da ein Portal gebaut. War ein gutes Team, wir haben uns die Sachen aufgeteilt, jeder hat so seins gemacht. Technisch halt das Übliche: Microflows, Domain Model, REST und so weiter. Lief gut, würde ich sagen."',
          note: 'STAR in unter einer Minute: Ausgangslage, Rolle, eigener Beitrag in der Ich-Form, Ergebnis mit Zahlen, dann das Angebot zur Vertiefung. Im roten Dauer-„wir" ist dein Anteil nicht zu erkennen.',
        },
        {
          kind: 'example',
          title: 'Min. 14 · Herr Costa: „Wann nehmen Sie einen Nanoflow statt eines Microflows?"',
          good: '„Nanoflows laufen clientseitig – ich nehme sie für schnelle UI-Logik ohne Server-Roundtrip und zwingend für Offline-Szenarien. Microflows laufen serverseitig in einer Transaktion, also alles mit Datenbankzugriffen über mehrere Objekte, Integrationen oder sicherheitsrelevanter Logik. Faustregel bei mir: Validierung nah am Nutzer in den Nanoflow, Geschäftslogik in den Microflow."',
          bad: '„Puh, das ist ja eher so eine Detailfrage … Also grundsätzlich nehme ich eigentlich meistens Microflows, damit bin ich am vertrautesten. Nanoflows habe ich, glaube ich, auch schon mal verwendet, das war aber eher Zufall, das hat das Template so vorgegeben."',
          note: 'Eine fachliche Frage verlangt Präzision: Unterschied, Einsatzfall, eigene Faustregel. „Das hat das Template so vorgegeben" sagt dem Architekten, dass die Entscheidung nicht von dir kam.',
        },
        {
          kind: 'example',
          title: 'Min. 17 · Herr Costa: „Wie stellen Sie Qualität in Ihren Apps sicher?"',
          good: '„Auf mehreren Ebenen: Wir hatten Modellierungsrichtlinien und Peer-Reviews für jedes Feature – Reviews mache ich zusätzlich KI-gestützt mit Claude, gerade für Java-Actions. Pro Story gab es Testfälle, für kritische Microflows Unit-Tests, und vor jedem Release einen Blick in die Mendix-Qualitätsmetriken. Und ehrlicherweise die wichtigste Maßnahme: früh klickbare Prototypen zum Fachbereich, damit Fehler im Verständnis auffliegen, bevor sie Code werden."',
          bad: '„Also Mendix macht da ja schon sehr viel von selbst, das ist ja das Schöne an Low-Code – da kann man gar nicht so viel falsch machen. Bei uns gab es eigentlich nie größere Bugs, von daher hat sich die Frage so richtig nie gestellt."',
          note: 'Mehrere Ebenen, jede mit einer konkreten Maßnahme, und am Ende ein eigener Standpunkt. „Mendix macht das von selbst" und „nie größere Bugs" klingen für einen Architekten nach wenig Erfahrung im Produktivbetrieb.',
        },
        {
          kind: 'example',
          title: 'Min. 19 · Herr Costa: „In Ihrem Profil steht OData – wie tief sind Sie da drin?"',
          good: '„Da ordne ich ehrlich ein: Mein Schwerpunkt sind REST-Integrationen, damit habe ich mehrere produktive Schnittstellen gebaut. OData habe ich bisher einmal konsumierend genutzt, published OData noch nicht. Die Konzepte sind verwandt – wenn OData bei Ihnen zentral ist, arbeite ich mich gezielt ein; das ging bei mir zuletzt mit der Workflow-Engine auch innerhalb von zwei Wochen."',
          bad: '„OData? Ja klar, mache ich ständig, kein Problem." – Costa: „Okay, wie setzen Sie denn serverseitiges Paging bei published OData um?" – „Äh … also das müsste ich jetzt nachschauen, das macht Mendix ja bestimmt automatisch irgendwie …"',
          note: 'Ehrlich einordnen, verwandte Stärke nennen, Einarbeitung belegen. In der roten Antwort ist nicht die Lücke das Problem, sondern der Bluff, der bei der ersten Nachfrage auffliegt.',
        },
        {
          kind: 'text',
          heading: 'Minute 20–27 · Arbeitsweise & KI-Einsatz',
          body: 'Frau Berg übernimmt wieder und fragt nach Vorgehen und Werkzeugen. Hier fällt fast immer die KI-Frage – mal neugierig, mal skeptisch formuliert. Entscheidend ist dieselbe Linie wie in Lektion 2: konkreter Nutzen plus Leitplanken, ohne Rechtfertigungston.',
        },
        {
          kind: 'example',
          title: 'Min. 20 · Frau Berg: „Wie gehen Sie vor, wenn Anforderungen unklar sind?"',
          good: '„Dann gehe ich nicht in die Entwicklung, sondern erst in einen kurzen Workshop: Key-User an einen Tisch, die drei wichtigsten Abläufe durchsprechen, daraus User Stories mit Akzeptanzkriterien. Und dann nutze ich die Stärke von Mendix: Nach ein, zwei Wochen steht ein klickbarer Prototyp, an dem der Fachbereich viel konkreter Feedback gibt als an jedem Konzeptpapier. Unklarheit löst man durch Anschauen, nicht durch längere Dokumente."',
          bad: '„Dann frage ich halt beim Product Owner nach. Und wenn der es auch nicht weiß, baue ich erstmal so, wie ich es für richtig halte – irgendwann beschwert sich schon jemand, dann weiß man ja, was gemeint war."',
          note: 'Eine methodische Frage, also zählt das Vorgehen: Workshop, User Stories, Prototyp. Die rote Antwort baut auf Verdacht und überlässt es dem Kunden, den Fehler zu finden.',
        },
        {
          kind: 'example',
          title: 'Min. 23 · Frau Berg: „Sie erwähnten KI – heißt das, Claude schreibt Ihren Code?"',
          good: '„Nein – Claude beschleunigt mich, verantwortlich bleibe ich. Konkret nutze ich es für Entwürfe von Java-Actions, komplexe XPath-Ausdrücke, Testfälle und Dokumentation. Architektur, Domain Model und jede fachliche Entscheidung bleiben bei mir, und jedes generierte Artefakt prüfe ich, bevor es ins Modell geht. Effekt: etwa zwanzig Prozent mehr Tempo bei besserer Doku. Und wichtig: Kundendaten gebe ich nicht in KI-Tools – ich richte mich da vollständig nach Ihren Richtlinien."',
          bad: '„Ach, das meiste macht die KI heute tatsächlich von allein, da muss man kaum noch selbst ran – deswegen schaffe ich auch so viel. Datenschutz? Hm, darüber habe ich ehrlich gesagt noch nie nachgedacht, ich kopiere da einfach alles rein, was ich gerade brauche."',
          note: 'Nutzen, Kontrolle und Datenschutz in einer Antwort, ohne Rechtfertigungston. Die rote Antwort bestätigt beide Sorgen des Kunden auf einmal: Kontrollverlust und Datenabfluss.',
        },
        {
          kind: 'text',
          heading: 'Minute 27–35 · Pre-Sales & Workshops',
          body: 'Jetzt prüft Frau Berg den zweiten Teil der Rolle – und zwar doppelt: über deine Beispiele UND über die Art, wie du im Gespräch antwortest. Eine Szenariofrage ist hier fast sicher.',
        },
        {
          kind: 'example',
          title:
            'Min. 27 · Frau Berg: „Welche Erfahrung haben Sie mit Workshops und Pre-Sales-Terminen?"',
          good: '„Konkret: In den letzten zwei Jahren habe ich sechs Pre-Sales-Termine technisch begleitet – mein Part waren Demo und Architektur-Fragen, aus drei Terminen wurden Aufträge. Dazu moderiere ich Anforderungs-Workshops, zuletzt zweitägig mit acht Key-Usern; Ergebnis war ein priorisiertes Backlog, das wir direkt umgesetzt haben. Was ich dabei gelernt habe: Ein klickbarer Prototyp überzeugt Entscheider mehr als jede Folie."',
          bad: '„So richtig viel habe ich da noch nicht gemacht, aber das würde ich mir schon zutrauen, ich rede eigentlich ganz gern mit Leuten. Verkaufen ist ja am Ende auch nicht so schwer, wenn das Produkt gut ist."',
          note: 'Zahlen statt Selbsteinschätzung: sechs Termine, drei Aufträge, acht Key-User, ein Backlog. „Würde ich mir zutrauen" ist kein Beleg, und „Verkaufen ist nicht so schwer" zeigt, dass die Pre-Sales-Denkweise fehlt.',
        },
        {
          kind: 'example',
          title:
            'Min. 31 · Frau Berg: „Angenommen, ein Interessent hält Low-Code für Spielzeug, das nicht skaliert. Ihr Auftritt?"',
          good: '„Zuerst würde ich verstehen, woher die Skepsis kommt und welches Problem er lösen will – daran richtet sich alles aus. Dann ehrlich einordnen: wo Low-Code stark ist, wo die Grenzen liegen und wie man Skalierung und Lock-in architektonisch absichert. Und statt zwanzig Folien lieber ein kleiner Prototyp zu seinem konkreten Fall – erleben überzeugt mehr als behaupten. Die Grenzen offen zu benennen nimmt der Skepsis übrigens am meisten Wind aus den Segeln."',
          bad: '„Da würde ich ihm erstmal die ganze Plattform zeigen – Studio Pro, Marketplace, Cloud, alle Features einmal durch. Und wenn er dann immer noch skeptisch ist, kann man eh nichts machen, manche Leute wollen es einfach nicht verstehen."',
          note: 'Erst verstehen, dann ehrlich einordnen, dann zeigen. Die Antwort ist selbst die Arbeitsprobe für einen Pre-Sales-Termin. Die Feature-Tour der roten Antwort geht am Problem des Interessenten vorbei und gibt ihn am Ende auf.',
        },
        {
          kind: 'text',
          heading: 'Minute 35–40 · Kritische Fragen',
          body: 'Gegen Ende kommen die unangenehmen Fragen – bewusst platziert, wenn die Anspannung nachlässt. Hier zählt Souveränität: ehrlich, kurz, ohne Rechtfertigungston.',
        },
        {
          kind: 'example',
          title: 'Min. 35 · Frau Berg: „Wo liegen Ihre Grenzen – was können Sie nicht?"',
          good: '„Zwei Dinge, die Sie wissen sollten: Natives Mobile habe ich erst in einem kleinen Projekt gemacht – da bin ich kein Experte, arbeite mich aber nachweislich schnell ein. Und ich bin Entwickler und Berater, kein Grafikdesigner: Für Pixel-perfektes UI-Design hole ich mir gern Unterstützung, solide Atlas-UI-Umsetzung ist aber kein Problem."',
          bad: '„Schwächen … hm, da fällt mir ehrlich gesagt nichts ein. Vielleicht, dass ich manchmal zu perfektionistisch bin? Das sagen zumindest alle immer." ',
          note: 'Zwei echte Grenzen, keine trifft den Kern der Rolle, und zu jeder steht, wie du damit umgehst. Der „Perfektionist" der roten Antwort ist eine getarnte Stärke und wirkt wie Ausweichen.',
        },
        {
          kind: 'example',
          title:
            'Min. 37 · Herr Costa: „Sie waren bei unserem Wettbewerber – wie lösen die das Portalthema?"',
          good: '„Da bitte ich um Verständnis: Zu Interna früherer Kunden sage ich nichts – genauso vertraulich behandle ich später auch Ihre Informationen. Was ich gern teile: meine allgemeine Erfahrung, welche Portal-Architekturen sich in der Branche bewähren – das geht ohne Projektgeheimnisse."',
          bad: '„Na ja, unter uns: Die haben da ziemliche Probleme mit der Performance, das Projekt hängt seit Monaten. Ich kann Ihnen auch sagen, welche Module die einsetzen, das ist ganz interessant …"',
          note: 'Das Nein ist freundlich und wird zum Versprechen an diesen Kunden. Das Angebot allgemeiner Branchenerfahrung hält das Gespräch offen. Wer hier plaudert, zeigt dem Kunden, wie es seinen eigenen Interna später ergeht.',
        },
        {
          kind: 'text',
          heading: 'Minute 40–45 · Deine Rückfragen & Abschluss',
          body: 'Die letzte Prüfung ist als Höflichkeit getarnt: „Haben Sie noch Fragen an uns?" Starke Kandidaten haben hier zwei, drei vorbereitete Fragen mit Projektbrille – und erfragen aktiv den nächsten Schritt.',
        },
        {
          kind: 'example',
          title: 'Min. 40 · Frau Berg: „Haben Sie noch Fragen an uns?"',
          good: '„Ja, drei: Woran machen Sie nach sechs Monaten fest, dass die Besetzung ein Erfolg war? Wie sieht Ihre Mendix-Landschaft heute aus – Apps, Version, Richtlinien, CI/CD? Und wie hoch ist der Pre-Sales-Anteil realistisch – gelegentliche Termine oder fester Teil der Woche? … Danke, das hilft mir sehr. Wie geht es denn nach heute weiter – bis wann wollen Sie entscheiden, und brauchen Sie noch etwas von mir?"',
          bad: '„Hm, eigentlich ist alles klar. Ach doch: Wie ist das mit Homeoffice, muss ich da oft vor Ort sein? Und werden Spesen und Anfahrt extra vergütet? Und nur fürs Gefühl: Wie schnell käme man aus dem Vertrag wieder raus, falls es nicht passt?"',
          note: 'Drei Fragen mit Projektbrille und zum Schluss die Frage nach dem nächsten Schritt. Die roten Fragen drehen sich um Komfort, und die letzte nach dem Ausstieg aus dem Vertrag weckt genau den Zweifel, den du 40 Minuten lang ausgeräumt hast.',
        },
        {
          kind: 'flow',
          title: 'Vor jeder Antwort: vier Schritte',
          steps: [
            {
              label: 'Frage einordnen',
              text: 'Fachlich, methodisch, situativ oder kritisch? Was wird eigentlich geprüft?',
            },
            { label: 'Kernaussage', text: 'Die Antwort in einem Satz, bevor du Details nennst.' },
            { label: 'Ein Beleg', text: 'Projekt, Zahl oder Ergebnis aus deiner Erfahrung.' },
            { label: 'Tiefe anbieten', text: 'Einen Satz zur Vertiefung anbieten, dann aufhören.' },
          ],
          caption: 'Die grüne Spur im Gespräch folgt fast immer diesen vier Schritten.',
        },
        {
          kind: 'phrases',
          title: 'Sätze zum Mitnehmen',
          items: [
            {
              situation: 'Telefoninterview, die ersten Sekunden',
              phrase:
                'Können Sie mich gut hören? Ich sitze in einem ruhigen Raum und habe mir die 45 Minuten freigehalten.',
            },
            {
              situation: 'Frage, warum du gerade Kapazität frei hast',
              phrase:
                'Mein letztes Projekt ist planmäßig ausgelaufen, die Anwendung ist live und übergeben.',
            },
            {
              situation: 'Du hast ein Projekt kurz erzählt',
              phrase:
                'Der kniffligste Teil war die Schnittstelle. Da gehe ich gern tiefer rein, wenn Sie mögen.',
            },
            {
              situation: 'In deinem Profil steht ein Thema großzügiger, als es ist',
              phrase:
                'Da ordne ich ehrlich ein: Mein Schwerpunkt ist REST. OData habe ich bisher einmal genutzt.',
            },
            {
              situation: 'Skeptische Frage, ob die KI deinen Code schreibt',
              phrase: 'Nein. Claude beschleunigt mich, verantwortlich bleibe ich.',
            },
            {
              situation: 'Frage nach deinen Grenzen',
              phrase: 'Zwei Dinge, die Sie wissen sollten: …',
            },
            {
              situation: 'Jemand fragt nach Interna eines früheren Kunden',
              phrase:
                'Dazu sage ich nichts. Genauso vertraulich behandle ich später auch Ihre Informationen.',
            },
            {
              situation: 'Das Gespräch geht zu Ende',
              phrase: 'Danke, das hilft mir. Brauchen Sie bis zur Entscheidung noch etwas von mir?',
            },
          ],
        },
        {
          kind: 'keypoints',
          title: 'Was das Referenzgespräch zeigt',
          points: [
            'Die grünen Antworten sind kurz: kaum eine über 45 Sekunden – Tiefe wird angeboten, nicht aufgedrängt.',
            'Jede grüne Antwort enthält Belege (Projekte, Zahlen, Ergebnisse) statt Selbstbeschreibung.',
            'Lücken (OData, Native Mobile) werden ehrlich eingeordnet und aktiv überbrückt – nie weggeblufft.',
            'Die KI-Frage wird offensiv beantwortet: Nutzen + Kontrolle + Datenschutz in einem Atemzug.',
            'Die roten Antworten scheitern an bekannten Mustern: Monolog, Dauer-„wir", Weichmacher, Lästern, Ich-Brille.',
            'Der Abschluss gehört dir: vorbereitete Rückfragen mit Projektbrille und die Frage nach dem nächsten Schritt.',
          ],
        },
      ],
      exercises: [
        {
          kind: 'quiz',
          id: 'quali-reference-call-q1',
          question: 'Was haben fast alle idealen Antworten im Referenzgespräch gemeinsam?',
          options: [
            {
              text: 'Sie sind kurz, enthalten konkrete Belege (Projekte, Zahlen, Ergebnisse) und bieten Vertiefung an, statt sie aufzudrängen.',
              correct: true,
              explanation:
                'Richtig. Kernaussage zuerst, Beleg dazu, dann „gern mehr dazu, wenn Sie mögen" – dieses Muster trägt durch das gesamte Gespräch und lässt dem Interviewer die Steuerung.',
            },
            {
              text: 'Sie sind möglichst ausführlich, damit keine Nachfragen nötig sind.',
              correct: false,
              explanation:
                'Das Gegenteil: Nachfragen sind erwünscht – sie zeigen Interesse und lassen dich vertiefen, wo es den Prüfer wirklich interessiert. Monologe nehmen dem Gespräch den Dialogcharakter.',
            },
            {
              text: 'Sie vermeiden konsequent jedes Eingeständnis einer Wissenslücke.',
              correct: false,
              explanation:
                'Nein – gleich zweimal (OData, Native Mobile) ordnet der ideale Kandidat Lücken ehrlich ein. Genau das macht die restlichen Aussagen glaubwürdig.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'quali-reference-call-q2',
          question:
            'Min. 37: Herr Costa fragt nach Interna deines früheren Kunden (seines Wettbewerbers). Was zeigt die ideale Antwort?',
          options: [
            {
              text: 'Freundlich, aber klar ablehnen – und die Vertraulichkeit explizit als Versprechen an IHN wenden: „Genauso vertraulich behandle ich später auch Ihre Informationen."',
              correct: true,
              explanation:
                'Richtig. Die Frage ist oft ein bewusster Test: Wer Interna ausplaudert, plaudert später auch über diesen Kunden. Diskretion plus das Angebot allgemeiner Branchenerfahrung ist die souveräne Lösung.',
            },
            {
              text: 'Ein paar unverfängliche Details nennen – komplette Verweigerung würde unkooperativ wirken und das Gespräch belasten.',
              correct: false,
              explanation:
                'Es gibt bei Projektinterna kein „ein bisschen vertraulich": Schon kleine Details zeigen, dass du die Grenze verschieben lässt. Das Nein wird respektiert – es ist die erwartete, professionelle Antwort.',
            },
            {
              text: 'Ausführlich antworten – Marktkenntnis ist ein Verkaufsargument, und der frühere Kunde erfährt ja nichts davon.',
              correct: false,
              explanation:
                'Fatal: Der Prüfer hört nicht „Marktkenntnis", sondern „so redet der in einem Jahr über uns". Diese eine Antwort kann ein ansonsten starkes Gespräch komplett entwerten.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'quali-reference-call-q3',
          question:
            'Warum platzieren erfahrene Interviewer kritische Fragen (Grenzen, Lücken, Wettbewerber) oft erst gegen Ende des Gesprächs?',
          options: [
            {
              text: 'Weil die Anspannung des Kandidaten dann nachlässt – unvorbereitete Kandidaten werden unvorsichtig und zeigen ihr echtes Verhalten.',
              correct: true,
              explanation:
                'Richtig. Nach 35 guten Minuten fühlt sich das Gespräch gewonnen an – genau dann rutschen Lästern, Bluffs oder Plaudereien heraus. Die Konsequenz: bis zur Verabschiedung konzentriert und souverän bleiben.',
            },
            {
              text: 'Weil diese Fragen unwichtig sind und nur gestellt werden, wenn am Ende noch Zeit übrig ist.',
              correct: false,
              explanation:
                'Das Gegenteil: Für viele Prüfer sind die kritischen Fragen die aufschlussreichsten des Gesprächs – die Platzierung am Ende ist Methode, nicht Restzeit-Verwertung.',
            },
            {
              text: 'Aus Höflichkeit: Unangenehmes gehört nach deutscher Gesprächskultur grundsätzlich ans Ende.',
              correct: false,
              explanation:
                'Mit Etikette hat das wenig zu tun – es ist Interviewtechnik: Die nachlassende Wachsamkeit des Kandidaten macht die Antworten am Ende ehrlicher und damit aussagekräftiger.',
            },
          ],
        },
        {
          kind: 'scenario',
          id: 'quali-reference-call-s1',
          situation:
            'Transfer aus dem Referenzgespräch: Bei Minute 19 fragt der Architekt nach einem Thema aus deinem Profil, das dein Vermittler großzügiger formuliert hat, als es ist. Du spürst den Impuls, es „irgendwie zu überspielen".',
          choices: [
            {
              text: 'Wie im Referenzgespräch: ehrlich einordnen (was genau du gemacht hast, was nicht), die verwandte Stärke benennen und die Einarbeitung mit einem früheren Beispiel belegen.',
              quality: 'best',
              feedback:
                'Genau. Das OData-Beispiel zeigt das Muster: Ehrlichkeit + verwandte Stärke + belegte Lernfähigkeit. So bleibt ein kleiner Kratzer statt eines Vertrauensbruchs – und oft ist die Lücke für das Projekt gar nicht entscheidend.',
            },
            {
              text: 'Mit Allgemeinwissen und Fachbegriffen antworten und hoffen, dass keine zweite Nachfrage kommt.',
              quality: 'bad',
              feedback:
                'Die rote Spur bei Minute 19 zeigt, wie das endet: Die zweite Nachfrage kommt fast immer („Wie setzen Sie Paging um?") – und dann ist nicht die Lücke das Problem, sondern der aufgeflogene Bluff.',
            },
            {
              text: 'Das Thema knapp bestätigen („ja, kenne ich") und schnell auf ein starkes Thema überleiten.',
              quality: 'ok',
              feedback:
                'Das Ablenken kann einmal funktionieren – aber ein erfahrener Architekt kommt zurück, und dann wirkt es doppelt schlecht: erst ausgewichen, dann doch keine Substanz. Die ehrliche Einordnung ist der sicherere und stärkere Weg.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'quali-reference-call-f1',
          task: 'Generalprobe: Nimm dir drei Fragen aus dem Referenzgespräch vor (die Selbstvorstellung von Min. 05, die KI-Frage von Min. 23 und die Grenzen-Frage von Min. 35) und schreibe DEINE eigenen Antworten – mit deinen echten Projekten, Zahlen und Lücken. Sprich sie danach laut (Pitch-Timer: 60–90 Sekunden pro Antwort).',
          placeholder:
            'Min. 05 – Selbstvorstellung: …\n\nMin. 23 – KI-Frage: …\n\nMin. 35 – Meine Grenzen: …',
          sampleSolution:
            'Orientiere dich am Muster der grünen Antworten:\nMin. 05: Wer ich bin (1 Satz) → was zur Rolle passt (2–3 Punkte) → ein Beweisprojekt mit Ergebnis → warum diese Rolle. Unter zwei Minuten.\nMin. 23: Werkzeug-Framing („beschleunigt mich, verantwortlich bleibe ich") → 3 konkrete Einsatzfelder → Effekt in Zahlen → Leitplanken (Prüfung, Kundendaten, Richtlinien des Kunden).\nMin. 35: Zwei echte, unkritische Lücken → je ein Satz, wie du damit umgehst (Einarbeitung belegt, Unterstützung holen) → keine Pseudo-Schwäche, kein „fällt mir nichts ein".',
          checklist: [
            'Meine Selbstvorstellung folgt dem Muster Rolle–Relevanz–Beweis und bleibt unter zwei Minuten.',
            'Meine KI-Antwort nennt konkrete Einsatzfelder UND Leitplanken.',
            'Meine Grenzen-Antwort enthält echte Lücken mit Umgangsstrategie – keine Pseudo-Schwäche.',
            'Alle drei Antworten enthalten mindestens einen echten Beleg (Projekt, Zahl, Ergebnis).',
            'Ich habe die Antworten laut gesprochen und die Zeit gestoppt.',
          ],
        },
        {
          kind: 'scenario',
          id: 'quali-reference-call-s2',
          situation:
            'Minute 38 im Telefoninterview. Bisher lief alles gut, der Ton ist locker geworden. Die Projektleiterin lacht und sagt: „Jetzt mal unter uns: Ihr letztes Projekt hat ja länger gedauert als geplant. Woran lag es denn wirklich?" Tatsächlich hat der damalige Fachbereich drei Monate lang keine Entscheidung zum Berechtigungskonzept getroffen.',
          choices: [
            {
              text: '„Das lag an mehreren Faktoren, wie das bei größeren Projekten eben so ist. Am Ende waren alle zufrieden, und die Anwendung läuft stabil. Ins Detail möchte ich da ungern gehen, das werden Sie sicher verstehen."',
              quality: 'ok',
              feedback:
                'Du lästerst nicht, das ist richtig. Aber „mehrere Faktoren" ist ausweichend, und die Projektleiterin fragt sich, was du nicht sagen willst. Die Ursache lässt sich sachlich nennen, ohne vertrauliche Details und ohne Schuldige.',
            },
            {
              text: '„Eine Entscheidung zum Berechtigungskonzept kam später als geplant, das hat drei Monate gekostet. Mein Anteil: Ich hätte früher eskalieren müssen. Heute lege ich solche Entscheidungen mit Termin in den Lenkungsausschuss."',
              quality: 'best',
              feedback:
                'Du nennst die Ursache als Sachverhalt, ohne jemanden schlechtzumachen, übernimmst deinen Anteil und zeigst, was du seitdem anders machst. Der lockere Ton ändert nichts daran, dass auch diese Antwort bewertet wird. Kritische Fragen kommen oft gerade dann, wenn die Anspannung nachlässt.',
            },
            {
              text: '„Unter uns: Der Fachbereich dort konnte sich drei Monate lang nicht entscheiden, und die Projektleitung hat nur zugeschaut. Wir Entwickler saßen herum und haben am Ende die ganze Verspätung ausbaden müssen, wie immer."',
              quality: 'bad',
              feedback:
                'Das „unter uns" war eine Einladung, und du hast sie angenommen. Die Projektleiterin hört, wie du über einen Fachbereich und eine Projektleitung sprichst, also über Leute in ihrer eigenen Lage. Nach 38 guten Minuten ist das der Satz, der hängen bleibt.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'quali-reference-call-f2',
          task: 'Transfer auf dein nächstes Gespräch: Nimm die Ausschreibung, für die du dich gerade bewirbst oder zuletzt beworben hast. Schreibe die drei Fragen auf, vor denen du dich am meisten fürchtest, zum Beispiel zu einer Lücke im Profil, zu deinem Tagessatz oder zu einer Technologie, die du nur am Rand kennst. Bestimme zu jeder Frage, was dahinter geprüft wird, und formuliere die Antwort der grünen Spur: Kernaussage, ein Beleg, ein Angebot zur Vertiefung. Prüfe zuletzt, welches Muster der roten Spur dir bei dieser Frage am ehesten passieren würde.',
          placeholder:
            'Frage 1: „…"\nWas geprüft wird: …\nMeine Antwort: „…"\nRisiko der roten Spur: …\n\nFrage 2: …\n\nFrage 3: …',
          sampleSolution:
            'Für deine Fragen gibt es keine einzig richtige Lösung. So kann eine Bearbeitung aussehen:\n\nFrage 1: „Sie kennen sich mit OData aus?" (Ausschreibung verlangt es, ich habe es einmal konsumiert)\nWas geprüft wird: Bluffe ich, oder ordne ich ehrlich ein?\nMeine Antwort: „Mein Schwerpunkt sind REST-Schnittstellen, OData habe ich einmal konsumiert. Die Konzepte sind verwandt, und in die Workflow-Engine habe ich mich zuletzt in zwei Wochen eingearbeitet. Soll ich das Beispiel vertiefen?"\nRisiko der roten Spur: Bluff. Ich würde „ständig" sagen und bei der zweiten Nachfrage auffliegen.\n\nFrage 2: „Warum ist Ihr letztes Projekt ausgelaufen?"\nWas geprüft wird: Gab es Ärger, und lästert er über frühere Kunden?\nMeine Antwort: „Der Vertrag war bis Ende März vereinbart, die Anwendung ist live und übergeben. Jetzt suche ich ein längeres Engagement, in dem ich eine Landschaft mitgestalten kann."\nRisiko der roten Spur: Lästern, wenn das Gespräch locker wird.\n\nFrage 3: „Ihr Satz liegt über unserem Budget."\nWas geprüft wird: Kennt er seinen Wert, und wie verhandelt er für uns?\nMeine Antwort: „Der Satz spiegelt zwei Profile in einem und Produktivität ab Tag eins. Beim Satz selbst habe ich wenig Spielraum, über das Paket mit Laufzeit und Auslastung können wir sprechen."\nRisiko der roten Spur: Sofort nachgeben und den eigenen Preis entwerten.',
          checklist: [
            'Ich habe drei Fragen aufgeschrieben, die mir wirklich unangenehm sind.',
            'Zu jeder Frage habe ich benannt, was dahinter geprüft wird.',
            'Jede Antwort enthält Kernaussage, Beleg und ein Angebot zur Vertiefung oder einen klaren Schluss.',
            'Ich habe für jede Frage das Muster der roten Spur benannt, das mir am ehesten passiert.',
            'Keine Antwort lästert über Dritte oder behauptet etwas, das ich nicht belegen kann.',
          ],
        },
      ],
    },
  ],
}
