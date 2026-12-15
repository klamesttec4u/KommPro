import type { Module } from '@/types/content'

export const interviewMindset: Module = {
  id: 'interview-mindset',
  title: 'Mindset: mental stark ins Gespräch',
  description:
    'Der Kopf entscheidet mit: mit Augenhöhe statt Bittsteller-Haltung ins Gespräch gehen, Nervosität als Antrieb nutzen, bei Blackout und Stressfragen handlungsfähig bleiben – und mit einer festen Routine vor und nach dem Termin arbeiten.',
  category: 'consulting',
  lessons: [
    {
      id: 'mindset-eye-level',
      title: 'Innere Haltung: Augenhöhe statt Prüfungssituation',
      theory: [
        {
          kind: 'text',
          heading: 'Jonas hofft, dass es reicht',
          body: 'Donnerstag, 10 Uhr, Video-Call. Jonas, Mendix-Entwickler mit sechs Jahren Erfahrung, stellt sich für eine Rolle im Portalprojekt eines Versicherers vor. Die Projektleiterin Frau Weber fragt: „Haben Sie schon einmal eine SAP-Anbindung gebaut?" Jonas hat genau das zweimal gemacht und antwortet: „Ich habe da, ähm, ein bisschen was gemacht – ich hoffe, das reicht." Als Frau Weber später sagt, der Tagessatz liege etwas über dem Budget, nickt er sofort: „Das ist kein Problem, da finden wir sicher etwas."\n\nNach dem Gespräch schreibt Frau Weber dem Vermittler: fachlich passend, aber wenig Profil, sie schaue sich noch zwei weitere Kandidaten an. Inhaltlich hat Jonas nichts Falsches gesagt. Was ihn kleiner gemacht hat als sein Profil, war nicht sein Wissen, sondern seine Haltung: Er ist als Bittsteller ins Gespräch gegangen, und das hat man in jedem Satz gehört. Diese Lektion zeigt, woran du diese Haltung erkennst und wie du sie durch eine ersetzt, die zu deinem Können passt.',
        },
        {
          kind: 'text',
          heading: 'Die Haltung sickert durch',
          body: 'Zwei Consultants mit identischem Profil gehen in dasselbe Gespräch. Der eine denkt: „Hoffentlich nehmen die mich." Der andere denkt: „Mal sehen, ob wir zusammenpassen." Auf dem Papier geben beide dieselben Antworten – und trotzdem wirkt der zweite deutlich kompetenter.\n\nDer Grund: Deine innere Haltung bleibt nicht innen. Sie sickert in alles, was dein Gegenüber wahrnimmt – in die Stimme (leise und steigend oder ruhig und fest), in die Wortwahl (Weichmacher und Konjunktive oder klare Aussagen), in die Körpersprache und sogar in die Verhandlung über den Tagessatz. Du kannst jede Technik aus den vorigen Modulen beherrschen: Wenn die Haltung dahinter „Ich bin hier der Bittsteller" lautet, hört man es trotzdem. Mindset ist deshalb kein Wohlfühl-Thema, sondern das Fundament, auf dem SEAT, STAR und alle Formulierungen erst wirken.',
        },
        {
          kind: 'iceberg',
          title: 'Was dein Gegenüber wahrnimmt – und was es steuert',
          above: {
            label: 'Wahrnehmbar: dein Auftreten',
            items: [
              'Stimme: leise und steigend oder ruhig und fest',
              'Wortwahl: Weichmacher oder klare Aussagen',
              'Körpersprache',
              'Nachgeben oder Standhalten beim Tagessatz',
            ],
          },
          below: {
            label: 'Darunter: deine innere Haltung',
            items: [
              'Der Rahmen: Prüfung oder gegenseitiger Abgleich',
              'Gedanken wie „Hoffentlich nehmen die mich"',
              'Das Hochstapler-Gefühl',
              'Das Selbstbild: „kann ich nicht" oder „noch nicht"',
              'Bedürftigkeit oder Alternativen',
            ],
          },
          caption:
            'Techniken übst du an der Oberfläche. Ob sie wirken, entscheidet sich darunter – dort setzt diese Lektion an.',
        },
        {
          kind: 'text',
          heading: 'Der Rahmen stimmt nicht: Ihr prüft euch gegenseitig',
          body: 'Die Prüfungssituation aus Schule und Studium sitzt tief: Einer fragt, einer wird bewertet, am Ende gibt es ein Urteil. Ein Qualifizierungsgespräch funktioniert anders – aus zwei Gründen.\n\nErstens: Der Kunde hat ein Problem. Eine Rolle ist unbesetzt, ein Projekt steht unter Zeitdruck, das Budget ist freigegeben. Jedes weitere Gespräch kostet ihn Zeit, die er nicht hat. Dein Gegenüber sitzt also nicht da und hofft, dass du scheiterst – im Gegenteil: Es wünscht sich, dass du die Lösung bist, damit die Suche endlich vorbei ist. Du redest mit jemandem, der auf deiner Seite stehen möchte.\n\nZweitens: Du entscheidest mit. Als externer Consultant bindest du dich für Monate an dieses Projekt. Passt das Umfeld nicht, zahlst du dafür mit Nerven und mit Referenzen. Deine Rückfragen sind deshalb keine Höflichkeitsübung, sondern echte Prüfung von deiner Seite: Ist die Rolle klar? Gibt es Entscheider? Ist das Projekt realistisch geplant? Wer so fragt, spielt keine Augenhöhe – er hat sie.',
        },
        {
          kind: 'table',
          headers: ['Bittsteller-Gedanke', 'So wirkt er nach außen', 'Augenhöhe-Gedanke'],
          rows: [
            [
              '„Hoffentlich nehmen die mich."',
              'Übereifrig, sagt zu allem Ja, gibt beim Tagessatz sofort nach',
              '„Wir finden heute heraus, ob es für beide Seiten passt."',
            ],
            [
              '„Ich darf bloß keinen Fehler machen."',
              'Verkrampft, vorsichtig, Antworten ohne Profil',
              '„Ich zeige, wie ich arbeite – auch, wie ich mit Lücken umgehe."',
            ],
            [
              '„Die wissen alle mehr als ich."',
              'Rechtfertigungston, Weichmacher, leise Stimme',
              '„Die kennen ihr Projekt, ich kenne mein Handwerk – gebraucht wird beides."',
            ],
            [
              '„Eine kritische Frage heißt: Die mögen mich nicht."',
              'Defensiv oder beleidigt, lange Verteidigungsreden',
              '„Kritische Fragen heißen: Die nehmen mich ernst genug, um genau hinzuschauen."',
            ],
            [
              '„Ich brauche dieses Projekt unbedingt."',
              'Bedürftigkeit – sie ist spürbar und schwächt jede Verhandlung',
              '„Ich will dieses Projekt – und ich habe Alternativen."',
            ],
          ],
        },
        {
          kind: 'text',
          heading: 'Das Hochstapler-Gefühl: Fakten gegen das Bauchgefühl',
          body: '„Gleich merken die, dass ich gar nicht so gut bin, wie mein Profil klingt." Dieser Gedanke hat einen Namen: Hochstapler-Phänomen (englisch Impostor-Phänomen), erstmals 1978 von den Psychologinnen Pauline Clance und Suzanne Imes beschrieben. Es ist weit verbreitet – und trifft auffallend oft gerade Menschen, die objektiv viel können. Wer wenig weiß, zweifelt selten.\n\nWichtig ist die Einordnung: Das Hochstapler-Gefühl ist ein Gefühl, kein Befund. Es sagt nichts über deine tatsächliche Kompetenz, sondern nur darüber, wie streng du mit dir rechnest. Gegen ein Gefühl hilft kein Gegengefühl („Ich bin toll!"), sondern Beweismaterial. Schreib dir eine Belegliste: fünf bis zehn überprüfbare Fakten – ausgelieferte Projekte, Zahlen, Rückmeldungen von Kunden, Zertifizierungen, Situationen, in denen du ein Problem gelöst hast, an dem andere hingen. Lies sie am Vorabend und kurz vor dem Gespräch. Der innere Kritiker argumentiert mit Stimmung; du antwortest mit Fakten.\n\nUnd noch eine Entlastung: Kompetenz heißt nicht Allwissenheit. Der Kunde kauft niemanden, der jede Frage aus dem Kopf beantwortet – er kauft jemanden, der Probleme löst und weiß, wie er fehlendes Wissen schnell beschafft.',
        },
        {
          kind: 'text',
          heading: 'Wachstumsdenken: „noch nicht" statt „kann ich nicht"',
          body: 'Die Psychologin Carol Dweck unterscheidet zwei Grundhaltungen. Im statischen Selbstbild (Fixed Mindset) gelten Fähigkeiten als festgelegt: Man hat es oder man hat es nicht. Jede schwierige Frage wird damit zum Urteil über den eigenen Wert – und wer sich beurteilt fühlt, verteidigt sich. Im Wachstumsdenken (Growth Mindset) sind Fähigkeiten entwickelbar: Eine Lücke ist dann kein Makel, sondern ein Stand von heute.\n\nIm Gespräch macht das einen hörbaren Unterschied. Aus „Das kann ich nicht" wird „Das habe ich noch nicht produktiv gemacht – so würde ich mich einarbeiten". Die zweite Antwort ist nicht nur ehrlicher, sie beantwortet auch die Frage, die den Kunden wirklich interessiert: Wie verhält sich diese Person, wenn im Projekt etwas Neues auf sie zukommt? Und das wird es, garantiert.',
        },
        {
          kind: 'text',
          heading: 'Augenhöhe ist nicht Arroganz',
          body: 'Augenhöhe heißt Respekt in beide Richtungen: Du nimmst dein Gegenüber ernst – und dich selbst auch. Arroganz kippt diese Waage: andere belehren, Fragen als „trivial" abtun, ins Wort fallen, den Kunden spüren lassen, dass er froh sein kann, dich zu bekommen. Das ist keine Stärke, sondern meist dieselbe Unsicherheit in anderer Verkleidung.\n\nEin einfacher Test für jede Formulierung: Würdest du so mit einer geschätzten Kollegin sprechen? Wenn ja, bist du auf Augenhöhe. Wenn du dich kleiner machen würdest, ist es Bittsteller-Ton. Wenn du sie belehren würdest, ist es Arroganz.',
        },
        {
          kind: 'spectrum',
          title: 'Zwischen Kleinmachen und Belehren',
          lowPole: 'dich kleinmachen',
          highPole: 'den anderen kleinmachen',
          zones: [
            {
              label: 'Bittsteller-Ton',
              text: '„Ich hoffe, das reicht." Du nimmst dein Gegenüber ernst, aber dich selbst nicht.',
            },
            {
              label: 'Augenhöhe',
              text: 'Respekt in beide Richtungen: so, wie du mit einer geschätzten Kollegin sprichst.',
              highlight: true,
            },
            {
              label: 'Arroganz',
              text: 'Belehren, ins Wort fallen, Fragen als „trivial" abtun.',
            },
          ],
          caption:
            'Der Kollegen-Test zeigt dir bei jeder Formulierung, ob du in der Mitte bist oder zu einer Seite gekippt.',
        },
        {
          kind: 'flow',
          title: 'In den Bittsteller-Ton gerutscht: vier Schritte zurück',
          steps: [
            {
              label: 'Bemerken',
              text: 'Du hörst dich „ich hoffe", „vielleicht" oder ein schnelles Ja sagen.',
            },
            { label: 'Anhalten', text: 'Satz beenden, ausatmen, eine Sekunde Pause.' },
            {
              label: 'Kollegen-Test',
              text: 'Wie würdest du es einer geschätzten Kollegin sagen?',
            },
            {
              label: 'Neu ansetzen',
              text: 'Eine klare Aussage mit Beleg, dann eine Rückfrage zum Projekt.',
            },
          ],
          caption:
            'Du musst die Haltung nicht das ganze Gespräch über halten. Es reicht, wenn du merkst, dass du sie verlierst, und zurückfindest.',
        },
        {
          kind: 'example',
          title: 'Die Projektleitung fragt: „Trauen Sie sich die Rolle wirklich zu?"',
          good: '„Ja. Entwicklung plus Workshop-Moderation mache ich seit drei Jahren in genau dieser Kombination, zuletzt im Portalprojekt. Neu wäre für mich Ihre Branche – da würde ich in den ersten zwei Wochen gezielt viele Fragen stellen. Was ist aus Ihrer Sicht der schwierigste Teil der Rolle?"',
          bad: '„Also ich hoffe schon … ich würde mir auf jeden Fall ganz viel Mühe geben, und wenn Sie mir die Chance geben, werde ich Sie bestimmt nicht enttäuschen."',
          note: 'Die schwache Antwort bittet um eine Chance und belegt nichts: „hoffen", „Mühe geben" und „nicht enttäuschen" sind Bittsteller-Wörter. Die bessere beginnt mit einem klaren Ja, liefert einen Beleg und benennt die eigene Lücke von sich aus. Mit der Rückfrage am Ende prüfst du mit, statt nur geprüft zu werden.',
        },
        {
          kind: 'example',
          title: 'Der Projektleiter sagt: „Unser Budget liegt unter Ihrem Tagessatz."',
          good: '„Mein Tagessatz richtet sich nach Umfang und Verantwortung der Rolle. Wie groß ist der Anteil an Workshops und Architekturentscheidungen, und wie viel ist reine Entwicklung? Dann sehen wir, ob wir über den Zuschnitt der Rolle zusammenkommen."',
          bad: '„Oh, das ist kein Problem, da bin ich flexibel. Hauptsache, ich kann bei Ihnen arbeiten."',
          note: 'Die schwache Antwort zeigt Bedürftigkeit und gibt nach, bevor irgendjemand etwas begründet hat. Die bessere nimmt das Budget ernst, setzt den Preis in Beziehung zur Rolle und fragt nach dem Zuschnitt, statt einfach den Satz zu senken. So bleibt es ein Abgleich auf Augenhöhe.',
        },
        {
          kind: 'example',
          title: 'Zum Schluss: „Haben Sie noch Fragen an uns?"',
          good: '„Ja, zwei. Wer nimmt bei Ihnen die Ergebnisse eines Sprints ab, und wie schnell fällt diese Entscheidung? Und woran würden Sie nach drei Monaten merken, dass die Besetzung ein Erfolg war?"',
          bad: '„Nein, ich glaube, es ist alles gesagt. Vielen Dank, dass ich heute dabei sein durfte."',
          note: '„Dabei sein durfte" ist Bittsteller-Sprache: Das Gespräch wird zum Geschenk, das man dir gemacht hat. Mit eigenen Fragen prüfst du das Projekt, und der Kunde sieht, dass du dir die Zusammenarbeit konkret vorstellst.',
        },
        {
          kind: 'phrases',
          title: 'Sätze zum Mitnehmen',
          items: [
            {
              situation: 'Vor dem Gespräch, zu dir selbst',
              phrase: 'Wir finden heute heraus, ob es für beide Seiten passt.',
            },
            {
              situation: 'Du wirst gefragt, ob du dir die Rolle zutraust',
              phrase: 'Ja. Genau das mache ich seit … Jahren. Neu wäre für mich …',
            },
            {
              situation: 'Die Frage betrifft etwas, das du noch nicht gemacht hast',
              phrase: 'Das habe ich noch nicht produktiv gemacht. So würde ich mich einarbeiten: …',
            },
            {
              situation: 'Du willst prüfen, ob das Projekt zu dir passt',
              phrase:
                'Wer entscheidet bei Ihnen, wenn Fachbereich und IT unterschiedlicher Meinung sind?',
            },
            {
              situation: 'Du bist fachlich anderer Meinung als der Kunde',
              phrase: 'Da komme ich zu einer anderen Einschätzung. Darf ich kurz sagen, warum?',
            },
            {
              situation: 'Eine kritische Nachfrage trifft dich',
              phrase: 'Gut, dass Sie da genau hinschauen. Konkret war es so: …',
            },
            {
              situation: 'Du merkst, dass du gerade zu allem Ja sagst',
              phrase:
                'Das will ich erst sauber prüfen, bevor ich es zusage. Sie bekommen morgen eine Antwort.',
            },
          ],
        },
        {
          kind: 'keypoints',
          title: 'Das Wichtigste in Kürze',
          points: [
            'Deine innere Haltung ist hörbar und sichtbar – sie entscheidet, ob deine Techniken wirken.',
            'Der Kunde hat ein Problem und hofft, dass du die Lösung bist. Und du prüfst genauso, ob das Projekt zu dir passt.',
            'Das Hochstapler-Gefühl ist ein Gefühl, kein Befund – dagegen hilft eine schriftliche Belegliste mit überprüfbaren Fakten.',
            'Wachstumsdenken: Lücken sind ein Stand von heute. „Noch nicht – und so arbeite ich mich ein."',
            'Augenhöhe heißt Respekt in beide Richtungen: weder kleinmachen noch belehren.',
          ],
        },
      ],
      exercises: [
        {
          kind: 'quiz',
          id: 'mindset-eye-level-q1',
          question:
            'Warum ist die Prüfungs-Brille für ein Qualifizierungsgespräch der falsche Rahmen?',
          options: [
            {
              text: 'Der Kunde hat ein Problem und hofft, dass du die Lösung bist – und du prüfst gleichzeitig, ob Projekt und Umfeld zu dir passen. Beide Seiten entscheiden.',
              correct: true,
              explanation:
                'Richtig. Dein Gegenüber will die Suche beenden und wünscht sich, dass du überzeugst. Und weil du dich für Monate bindest, ist deine Prüfung des Projekts genauso echt wie seine Prüfung deines Profils.',
            },
            {
              text: 'Weil im Gespräch gar nicht bewertet wird – die Entscheidung fällt allein anhand des Profils.',
              correct: false,
              explanation:
                'Bewertet wird sehr wohl, gerade Auftreten und Kommunikation. Der Punkt ist ein anderer: Es ist keine einseitige Prüfung mit Urteil, sondern ein gegenseitiger Abgleich.',
            },
            {
              text: 'Weil der Consultant die stärkere Position hat und der Kunde sich bei ihm bewerben muss.',
              correct: false,
              explanation:
                'Das wäre die Bittsteller-Haltung mit umgekehrtem Vorzeichen – und kippt in Arroganz. Augenhöhe heißt: Keine Seite steht über der anderen.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'mindset-eye-level-q2',
          question:
            'Am Vorabend meldet sich der Gedanke: „Die merken gleich, dass ich gar nicht so gut bin." Was hilft am zuverlässigsten?',
          options: [
            {
              text: 'Eine schriftliche Belegliste mit überprüfbaren Fakten lesen: gelieferte Projekte, Zahlen, Kundenrückmeldungen, gelöste Probleme.',
              correct: true,
              explanation:
                'Genau. Das Hochstapler-Gefühl ist ein Gefühl, kein Befund. Gegen Stimmung helfen Fakten – schwarz auf weiß, weil der innere Kritiker gegen Geschriebenes schlechter ankommt als gegen Gedanken.',
            },
            {
              text: 'Sich mehrfach laut sagen: „Ich bin der beste Kandidat, niemand kann mir das Wasser reichen."',
              correct: false,
              explanation:
                'Pauschale Selbstbeschwörung prallt am inneren Kritiker ab, weil sie nichts belegt – und sie verleitet eher zur Überheblichkeit. Konkrete Belege wirken, Superlative nicht.',
            },
            {
              text: 'Die ganze Nacht Fachwissen nachlernen, bis keine Lücke mehr übrig ist.',
              correct: false,
              explanation:
                'Lückenlosigkeit ist unerreichbar, und Schlafmangel kostet mehr, als das Zusatzwissen bringt. Der Kunde sucht keinen Allwissenden, sondern jemanden, der Probleme löst und sich Neues schnell erschließt.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'mindset-eye-level-q3',
          question:
            'Der Architekt fragt nach einer Technologie, mit der du bisher nicht produktiv gearbeitet hast. Welche Antwort entspricht dem Wachstumsdenken?',
          options: [
            {
              text: '„Das habe ich noch nicht produktiv eingesetzt. Verwandt ist X, da bin ich sicher – und in ein neues Thema habe ich mich zuletzt in zwei Wochen eingearbeitet."',
              correct: true,
              explanation:
                'Richtig: ehrlicher Stand von heute plus belegter Lernweg. Das beantwortet die eigentliche Frage des Kunden – wie du reagierst, wenn im Projekt etwas Neues kommt.',
            },
            {
              text: '„Das kann ich leider nicht, da bin ich einfach kein Typ für."',
              correct: false,
              explanation:
                'Das ist das statische Selbstbild: Fähigkeit als unveränderliche Eigenschaft. Du erklärst die Lücke damit für dauerhaft – und nimmst dem Kunden jeden Grund, dir Einarbeitung zuzutrauen.',
            },
            {
              text: '„Klar, damit kenne ich mich aus" – und hoffen, dass niemand nachfragt.',
              correct: false,
              explanation:
                'Bluffen ist Angst vor dem Urteil, kein Selbstvertrauen. Ein Architekt fragt fast immer nach – und ein aufgeflogener Bluff entwertet rückwirkend auch deine ehrlichen Antworten.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'mindset-eye-level-q4',
          question: 'Woran erkennst du den Unterschied zwischen Augenhöhe und Arroganz?',
          options: [
            {
              text: 'Augenhöhe ist Respekt in beide Richtungen. Arroganz belehrt, tut Fragen als trivial ab oder lässt den Kunden spüren, dass er froh sein kann.',
              correct: true,
              explanation:
                'Genau. Der Kollegen-Test hilft: Würdest du so mit einer geschätzten Kollegin sprechen? Dann stimmt der Ton. Kleinmachen ist Bittsteller-Haltung, Belehren ist Arroganz.',
            },
            {
              text: 'Es gibt keinen – wer selbstbewusst auftritt, wirkt zwangsläufig auf manche arrogant, das muss man in Kauf nehmen.',
              correct: false,
              explanation:
                'Selbstbewusstsein und Arroganz unterscheiden sich klar im Umgang mit dem Gegenüber: Wer zuhört, nachfragt und Grenzen offen benennt, wirkt sicher, nicht überheblich.',
            },
            {
              text: 'Augenhöhe bedeutet, dem Kunden in fachlichen Fragen grundsätzlich nicht zu widersprechen.',
              correct: false,
              explanation:
                'Das wäre wieder die Bittsteller-Haltung. Auf Augenhöhe darfst du – höflich und begründet – anderer Meinung sein. Genau dafür holt man sich einen Berater.',
            },
          ],
        },
        {
          kind: 'scenario',
          id: 'mindset-eye-level-s1',
          situation:
            'Am Vorabend des Gesprächs schaust du dir die Teilnehmer auf LinkedIn an. Der Architekt hat fünfzehn Jahre Erfahrung, spricht auf Konferenzen und hat ein Fachbuch mitgeschrieben. Dein erster Gedanke: „Gegen den habe ich keine Chance – der zerlegt mich in fünf Minuten." Wie gehst du damit um?',
          choices: [
            {
              text: 'Du liest deine Belegliste und drehst den Rahmen: Er ist kein Gegner, sondern jemand, der dringend Verstärkung sucht. Du bereitest zwei Fragen zu seiner Architektur vor – mit so jemandem zu sprechen ist fachlich interessant.',
              quality: 'best',
              feedback:
                'Sehr gut. Du antwortest dem Gefühl mit Fakten und wechselst von der Prüfungs- in die Gesprächsperspektive. Erfahrene Architekten schätzen Kandidaten, die neugierig nachfragen und ihre Grenzen kennen, weit mehr als solche, die mithalten wollen.',
            },
            {
              text: 'Du arbeitest bis tief in die Nacht seine Vorträge und Fachartikel durch, um auf jede denkbare Detailfrage vorbereitet zu sein.',
              quality: 'ok',
              feedback:
                'Ein Blick in seine Themen ist sinnvoll – zwanzig Minuten, um zwei gute Fragen daraus zu ziehen. Die Nachtschicht aber folgt der Illusion, man könne lückenlos sein. Du kommst müde ins Gespräch und wirst trotzdem etwas nicht wissen. Die Haltung dazu ist wichtiger als das letzte Detail.',
            },
            {
              text: 'Du nimmst dir vor, im technischen Teil möglichst wenig zu sagen und schnell auf deine Workshop-Erfahrung umzulenken – dann kann er dich nicht festnageln.',
              quality: 'bad',
              feedback:
                'Ausweichen fällt einem erfahrenen Architekten sofort auf und wirkt wie fehlende Substanz. Genau das wolltest du vermeiden. Besser: zeigen, was du sicher kannst, Lücken ehrlich einordnen – und ihm Fragen stellen.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'mindset-eye-level-f1',
          task: 'Schreibe deine persönliche Belegliste: mindestens fünf überprüfbare Fakten, die zeigen, dass du die Rolle ausfüllen kannst (Projekte, Zahlen, Rückmeldungen, gelöste Probleme). Notiere danach deinen stärksten Bittsteller-Gedanken und formuliere ihn in einen Augenhöhe-Gedanken um.',
          placeholder:
            'Meine Belege:\n1. …\n2. …\n3. …\n4. …\n5. …\n\nBittsteller-Gedanke: …\nAugenhöhe-Gedanke: …',
          sampleSolution:
            'Meine Belege:\n1. Lieferantenportal als Lead Developer in vier Monaten live gebracht, heute rund 800 Nutzer.\n2. SAP-Anbindung über REST eigenständig konzipiert und umgesetzt.\n3. Sechs Pre-Sales-Termine technisch begleitet, drei davon wurden Aufträge.\n4. Zweitägigen Anforderungs-Workshop mit acht Key-Usern moderiert – Ergebnis: priorisiertes Backlog.\n5. In die Workflow-Engine innerhalb von zwei Wochen eingearbeitet und produktiv eingesetzt.\n6. Rückmeldung des letzten Projektleiters: „Erklärt Technik so, dass der Fachbereich mitkommt."\n\nBittsteller-Gedanke: „Der Architekt weiß viel mehr als ich und wird meine Lücken finden."\nAugenhöhe-Gedanke: „Er kennt seine Landschaft, ich kenne mein Handwerk. Lücken ordne ich ehrlich ein – und ich bin gespannt, wie er seine Architektur aufgebaut hat."',
          checklist: [
            'Meine Liste enthält mindestens fünf Belege.',
            'Jeder Beleg ist überprüfbar (Projekt, Zahl, Ergebnis, Zitat) – keine Adjektive wie „engagiert" oder „teamfähig".',
            'Mein Bittsteller-Gedanke ist ehrlich benannt, nicht geschönt.',
            'Der Augenhöhe-Gedanke macht mich weder klein noch den anderen.',
            'Ich habe die Liste so abgelegt, dass ich sie vor dem Gespräch lesen kann.',
          ],
        },
        {
          kind: 'scenario',
          id: 'mindset-eye-level-s2',
          situation:
            'Zweite Woche im neuen Projekt, Anforderungs-Workshop mit sechs Key-Usern. Der Bereichsleiter Einkauf, Herr Brandt, legt fest: „Die Freigabe bauen wir fünfstufig, das war bei uns schon immer so." Aus zwei früheren Projekten weißt du, dass Anträge in so langen Ketten oft tagelang liegen bleiben. Alle schauen dich an, du sollst die Anforderung aufnehmen.',
          choices: [
            {
              text: 'Du sagst: „Fünf Stufen kann ich bauen. Aus zwei Projekten kenne ich aber das Risiko, dass Anträge dann tagelang liegen. Welche Stufe fängt bei Ihnen welchen Fehler ab?"',
              quality: 'best',
              feedback:
                'Das ist Augenhöhe: Du nimmst seine Vorgabe ernst, bringst deine Erfahrung als Beleg ein und fragst nach dem Zweck. Herr Brandt kennt seinen Einkauf, du kennst dein Handwerk – die Frage bringt beides zusammen, ohne dass jemand das Gesicht verliert.',
            },
            {
              text: 'Du nimmst die fünf Stufen ohne Kommentar auf und schreibst deine Bedenken nach dem Workshop in einer ausführlichen E-Mail an die Projektleitung, damit sie das mit Herrn Brandt klärt.',
              quality: 'ok',
              feedback:
                'Die Bedenken kommen an, aber über Bande und zu spät: Im Workshop gilt die Anforderung als abgestimmt, und Herr Brandt erfährt deine Einwände von Dritten. Dahinter steckt der Gedanke „Dem darf ich nicht widersprechen". Dabei hat der Kunde dich genau für diese Einschätzung geholt.',
            },
            {
              text: 'Du erklärst der Runde, dass fünfstufige Freigaben nicht mehr zeitgemäß sind und dass man so etwas heute grundsätzlich mit höchstens zwei Stufen löst – das sei längst Standard.',
              quality: 'bad',
              feedback:
                'In der Sache magst du recht haben, im Ton ist es Belehrung: Du erklärst seine Praxis vor seinen Mitarbeitern für rückständig. Er wird die fünf Stufen jetzt verteidigen, statt sie zu prüfen. Der Kollegen-Test hätte dich gewarnt.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'mindset-eye-level-f2',
          task: 'Transfer auf deinen Alltag: Nimm eine Situation aus den letzten Wochen, in der du dich vor einem Kunden, einer Projektleitung oder einem Architekten kleiner gemacht hast als nötig – oder in der du belehrend geworden bist. Schreibe wörtlich auf, was du gesagt hast und welcher Gedanke dahinterstand. Formuliere dann den Augenhöhe-Gedanken und den Satz, den du heute sagen würdest. Prüfe ihn mit dem Kollegen-Test.',
          placeholder:
            'Die Situation: …\nGesagt habe ich: „…"\nDer Gedanke dahinter: …\nAugenhöhe-Gedanke: …\nHeute würde ich sagen: „…"\nKollegen-Test: …',
          sampleSolution:
            'Für deine eigene Situation gibt es keine einzig richtige Lösung. So kann eine vollständige Bearbeitung aussehen:\n\nDie Situation: Jour fixe mit dem Kunden. Die Fachbereichsleiterin wollte die Rollenverwaltung noch in den laufenden Sprint ziehen.\nGesagt habe ich: „Äh, ja, das kriegen wir bestimmt irgendwie hin."\nDer Gedanke dahinter: „Wenn ich jetzt Nein sage, hält sie mich für unflexibel."\nAugenhöhe-Gedanke: „Sie kennt ihre Prioritäten, ich kenne den Aufwand. Für eine gute Entscheidung braucht sie beides."\nHeute würde ich sagen: „Die Rollenverwaltung kostet etwa drei Tage. In diesen Sprint passt sie, wenn der Excel-Export in den nächsten rückt. Was ist Ihnen wichtiger?"\nKollegen-Test: So würde ich es auch einer geschätzten Kollegin sagen – klar, ohne Entschuldigung und ohne Belehrung.',
          checklist: [
            'Ich habe eine echte Situation gewählt und meinen Satz wörtlich aufgeschrieben.',
            'Ich habe den Gedanken hinter dem Satz benannt, nicht nur die Umstände.',
            'Mein Augenhöhe-Gedanke nimmt beide Seiten ernst: das Gegenüber und mich.',
            'Der neue Satz enthält eine klare Aussage oder einen Beleg, keine Weichmacher.',
            'Der neue Satz besteht den Kollegen-Test: weder kleingemacht noch belehrend.',
          ],
        },
      ],
    },
    {
      id: 'mindset-nerves',
      title: 'Nervosität im Gespräch: Aufregung als Antrieb',
      theory: [
        {
          kind: 'text',
          heading: 'Mara hetzt durch ihre Antwort',
          body: 'Dienstag, 14 Uhr, Video-Call mit dem Kunden eines Versicherers. Mara, Mendix-Entwicklerin, bereitet sich seit einer Woche auf das Qualifizierungsgespräch vor und kennt ihre Projekt-Story fast auswendig. Der Architekt, Herr Lindner, beginnt aber mit einer Frage, die auf keinem ihrer Zettel steht: „Wie haben Sie die Rollenverwaltung im Portal eigentlich aufgebaut?" Ihr Puls springt hoch. Sie fängt an zu erzählen, wird mit jedem Satz schneller und springt von der Rollenverwaltung zur SAP-Anbindung und von dort zum Testkonzept.\n\nHerr Lindner schaut auf seinen Block. Mara deutet das als Langeweile und redet noch schneller, um die Lücke zu füllen. Dabei hat er vermutlich nur etwas notiert. Nach dem Gespräch steht in seinen Notizen: „Fachlich da, aber schwer zu folgen." Maras Nervosität war nicht das Problem, die hat er kaum gesehen. Das Problem war, was sie damit gemacht hat: Ihre Aufmerksamkeit lag bei ihrer eigenen Wirkung statt bei seiner Frage. Diese Lektion zeigt, wie du die Aufregung deutest, dosierst und den Fokus nach außen lenkst.',
        },
        {
          kind: 'text',
          heading: 'Das Gespräch lässt sich nicht proben',
          body: 'Die Grundlagen kennst du aus der Lektion „Lampenfieber souverän nutzen": Nervosität ist Startenergie, und die 4-6-Atmung regelt sie herunter. Im Interview kommt eine Besonderheit dazu. Eine Präsentation kannst du Satz für Satz proben – ein Gespräch nicht. Du weißt nicht, welche Frage als nächste kommt, und genau diese Ungewissheit füttert die Anspannung.\n\nSicherheit entsteht im Gespräch deshalb nicht aus einem auswendig gelernten Text, sondern aus drei Dingen: einer klaren Deutung der eigenen Aufregung, dem Wissen, wie wenig man sie dir ansieht – und einem Fokus, der beim Gegenüber liegt statt bei dir selbst.',
        },
        {
          kind: 'text',
          heading: 'Mittlere Anspannung ist dein Bestzustand',
          body: 'Das Ziel ist nicht null Nervosität. Das Yerkes-Dodson-Gesetz beschreibt den Zusammenhang zwischen Anspannung und Leistung als umgekehrtes U: Bei zu wenig Aktivierung bist du flach und unkonzentriert, bei zu viel blockierst du – die beste Leistung liegt in der Mitte.\n\nFür dich heißt das: Ein spürbar schnellerer Puls vor dem Gespräch ist kein Alarmsignal, sondern genau der Zustand, in dem du wach, schnell und präsent bist. Eingreifen musst du erst, wenn es darüber hinausgeht – wenn die Gedanken rasen oder der Atem flach wird. Dann ist die Atmung dein Regler nach unten.',
        },
        {
          kind: 'spectrum',
          title: 'Anspannung und Leistung: die Mitte ist das Ziel',
          lowPole: 'kaum Anspannung',
          highPole: 'sehr hohe Anspannung',
          zones: [
            {
              label: 'Zu wenig',
              text: 'Du bist flach und unkonzentriert.',
            },
            {
              label: 'Mittlere Anspannung',
              text: 'Der Puls ist spürbar schneller. Du bist wach, schnell und präsent.',
              highlight: true,
            },
            {
              label: 'Zu viel',
              text: 'Die Gedanken rasen, der Atem wird flach, du blockierst. Jetzt regelt die Atmung herunter.',
            },
          ],
          caption:
            'Das umgekehrte U als Skala: Eingreifen musst du erst rechts von der Mitte, nicht schon beim ersten Herzklopfen.',
        },
        {
          kind: 'text',
          heading: '„Ich bin aufgeregt" schlägt „Ich muss mich beruhigen"',
          body: 'Der naheliegende Rat vor einem wichtigen Termin lautet: „Bleib ruhig." Er funktioniert schlecht. Angst und Vorfreude fühlen sich körperlich fast gleich an – Herzklopfen, Wachheit, Energie. Wer sich beruhigen will, kämpft gegen den eigenen Körper an und verliert meistens.\n\nLeichter ist es, nicht den Zustand zu ändern, sondern das Etikett. Die Harvard-Forscherin Alison Wood Brooks ließ Versuchspersonen vor Stressaufgaben – Vorsingen, eine Rede halten, Rechenaufgaben unter Zeitdruck – entweder „Ich bin ruhig" oder „Ich bin aufgeregt" sagen. Die Gruppe, die ihre Anspannung als Aufregung benannte, schnitt messbar besser ab. Diese Technik heißt Umdeutung (Reappraisal).\n\nDein Satz für die Minuten vor dem Gespräch, am besten laut ausgesprochen: „Ich bin aufgeregt, weil mir das wichtig ist – und ich freue mich darauf." Das ist keine Schönfärberei: Du benennst denselben Körperzustand nur als das, was er genauso gut sein kann.',
        },
        {
          kind: 'text',
          heading: 'Man sieht es dir weniger an, als du denkst',
          body: 'Du spürst jeden Herzschlag – und schließt daraus, dass dein Gegenüber ihn auch bemerkt. Die Psychologie nennt das die Transparenz-Illusion: Menschen überschätzen systematisch, wie deutlich ihre inneren Zustände von außen sichtbar sind. In Experimenten zu Vorträgen schätzten Zuhörer die Nervosität der Redner durchweg niedriger ein als die Redner selbst.\n\nDazu kommt: Deine Gesprächspartner sind mit sich beschäftigt – mit der nächsten Frage, ihren Notizen, der Uhr, dem Termin danach. Daraus folgt eine klare Regel: Entschuldige dich nicht für deine Nervosität und kommentiere sie nicht laufend. Damit lenkst du die Aufmerksamkeit erst auf etwas, das bisher niemand gesehen hat. Ein einziger, entspannter Satz ist in Ordnung, wenn es dir hilft („Ich freue mich auf das Gespräch – man merkt es vielleicht"). Danach: zurück zum Inhalt.',
        },
        {
          kind: 'text',
          heading: 'Aufmerksamkeit nach außen: von „Wie wirke ich?" zu „Was braucht er?"',
          body: 'Nervosität lebt von Selbstbeobachtung: Wie klinge ich gerade? War das zu lang? Was denken die? Jede dieser Fragen zieht Aufmerksamkeit vom Gespräch ab – und macht die Antworten tatsächlich schlechter.\n\nDas Gegenmittel ist ein bewusster Schwenk nach außen. Hör so zu, als müsstest du die Frage später jemandem wörtlich wiedergeben. Notiere dir ein Stichwort. Werde neugierig auf das Problem dahinter: Warum fragt er genau das? Aufmerksamkeit ist begrenzt – wer wirklich zuhört, hat schlicht keine Kapazität mehr für den inneren Kommentator. Der Nebeneffekt: Aktives Zuhören ist exakt das, was der Kunde von einem Berater sehen will.',
        },
        {
          kind: 'table',
          headers: ['Signal', 'Was wirklich dahintersteckt', 'Was du tust'],
          rows: [
            [
              'Herzklopfen und warme Hände kurz vor dem Start',
              'Aktivierung – dein Körper stellt Energie bereit',
              'Umdeuten: „Ich bin aufgeregt, weil es mir wichtig ist." Dazu drei Runden 4-6-Atmung',
            ],
            [
              'Trockener Mund, die Stimme rutscht nach oben',
              'Flache Brustatmung unter Stress',
              'Wasser bereitstellen, vor der ersten Antwort einmal tief in den Bauch atmen, bewusst langsam einsteigen',
            ],
            [
              'Gedankenkarussell: „Was, wenn ich versage?"',
              'Katastrophendenken – der schlimmste Fall läuft in Endlosschleife, ohne je zu Ende gedacht zu werden',
              'Zu Ende denken: Der schlimmste Fall ist eine Absage. Dann stehst du genau da, wo du heute stehst',
            ],
            [
              'Du redest schneller und länger als geplant',
              'Stille fühlt sich bedrohlich an, also füllst du sie',
              'Antwort mit hörbarem Punkt beenden, Pause aushalten, den Ball zurückgeben',
            ],
            [
              'Du hörst dir selbst beim Sprechen zu',
              'Die Aufmerksamkeit ist nach innen gekippt',
              'Fokus aufs Gegenüber: Stichwort notieren, eine Rückfrage stellen',
            ],
          ],
        },
        {
          kind: 'flow',
          title: 'Vom Herzklopfen zum Fokus: vier Handgriffe',
          steps: [
            {
              label: 'Umdeuten',
              text: 'Laut sagen: „Ich bin aufgeregt, weil es mir wichtig ist."',
            },
            {
              label: 'Atmen',
              text: 'Drei Runden 4-6-Atmung, wenn die Gedanken rasen oder der Atem flach wird.',
            },
            {
              label: 'Zu Ende denken',
              text: 'Der schlimmste Fall ist eine Absage – und die überlebst du.',
            },
            {
              label: 'Nach außen',
              text: 'Genau zuhören, ein Stichwort notieren, eine Rückfrage stellen.',
            },
          ],
          caption:
            'Die ersten drei Handgriffe gehören in die Minuten davor, der vierte ins Gespräch selbst.',
        },
        {
          kind: 'example',
          title: 'Die ersten Sekunden: Du merkst, dass deine Stimme leicht zittert',
          good: '(Ein Atemzug, ein Schluck Wasser.) „Schön, dass es heute klappt – auf das Gespräch habe ich mich gefreut. Ich starte gern mit einem kurzen Überblick über mich, in etwa zwei Minuten."',
          bad: '„Entschuldigung, ich bin gerade total nervös, das ist bei mir in solchen Situationen leider immer so, ich hoffe, das ist nicht schlimm … also, ähm, wo fange ich jetzt am besten an …"',
          note: 'Die Entschuldigung macht ein Zittern, das vermutlich niemand bemerkt hat, zum Thema der ersten Minute. Die bessere Version regelt den Körper still über Atemzug und Wasser, benennt die Energie als Freude und gibt dem Gespräch sofort eine Richtung. Der angekündigte Zwei-Minuten-Überblick ist außerdem ein Start, den du geübt hast.',
        },
        {
          kind: 'example',
          title:
            'Eine Frage, die auf keinem Zettel steht: „Wie sind Sie eigentlich zu Low-Code gekommen?"',
          good: '(Ein Atemzug.) „Über ein Projekt, in dem der Fachbereich nicht ein Jahr auf eine Lösung warten konnte. Wir hatten in sechs Wochen einen Prototyp, und das hat mich überzeugt. Seitdem arbeite ich mit Mendix. Soll ich dazu ein Beispiel erzählen?"',
          bad: '„Ähm, also, das ist eine längere Geschichte, ich habe damals erst … nein, erst kam das Studium, und dann … wo war ich … ja, genau, und dann kam zufällig Mendix, und dann …"',
          note: 'Bei der schwachen Antwort steuert die Anspannung die Sätze: Sie füllt jede Lücke, und niemand weiß am Ende, was die Antwort war. Die bessere beginnt mit einem Atemzug, hat einen Anfang, eine Aussage und einen hörbaren Punkt. Das Angebot am Ende gibt den Ball an den Fragenden zurück.',
        },
        {
          kind: 'example',
          title: 'Mitten im Gespräch: Der Architekt sagt „Hm" und schreibt etwas auf',
          good: '„Ich fasse den Kern zusammen: Wir haben die Schnittstelle früh getestet, deshalb gab es vor dem Go-live keinen Rückbau. Ist das der Punkt, der Sie interessiert, oder soll ich bei der Datenmigration tiefer gehen?"',
          bad: '„War das jetzt zu ausführlich? Ich merke, ich rede zu viel, entschuldigen Sie, ich fasse mich kürzer …"',
          note: 'Die schwache Antwort kommentiert die eigene Wirkung und lenkt damit die Aufmerksamkeit auf etwas, das der Architekt womöglich gar nicht bemerkt hatte. Die bessere schwenkt nach außen: Sie liefert den Kern und lässt ihn wählen, was er braucht. So erfährst du, was hinter dem „Hm" steckt, statt es zu deuten.',
        },
        {
          kind: 'phrases',
          title: 'Sätze zum Mitnehmen',
          items: [
            {
              situation: 'In den Minuten davor, laut zu dir selbst',
              phrase: 'Ich bin aufgeregt, weil mir das wichtig ist – und ich freue mich darauf.',
            },
            {
              situation: 'Das Gedankenkarussell läuft, zu dir selbst',
              phrase:
                'Der schlimmste Fall ist eine Absage. Dann stehe ich genau da, wo ich heute stehe.',
            },
            {
              situation: 'Zum Einstieg, wenn du die Aufregung einmal ansprechen willst',
              phrase: 'Ich freue mich auf das Gespräch – man merkt es vielleicht.',
            },
            {
              situation: 'Dein Mund ist trocken oder die Stimme rutscht nach oben',
              phrase: 'Einen Moment, ich nehme kurz einen Schluck Wasser.',
            },
            {
              situation: 'Du merkst, dass du schneller und länger redest als geplant',
              phrase: 'Das ist der Kern. Soll ich an einer Stelle tiefer gehen?',
            },
            {
              situation: 'Du hörst dir selbst beim Sprechen zu',
              phrase: 'Darf ich kurz zurückfragen: Worum geht es Ihnen dabei vor allem?',
            },
            {
              situation: 'Du brauchst einen Moment, um die Frage wirklich aufzunehmen',
              phrase: 'Einen Augenblick, das notiere ich mir kurz.',
            },
          ],
        },
        {
          kind: 'keypoints',
          title: 'Das Wichtigste in Kürze',
          points: [
            'Ziel ist mittlere Anspannung, nicht null: Dort bist du am leistungsfähigsten (Yerkes-Dodson).',
            'Umdeuten statt beruhigen: „Ich bin aufgeregt, weil es mir wichtig ist" wirkt besser als „Ich muss ruhig werden".',
            'Transparenz-Illusion: Man sieht dir die Nervosität deutlich weniger an, als du glaubst – also nicht laufend kommentieren.',
            'Katastrophengedanken zu Ende denken: Der schlimmste Fall ist eine Absage, und die überlebst du.',
            'Aufmerksamkeit nach außen lenken: Wer wirklich zuhört, hat keine Kapazität für den inneren Kommentator.',
          ],
        },
      ],
      exercises: [
        {
          kind: 'quiz',
          id: 'mindset-nerves-q1',
          question:
            'Was sagt das Yerkes-Dodson-Gesetz über Anspannung und Leistung im Gespräch aus?',
          options: [
            {
              text: 'Die beste Leistung liegt bei mittlerer Anspannung – zu wenig macht flach, zu viel blockiert. Ziel ist also nicht, völlig ruhig zu sein.',
              correct: true,
              explanation:
                'Richtig. Der Zusammenhang ist ein umgekehrtes U. Ein erhöhter Puls vor dem Gespräch ist der Zustand, in dem du wach und schnell bist – eingreifen musst du erst, wenn es darüber hinausgeht.',
            },
            {
              text: 'Je ruhiger, desto besser: Die beste Leistung entsteht bei vollständiger Entspannung.',
              correct: false,
              explanation:
                'Völlige Entspannung führt zu flachen, energielosen Antworten. Etwas Anspannung brauchst du, um präsent und konzentriert zu sein.',
            },
            {
              text: 'Je mehr Anspannung, desto besser: Druck holt immer das Maximum heraus.',
              correct: false,
              explanation:
                'Jenseits des mittleren Bereichs kippt es: Zu hohe Anspannung engt das Denken ein und führt zu Blockaden – gerade bei komplexen Aufgaben wie einem Interview.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'mindset-nerves-q2',
          question:
            'Warum funktioniert „Ich bin aufgeregt und freue mich" besser als „Ich muss mich jetzt beruhigen"?',
          options: [
            {
              text: 'Angst und Vorfreude sind körperlich fast derselbe Zustand. Umdeuten ändert nur das Etikett – beruhigen hieße, gegen den eigenen Körper anzukämpfen.',
              correct: true,
              explanation:
                'Genau. Den Aktivierungsgrad schnell zu senken ist schwer; die Deutung zu ändern ist leicht. In den Experimenten von Alison Wood Brooks schnitten die „Aufgeregten" messbar besser ab als die, die ruhig werden wollten.',
            },
            {
              text: 'Weil positive Sätze das Herzklopfen sofort abstellen.',
              correct: false,
              explanation:
                'Der Puls bleibt erst einmal, wie er ist – und das darf er. Die Umdeutung verändert nicht den Körper, sondern die Bewertung: aus Bedrohung wird Herausforderung.',
            },
            {
              text: 'Es funktioniert gar nicht besser – entscheidend ist, die Nervosität konsequent zu unterdrücken.',
              correct: false,
              explanation:
                'Unterdrücken kostet Konzentration und verstärkt die Anspannung meist noch. Die Energie umzulenken ist deutlich wirksamer, als sie wegdrücken zu wollen.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'mindset-nerves-q3',
          question: 'Welche Konsequenz ziehst du aus der Transparenz-Illusion?',
          options: [
            {
              text: 'Meine Nervosität ist von außen viel weniger sichtbar, als sie sich anfühlt – ich entschuldige mich nicht dafür und kommentiere sie nicht laufend.',
              correct: true,
              explanation:
                'Richtig. Menschen überschätzen, wie deutlich ihr Innenleben nach außen dringt. Wer seine Nervosität wiederholt anspricht, lenkt die Aufmerksamkeit erst auf etwas, das niemand bemerkt hatte.',
            },
            {
              text: 'Ich sollte meine Nervosität gleich zu Beginn ausführlich erklären, damit sie niemand falsch deutet.',
              correct: false,
              explanation:
                'Ein kurzer, entspannter Satz ist in Ordnung. Eine ausführliche Erklärung macht die Nervosität zum Thema des Gesprächs – und rahmt dich als unsicher, bevor du inhaltlich etwas gesagt hast.',
            },
            {
              text: 'Die Gesprächspartner durchschauen alles – also am besten möglichst wenig Mimik und Gestik zeigen.',
              correct: false,
              explanation:
                'Das Gegenteil ist die Aussage: Sie sehen weniger, als du glaubst. Und eingefrorene Mimik wirkt distanziert – lebendig und zugewandt zu bleiben ist die bessere Strategie.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'mindset-nerves-q4',
          question:
            'Mitten im Gespräch ertappst du dich bei Gedanken wie „War das zu lang? Was denken die jetzt?". Was hilft?',
          options: [
            {
              text: 'Die Aufmerksamkeit bewusst nach außen lenken: genau zuhören, ein Stichwort notieren, neugierig auf das Problem hinter der Frage werden.',
              correct: true,
              explanation:
                'Genau. Aufmerksamkeit ist begrenzt: Wer wirklich beim Gegenüber ist, hat keine Kapazität mehr für die Selbstbeobachtung. Und aktives Zuhören ist ohnehin das, was der Kunde von einem Berater sehen will.',
            },
            {
              text: 'Die eigenen Antworten innerlich mitbewerten, um Fehler sofort zu erkennen und zu korrigieren.',
              correct: false,
              explanation:
                'Das ist genau der Mechanismus, der die Nervosität füttert. Wer gleichzeitig spricht und sich benotet, macht beides schlechter. Bewertet wird nach dem Gespräch, im Debrief.',
            },
            {
              text: 'Schneller sprechen, damit keine Zeit zum Grübeln bleibt.',
              correct: false,
              explanation:
                'Höheres Tempo erhöht die Anspannung und wirkt gehetzt. Langsamer werden und eine Pause setzen gibt dir die Kontrolle zurück.',
            },
          ],
        },
        {
          kind: 'scenario',
          id: 'mindset-nerves-s1',
          situation:
            'Zehn Minuten vor dem Video-Call: Dein Herz rast, die Hände sind feucht, und im Kopf läuft „Ich vermassele das". Die Unterlagen liegen bereit. Was tust du mit diesen zehn Minuten?',
          choices: [
            {
              text: 'Du stehst kurz auf, machst vier Runden 4-6-Atmung und sagst laut: „Ich bin aufgeregt, weil es mir wichtig ist." Dann sprichst du deinen ersten Satz einmal laut und überlegst, was du über das Projekt erfahren willst.',
              quality: 'best',
              feedback:
                'Sehr gut: Der Körper wird über die Atmung heruntergeregelt, der Rest der Energie bekommt ein anderes Etikett, der Start ist abgesichert – und dein Fokus liegt schon auf dem Gegenüber statt auf dir.',
            },
            {
              text: 'Du gehst noch einmal schnell alle Notizen und die komplette Ausschreibung durch, um sicherzugehen, dass du nichts vergessen hast.',
              quality: 'ok',
              feedback:
                'Das gibt ein kurzes Gefühl von Kontrolle, erhöht aber meist den Stress: Beim hektischen Überfliegen fallen dir vor allem die Dinge auf, die du nicht parat hast. In den letzten Minuten reicht der Stichwortzettel – der Rest der Zeit gehört Atmung und erstem Satz.',
            },
            {
              text: 'Du sagst dir streng: „Reiß dich zusammen, du darfst jetzt auf keinen Fall nervös sein."',
              quality: 'bad',
              feedback:
                'Der Befehl, nicht nervös zu sein, macht die Nervosität zum Hauptthema – und dich zusätzlich zum Versager, weil es nicht klappt. Unterdrücken funktioniert nicht. Annehmen und umdeuten schon.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'mindset-nerves-f1',
          task: 'Bereite deinen persönlichen Werkzeugkasten gegen Nervosität vor. Erstens: dein Umdeutungs-Satz für die Minuten davor. Zweitens: Denke deinen schlimmsten Fall in drei Sätzen zu Ende (Was passiert? Was dann? Wo stehst du danach?). Drittens: die eine Frage, auf die du im Gespräch deine Aufmerksamkeit richtest.',
          placeholder:
            'Mein Umdeutungs-Satz: …\n\nSchlimmster Fall zu Ende gedacht:\n1. …\n2. …\n3. …\n\nMeine Fokus-Frage: …',
          sampleSolution:
            'Mein Umdeutungs-Satz: „Ich bin aufgeregt, weil dieses Projekt mich wirklich interessiert – genau die Energie brauche ich gleich."\n\nSchlimmster Fall zu Ende gedacht:\n1. Ich verhaspele mich bei der Vorstellung und kann eine Technikfrage nicht beantworten.\n2. Der Kunde entscheidet sich für ein anderes Profil und ich bekomme eine Absage.\n3. Ich stehe genau da, wo ich heute stehe – mit einem Übungsgespräch mehr, und am Donnerstag ist der nächste Termin.\n\nMeine Fokus-Frage: „Welches Problem wollen die mit dieser Besetzung eigentlich lösen?"',
          checklist: [
            'Mein Umdeutungs-Satz benennt die Aufregung, statt sie zu leugnen.',
            'Ich habe den schlimmsten Fall wirklich bis zum Ende gedacht – nicht beim Schreckensbild aufgehört.',
            'Das Ende meines Worst Case ist realistisch und überlebbar.',
            'Meine Fokus-Frage richtet sich auf das Gegenüber oder das Projekt, nicht auf meine Wirkung.',
            'Ich habe den Umdeutungs-Satz einmal laut ausgesprochen.',
          ],
        },
        {
          kind: 'scenario',
          id: 'mindset-nerves-s2',
          situation:
            'Sprint-Review beim Kunden, zum ersten Mal sitzt die Geschäftsführerin Frau Aydin mit im Raum. Mitten in der Vorführung merkst du, dass du immer schneller sprichst. Sie schaut auf ihr Handy, und in deinem Kopf läuft: „Das langweilt sie, das geht gerade schief."',
          choices: [
            {
              text: 'Du beendest den Satz mit einem hörbaren Punkt, atmest einmal aus und fragst: „Frau Aydin, welcher Teil des Ablaufs ist für Sie am wichtigsten? Dann zeige ich den zuerst."',
              quality: 'best',
              feedback:
                'Punkt, Atemzug, Frage: Du unterbrichst das Tempo und lenkst die Aufmerksamkeit von dir weg auf das, was sie braucht. Ob der Blick aufs Handy Langeweile war, weißt du nicht – die Frage klärt es, statt dass du es deutest. Und sie bekommt den Teil zu sehen, der sie interessiert.',
            },
            {
              text: 'Du nimmst dir vor, ab jetzt bewusst langsamer zu sprechen, achtest genau auf dein Tempo und deine Stimme und führst die Vorführung wie geplant bis zum letzten Punkt zu Ende.',
              quality: 'ok',
              feedback:
                'Langsamer zu werden ist richtig. Aber deine Aufmerksamkeit bleibt bei dir selbst, bei Tempo und Stimme, und die Deutung „Das langweilt sie" bleibt ungeprüft. Du spulst das Programm ab, ohne zu wissen, ob es sie erreicht.',
            },
            {
              text: 'Du sagst: „Entschuldigung, ich bin heute etwas nervös, ich mache es lieber kurz", überspringst die beiden letzten Funktionen und gibst das Wort schnell an die Projektleitung ab.',
              quality: 'bad',
              feedback:
                'Bis zu deiner Entschuldigung hatte vermutlich niemand deine Nervosität bemerkt – jetzt ist sie das Thema. Und du streichst Inhalte wegen einer Deutung, die du nicht geprüft hast. Vielleicht hat sie nur eine Terminanfrage beantwortet.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'mindset-nerves-f2',
          task: 'Transfer auf deinen Alltag: Wähle einen Termin der kommenden Tage, vor dem du Anspannung erwartest (Demo, Workshop, Präsentation, schwieriges Telefonat) – oder einen aus den letzten Wochen, in dem du nervös warst. Benenne das Signal aus der Tabelle, das bei dir zuerst auftritt, und was dahintersteckt. Lege fest, was du davor und im Termin konkret tust und worauf du deine Aufmerksamkeit richtest.',
          placeholder:
            'Der Termin: …\nMein typisches Signal: …\nWas dahintersteckt: …\nDavor tue ich: …\nIm Termin tue ich: …\nMeine Fokus-Frage: …',
          sampleSolution:
            'Hier gibt es keine einzig richtige Lösung, denn jeder reagiert anders auf Anspannung. So kann eine vollständige Bearbeitung aussehen:\n\nDer Termin: Pre-Sales-Demo am Donnerstag vor dem Einkaufsleiter und zwei Key-Usern.\nMein typisches Signal: Ich rede schneller und fülle jede Pause mit Erklärungen.\nWas dahintersteckt: Stille nach einem Demo-Schritt fühlt sich für mich wie Ablehnung an.\nDavor tue ich: Drei Runden 4-6-Atmung im Auto und einmal laut: „Ich bin aufgeregt, weil mir dieser Kunde wichtig ist."\nIm Termin tue ich: Nach jedem Demo-Abschnitt einen Punkt setzen, zwei Sekunden warten, dann fragen: „Passt das zu Ihrem Ablauf?"\nMeine Fokus-Frage: „Welchen Schritt erledigen die Key-User heute noch von Hand?"',
          checklist: [
            'Ich habe einen konkreten Termin gewählt, keinen allgemeinen Vorsatz.',
            'Mein Signal ist eine beobachtbare Reaktion (Tempo, Stimme, Gedanken), kein Urteil über mich.',
            'Ich habe benannt, was hinter dem Signal steckt.',
            'Meine Maßnahme ist so konkret, dass ich sie im Termin ohne Nachdenken ausführen kann.',
            'Meine Fokus-Frage richtet sich auf das Gegenüber, nicht auf meine Wirkung.',
          ],
        },
      ],
    },
    {
      id: 'mindset-pressure',
      title: 'Souverän unter Druck: Blackout, Lücken und Stressfragen',
      theory: [
        {
          kind: 'text',
          heading: 'Minute 14: Daniel verliert den Faden',
          body: 'Qualifizierungsgespräch für ein Mendix-Projekt bei einem Energieversorger. In Minute 14 fragt die Architektin, Frau Reuter: „Wie würden Sie die Datenmigration aus dem Altsystem absichern?" Daniel hat so etwas noch nie verantwortet. Er schweigt eine Sekunde, fängt dann an zu reden – „Also, man könnte … vielleicht … ich würde da natürlich …" – und redet zwei Minuten, ohne etwas zu sagen. Frau Reuter hakt nach: „Und konkret?" Daniel verliert den Faden und entschuldigt sich dreimal.\n\nDen Rest des Gesprächs antwortet er knapp und vorsichtig, auch bei den Workshop-Fragen von Projektleiter Herr Vogt, seiner eigentlichen Stärke. Der Vermittler gibt später weiter: Die Migrationsfrage hätte man verschmerzen können, aber danach sei Daniel „nicht mehr ganz da" gewesen. Nicht die Wissenslücke hat das Gespräch gekostet, sondern der Umgang damit. Diese Lektion zeigt, wie du dir im Dialog Zeit kaufst, nach einem Ausrutscher weitermachst und Stressfragen auf den Kern beantwortest.',
        },
        {
          kind: 'text',
          heading: 'Bewertet wird, was du nach dem Fehler tust',
          body: 'Kein Gespräch läuft perfekt. In 45 Minuten kommt mindestens eine Frage, auf die du keine gute Antwort hast, eine Antwort, die dir missglückt, oder eine Bemerkung, die dich aus dem Tritt bringen soll. Deine Gesprächspartner wissen das – und bewerten deshalb weniger, ob etwas schiefgeht, als das, was du danach tust.\n\nFür eine Beraterrolle ist das die eigentliche Arbeitsprobe. Im Projekt wirst du vor kritischen Stakeholdern stehen, Fragen ohne fertige Antwort bekommen und erleben, dass eine Demo hängt. Wer im Interview unter Druck ruhig und handlungsfähig bleibt, hat genau das gezeigt, was der Kunde einkaufen will.',
        },
        {
          kind: 'text',
          heading: 'Blackout im Dialog: Zeit kaufen ist legitim',
          body: 'Im Vortrag kehrst du nach einem Blackout zum letzten Punkt zurück (Lektion „Lampenfieber souverän nutzen"). Im Gespräch hast du drei eigene Werkzeuge:\n\nErstens die Pause. Zwei Sekunden Schweigen und ein Atemzug wirken nachdenklich, nicht ratlos – die Stille kommt dir doppelt so lang vor wie deinem Gegenüber.\n\nZweitens das Zurückspiegeln: „Sie möchten wissen, wie ich bei unklaren Anforderungen vorgehe – richtig?" Das kauft fünf Sekunden, stellt sicher, dass du die richtige Frage beantwortest, und zeigt nebenbei aktives Zuhören.\n\nDrittens das offene Sortieren: „Gute Frage – lassen Sie mich das kurz sortieren." Danach steigst du mit einer Struktur ein, noch bevor du den ganzen Inhalt kennst: „Dazu zwei Punkte." Die Struktur zieht den Inhalt nach.\n\nWas dagegen nicht funktioniert: einfach losreden und hoffen, dass unterwegs eine Antwort entsteht. So entstehen die langen, kreisenden Monologe, an die sich Prüfer erinnern.',
        },
        {
          kind: 'text',
          heading: 'Eine schwache Antwort ist kein verlorenes Gespräch',
          body: 'Das eigentliche Risiko einer missglückten Antwort ist nicht die Antwort selbst, sondern das Grübeln danach. Während du innerlich noch bei Frage vier hängst, beantwortest du Frage fünf und sechs mit halber Aufmerksamkeit – und aus einem Ausrutscher werden drei.\n\nIm Sport gibt es dafür ein Prinzip: nächster Punkt. Tennisspieler trainieren, einen verlorenen Ballwechsel abzuhaken, bevor sie wieder aufschlagen. Dein Reset dauert drei Sekunden: einmal ausatmen, beide Füße auf den Boden, volle Aufmerksamkeit auf die neue Frage. Bewertet wird am Ende der Gesamteindruck – eine schwache Antwort unter zwölf geht darin unter, drei fahrige Folgeantworten nicht.\n\nUnd: Du darfst korrigieren. „Ich möchte meine Antwort von eben noch präzisieren: …" – in einem Satz, an passender Stelle. Das wirkt nicht wie ein Schuldeingeständnis, sondern wie jemand, der mitdenkt und sauber arbeitet.',
        },
        {
          kind: 'cycle',
          title: 'Wie aus einem Ausrutscher drei werden',
          steps: [
            {
              label: 'Eine Antwort missglückt',
              text: 'Du merkst es sofort.',
            },
            {
              label: 'Du grübelst weiter',
              text: 'Innerlich hängst du noch bei der alten Frage.',
            },
            {
              label: 'Halbe Aufmerksamkeit',
              text: 'Die neue Frage hörst du nur zum Teil.',
            },
            {
              label: 'Die nächste Antwort wird fahrig',
              text: 'Und das Grübeln hat neuen Stoff.',
            },
          ],
          center: 'Ausstieg: nächster Punkt',
          caption:
            'Den Kreis unterbrichst du nach der ersten Station: ausatmen, Füße auf den Boden, volle Aufmerksamkeit auf die neue Frage.',
        },
        {
          kind: 'text',
          heading: 'Stressfragen: Antworte auf den Kern, nicht auf den Ton',
          body: '„Ihre Erfahrung wirkt für die Rolle etwas dünn." „Low-Code ist doch nur Klicken." Solche Sätze sind selten persönlich gemeint. Meist sind sie ein Test: Wie reagiert diese Person, wenn ein Stakeholder sie im Workshop angreift?\n\nDrei Schritte tragen dich durch jede Provokation. Erstens: nicht verteidigen, sondern den Kern heraushören – welche berechtigte Sorge steckt hinter der Schärfe? Zweitens: die Sorge anerkennen, ohne dich kleinzumachen („Ich verstehe, dass Sie da genau hinschauen"). Drittens: mit einem Beleg antworten und das Gespräch zurück auf die Sachebene holen, am besten mit einer Rückfrage.\n\nDabei gilt: Tempo runter, Stimme ruhig. Je schärfer der Ton deines Gegenübers, desto langsamer wirst du. Wer sich rechtfertigt oder zurückschießt, hat den Test nicht bestanden – unabhängig davon, wer inhaltlich recht hat.',
        },
        {
          kind: 'flow',
          title: 'Stressfrage: drei Schritte',
          steps: [
            {
              label: 'Kern heraushören',
              text: 'Welche berechtigte Sorge steckt hinter der Schärfe?',
            },
            {
              label: 'Sorge anerkennen',
              text: '„Ich verstehe, dass Sie da genau hinschauen."',
            },
            {
              label: 'Beleg und Rückfrage',
              text: 'Ein konkretes Beispiel nennen, dann zurück auf die Sachebene fragen.',
            },
          ],
          caption: 'Je schärfer der Ton deines Gegenübers, desto langsamer wirst du.',
        },
        {
          kind: 'table',
          headers: ['Drucksituation', 'Der Reflex', 'Die souveräne Reaktion'],
          rows: [
            [
              'Der Faden reißt mitten in der Antwort',
              'Weiterreden und hoffen, dass er wiederkommt',
              'Pause, Atemzug, dann: „Lassen Sie mich den Punkt noch einmal sauber fassen: …"',
            ],
            [
              'Eine Frage, auf die du keine Antwort weißt',
              'Bluffen oder das Thema wechseln',
              'Ehrlich einordnen, die verwandte Stärke nennen, den Lernweg belegen',
            ],
            [
              'Provokante Frage oder abwertender Unterton',
              'Rechtfertigen oder Gegenangriff',
              'Sorge dahinter heraushören, anerkennen, mit Beleg antworten',
            ],
            [
              'Die vorige Antwort ist missglückt',
              'Innerlich daran kleben bleiben',
              'Reset: ausatmen, volle Aufmerksamkeit auf die neue Frage – später in einem Satz präzisieren',
            ],
            [
              'Langes Schweigen nach deiner Antwort',
              'Nachschieben, relativieren, die Antwort zerreden',
              'Stille aushalten; nach einigen Sekunden anbieten: „Soll ich an einer Stelle tiefer gehen?"',
            ],
            [
              'Zwei Fragen auf einmal oder eine Unterbrechung',
              'Hektisch beides gleichzeitig beantworten',
              'Ordnen: „Ich nehme zuerst die Frage zur Integration, dann die zum Zeitplan."',
            ],
          ],
        },
        {
          kind: 'text',
          heading: 'Schweigen aushalten',
          body: 'Du hast geantwortet, und dein Gegenüber sagt – nichts. Schaut auf den Block, schreibt, schaut dich an. Der Reflex: nachschieben. „Also, das war natürlich nur ein Beispiel … es kommt auch immer auf den Kontext an …" Mit jedem nachgeschobenen Satz wird eine gute Antwort schwächer.\n\nSchweigen bedeutet fast immer etwas Harmloses: Jemand macht sich Notizen oder denkt über die Anschlussfrage nach. Manchmal ist es auch ein bewusster Test, ob du Stille aushältst. In beiden Fällen ist die richtige Reaktion dieselbe: Antwort mit hörbarem Punkt beenden, ruhig atmen, Blickkontakt halten, warten. Dauert es wirklich lange, bietest du Vertiefung an – mehr nicht.',
        },
        {
          kind: 'example',
          title:
            'Der Architekt sagt: „Ehrlich gesagt wirkt Ihre Erfahrung für diese Rolle etwas dünn."',
          good: '„Ich verstehe, dass Sie da genau hinschauen – die Rolle ist kritisch für Sie. Drei Jahre Mendix sind weniger, als mancher andere Kandidat mitbringt, das stimmt. Was Sie dafür bekommen: Ich habe in dieser Zeit ein Portal als Lead Developer live gebracht, inklusive SAP-Anbindung. An welcher Stelle haben Sie die größten Bedenken? Dann gehe ich dort konkret rein."',
          bad: '„Dünn? Das sehe ich völlig anders. Ich habe schließlich drei Jahre Erfahrung, und meine bisherigen Kunden waren immer sehr zufrieden mit mir – das können Sie gern nachprüfen!"',
          note: 'Die schwache Antwort wehrt sich gegen das Wort „dünn" und beteuert, statt zu belegen. Die bessere folgt den drei Schritten: Sie erkennt die Sorge an, gibt den wahren Kern zu und liefert einen konkreten Beleg. Die Rückfrage holt das Gespräch auf die Sachebene – und der Architekt sieht nebenbei, wie du mit einem kritischen Stakeholder umgehst.',
        },
        {
          kind: 'example',
          title: 'Blackout: Mitten in der Antwort ist der Gedanke weg',
          good: '(Zwei Sekunden Pause, ein Atemzug.) „Lassen Sie mich den Punkt noch einmal sauber fassen: Entscheidend war für uns, die Schnittstelle früh zu testen. Deshalb haben wir …"',
          bad: '„Äh … also … jetzt habe ich den Faden verloren, das ist mir wirklich peinlich, sonst passiert mir das nie, Entschuldigung, ich bin heute irgendwie nicht ganz bei mir …"',
          note: 'Der Faden ist in beiden Versionen gleich lang weg. Die Entschuldigungskette macht den Aussetzer zum Thema, die Pause mit dem Ordnungssatz lässt ihn wie Nachdenken aussehen. „Lassen Sie mich den Punkt noch einmal sauber fassen" kauft dir Zeit und führt dich zur Kernaussage zurück.',
        },
        {
          kind: 'example',
          title:
            'Die Architektin fragt: „Haben Sie Performance-Tuning bei großen Datenmengen gemacht?"',
          good: '„Bei Datenmengen dieser Größe habe ich das noch nicht produktiv gemacht. Verwandt ist: Im Portalprojekt habe ich langsame Abfragen über Indizes und Paginierung beschleunigt. Bei großen Mengen würde ich zuerst messen, wo es hängt, und mir bei Bedarf Unterstützung holen. Wie groß sind die Datenmengen bei Ihnen?"',
          bad: '„Ja, klar, das habe ich schon öfter gemacht. Da gibt es ja die üblichen Standardmethoden, das kriegt man immer irgendwie hin."',
          note: 'Die schwache Antwort blufft und bleibt vage, und genau dort fragt eine Architektin sofort nach. Ein aufgeflogener Bluff entwertet rückwirkend auch deine ehrlichen Antworten. Die bessere ordnet die Lücke offen ein, nennt die verwandte Stärke samt Vorgehen und holt mit der Rückfrage das Gespräch auf die Sachebene.',
        },
        {
          kind: 'phrases',
          title: 'Sätze zum Mitnehmen',
          items: [
            {
              situation: 'Nach einer Frage ist dein Kopf leer',
              phrase: 'Gute Frage – lassen Sie mich das kurz sortieren.',
            },
            {
              situation: 'Du brauchst ein paar Sekunden und willst die richtige Frage beantworten',
              phrase: 'Sie möchten wissen, wie ich bei … vorgehe – richtig?',
            },
            {
              situation: 'Mitten in der Antwort reißt der Faden',
              phrase: 'Lassen Sie mich den Punkt noch einmal sauber fassen: …',
            },
            {
              situation: 'Du weißt die Antwort nicht',
              phrase:
                'Das kann ich Ihnen nicht aus dem Kopf sagen. Verwandt ist …, damit arbeite ich täglich.',
            },
            {
              situation: 'Eine provokante Frage oder ein abwertender Unterton',
              phrase:
                'Ich verstehe, dass Sie da genau hinschauen. An welcher Stelle haben Sie die größten Bedenken?',
            },
            {
              situation: 'Eine frühere Antwort war ungenau',
              phrase: 'Ich möchte meine Antwort von eben noch präzisieren: …',
            },
            {
              situation: 'Nach deiner Antwort bleibt es lange still',
              phrase: 'Soll ich an einer Stelle tiefer gehen?',
            },
            {
              situation: 'Zwei Fragen auf einmal',
              phrase: 'Ich nehme zuerst die Frage zur Integration, dann die zum Zeitplan.',
            },
          ],
        },
        {
          kind: 'keypoints',
          title: 'Das Wichtigste in Kürze',
          points: [
            'Bewertet wird nicht, ob etwas schiefgeht, sondern wie du danach reagierst – das ist die Arbeitsprobe für die Beraterrolle.',
            'Zeit kaufen ist legitim: Pause, Frage zurückspiegeln oder „Lassen Sie mich das kurz sortieren" – dann mit einer Struktur einsteigen.',
            'Nächster Punkt: Eine schwache Antwort abhaken, sonst werden daraus drei. Präzisieren darfst du später in einem Satz.',
            'Stressfragen: Sorge hinter der Schärfe heraushören, anerkennen, mit Beleg antworten – und dabei langsamer werden.',
            'Schweigen nach deiner Antwort aushalten statt nachschieben.',
          ],
        },
      ],
      exercises: [
        {
          kind: 'quiz',
          id: 'mindset-pressure-q1',
          question:
            'Worauf achten Gesprächspartner am stärksten, wenn im Interview etwas schiefgeht?',
          options: [
            {
              text: 'Auf deine Reaktion danach: Bleibst du ruhig und handlungsfähig? Genau das brauchst du später vor kritischen Stakeholdern.',
              correct: true,
              explanation:
                'Richtig. Pannen gehören zu jedem Gespräch und zu jedem Projekt. Der Umgang damit ist die eigentliche Arbeitsprobe – besonders bei einer Rolle mit Workshops und Kundenterminen.',
            },
            {
              text: 'Auf den Fehler selbst – ein einziger Ausrutscher führt in der Regel zur Absage.',
              correct: false,
              explanation:
                'Bewertet wird der Gesamteindruck. Eine schwache Antwort unter vielen guten kostet wenig – teuer wird es erst, wenn du dich davon aus der Bahn werfen lässt.',
            },
            {
              text: 'Darauf, ob du den Fehler geschickt überspielst, sodass er niemandem auffällt.',
              correct: false,
              explanation:
                'Überspielen fällt meistens auf und wirkt wie Bluff. Offen, kurz und ruhig damit umzugehen wirkt deutlich souveräner.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'mindset-pressure-q2',
          question: 'Dir fällt auf eine Frage spontan nichts ein. Welche Reaktion ist am besten?',
          options: [
            {
              text: 'Kurz pausieren, die Frage zurückspiegeln („Sie möchten wissen, wie ich … – richtig?") und dann mit einer Struktur einsteigen: „Dazu zwei Punkte."',
              correct: true,
              explanation:
                'Genau. Das Zurückspiegeln kauft Zeit, sichert das Verständnis und zeigt aktives Zuhören. Die angekündigte Struktur zieht den Inhalt nach.',
            },
            {
              text: 'Sofort losreden – Schweigen wirkt inkompetent, und unterwegs ergibt sich die Antwort schon.',
              correct: false,
              explanation:
                'So entstehen kreisende Monologe ohne Kern. Zwei Sekunden Pause wirken überlegt; drei Minuten Suchbewegung wirken planlos.',
            },
            {
              text: 'Die Frage elegant übergehen und stattdessen eine vorbereitete Geschichte erzählen.',
              correct: false,
              explanation:
                'Wer an der Frage vorbei antwortet, zeigt, dass er nicht zuhört – für eine Beraterrolle ein schweres Minus. Und die Frage kommt in aller Regel noch einmal.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'mindset-pressure-q3',
          question:
            'Warum ist das Grübeln über eine missglückte Antwort gefährlicher als die Antwort selbst?',
          options: [
            {
              text: 'Weil du die nächsten Fragen nur mit halber Aufmerksamkeit beantwortest – aus einem Ausrutscher werden so mehrere.',
              correct: true,
              explanation:
                'Richtig. Deshalb das Prinzip „nächster Punkt": ausatmen, Füße auf den Boden, volle Aufmerksamkeit auf die neue Frage. Präzisieren kannst du später in einem Satz.',
            },
            {
              text: 'Weil die Gesprächspartner Gedanken lesen können und das Grübeln sofort bemerken.',
              correct: false,
              explanation:
                'Sie lesen keine Gedanken – aber sie hören fahrige, unkonzentrierte Folgeantworten. Der Schaden entsteht über die Qualität dessen, was du als Nächstes sagst.',
            },
            {
              text: 'Ist es nicht: Man sollte den Fehler gründlich durchdenken, solange er frisch ist – notfalls während der nächsten Frage.',
              correct: false,
              explanation:
                'Die Analyse gehört in den Debrief nach dem Gespräch. Im Gespräch ist die einzige Frage, die zählt, die aktuelle.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'mindset-pressure-q4',
          question:
            'Du hast eine Frage beantwortet. Dein Gegenüber schweigt und schreibt. Was tust du?',
          options: [
            {
              text: 'Die Stille aushalten: ruhig atmen, Blickkontakt halten, warten. Erst wenn es wirklich lange dauert, Vertiefung anbieten.',
              correct: true,
              explanation:
                'Genau. Schweigen heißt meist nur: Jemand notiert oder denkt nach. Wer wartet, wirkt sicher – und lässt seine Antwort stehen, statt sie zu verwässern.',
            },
            {
              text: 'Sofort weitere Beispiele und Einschränkungen nachschieben, damit keine peinliche Pause entsteht.',
              correct: false,
              explanation:
                'Nachschieben schwächt eine gute Antwort mit jedem Satz. Die Pause ist nur für dich unangenehm – dein Gegenüber nutzt sie einfach.',
            },
            {
              text: 'Nachfragen: „War das falsch? Soll ich es noch einmal anders erklären?"',
              correct: false,
              explanation:
                'Damit unterstellst du dir selbst einen Fehler, den niemand behauptet hat. Wenn überhaupt, biete neutral Vertiefung an: „Soll ich an einer Stelle tiefer gehen?"',
            },
          ],
        },
        {
          kind: 'scenario',
          id: 'mindset-pressure-s1',
          situation:
            'In Minute 14 fragt der Architekt nach Details zu einer Integrationstechnik. Deine Antwort war wackelig und an einer Stelle fachlich ungenau – das ist dir sofort klar. Jetzt stellt die Projektleitung eine Frage zu deiner Workshop-Erfahrung, eigentlich deine Stärke. Aber dein Kopf hängt noch bei der Antwort von eben. Wie gehst du vor?',
          choices: [
            {
              text: 'Du atmest einmal aus, richtest die volle Aufmerksamkeit auf die Workshop-Frage und beantwortest sie stark. An passender Stelle sagst du in einem Satz: „Zur Integrationsfrage von vorhin möchte ich noch präzisieren: …"',
              quality: 'best',
              feedback:
                'Sehr gut: erst der Reset, dann die Stärke ausspielen, dann die kurze Korrektur. So bleibt die ungenaue Antwort ein Randdetail – und die Präzisierung zeigt, dass du sauber arbeitest und mitdenkst.',
            },
            {
              text: 'Du unterbrichst die Projektleitung: „Entschuldigung, bevor ich antworte – ich muss noch einmal ausführlich auf die vorige Frage zurückkommen, da habe ich mich unglücklich ausgedrückt."',
              quality: 'ok',
              feedback:
                'Die Ehrlichkeit ist richtig, das Timing und der Umfang nicht: Du übergehst die aktuelle Frage, gibst dem Ausrutscher viel Gewicht und verschenkst den Moment für deine Stärke. Besser: erst antworten, dann in einem Satz präzisieren.',
            },
            {
              text: 'Du erwähnst die Sache nicht mehr und antwortest für den Rest des Gesprächs lieber kurz und vorsichtig, um keine weitere Angriffsfläche zu bieten.',
              quality: 'bad',
              feedback:
                'Damit macht ein einziger Ausrutscher das ganze restliche Gespräch schwächer. Einsilbige Vorsicht wirkt unsicher – und der Architekt behält die ungenaue Antwort unkorrigiert im Kopf.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'mindset-pressure-f1',
          task: 'Nimm die Stressfrage, vor der du am meisten Respekt hast (zum Beispiel zu deiner größten Lücke, zu deiner Erfahrung oder zu deinem Tagessatz), und schreibe sie so scharf auf, wie sie schlimmstenfalls gestellt wird. Beantworte sie dann in den drei Schritten: Sorge anerkennen – Beleg liefern – Rückfrage stellen. Notiere zusätzlich deinen persönlichen Satz zum Zeitkaufen.',
          placeholder:
            'Die Stressfrage: „…"\n\nMeine Antwort:\nAnerkennen: …\nBeleg: …\nRückfrage: …\n\nMein Satz zum Zeitkaufen: „…"',
          sampleSolution:
            'Die Stressfrage: „Sie haben bisher nur für mittelständische Kunden gearbeitet. Warum sollten wir Ihnen ein Konzernprojekt anvertrauen?"\n\nMeine Antwort:\nAnerkennen: „Die Frage ist berechtigt – Konzernstrukturen bringen eigene Abstimmungswege mit, und Sie wollen niemanden, der daran scheitert."\nBeleg: „Was ich aus dem Mittelstand mitbringe: Ich habe dort ein Portal mit SAP-Anbindung verantwortet und dabei mit Einkauf, IT und zwei Fachbereichen gleichzeitig abgestimmt – die Mechanik ist dieselbe, nur mit mehr Beteiligten."\nRückfrage: „Welche Abstimmungen sind bei Ihnen erfahrungsgemäß die zähesten? Dann sage ich Ihnen konkret, wie ich damit umgehen würde."\n\nMein Satz zum Zeitkaufen: „Gute Frage – lassen Sie mich das kurz sortieren."',
          checklist: [
            'Ich habe die Frage wirklich in ihrer unangenehmen Form aufgeschrieben, nicht entschärft.',
            'Mein erster Satz erkennt die Sorge an, ohne mich kleinzumachen oder zu entschuldigen.',
            'Der Beleg ist konkret (Projekt, Zahl, Situation) – keine bloße Beteuerung.',
            'Ich ende mit einer Rückfrage, die das Gespräch auf die Sachebene zurückholt.',
            'Kein Rechtfertigungston, kein Gegenangriff.',
            'Ich habe die Antwort einmal laut und bewusst langsam gesprochen.',
          ],
        },
        {
          kind: 'scenario',
          id: 'mindset-pressure-s2',
          situation:
            'Lenkungsausschuss, du stellst den Statusbericht vor. Die Schnittstelle zum Lagersystem ist seit drei Sprints nicht fertig. Der IT-Leiter Herr Kühn unterbricht dich scharf: „Seit Wochen höre ich, es sei fast fertig. Können Sie überhaupt liefern, oder beschäftigen wir hier nur Berater?" Die Runde schaut dich an.',
          choices: [
            {
              text: 'Du wirst langsamer: „Sie brauchen einen Termin, auf den Verlass ist. Stand heute: Sieben von neun Funktionen sind abgenommen, offen ist die Schnittstelle. Was müssen Sie Ende des Monats sehen?"',
              quality: 'best',
              feedback:
                'Du antwortest auf den Kern, nicht auf den Ton: Hinter der Schärfe steckt die Sorge um einen verlässlichen Termin. Die erkennst du an, belegst den Stand mit Zahlen und holst das Gespräch mit der Rückfrage auf die Sachebene. Dass du dabei langsamer wirst, nimmt dem Angriff das Tempo.',
            },
            {
              text: 'Du gehst auf den Ton nicht ein, bleibst freundlich und führst die Runde ruhig weiter Folie für Folie durch den Statusbericht, so wie du ihn vorbereitet hast – die Zahlen sprechen schließlich für sich.',
              quality: 'ok',
              feedback:
                'Ruhig zu bleiben ist die halbe Miete. Aber seine Frage steht unbeantwortet im Raum, und alle haben sie gehört. Wer eine Provokation übergeht, wirkt, als hätte er keine Antwort – und die Sorge dahinter kommt bei der nächsten Folie wieder.',
            },
            {
              text: 'Du stellst klar: „Die Verzögerung liegt nicht bei uns. Die Testdaten aus Ihrem Haus kamen drei Wochen zu spät, das steht in jedem Protokoll – und das habe ich auch mehrfach angemahnt."',
              quality: 'bad',
              feedback:
                'Vielleicht stimmt jeder Satz, und trotzdem hast du den Test nicht bestanden: Du rechtfertigst dich und schiebst die Schuld vor dem ganzen Ausschuss zurück. Herr Kühn muss sich jetzt verteidigen, und über den Termin redet niemand mehr. Die verspäteten Testdaten gehören als Sachpunkt in den Bericht, nicht in den Schlagabtausch.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'mindset-pressure-f2',
          task: 'Transfer auf deinen Alltag: Erinnere dich an einen Moment der letzten Wochen, in dem du im Projekt unter Druck geraten bist – eine scharfe Bemerkung, eine Frage ohne Antwort, ein gerissener Faden, eine hängende Demo. Schreibe auf, was gesagt wurde oder passiert ist, was dein Reflex war und welches Anliegen beim Gegenüber dahinterstand. Formuliere dann wörtlich die souveräne Reaktion.',
          placeholder:
            'Der Moment: …\nMein Reflex: …\nDas Anliegen dahinter: …\nSouverän wäre gewesen: „…"\nMein Satz fürs nächste Mal: „…"',
          sampleSolution:
            'Für deinen eigenen Moment gibt es keine einzig richtige Lösung. So kann eine vollständige Bearbeitung aussehen:\n\nDer Moment: Sprint-Review. Ein Key-User aus der Disposition sagt vor allen: „Das ist ja langsamer als unsere alte Excel-Liste."\nMein Reflex: Rechtfertigen. Ich habe drei Minuten lang erklärt, warum die Testumgebung langsamer ist als die Produktion.\nDas Anliegen dahinter: Er fürchtet, dass sein Team nach dem Go-live mehr Arbeit hat als vorher.\nSouverän wäre gewesen: „Wenn es für Ihr Team langsamer wird, haben wir das Ziel verfehlt – da schaue ich genau hin. Auf der Testumgebung lädt die Liste vier Sekunden, vor dem Go-live messen wir das auf der Produktion nach. Bei welchem Schritt hat es Sie am meisten gestört?"\nMein Satz fürs nächste Mal: „Das nehme ich ernst. Was genau hat Sie gestört?"',
          checklist: [
            'Ich habe einen echten Moment gewählt und wörtlich notiert, was gesagt wurde oder passiert ist.',
            'Ich habe meinen Reflex ehrlich benannt (weiterreden, bluffen, rechtfertigen, nachschieben).',
            'Ich habe das Anliegen hinter dem Moment formuliert, nicht nur den Ton beschrieben.',
            'Meine neue Reaktion ist kurz und kommt ohne Entschuldigungskette und ohne Rechtfertigung aus.',
            'Ich habe einen Satz, den ich beim nächsten Mal sofort parat habe.',
          ],
        },
      ],
    },
    {
      id: 'mindset-routine',
      title: 'Mentale Vorbereitung: Routine davor, klarer Kopf danach',
      theory: [
        {
          kind: 'text',
          heading: 'Lukas büffelt bis ein Uhr nachts',
          body: 'Mittwoch, 10 Uhr, Qualifizierungsgespräch für ein Mendix-Projekt bei einem Logistiker. Lukas hat den Vorabend damit verbracht, die Dokumentation durchzugehen, bis ein Uhr nachts, und er hat vier Stunden geschlafen. Eine Stunde vor dem Termin liest er noch die Release-Notes und stößt auf ein Feature, das er nicht kennt. Sein Kopf rast schon, als er in den Call geht. Seine Vorstellung hat er nie laut gesprochen, also hört er sich zum ersten Mal sagen: „Also, ich bin Entwickler, ähm, und habe so verschiedene Sachen gemacht …" Auf die Frage nach seiner schwierigsten Projektsituation fällt ihm keine Story ein, die er sauber erzählen kann.\n\nAm Freitag kommt die Absage. Lukas fragt nicht nach dem Grund, er macht auch keinen Debrief. Er schließt daraus: „Für solche Projekte bin ich nicht gut genug." Seine Qualifikation war dieselbe wie bei dem Termin, den er im Frühjahr bekommen hat. Der Unterschied lag in der Vorbereitung: Er hat sich auf seine Tagesform verlassen, statt sich eine Routine zu bauen. Diese Lektion gibt dir die Bausteine dafür.',
        },
        {
          kind: 'text',
          heading: 'Mindset entsteht durch Routine',
          body: 'Mindset ist keine Tagesform, die man hat oder nicht hat. Wer sich darauf verlässt, am Gesprächstag „gut drauf" zu sein, überlässt den wichtigsten Faktor dem Zufall. Profis – im Sport wie auf der Bühne – verlassen sich stattdessen auf Routinen: feste Abläufe, die den Kopf in den richtigen Zustand bringen, egal wie die Nacht war.\n\nDiese Lektion gibt dir drei Bausteine: die mentale Probe am Vortag, Wenn-Dann-Pläne für die kritischen Momente und einen klaren Ablauf für die letzten Minuten davor und die ersten Minuten danach.',
        },
        {
          kind: 'flow',
          title: 'Die Routine im Überblick',
          steps: [
            {
              label: 'Am Vortag',
              text: 'Ablauf im Kopf durchspielen, erste Minute und Storys laut üben.',
            },
            {
              label: 'Am Vorabend',
              text: 'Belegliste lesen, Wenn-Dann-Pläne notieren, rechtzeitig schlafen.',
            },
            {
              label: 'Kurz davor',
              text: 'Nichts Neues lernen, bewegen, atmen, ersten Satz laut sprechen.',
            },
            {
              label: 'Direkt danach',
              text: 'Zehn Minuten Debrief, ein Learning mitnehmen.',
            },
          ],
          caption:
            'Vier feste Stationen. Die Tabelle weiter unten zeigt, was an jeder Station zu tun ist und warum.',
        },
        {
          kind: 'text',
          heading: 'Am Vortag: den Ablauf durchspielen, nicht nur den Erfolg träumen',
          body: 'Mentale Probe heißt: Du gehst das Gespräch im Kopf konkret durch – die Begrüßung, deine Vorstellung nach SEAT, eine Projekt-Story, deine Rückfragen, die Verabschiedung. Studien zur mentalen Simulation zeigen dabei einen wichtigen Unterschied: Wer sich den Weg vorstellt (die einzelnen Schritte), profitiert deutlich mehr als jemand, der sich nur das Ergebnis ausmalt (die Zusage). Der Traum vom Erfolg fühlt sich gut an, bereitet aber auf nichts vor.\n\nSpiel deshalb ausdrücklich auch die schwierigen Momente durch: Stell dir die unangenehmste Frage vor – und dich selbst, wie du kurz pausierst und ruhig antwortest. Was der Kopf schon einmal erlebt hat, überrascht ihn weniger.\n\nDazu gehört lautes Üben: die erste Minute und drei Projekt-Storys, tatsächlich ausgesprochen, am besten mit Aufnahme im Trainingscenter. Still im Kopf formuliert klingt alles flüssig; erst laut merkst du, wo es hakt. Und dann: schlafen. Ausgeschlafen denkst du schneller als mit einer Stunde mehr Detailwissen.',
        },
        {
          kind: 'text',
          heading: 'Wenn-Dann-Pläne: Entscheidungen vorab treffen',
          body: 'Unter Stress trifft niemand gute Entscheidungen – also triff sie vorher. Der Psychologe Peter Gollwitzer hat gezeigt, dass Vorsätze im Format „Wenn X passiert, dann tue ich Y" deutlich zuverlässiger umgesetzt werden als allgemeine gute Absichten. Der Auslöser ruft die Reaktion ab, ohne dass du im kritischen Moment überlegen musst.\n\nFür dein Gespräch zum Beispiel: „Wenn ich eine Frage nicht beantworten kann, dann ordne ich ehrlich ein und nenne meine verwandte Stärke." – „Wenn mein Kopf leer ist, dann atme ich aus und spiegele die Frage zurück." – „Wenn ich provoziert werde, dann werde ich langsamer und frage nach der Sorge dahinter." – „Wenn ich merke, dass ich zu lange rede, dann setze ich einen Punkt und gebe den Ball zurück."\n\nDrei bis fünf solcher Pläne genügen. Schreib sie auf – erst die schriftliche Form macht aus einem Vorsatz einen Plan.',
        },
        {
          kind: 'table',
          headers: ['Zeitpunkt', 'Was du tust', 'Warum'],
          rows: [
            [
              'Am Vortag',
              'Gespräch mental durchspielen, erste Minute und drei Projekt-Storys laut üben, Technik und Unterlagen richten',
              'Sicherheit entsteht durch Probe, nicht durch Hoffen',
            ],
            [
              'Am Vorabend',
              'Belegliste lesen, Wenn-Dann-Pläne notieren, rechtzeitig schlafen',
              'Der letzte Gedanke des Tages soll deine Stärke sein, nicht deine Lücke',
            ],
            [
              '60 Minuten vorher',
              'Nichts Neues mehr lernen – nur noch den Stichwortzettel überfliegen',
              'Wissen in letzter Minute erzeugt Unruhe, keine Kompetenz',
            ],
            [
              '10 Minuten vorher',
              'Kurz bewegen, drei bis fünf Runden 4-6-Atmung, Umdeutungs-Satz und ersten Satz einmal laut sprechen',
              'Körper herunterregeln, Stimme aufwärmen, sicheren Start vorbereiten',
            ],
            [
              '2 Minuten vorher',
              'Handy weg, Wasser bereit, aufrecht hinsetzen – und eine Frage im Kopf: „Was will ich über dieses Projekt erfahren?"',
              'Aufmerksamkeit nach außen statt auf dich selbst',
            ],
            [
              'Direkt danach',
              'Zehn Minuten Debrief: drei Dinge, die gut liefen, eine Sache fürs nächste Mal, offene Punkte',
              'Die Erinnerung ist frisch – morgen ist die Hälfte weg',
            ],
          ],
        },
        {
          kind: 'text',
          heading: 'Was du kontrollierst – und was nicht',
          body: 'Ein großer Teil des Drucks entsteht, weil du dich für das Ergebnis verantwortlich fühlst. Aber die Zusage liegt nur zum Teil in deiner Hand. Du kontrollierst deine Vorbereitung, die Klarheit deiner Antworten, deine Fragen, deine Pünktlichkeit und dein Nachfassen. Du kontrollierst nicht das Budget, den internen Wunschkandidaten, den Tagessatz der Mitbewerber oder einen Projektstopp eine Woche später.\n\nMiss dich deshalb an Prozesszielen statt an Ergebniszielen. Ein Ergebnisziel lautet: „Ich bekomme das Projekt." Ein Prozessziel lautet: „Ich erzähle meine drei Storys sauber nach STAR, halte nach jeder Antwort die Pause aus und stelle zwei gute Rückfragen." Das erste kannst du nur erhoffen, das zweite kannst du erreichen – und nur daran lässt sich ehrlich ablesen, ob du gut warst. Ein starkes Gespräch kann mit einer Absage enden und ein mittelmäßiges mit einer Zusage.',
        },
        {
          kind: 'circles',
          title: 'Was in deiner Hand liegt – und was nicht',
          rings: [
            {
              label: 'In deiner Hand',
              items: [
                'Vorbereitung',
                'Klarheit deiner Antworten',
                'deine Fragen',
                'Pünktlichkeit',
                'Nachfassen',
              ],
            },
            {
              label: 'Nicht in deiner Hand',
              items: [
                'Budget',
                'interner Wunschkandidat',
                'Tagessatz der Mitbewerber',
                'Projektstopp eine Woche später',
              ],
            },
          ],
          caption:
            'Prozessziele liegen im inneren Kreis. Die Zusage hängt auch vom äußeren ab – deshalb taugt sie nicht als Maßstab.',
        },
        {
          kind: 'text',
          heading: 'Absage: eine Information, kein Urteil',
          body: 'Eine Absage sagt: dieses Profil, für dieses Projekt, zu diesem Zeitpunkt, im Vergleich zu genau diesen anderen Kandidaten. Sie sagt nicht: Du bist nicht gut genug. Der Unterschied klingt klein, entscheidet aber darüber, wie du ins nächste Gespräch gehst.\n\nDie Routine danach ist kurz: Debrief machen, einmal nach dem ausschlaggebenden Punkt fragen (siehe Lektion „Verhaltens-No-Gos"), genau ein Learning mitnehmen – und abhaken. Nicht zehn Baustellen aufmachen, sondern eine.\n\nDer beste Schutz gegen Bedürftigkeit ist übrigens kein Gedanke, sondern eine Tatsache: mehrere Gespräche parallel. Wer Alternativen hat, tritt gelassener auf, verhandelt besser und verkraftet eine Absage leichter – dieselbe Logik wie die BATNA in der Verhandlung. Und auch nach einer Zusage lohnt der Debrief: Was hat funktioniert? Das ist dein Rezept für das nächste Mal.',
        },
        {
          kind: 'text',
          heading: 'Woran du merkst, dass dir die Routine fehlt',
          body: 'Fehlende Routine fühlt sich selten wie ein Fehler an. Meist fühlt sie sich nach Fleiß an: noch ein Kapitel lesen, noch ein Feature nachschlagen, noch einmal alles im Kopf durchgehen. Die folgenden vier Muster erkennst du an dir selbst, und jedes hat ein Gegenmittel aus dieser Lektion.',
        },
        {
          kind: 'table',
          headers: ['Typischer Fehler', 'Woran du ihn erkennst', 'Gegenmittel'],
          rows: [
            [
              'Lernen bis zur letzten Minute',
              'Eine Stunde vor dem Termin hast du noch Doku oder Release-Notes offen und wirst dabei unruhiger',
              'Ab 60 Minuten vorher nur noch den Stichwortzettel. Was du jetzt nicht weißt, ordnest du im Gespräch ehrlich ein.',
            ],
            [
              'Nur im Kopf üben',
              'Deine Vorstellung klingt in Gedanken flüssig, aber du hast sie noch nie laut gesprochen',
              'Die erste Minute und drei Storys laut sprechen, am besten mit Aufnahme.',
            ],
            [
              'Nur die Zusage ausmalen',
              'Du denkst an das Ergebnis, aber nicht an die unangenehmste Frage',
              'Den Ablauf durchspielen, die schwierigen Momente eingeschlossen, und Wenn-Dann-Pläne aufschreiben.',
            ],
            [
              'Aus einer Absage ein Urteil machen',
              'Du sagst nach der Absage Sätze mit „immer" oder „nie" über dich und fragst nicht nach dem Grund',
              'Zehn Minuten Debrief, einmal nachfragen, genau ein Learning mitnehmen.',
            ],
          ],
        },
        {
          kind: 'example',
          title: 'Selbstgespräch nach einer Absage',
          good: '„Das Gespräch war solide: Vorstellung und Projekt-Story saßen, bei der Integrationsfrage war ich zu vage. Laut Vermittler hat sich der Kunde für jemanden mit Branchenerfahrung entschieden – das lag nicht in meiner Hand. Für das nächste Mal bereite ich die Integrations-Story mit Zahlen vor. Donnerstag ist das nächste Gespräch."',
          bad: '„Ich wusste es. Die Integrationsfrage hat alles ruiniert, für solche Rollen bin ich einfach nicht gut genug. Beim nächsten Kunden läuft das wahrscheinlich genauso."',
          note: 'Das schwache Selbstgespräch macht aus der Absage ein Urteil über die Person und sagt gleich das nächste Scheitern voraus. Das bessere trennt, was in deiner Hand lag (die vage Integrationsantwort), von dem, was nicht in deiner Hand lag (die Branchenerfahrung des anderen Kandidaten). Es zieht genau ein Learning und schaut auf den nächsten Termin.',
        },
        {
          kind: 'example',
          title:
            'Eine Stunde vor dem Gespräch: In den Release-Notes steht ein Feature, das du nicht kennst',
          good: '„Das kenne ich noch nicht. Ich notiere es mir als Rückfrage: Setzen Sie das schon ein? Jetzt Stichwortzettel, drei Runden Atmung, ersten Satz laut sprechen."',
          bad: '„Das hätte ich wissen müssen. Schnell nachlesen, wie das funktioniert, dazu noch die beiden anderen Neuerungen – dann bin ich sicher."',
          note: 'In der letzten Stunde erzeugt neues Wissen Unruhe, keine Kompetenz, und halb Angelesenes ist riskanter als eine ehrlich benannte Lücke. Die bessere Reaktion verwandelt die Lücke in eine Rückfrage an den Kunden und bleibt bei der Routine: Zustand herstellen, nicht Wissen aufholen.',
        },
        {
          kind: 'example',
          title: 'Zehn Minuten nach dem Gespräch: deine Notiz im Debrief',
          good: '„Gut: Vorstellung nach SEAT, Portal-Story mit Zahl im Ergebnis, zwei Rückfragen gestellt. Fürs nächste Mal: Bei der SAP-Frage habe ich über zwei Minuten geredet – neuer Plan: Wenn ich eine Minute rede, setze ich einen Punkt. Offen: Referenz nennen, Danke-Mail an den Vermittler."',
          bad: '„Lief ganz okay, glaube ich. Mal sehen, was kommt."',
          note: 'Die schwache Notiz bewertet nur das Gefühl und hält nichts fest, was du nächstes Mal anders machst. Der Debrief trennt, was gut lief, von einer einzigen Sache fürs nächste Mal, macht daraus gleich einen Wenn-Dann-Plan und sammelt die offenen Punkte. Morgen wäre die Hälfte davon vergessen.',
        },
        {
          kind: 'phrases',
          title: 'Sätze zum Mitnehmen',
          items: [
            {
              situation: 'Dein Wenn-Dann-Plan für den leeren Kopf',
              phrase: 'Wenn mein Kopf leer ist, dann atme ich aus und spiegele die Frage zurück.',
            },
            {
              situation: 'Dein Wenn-Dann-Plan gegen zu lange Antworten',
              phrase:
                'Wenn ich merke, dass ich zu lange rede, dann setze ich einen Punkt und gebe den Ball zurück.',
            },
            {
              situation: 'Du legst vor dem Gespräch dein Prozessziel fest',
              phrase:
                'Ich erzähle zwei Storys sauber nach STAR und halte nach jeder Antwort die Pause aus.',
            },
            {
              situation: 'Zwei Minuten vor dem Start, zu dir selbst',
              phrase: 'Was will ich über dieses Projekt erfahren?',
            },
            {
              situation: 'Am Ende des Gesprächs',
              phrase: 'Wie geht es bei Ihnen jetzt weiter, und bis wann höre ich von Ihnen?',
            },
            {
              situation: 'Nach einer Absage, an den Vermittler',
              phrase:
                'Danke für die Rückmeldung. Was war für den Kunden der ausschlaggebende Punkt?',
            },
            {
              situation: 'Nach einer Absage, zu dir selbst',
              phrase:
                'Dieses Profil, dieses Projekt, dieser Zeitpunkt. Welches eine Learning nehme ich mit?',
            },
          ],
        },
        {
          kind: 'keypoints',
          title: 'Das Wichtigste in Kürze',
          points: [
            'Mindset ist das Ergebnis einer Routine, keine Tagesform.',
            'Mentale Probe: den Ablauf durchspielen – inklusive der schwierigen Momente –, nicht nur vom Erfolg träumen. Und laut üben.',
            'Wenn-Dann-Pläne nehmen dir Entscheidungen unter Stress ab: drei bis fünf, schriftlich.',
            'Die letzte Stunde: nichts Neues lernen. Die letzten zehn Minuten: bewegen, atmen, ersten Satz laut sprechen.',
            'Miss dich an Prozesszielen – das Ergebnis liegt nur zum Teil in deiner Hand.',
            'Eine Absage ist eine Information über die Passung, kein Urteil über dich: Debrief, ein Learning, weiter.',
          ],
        },
      ],
      exercises: [
        {
          kind: 'quiz',
          id: 'mindset-routine-q1',
          question: 'Wie sieht eine wirksame mentale Probe am Vortag aus?',
          options: [
            {
              text: 'Den Ablauf konkret durchspielen – Begrüßung, Vorstellung, Storys, Rückfragen – und ausdrücklich auch schwierige Momente samt ruhiger Reaktion.',
              correct: true,
              explanation:
                'Richtig. Die Vorstellung des Wegs bereitet vor, die Vorstellung des Ergebnisses nicht. Und was der Kopf schon einmal durchlebt hat, überrascht ihn im Ernstfall weniger.',
            },
            {
              text: 'Sich möglichst lebhaft vorstellen, wie der Kunde am Ende begeistert zusagt.',
              correct: false,
              explanation:
                'Das fühlt sich gut an, bereitet aber auf keine einzige Frage vor. Reine Ergebnis-Fantasien bringen deutlich weniger als das Durchspielen der einzelnen Schritte.',
            },
            {
              text: 'Alle denkbaren Antworten wortwörtlich auswendig lernen und im Kopf abspulen.',
              correct: false,
              explanation:
                'Auswendig Gelerntes klingt wie abgelesen und bricht zusammen, sobald eine Frage anders gestellt wird. Geprobt werden Struktur und Kernaussagen – formuliert wird frei.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'mindset-routine-q2',
          question: 'Was macht einen Wenn-Dann-Plan aus – und warum hilft er im Gespräch?',
          options: [
            {
              text: 'Er verknüpft einen konkreten Auslöser mit einer festen Reaktion („Wenn mein Kopf leer ist, dann spiegele ich die Frage zurück") – die Entscheidung ist schon gefallen, bevor der Stress kommt.',
              correct: true,
              explanation:
                'Genau. Unter Druck entscheidet man schlecht. Der Wenn-Dann-Plan ruft die vorbereitete Reaktion ab, ohne dass du im kritischen Moment nachdenken musst.',
            },
            {
              text: 'Er ist ein allgemeiner Vorsatz wie „Ich will souverän bleiben" – je allgemeiner, desto flexibler einsetzbar.',
              correct: false,
              explanation:
                'Allgemeine Vorsätze sind genau das, was unter Stress nicht greift. Die Wirkung kommt aus der Konkretheit: bestimmter Auslöser, bestimmte Handlung.',
            },
            {
              text: 'Er legt fest, was der Kunde tun muss, damit du das Projekt annimmst.',
              correct: false,
              explanation:
                'Das wären Verhandlungskriterien. Ein Wenn-Dann-Plan steuert dein eigenes Verhalten in einer vorhersehbar kritischen Situation.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'mindset-routine-q3',
          question: 'Was gehört in die letzte Stunde vor dem Gespräch?',
          options: [
            {
              text: 'Nichts Neues mehr lernen: Stichwortzettel überfliegen, kurz bewegen, 4-6-Atmung, den ersten Satz einmal laut sprechen.',
              correct: true,
              explanation:
                'Richtig. Die letzte Stunde dient dem Zustand, nicht dem Wissen. Was bis jetzt nicht sitzt, lernst du in sechzig Minuten nicht mehr – aber du kannst dich damit zuverlässig verunsichern.',
            },
            {
              text: 'Noch schnell zwei Fachthemen nachlesen, bei denen du unsicher bist.',
              correct: false,
              explanation:
                'Halb angelesenes Wissen ist gefährlicher als eine ehrlich benannte Lücke – und die Hektik nimmst du mit ins Gespräch.',
            },
            {
              text: 'Dich mit E-Mails und anderen Projekten ablenken, um nicht an das Gespräch zu denken.',
              correct: false,
              explanation:
                'Du startest dann mit dem Kopf woanders und brauchst die ersten Minuten, um anzukommen – genau die Minuten, in denen der erste Eindruck entsteht.',
            },
          ],
        },
        {
          kind: 'quiz',
          id: 'mindset-routine-q4',
          question: 'Warum solltest du dich an Prozesszielen statt an Ergebniszielen messen?',
          options: [
            {
              text: 'Weil du nur den Prozess kontrollierst – Vorbereitung, Antworten, Fragen. Budget, interne Kandidaten oder Mitbewerber entscheiden mit über das Ergebnis.',
              correct: true,
              explanation:
                'Genau. Ein starkes Gespräch kann mit einer Absage enden. Wer sich nur am Ergebnis misst, zieht falsche Schlüsse über die eigene Leistung und setzt sich unnötig unter Druck.',
            },
            {
              text: 'Weil das Ergebnis egal ist – Hauptsache, man hat sich gut gefühlt.',
              correct: false,
              explanation:
                'Das Ergebnis ist nicht egal, es ist nur nicht vollständig steuerbar. Prozessziele sind der Hebel, mit dem du die Wahrscheinlichkeit eines guten Ergebnisses erhöhst.',
            },
            {
              text: 'Weil Prozessziele leichter zu erreichen sind und man sich so nie eingestehen muss, schlecht gewesen zu sein.',
              correct: false,
              explanation:
                'Im Gegenteil: Prozessziele sind ehrlicher. „Habe ich nach jeder Antwort die Pause ausgehalten?" lässt sich nicht schönreden – und zeigt dir genau, woran du arbeiten kannst.',
            },
          ],
        },
        {
          kind: 'scenario',
          id: 'mindset-routine-s1',
          situation:
            'Zwei Tage nach einem Gespräch, das sich gut angefühlt hat, schreibt der Vermittler: „Der Kunde hat sich leider für einen anderen Kandidaten entschieden." Kein Grund, keine Details. Übermorgen hast du das nächste Qualifizierungsgespräch. Wie reagierst du?',
          choices: [
            {
              text: 'Du bedankst dich kurz und fragst nach dem ausschlaggebenden Punkt. Dann holst du dein Debrief hervor, nimmst ein konkretes Learning mit und bereitest das nächste Gespräch vor.',
              quality: 'best',
              feedback:
                'Sehr gut. Du behandelst die Absage als Information: nachfragen, ein Learning ziehen, weitermachen. Die professionelle Reaktion hält außerdem die Tür beim Vermittler und beim Kunden offen.',
            },
            {
              text: 'Du hakst es sofort ab – „passt halt nicht" – und beschäftigst dich nicht weiter damit, um deine Stimmung für übermorgen zu schützen.',
              quality: 'ok',
              feedback:
                'Nicht ins Grübeln zu rutschen ist richtig. Aber du verschenkst die Rückmeldung, die du mit einer einzigen Frage bekommen hättest – und gehst ins nächste Gespräch, ohne zu wissen, ob es etwas zu verbessern gibt.',
            },
            {
              text: 'Du gehst das ganze Gespräch immer wieder durch, findest zehn Dinge, die du falsch gemacht haben könntest, und überlegst, ob du für solche Rollen überhaupt geeignet bist.',
              quality: 'bad',
              feedback:
                'Aus einer Absage ohne Begründung ein Urteil über dich abzuleiten ist reine Spekulation – der Grund kann ebenso gut Budget oder ein interner Kandidat gewesen sein. Du schwächst dich für das Gespräch übermorgen, ohne irgendetwas zu lernen.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'mindset-routine-f1',
          task: 'Baue deine persönliche Gesprächsroutine. Erstens: drei Wenn-Dann-Pläne für deine kritischsten Momente. Zweitens: dein Ablauf für die letzten zehn Minuten vor dem Gespräch. Drittens: zwei Prozessziele, an denen du dich nach dem Gespräch misst.',
          placeholder:
            'Meine Wenn-Dann-Pläne:\n1. Wenn …, dann …\n2. Wenn …, dann …\n3. Wenn …, dann …\n\nMeine letzten zehn Minuten: …\n\nMeine Prozessziele:\n1. …\n2. …',
          sampleSolution:
            'Meine Wenn-Dann-Pläne:\n1. Wenn ich eine Technikfrage nicht beantworten kann, dann sage ich: „Da ordne ich ehrlich ein …" und nenne meine verwandte Erfahrung.\n2. Wenn ich merke, dass ich länger als eine Minute am Stück rede, dann setze ich einen Punkt und frage: „Soll ich da tiefer gehen?"\n3. Wenn mich eine Frage provoziert, dann atme ich aus, werde langsamer und beginne mit: „Ich verstehe, dass Sie da genau hinschauen."\n\nMeine letzten zehn Minuten: Fenster auf und einmal durch die Wohnung gehen, vier Runden 4-6-Atmung, Belegliste lesen, laut sagen „Ich bin aufgeregt, weil es mir wichtig ist", den ersten Satz meiner Vorstellung einmal laut sprechen, Handy in den Flugmodus, Wasser hinstellen.\n\nMeine Prozessziele:\n1. Ich erzähle mindestens zwei Projekt-Storys vollständig nach STAR – mit Zahl im Ergebnis.\n2. Ich stelle zwei vorbereitete Rückfragen und frage am Ende nach dem nächsten Schritt.',
          checklist: [
            'Jeder Wenn-Dann-Plan hat einen konkreten Auslöser und eine konkrete Handlung oder Formulierung.',
            'Die Pläne decken meine tatsächlichen Schwachstellen ab, nicht beliebige.',
            'Meine Zehn-Minuten-Routine enthält etwas für den Körper (Bewegung, Atmung) und etwas für den Start (erster Satz).',
            'In der Routine steht nichts, was neues Wissen erfordert.',
            'Meine Prozessziele liegen vollständig in meiner Hand und lassen sich nach dem Gespräch mit Ja oder Nein beantworten.',
          ],
        },
        {
          kind: 'scenario',
          id: 'mindset-routine-s2',
          situation:
            'Morgen um 10 Uhr stellst du im Lenkungsausschuss die Go-live-Empfehlung vor. Es ist 17 Uhr am Vortag, die Folien sind fertig. Du rechnest mit einer unangenehmen Nachfrage des kaufmännischen Leiters zu den Mehrkosten der letzten zwei Sprints. Wie nutzt du den restlichen Tag?',
          choices: [
            {
              text: 'Du sprichst Einstieg und Kernaussage einmal laut, spielst die Mehrkosten-Frage samt ruhiger Antwort durch, schreibst zwei Wenn-Dann-Pläne auf und machst dann Feierabend.',
              quality: 'best',
              feedback:
                'Das ist die Routine aus der Lektion, übertragen auf den Projektalltag: laut üben statt still durchdenken, den schwierigen Moment vorab durchspielen, Entscheidungen für den Ernstfall schriftlich treffen – und ausgeschlafen ankommen.',
            },
            {
              text: 'Du gehst die Folien im Kopf noch zweimal durch, malst dir aus, wie der Ausschuss am Ende zustimmt und der Go-live beschlossen wird, und gehst danach früh schlafen.',
              quality: 'ok',
              feedback:
                'Der Schlaf ist richtig. Aber still im Kopf klingt jeder Vortrag flüssig, und das Bild vom zustimmenden Ausschuss bereitet dich auf keine einzige Frage vor. Die Mehrkosten-Frage trifft dich morgen unvorbereitet.',
            },
            {
              text: 'Du baust bis kurz vor Mitternacht fünf zusätzliche Backup-Folien mit Detailzahlen, damit du morgen auf jede denkbare Nachfrage aus der Runde eine fertige Folie hast.',
              quality: 'bad',
              feedback:
                'Eine Backup-Folie zu den Mehrkosten wäre sinnvoll, denn diese Frage erwartest du. Fünf Folien für alle denkbaren Fragen folgen der Illusion, lückenlos sein zu können. Du kommst müde an, und die eine Frage, die sicher kommt, hast du nie laut beantwortet.',
            },
          ],
        },
        {
          kind: 'freetext',
          id: 'mindset-routine-f2',
          task: 'Transfer auf deinen Alltag: Die Routine wirkt nicht nur vor Interviews. Mach den Zehn-Minuten-Debrief für einen wichtigen Termin der letzten Wochen (Workshop, Demo, Lenkungsausschuss, schwieriger Jour fixe): drei Dinge, die gut liefen, eine Sache fürs nächste Mal, offene Punkte. Trenne, was in deiner Hand lag und was nicht. Leite daraus einen Wenn-Dann-Plan und ein Prozessziel für den nächsten Termin dieser Art ab.',
          placeholder:
            'Der Termin: …\n\nGut lief:\n1. …\n2. …\n3. …\nFürs nächste Mal: …\nOffene Punkte: …\nNicht in meiner Hand: …\n\nMein Wenn-Dann-Plan: Wenn …, dann …\nMein Prozessziel: …',
          sampleSolution:
            'Für deinen eigenen Termin gibt es keine einzig richtige Lösung. So kann ein vollständiger Debrief aussehen:\n\nDer Termin: Anforderungs-Workshop am Dienstag mit sechs Key-Usern aus der Disposition.\n\nGut lief:\n1. Der Einstieg mit dem heutigen Ablauf am Whiteboard – alle waren sofort im Thema.\n2. Ich habe jede Anforderung in einem Satz zusammengefasst und bestätigen lassen.\n3. Am Ende standen elf priorisierte Anforderungen im Backlog.\nFürs nächste Mal: Die Diskussion über das Etikettenformat lief zwanzig Minuten, ich habe sie zu spät geparkt.\nOffene Punkte: Wer gibt Stammdatenänderungen frei? Die Teamleitung antwortet bis Freitag.\nNicht in meiner Hand: Zwei Key-User haben am Morgen abgesagt.\n\nMein Wenn-Dann-Plan: Wenn eine Diskussion länger als fünf Minuten um ein Detail kreist, dann schreibe ich es in den Themenspeicher und frage: „Können wir das dort parken?"\nMein Prozessziel: Ich halte die Zeiten der Agenda ein, und am Ende hat jeder offene Punkt einen Namen und ein Datum.',
          checklist: [
            'Ich habe einen echten Termin gewählt und drei konkrete Dinge notiert, die gut liefen.',
            'Ich habe genau eine Sache fürs nächste Mal benannt, nicht zehn.',
            'Ich habe getrennt, was in meiner Hand lag und was nicht.',
            'Mein Wenn-Dann-Plan hat einen konkreten Auslöser und eine konkrete Handlung oder Formulierung.',
            'Mein Prozessziel lässt sich nach dem nächsten Termin mit Ja oder Nein beantworten.',
          ],
        },
      ],
    },
  ],
}
