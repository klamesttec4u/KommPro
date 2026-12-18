import type { GlossaryEntry } from '@/types/content'

/** All key terms and methods taught in the modules, linked to their lesson. */
export const glossaryEntries: GlossaryEntry[] = [
  // --- Communication fundamentals ---
  {
    term: 'Sender-Empfänger-Modell',
    definition:
      'Grundmodell der Kommunikation: Eine Botschaft wird vom Sender codiert und vom Empfänger decodiert – Missverständnisse entstehen, weil beide Seiten unterschiedlich ver- und entschlüsseln.',
    lessonId: 'basics-communication-model',
  },
  {
    term: 'Vier-Ohren-Modell (Schulz von Thun)',
    definition:
      'Jede Nachricht hat vier Seiten: Sachinhalt, Selbstkundgabe, Beziehung und Appell. Konflikte entstehen oft, weil der Empfänger auf einem anderen Ohr hört, als der Sender gesprochen hat.',
    lessonId: 'basics-four-sides',
  },
  {
    term: 'Eisbergmodell',
    definition:
      'Nur ein kleiner Teil der Kommunikation ist sichtbar (Sachebene) – der größere Teil (Beziehung, Gefühle, Motive) liegt unter der Oberfläche und bestimmt dennoch den Gesprächsverlauf.',
    lessonId: 'basics-iceberg-axioms',
  },
  {
    term: 'Watzlawick-Axiome',
    definition:
      'Fünf Grundregeln der Kommunikation nach Paul Watzlawick, darunter die bekannteste: Man kann nicht nicht kommunizieren – auch Schweigen und Körpersprache senden Botschaften.',
    lessonId: 'basics-iceberg-axioms',
  },
  {
    term: 'Aktives Zuhören',
    definition:
      'Zuhören mit voller Aufmerksamkeit und hörbarer Rückmeldung: nachfragen, zusammenfassen, Gefühle spiegeln – statt innerlich schon die eigene Antwort zu formulieren.',
    lessonId: 'listening-active',
  },
  {
    term: 'Paraphrasieren',
    definition:
      'Das Gehörte in eigenen Worten zusammenfassen („Habe ich richtig verstanden, dass …?") – prüft das Verständnis und zeigt dem Gegenüber, dass es wirklich gehört wurde.',
    lessonId: 'listening-active',
  },
  {
    term: 'Offene und geschlossene Fragen',
    definition:
      'Offene Fragen (W-Fragen) öffnen das Gespräch und liefern Informationen; geschlossene Fragen (Ja/Nein) verengen es und eignen sich für Entscheidungen und Bestätigungen.',
    lessonId: 'listening-questions',
  },
  {
    term: 'Trichtertechnik',
    definition:
      'Fragestrategie vom Breiten ins Konkrete: erst offene Fragen zum Überblick, dann nachbohrende Fragen, am Ende geschlossene Fragen zur Absicherung des Verstandenen.',
    lessonId: 'listening-questions',
  },
  {
    term: 'Feedbackregeln',
    definition:
      'Regeln für wirksames Feedback: konkret statt pauschal, beschreibend statt bewertend, zeitnah, auf veränderbares Verhalten bezogen – und als Angebot formuliert, nicht als Urteil.',
    lessonId: 'feedback-rules',
  },
  {
    term: 'Ich-Botschaft',
    definition:
      'Kritik aus der eigenen Perspektive formulieren („Ich habe wahrgenommen …, das wirkt auf mich …") statt Du-Vorwürfen – senkt Abwehr und hält das Gespräch sachlich.',
    lessonId: 'feedback-rules',
  },
  {
    term: 'Gewaltfreie Kommunikation (GFK)',
    definition:
      'Vier-Schritte-Modell nach Rosenberg: Beobachtung, Gefühl, Bedürfnis, Bitte. Trennt Wahrnehmung von Bewertung und macht Konfliktgespräche führbar.',
    lessonId: 'feedback-nvc',
  },
  {
    term: 'Agenda',
    definition:
      'Vorab verschickter Fahrplan eines Meetings mit Themen, Zielen und Zeitbudgets – die wichtigste Stellschraube gegen ausufernde, ergebnislose Besprechungen.',
    lessonId: 'meetings-prep',
  },
  {
    term: 'Moderation',
    definition:
      'Die Rolle, die ein Meeting durch den Prozess führt: Beiträge einsammeln, Vielredner bremsen, Stille aktivieren, Entscheidungen herbeiführen – neutral in der Sache.',
    lessonId: 'meetings-facilitation',
  },
  {
    term: 'Ergebnisprotokoll',
    definition:
      'Knappes Protokoll, das nur Beschlüsse, offene Punkte und Action Items festhält (wer macht was bis wann) – statt wie ein Verlaufsprotokoll das ganze Gespräch nachzuerzählen.',
    lessonId: 'meetings-results',
  },
  {
    term: 'Eskalationsstufen nach Glasl',
    definition:
      'Neun-Stufen-Modell, wie Konflikte sich verschärfen – von Verhärtung über Gesichtsverlust bis „gemeinsam in den Abgrund". Je tiefer die Stufe, desto eher braucht es externe Hilfe.',
    lessonId: 'conflict-escalation',
  },
  {
    term: 'Deeskalation',
    definition:
      'Techniken, um aufgeladene Situationen zu beruhigen: Tempo rausnehmen, zuhören, Gemeinsamkeiten betonen, Sach- von Beziehungsebene trennen – statt zurückzuschlagen.',
    lessonId: 'conflict-deescalation',
  },
  {
    term: 'Harvard-Konzept',
    definition:
      'Verhandlungsmethode mit vier Prinzipien: Menschen und Probleme trennen, Interessen statt Positionen verhandeln, Optionen entwickeln, objektive Kriterien nutzen.',
    lessonId: 'negotiation-harvard',
  },
  {
    term: 'BATNA',
    definition:
      'Best Alternative To a Negotiated Agreement: die beste Alternative, falls die Verhandlung scheitert. Wer seine BATNA kennt und verbessert, verhandelt aus Stärke.',
    lessonId: 'negotiation-batna',
  },
  {
    term: 'ZOPA',
    definition:
      'Zone Of Possible Agreement: der Bereich, in dem sich die Vorstellungen beider Seiten überlappen – nur dort ist eine Einigung möglich.',
    lessonId: 'negotiation-batna',
  },
  {
    term: 'Anker-Effekt',
    definition:
      'Die zuerst genannte Zahl setzt den Bezugsrahmen der gesamten Verhandlung – wer den ersten (gut begründeten) Anker setzt, zieht das Ergebnis in seine Richtung.',
    lessonId: 'negotiation-batna',
  },
  {
    term: 'Einwand vs. Vorwand',
    definition:
      'Ein Einwand ist ein echtes Bedenken, das sich ausräumen lässt; ein Vorwand verdeckt den wahren Grund. Die Unterscheidung gelingt über Rückfragen („Angenommen, das wäre gelöst …?").',
    lessonId: 'negotiation-objections',
  },
  {
    term: 'Merkmal-Vorteil-Nutzen (Nutzenargumentation)',
    definition:
      'Argumentationskette des Verkaufens: vom Merkmal („Low-Code-Plattform") über den Vorteil („schnellere Entwicklung") zum konkreten Nutzen für genau dieses Gegenüber („Ihr Portal in 8 Wochen live").',
    lessonId: 'negotiation-objections',
  },
  {
    term: 'Budgetzyklus',
    definition:
      'Der jährliche Planungsrhythmus, in dem Personalbudgets verteilt werden. Gehaltsgespräche gehören zwei bis drei Monate davor – danach ist der Spielraum oft schon vergeben.',
    lessonId: 'salary-timing-request',
  },
  {
    term: 'Marktwert',
    definition:
      'Das übliche Gehalt für eine vergleichbare Rolle (Erfahrung, Region, Branche, Unternehmensgröße), ermittelt aus mehreren Quellen – das objektive Kriterium jeder Gehaltsverhandlung.',
    lessonId: 'salary-preparation',
  },
  {
    term: 'Entgelttransparenzgesetz',
    definition:
      'Deutsches Gesetz, das Beschäftigten in Betrieben mit mehr als 200 Mitarbeitenden einen Auskunftsanspruch über die Bezahlung vergleichbarer Tätigkeiten des anderen Geschlechts gibt; die EU-Entgelttransparenzrichtlinie erweitert diese Rechte.',
    lessonId: 'salary-preparation',
  },
  {
    term: 'Leistungsbilanz',
    definition:
      'Drei bis fünf überprüfbare Beiträge seit der letzten Gehaltsanpassung, möglichst mit Zahlen und im STAR-Muster, gegliedert nach SEAT (Richard McMunn) – die Begründung, mit der die Führungskraft die Erhöhung intern vertreten kann.',
    lessonId: 'salary-preparation',
  },
  {
    term: 'Forderung, Ziel, Untergrenze',
    definition:
      'Die drei Zahlen, die vor jeder Gehaltsverhandlung schriftlich feststehen sollten: der begründete Anker, das angestrebte Ergebnis und der Wert, ab dem über Alternativen gesprochen wird – jeweils als Bruttojahresgehalt.',
    lessonId: 'salary-preparation',
  },
  {
    term: 'Alternativpaket',
    definition:
      'Vorbereitete Bausteine jenseits des Grundgehalts – Einmalzahlung, Weiterbildung, Altersvorsorge, Urlaubstage, Überprüfungstermin –, die ins Spiel kommen, wenn das Grundgehalt gedeckelt ist.',
    lessonId: 'salary-preparation',
  },
  {
    term: 'Marktwert vs. Selbstwert',
    definition:
      'Die Trennung, die eine Gehaltsverhandlung sachlich macht: Verhandelt wird der Preis für eine Rolle am Markt, nicht der Wert eines Menschen. Wer beides vermischt, schämt sich für die eigene Forderung und nimmt jeden Einwand persönlich.',
    lessonId: 'salary-mindset',
  },
  {
    term: 'Bittsteller – Verhandlungspartner – Ankläger',
    definition:
      'Drei Haltungen im Gehaltsgespräch: Der Bittsteller macht sich klein und entschuldigt sich, der Ankläger verlangt Ausgleich für erlittene Mühen. Der Verhandlungspartner in der Mitte bringt Belege und eine Zahl und behandelt Einwände als Anfang des Gesprächs.',
    lessonId: 'salary-mindset',
  },
  {
    term: 'Kolleginnen-Test',
    definition:
      'Prüffrage, wenn sich die eigene Forderung unverschämt anfühlt: Wäre die Zahl für eine Kollegin mit derselben Rolle, denselben Ergebnissen und denselben Marktdaten angemessen? Wenn ja, ist sie es auch für dich.',
    lessonId: 'salary-mindset',
  },
  {
    term: 'Gegen sich selbst verhandeln',
    definition:
      'Ein Zugeständnis machen, ohne dass die Gegenseite etwas gefordert hat – typischerweise, weil man die Pause nach der eigenen Forderung nicht aushält.',
    lessonId: 'salary-conversation',
  },
  {
    term: 'Follow-up-Mail',
    definition:
      'Kurze schriftliche Zusammenfassung nach einem Gespräch: Vereinbarungen in Stichpunkten, Zuständigkeiten, Fristen und die Bitte um Bestätigung – ohne neue Forderungen.',
    lessonId: 'salary-follow-up',
  },
  {
    term: 'Betreffzeile',
    definition:
      'Die wichtigste Zeile jeder E-Mail: Sie entscheidet über Öffnen und Priorität. Gut ist, was Inhalt und erwartete Aktion vorab erkennen lässt.',
    lessonId: 'written-emails',
  },
  {
    term: 'Maximal- und Minimalziel',
    definition:
      'Doppeltes Ziel für ein schwieriges Gespräch, vorab festgelegt: was ideal wäre und was das Minimum ist, mit dem du das Gespräch beenden kannst.',
    lessonId: 'feedback-difficult',
  },
  {
    term: 'Vertagen',
    definition:
      'Ein festgefahrenes oder hitziges Gespräch bewusst unterbrechen und mit einem konkreten neuen Termin fortsetzen – kein Scheitern, sondern Gesprächsführung.',
    lessonId: 'feedback-difficult',
  },
  {
    term: 'Negativ-Verzerrung',
    definition:
      'Neutrale geschriebene Texte werden tendenziell negativer gelesen als gemeint, weil Tonfall und Mimik fehlen – Freundlichkeit muss deshalb in die Wortwahl.',
    lessonId: 'written-tone',
  },
  {
    term: 'Positiv formulieren',
    definition:
      'Schreiben, was geht und bis wann, statt was nicht geht („Das Dokument liegt Ihnen am Montag vor") – ohne Fakten zu verschweigen oder etwas zuzusagen, das du nicht halten kannst.',
    lessonId: 'written-tone',
  },
  {
    term: 'Asynchrone Kommunikation',
    definition:
      'Senden und Antworten sind zeitlich entkoppelt: Jeder schreibt und antwortet, wann es passt. Die Nachricht muss deshalb ohne Rückfrage verständlich sein, und niemand schuldet eine Antwort in Minuten.',
    lessonId: 'written-chat',
  },
  {
    term: 'Thread',
    definition:
      'Antwortstrang unter einer Chat-Nachricht, in dem die Diskussion zu genau diesem Thema bleibt – statt neuer Nachrichten, die den Kanal zerfasern.',
    lessonId: 'written-chat',
  },
  {
    term: 'Konfliktgespräch',
    definition:
      'Klärendes Gespräch mit festem Ablauf: vorbereiten, Rahmen schaffen, eigene Sicht als Ich-Botschaft schildern, Sicht des anderen erfragen, Lösung entwickeln, konkret vereinbaren.',
    lessonId: 'conflict-talk',
  },
  {
    term: 'Du-Botschaft',
    definition:
      'Vorwurf mit einem Urteil über die Person („Du lieferst ständig zu spät zu!") – löst Gegenangriff oder Rechtfertigung aus. Gegenstück zur Ich-Botschaft aus Beobachtung, Wirkung und Wunsch.',
    lessonId: 'conflict-talk',
  },
  {
    term: 'Dreischritt bei Einwänden',
    definition:
      'Grundmuster für Einwände im Gehaltsgespräch: den Einwand anerkennen, nachfragen, was dahintersteckt, und erst dann eine Lösung anbieten. Wer eine Lösung anbietet, bevor er nachgefragt hat, löst oft das falsche Problem.',
    lessonId: 'salary-objections',
  },
  {
    term: 'Präzedenzfall',
    definition:
      'Die Sorge der Führungskraft, dass eine Erhöhung für dich Forderungen im übrigen Team auslöst – oft der Hintergrund von „Andere bekommen auch nicht mehr". Du nimmst sie, indem du bei deiner veränderten Rolle bleibst, statt über Kollegen zu sprechen.',
    lessonId: 'salary-objections',
  },

  // --- Presentation ---
  {
    term: 'Zielgruppenanalyse',
    definition:
      'Vor jeder Präsentation klären: Wer sitzt da, was weiß das Publikum schon, was will es erreichen, was soll es danach tun? Der Inhalt richtet sich nach den Zuhörern, nicht nach dem Redner.',
    lessonId: 'structure-audience',
  },
  {
    term: 'Pyramidenprinzip',
    definition:
      'Struktur-Methode nach Barbara Minto: die Kernbotschaft zuerst, darunter die stützenden Argumente, darunter die Details – statt chronologisch auf das Fazit hinzuarbeiten.',
    lessonId: 'structure-pyramid',
  },
  {
    term: 'Dramaturgie',
    definition:
      'Der bewusste Spannungsaufbau eines Vortrags: starker Einstieg (Hook), klar gegliederter Hauptteil, einprägsamer Schluss mit Handlungsaufforderung.',
    lessonId: 'structure-dramaturgy',
  },
  {
    term: 'Heldenreise',
    definition:
      'Erzählmuster für Business-Geschichten: Ein Held (oft der Kunde) steht vor einem Problem, findet einen Helfer bzw. Weg und erreicht ein verwandeltes Ergebnis.',
    lessonId: 'story-patterns',
  },
  {
    term: 'Elevator Pitch',
    definition:
      'Kurzvorstellung einer Idee oder Person in der Dauer einer Aufzugsfahrt (30–120 Sekunden): Wer bist du, welches Problem löst du, was ist der Beweis, was soll passieren? Für die Selbstvorstellung im Gespräch: der 2-Minuten-Pitch aus Rolle, Relevanz und Beweis.',
    lessonId: 'quali-pitch',
  },
  {
    term: 'Daten-Storytelling',
    definition:
      'Zahlen in erlebbare Vergleiche und Geschichten übersetzen („ein halber Tag pro Woche" statt „10,4 % Effizienzgewinn") – denn gemerkt wird das Bild, nicht die Kommazahl.',
    lessonId: 'story-data',
  },
  {
    term: 'Trikolon (Dreierfigur)',
    definition:
      'Rhetorisches Mittel aus drei parallelen Elementen („schneller, einfacher, günstiger") – wirkt vollständig, rhythmisch und bleibt im Gedächtnis.',
    lessonId: 'rhetoric-devices',
  },
  {
    term: 'Anapher',
    definition:
      'Wiederholung desselben Satzanfangs („Wir haben das Budget. Wir haben das Team. Wir haben den Plan.") – erzeugt Rhythmus und Nachdruck.',
    lessonId: 'rhetoric-devices',
  },
  {
    term: 'Metapher',
    definition:
      'Sprachliches Bild, das Abstraktes anschaulich macht („Unser Datenbestand ist ein Rohdiamant") – Bilder bleiben hängen, wo Fachbegriffe verpuffen.',
    lessonId: 'rhetoric-devices',
  },
  {
    term: 'Antithese (Kontrast)',
    definition:
      'Gegenüberstellung zweier Pole, die die Botschaft schärft („Weniger Folien, mehr Wirkung") – eines der wirksamsten Mittel für Kernbotschaften.',
    lessonId: 'rhetoric-devices',
  },
  {
    term: 'Rhetorische Frage',
    definition:
      'Frage, die keine Antwort verlangt, sondern das Publikum innerlich antworten lässt („Können wir uns noch ein Jahr Stillstand leisten?") – aktiviert statt zu berieseln.',
    lessonId: 'rhetoric-devices',
  },
  {
    term: 'Füllwörter',
    definition:
      'Überbrückungsgeräusche wie „ähm", „halt", „quasi", „irgendwie" – entstehen aus Angst vor Stille. Wirksamster Ersatz: die bewusste Pause.',
    lessonId: 'rhetoric-fillers',
  },
  {
    term: 'Weichmacher',
    definition:
      'Wörter, die Aussagen vorsorglich abschwächen („eigentlich", „vielleicht", „nur", „ein bisschen") – sie verwässern Botschaften und signalisieren Unsicherheit.',
    lessonId: 'rhetoric-fillers',
  },
  {
    term: 'Konjunktiv-Falle',
    definition:
      'Vorschläge im Konjunktiv verstecken („Ich würde sagen …", „Man könnte eventuell …") – nimmt der Aussage die Verbindlichkeit. Lösung: „Ich schlage vor …".',
    lessonId: 'rhetoric-fillers',
  },
  {
    term: 'Rhetorische Pause',
    definition:
      'Bewusste Stille vor der Kernbotschaft (erzeugt Spannung) und danach (lässt sie wirken). Fühlt sich für den Redner lang an, wirkt auf das Publikum souverän.',
    lessonId: 'rhetoric-voice',
  },
  {
    term: 'Uptalk (Frage-Melodie)',
    definition:
      'Steigende Satzmelodie am Ende von Aussagen, die sie wie Fragen klingen lässt – das Publikum hört Unsicherheit. Gegenmittel: der hörbare Punkt, Stimme am Satzende nach unten.',
    lessonId: 'delivery-melody',
  },
  {
    term: 'Emotionale Ansteckung',
    definition:
      'Das Publikum übernimmt den hörbaren Zustand des Sprechers: Begeisterung erzeugt Interesse, Langeweile erzeugt Langeweile – die Grundlage mitreißender Vorträge.',
    lessonId: 'delivery-melody',
  },
  {
    term: 'Prinzip Wechsel (Aufmerksamkeits-Anker)',
    definition:
      'Das Gehirn blendet Gleichbleibendes aus. Deshalb alle 3–5 Minuten ein bewusster Wechsel: Format (Geschichte, Frage, Demo), Stimme (leiser, langsamer) oder Perspektive.',
    lessonId: 'delivery-liveliness',
  },
  {
    term: 'Nominalstil',
    definition:
      'Substantivlastige Schriftsprache („Die Durchführung der Implementierung erfolgte …") – das sprachliche Schlafmittel. Gesprochen wirken Verben: „Wir haben umgesetzt."',
    lessonId: 'delivery-liveliness',
  },
  {
    term: 'Blickkontakt',
    definition:
      'Das stärkste Verbindungssignal beim Präsentieren: einzelne Personen für je einen Gedanken ansehen, den Raum abdecken – statt an Folie, Boden oder Decke zu sprechen.',
    lessonId: 'body-eyes',
  },
  {
    term: 'Lampenfieber',
    definition:
      'Die körperliche Stressreaktion vor Auftritten. Lässt sich nicht abschalten, aber umdeuten (Aktivierung statt Angst) und mit Atmung, Vorbereitung und Routine steuern.',
    lessonId: 'body-nerves',
  },
  {
    term: 'Eine Botschaft pro Folie',
    definition:
      'Gestaltungsregel für Folien: Jede Folie trägt genau eine Aussage, erkennbar in der Überschrift – wer mehr unterbringen will, braucht eine zweite Folie.',
    lessonId: 'slides-less',
  },
  {
    term: 'Datenvisualisierung',
    definition:
      'Zahlen so darstellen, dass die Aussage auf einen Blick erkennbar ist: das richtige Diagramm wählen, Unwichtiges entfernen, die Kernaussage hervorheben.',
    lessonId: 'slides-data',
  },
  {
    term: 'Storytelling',
    definition:
      'Eine Botschaft über eine Geschichte vermitteln statt über eine Faktenliste: eine konkrete Person, ein Konflikt, eine Auflösung. Die Geschichte schafft Relevanz, die Zahlen sichern danach ab.',
    lessonId: 'story-why',
  },
  {
    term: 'Held, Konflikt, Auflösung',
    definition:
      'Die drei Zutaten, die aus einer Anekdote eine Geschichte machen: eine Person zum Mitfühlen, ein Moment, in dem etwas auf dem Spiel steht, und ein Ausgang, der zeigt, was sich verändert hat.',
    lessonId: 'story-why',
  },
  {
    term: 'Neutrale Grundposition',
    definition:
      'Ruheposition der Hände beim Präsentieren: locker auf Bauchnabelhöhe, leicht geöffnet oder locker aneinander. Von dort entstehen Gesten, und dorthin kehren sie zurück.',
    lessonId: 'body-posture',
  },
  {
    term: 'Übersprungshandlung',
    definition:
      'Unbewusste Bewegung, in die sich Anspannung entlädt – Stift klicken, Karten mischen, an Ringen drehen. Sie zieht Aufmerksamkeit vom Inhalt ab; das Gegenmittel sind leere Hände.',
    lessonId: 'body-posture',
  },
  {
    term: '7-38-55-Regel',
    definition:
      'Verbreitete Fehldeutung zweier Experimente von Albert Mehrabian (1967): Die Zahlen gelten nur für widersprüchliche Gefühlsbotschaften aus einzelnen Wörtern, nicht für Vorträge oder Fachgespräche.',
    lessonId: 'body-posture',
  },
  {
    term: 'Zugeben, zusichern, liefern',
    definition:
      'Formel für Fragen, deren Antwort du nicht kennst: die Lücke offen zugeben, eine Antwort bis zu einem festen Termin zusichern und sie dann wirklich liefern. Ein ertappter Bluff kostet mehr Glaubwürdigkeit als jede ehrliche Wissenslücke.',
    lessonId: 'slides-questions',
  },
  {
    term: 'Backup-Folie',
    definition:
      'Vorbereitete Folie nach dem letzten Slide oder im Anhang, die du nur zeigst, wenn eine erwartbare Detailfrage kommt. Sie hält den Hauptteil schlank und macht die Fragerunde zu einem starken Moment.',
    lessonId: 'slides-questions',
  },

  // --- IT consulting ---
  {
    term: 'Qualifizierungsgespräch',
    definition:
      'Das Interview, in dem ein Kunde oder Vermittler prüft, ob ein externer Consultant fachlich und menschlich zum Projekt passt – meist mit Projektleitung, Fachbereich oder Architekt.',
    lessonId: 'quali-basics',
  },
  {
    term: 'STAR-Methode',
    definition:
      'Erzählstruktur für Projektgeschichten: Situation, Task (Aufgabe), Action (dein Handeln), Result (messbares Ergebnis) – macht Erfahrung konkret und glaubwürdig.',
    lessonId: 'quali-pitch',
  },
  {
    term: 'SEAT-Methode',
    definition:
      'Gerüst für „Erzählen Sie etwas über sich" nach Interview-Coach Richard McMunn: Skills, Experience, Achievements, Type of Person – endet mit dem Nutzen für den Kunden und dient in der Vorbereitung als Vollständigkeits-Check.',
    lessonId: 'quali-projects',
  },
  {
    term: 'Verdeckte Frage',
    definition:
      'Die eigentliche Prüffrage hinter einer Interviewfrage: „Wo sehen Sie sich in fünf Jahren?" heißt wirklich „Wie hoch ist das Risiko, dass Sie abspringen?". Wer sie erkennt, antwortet richtig.',
    lessonId: 'quali-classic-questions',
  },
  {
    term: 'Referenzgespräch',
    definition:
      'Telefonisches oder Remote-Interview (oft 45 Minuten), in dem Projektleitung und Fachexperte Profil, Arbeitsweise und Passung eines Kandidaten durchgehen.',
    lessonId: 'quali-reference-call',
  },
  {
    term: 'Halo-Effekt',
    definition:
      'Ein einzelnes auffälliges Merkmal (z.B. Zuspätkommen) überstrahlt die Gesamtwahrnehmung – der erste Eindruck färbt alles Folgende ein, positiv wie negativ.',
    lessonId: 'mistakes-behavior',
  },
  {
    term: 'Buzzword',
    definition:
      'Modewort ohne konkreten Inhalt („synergetisch", „disruptiv", „End-to-End"). Beim falschen Publikum wirkt Buzzword-Sprache ausweichend – Konkretes überzeugt.',
    lessonId: 'mistakes-language',
  },
  {
    term: 'Tabu-Fragen',
    definition:
      'Fragen, die im Vorstellungsgespräch falsch platziert sind (zu früh nach Urlaub, Homeoffice, Gehaltsdetails) – Heikles gehört in die Projektbrille verpackt oder in spätere Gespräche.',
    lessonId: 'mistakes-questions',
  },
  {
    term: 'Überzeugungsprinzipien (Cialdini)',
    definition:
      'Sechs erforschte Muster, nach denen Menschen Ja sagen: Reziprozität, Sympathie, soziale Bewährtheit, Autorität, Konsistenz, Knappheit – wirksam, deshalb nur ehrlich einsetzen.',
    lessonId: 'sales-principles',
  },
  {
    term: 'Reziprozität',
    definition:
      'Wer etwas bekommt, will etwas zurückgeben. Im Vertrieb: erst echten Mehrwert liefern (Tipp, Analyse, PoC), bevor man etwas will – das stärkste Vertrauenssignal.',
    lessonId: 'sales-principles',
  },
  {
    term: 'Social Proof (Soziale Bewährtheit)',
    definition:
      'Bei Unsicherheit orientieren sich Menschen an Ähnlichen: Eine Referenz mit vergleichbarem Kunden und konkretem Ergebnis wirkt stärker als jedes Eigenlob.',
    lessonId: 'sales-principles',
  },
  {
    term: 'Proof of Concept (PoC)',
    definition:
      'Kleiner Machbarkeitsnachweis am echten Problem des Kunden – senkt dessen Risiko, belegt Können und nutzt das Reziprozitäts-Prinzip: erst geben, dann gewinnen.',
    lessonId: 'sales-principles',
  },
  {
    term: 'Fragetreppe',
    definition:
      'Frageabfolge des Vertriebs: Situationsfrage → Problemfrage → Auswirkungsfrage → Nutzenfrage. Der Kunde benennt Problem und Nutzen selbst – das überzeugt mehr als jeder Pitch.',
    lessonId: 'sales-discovery',
  },
  {
    term: 'Auswirkungsfrage',
    definition:
      'Frage nach den Folgen eines Problems („Was kostet Sie das pro Monat?") – verwandelt ein benanntes Problem in einen spürbaren Schmerz mit Preisschild und erzeugt Dringlichkeit.',
    lessonId: 'sales-discovery',
  },
  {
    term: 'Pre-Sales',
    definition:
      'Die Phase vor dem Vertragsabschluss, in der Consultants den Vertrieb fachlich unterstützen: Bedarfsanalyse, Lösungsskizzen, Demos und Workshops beim potenziellen Kunden.',
    lessonId: 'sales-discovery',
  },
  {
    term: 'Hard-Closing',
    definition:
      'Abschlusstechnik mit Druck (künstliche Fristen, angebliche Konkurrenz). Im Beratungsumfeld tabu: Was beim Autokauf unangenehm ist, zerstört beim Berater das Vertrauen.',
    lessonId: 'sales-interview',
  },
  {
    term: 'Prozessfrage (Abschluss)',
    definition:
      'Die seriöse Abschlussfrage am Gesprächsende: „Wie geht es weiter – was ist der nächste Schritt, bis wann entscheiden Sie?" Zeigt Verbindlichkeit und gibt Planbarkeit.',
    lessonId: 'sales-interview',
  },
  {
    term: 'Vier Marker einer Workshop-Aussage',
    definition:
      'Ziel, Entscheidung mit Begründung, Umgang mit Störung, Wirkung. Wer so über einen Workshop spricht, zeigt, was er verantwortet hat. Wer nur den Ablauf erzählt, zeigt, dass er dabei war.',
    lessonId: 'workshop-senior-signals',
  },
  {
    term: 'Auftragsklärung',
    definition:
      'Klärung mit dem Auftraggeber vor einem Workshop: Was soll danach vorliegen, wer entscheidet, was gehört nicht dazu? Im Gespräch der stärkste Beleg dafür, dass du einen Workshop geplant und nicht nur durchgeführt hast.',
    lessonId: 'workshop-senior-signals',
  },
  {
    term: 'User Story Mapping',
    definition:
      'Methode für Anforderungs-Workshops: Die Tätigkeiten der Anwender werden entlang ihres Ablaufs angeordnet, die User Storys darunter gelegt und in Releases geschnitten.',
    lessonId: 'workshop-senior-signals',
  },
  {
    term: 'MoSCoW-Priorisierung',
    definition:
      'Anforderungen werden in Must, Should, Could und Won’t (diesmal nicht) sortiert. Nenne die Methode im Gespräch nur, wenn du sagen kannst, wer über die Musts entschieden hat.',
    lessonId: 'workshop-senior-signals',
  },
  {
    term: 'Antwortmuster für Nachfragen',
    definition:
      'Vier Schritte für hypothetische Fragen im Gespräch: einordnen (das Prinzip in einem Satz), echtes Beispiel, Vorgehen in Schritten, Grenze (wovon es abhängt). Fehlt das passende Beispiel, nennst du das nächstliegende und sagst das dazu.',
    lessonId: 'workshop-deep-dive',
  },
  {
    term: 'Vier Fragetypen im Quali-Gespräch',
    definition:
      'Fachliche, methodische, situative und kritische Fragen. Wer den Typ erkennt, antwortet gezielt: Bei fachlichen Fragen zählt Präzision, bei situativen das Vorgehen, bei kritischen die Souveränität.',
    lessonId: 'quali-questions',
  },
  {
    term: 'Rückfragen',
    definition:
      'Deine eigenen Fragen auf „Haben Sie noch Fragen?" am Ende des Gesprächs. Starke Rückfragen richten sich auf Projekt und Zusammenarbeit, etwa auf das wichtigste Ziel der nächsten Monate, und zeigen Seniorität.',
    lessonId: 'quali-questions',
  },
  {
    term: 'Dauer-„wir"',
    definition:
      'Inhaltlicher Fehler im Gespräch: Du erzählst alles in der Wir-Form, sodass dein eigener Beitrag unsichtbar bleibt. Du erkennst ihn daran, dass du bei „Und was war Ihr Teil?" erst überlegen musst.',
    lessonId: 'mistakes-content',
  },
  {
    term: 'Kleinreden',
    definition:
      'Gegenstück zum Übertreiben: Formulierungen wie „da habe ich nur zugearbeitet" nehmen deinen Leistungen die Beweiskraft. Besser nennst du nüchtern Rolle, Fakten und Ergebnis.',
    lessonId: 'mistakes-content',
  },
  {
    term: 'Drei Workshop-Geschichten',
    definition:
      'Drei vorbereitete Geschichten aus eigenen Workshops, die fast jede Workshop-Frage tragen: eine Planungsentscheidung, ein schwieriger Moment und ein messbares Ergebnis. Jede erzählst du nach STAR in 60 bis 90 Sekunden.',
    lessonId: 'workshop-stories',
  },
  {
    term: 'Rollenangabe',
    definition:
      'Die ehrliche Benennung deines Anteils an einem Workshop im ersten Satz der Geschichte: moderiert, co-moderiert, fachlich vorbereitet oder teilgenommen. Eine kleine, ehrliche Rolle ist stärker als eine große, die bei der Nachfrage zerbricht.',
    lessonId: 'workshop-stories',
  },

  // --- Mindset ---
  {
    term: 'Augenhöhe-Haltung',
    definition:
      'Die innere Haltung, mit der du ins Gespräch gehst: Beide Seiten prüfen, ob es passt. Respekt in beide Richtungen – weder Bittsteller noch überheblich.',
    lessonId: 'mindset-eye-level',
  },
  {
    term: 'Hochstapler-Phänomen (Impostor)',
    definition:
      'Das Gefühl, die eigene Kompetenz nur vorzutäuschen und gleich „aufzufliegen" – trotz objektiver Erfolge. Ein Gefühl, kein Befund; dagegen hilft eine schriftliche Belegliste mit überprüfbaren Fakten.',
    lessonId: 'mindset-eye-level',
  },
  {
    term: 'Growth Mindset (Wachstumsdenken)',
    definition:
      'Grundhaltung nach Carol Dweck: Fähigkeiten sind entwickelbar, eine Lücke ist ein Stand von heute. Im Gespräch: „noch nicht – und so arbeite ich mich ein" statt „kann ich nicht".',
    lessonId: 'mindset-eye-level',
  },
  {
    term: 'Umdeutung (Reappraisal)',
    definition:
      'Denselben Körperzustand anders benennen: Aus „Ich habe Angst" wird „Ich bin aufgeregt, weil es mir wichtig ist". Wirkt besser als der Versuch, sich zu beruhigen.',
    lessonId: 'mindset-nerves',
  },
  {
    term: 'Yerkes-Dodson-Gesetz',
    definition:
      'Zusammenhang zwischen Anspannung und Leistung als umgekehrtes U: Die beste Leistung liegt bei mittlerer Aktivierung – zu wenig macht flach, zu viel blockiert.',
    lessonId: 'mindset-nerves',
  },
  {
    term: 'Transparenz-Illusion',
    definition:
      'Die Neigung zu überschätzen, wie deutlich die eigene Nervosität von außen sichtbar ist. Konsequenz: Nervosität nicht laufend kommentieren oder entschuldigen.',
    lessonId: 'mindset-nerves',
  },
  {
    term: 'Stressfrage',
    definition:
      'Bewusst scharf oder provokant gestellte Frage, die prüft, wie du unter Druck reagierst. Antwort in drei Schritten: Sorge anerkennen, Beleg liefern, Rückfrage stellen.',
    lessonId: 'mindset-pressure',
  },
  {
    term: 'Nächster Punkt (Reset)',
    definition:
      'Prinzip aus dem Sport: eine missglückte Antwort sofort abhaken und die volle Aufmerksamkeit auf die nächste Frage richten – sonst werden aus einem Ausrutscher mehrere.',
    lessonId: 'mindset-pressure',
  },
  {
    term: 'Wenn-Dann-Plan',
    definition:
      'Vorab getroffene Entscheidung im Format „Wenn X passiert, dann tue ich Y". Der Auslöser ruft die Reaktion ab, ohne dass du unter Stress überlegen musst.',
    lessonId: 'mindset-routine',
  },
  {
    term: 'Prozessziel vs. Ergebnisziel',
    definition:
      'Ein Ergebnisziel (die Zusage) liegt nur zum Teil in deiner Hand, ein Prozessziel (drei Storys sauber nach STAR, zwei gute Rückfragen) vollständig. Miss dich am Prozess.',
    lessonId: 'mindset-routine',
  },
  {
    term: 'Debrief',
    definition:
      'Zehn Minuten Nachbereitung direkt nach dem Gespräch: drei Dinge, die gut liefen, eine Sache fürs nächste Mal, offene Punkte – solange die Erinnerung frisch ist.',
    lessonId: 'mindset-routine',
  },

  // --- Everyday mindset ---
  {
    term: 'ABC-Modell',
    definition:
      'Modell nach Albert Ellis: Zwischen Auslöser (A) und Konsequenz (C) liegt die eigene Bewertung (B). Nicht die Situation bestimmt Gefühl und Verhalten, sondern das, was du dir dazu sagst – und das lässt sich prüfen.',
    lessonId: 'everyday-inner-critic',
  },
  {
    term: 'Innerer Kritiker',
    definition:
      'Die innere Stimme, die vor Blamage und Fehlern schützen will und dafür alte Regeln anwendet. Sie wird nicht bekämpft, sondern geprüft: anhören, an den Tatsachen messen, selbst entscheiden.',
    lessonId: 'everyday-inner-critic',
  },
  {
    term: 'Glaubenssatz',
    definition:
      'Überzeugung über dich oder die Welt, die sich wie Wissen anfühlt und deshalb nicht mehr überprüft wird, etwa „Wer fragt, zeigt, dass er es nicht kann".',
    lessonId: 'everyday-inner-critic',
  },
  {
    term: 'Denkfallen',
    definition:
      'Typische Denkfehler, in denen der innere Kritiker spricht: Gedankenlesen, Katastrophisieren, Schwarz-Weiß-Denken, Verallgemeinern und Sollte-Sätze. Zu jeder gehört eine Prüffrage, die den Gedanken an die Tatsachen bindet.',
    lessonId: 'everyday-inner-critic',
  },
  {
    term: 'Einflussbereich (Circle of Influence)',
    definition:
      'Nach Stephen Covey der Teil dessen, was dich beschäftigt, an dem du etwas ändern kannst. In der Fassung mit drei Kreisen: Kontrolle (entscheidest du), Einfluss (gestaltest du mit), Interesse (betrifft dich nur). Energie im Einflussbereich lässt ihn wachsen.',
    lessonId: 'everyday-influence',
  },
  {
    term: 'Kontrollüberzeugung',
    definition:
      'Begriff nach Julian Rotter: die Erwartung, ob das, was dir passiert, eher von deinem Handeln oder von äußeren Umständen abhängt. Keine feste Eigenschaft – sie verschiebt sich mit jeder Erfahrung, in der du etwas bewegst.',
    lessonId: 'everyday-influence',
  },
  {
    term: 'Proaktive Sprache',
    definition:
      'Sätze, die dich als jemanden beschreiben, der wählt: „Ich übernehme das, dafür verschiebt sich …" statt „Ich muss". Sie trennt Festes von Beweglichem und macht Folgen verhandelbar.',
    lessonId: 'everyday-influence',
  },
  {
    term: 'Erklärungsstil',
    definition:
      'Nach Martin Seligman die Art, wie du dir Rückschläge erklärst, geprüft an drei Fragen: Liegt es nur an mir (persönlich)? Bleibt es so (dauerhaft)? Betrifft es alles (allumfassend)? Ein realistischer Stil beantwortet jede einzeln.',
    lessonId: 'everyday-setbacks',
  },
  {
    term: 'Selbstmitgefühl',
    definition:
      'Nach Kristin Neff: nach einem Fehler mit sich sprechen wie mit einer geschätzten Kollegin – freundlich, im Wissen, dass Fehler allen passieren, und ohne das Gefühl wegzudrücken. Keine Ausrede: Der Fehler bleibt so groß, wie er ist.',
    lessonId: 'everyday-setbacks',
  },
  {
    term: 'Schuld vs. Scham',
    definition:
      'Schuld sagt „Ich habe etwas falsch gemacht" und führt zum Beheben. Scham sagt „Ich bin falsch" und führt zu Rückzug oder Abwehr. Nach einem Fehler hält „habe gemacht" das Lernen offen.',
    lessonId: 'everyday-setbacks',
  },
  {
    term: 'Innere Antreiber',
    definition:
      'Fünf verinnerlichte Gebote nach Taibi Kahler: „Sei perfekt", „Mach es allen recht", „Sei stark", „Streng dich an", „Beeil dich". Nützlich, bis sie zur Bedingung werden – dagegen hilft eine Erlaubnis wie „Gut genug für den Zweck ist gut genug".',
    lessonId: 'everyday-boundaries',
  },
  {
    term: 'Positives Nein (Ja – Nein – Ja)',
    definition:
      'Aufbau nach William Ury: Ja zu dem, was dir wichtig ist, Nein zur Anfrage, Ja zu einer Alternative. Lehnt die Anfrage ab und nicht den Menschen.',
    lessonId: 'everyday-boundaries',
  },
  {
    term: 'Selbstsicheres Verhalten',
    definition:
      'Die Mitte zwischen passiv (Ja sagen und Nein meinen) und aggressiv (abwehren auf Kosten des anderen): klar sagen, was geht und was nicht, und dabei freundlich bleiben.',
    lessonId: 'everyday-boundaries',
  },
  {
    term: 'Sozialer Vergleich',
    definition:
      'Nach Leon Festinger schätzen wir uns über den Vergleich mit anderen ein. Unfair wird er, wenn du dein Inneres (Zweifel, Entwürfe) mit dem fertigen Ergebnis der anderen vergleichst. Besser: aus dem Urteil eine konkrete Frage machen.',
    lessonId: 'everyday-boundaries',
  },

  // --- Presentation mindset ---
  {
    term: 'Gastgeber-Haltung',
    definition:
      'Die innere Rolle, in der du das Publikum als Gäste behandelst, die etwas mitnehmen sollen – statt als Kommission, die dich prüft. Erkennbar an der Frage im Kopf: „Was brauchen sie gerade?" statt „Wie wirke ich?".',
    lessonId: 'stage-role',
  },
  {
    term: 'Spotlight-Effekt',
    definition:
      'Befund von Thomas Gilovich und Kollegen (2000): Wir überschätzen, wie stark andere auf unser Auftreten und unsere Patzer achten. Im Experiment bemerkte nur etwa halb so viele Personen das peinliche T-Shirt, wie die Träger vermuteten.',
    lessonId: 'stage-role',
  },
  {
    term: 'Selbstaufmerksamkeit',
    definition:
      'Nach innen gerichtete Aufmerksamkeit: Du beobachtest beim Sprechen dich selbst statt deine Zuhörer. Nach Clark und Wells entgehen dir dadurch die Signale der anderen, und du ersetzt sie durch meist ungünstige Vermutungen.',
    lessonId: 'stage-role',
  },
  {
    term: 'Absicherungsdenken',
    definition:
      'Die Haltung „Wenn ich mich nicht festlege, kann ich nicht falsch liegen". Zeigt sich in Weichmachern, vollständigen Folien, ausgewogenen Varianten ohne Empfehlung und im Rückdelegieren – und erzeugt die Nachfragen, vor denen sie schützen soll.',
    lessonId: 'stage-standpoint',
  },
  {
    term: 'Sicherheitsstufen (gesichert – Einschätzung – offen)',
    definition:
      'Einordnung jeder tragenden Aussage: gesichert (gemessen, belegt), Einschätzung (begründetes Urteil mit genannter Annahme) oder offen (noch ungeklärt, mit Termin). Der Vorbehalt steht nur dort, wo er hingehört.',
    lessonId: 'stage-standpoint',
  },
  {
    term: 'Resulting',
    definition:
      'Begriff von Annie Duke für den Fehler, die Güte einer Entscheidung am Ergebnis zu messen. Eine Empfehlung ist gut, wenn sie mit dem damaligen Wissen sauber begründet war und ihre Annahmen offen genannt hat.',
    lessonId: 'stage-standpoint',
  },
  {
    term: 'Pratfall-Effekt',
    definition:
      'Befund von Elliot Aronson (1966): Ein kleines Missgeschick macht eine als kompetent wahrgenommene Person sympathischer, eine als mittelmäßig wahrgenommene dagegen weniger. Eine Panne schadet nicht, solange deine Kompetenz davor und danach sichtbar ist.',
    lessonId: 'stage-mishaps',
  },
  {
    term: 'Ausweichroute',
    definition:
      'Was du vor einem Auftritt für den Fall einer Panne bereitlegst: die Kernbotschaft ohne Folien, Screenshots oder eine Aufzeichnung der Demo, eine Kurzfassung für ein Drittel der Zeit. Wer sie kennt, hängt am Ziel und nicht am Drehbuch.',
    lessonId: 'stage-mishaps',
  },
  {
    term: 'Benennen und weitermachen',
    definition:
      'Die Mitte zwischen Überspielen und Dramatisieren einer Panne: ein Satz zur Lage, eine Entscheidung mit Zeitgrenze, zurück zum Inhalt – ohne Schuldfrage und ohne Entschuldigungskette.',
    lessonId: 'stage-mishaps',
  },
  {
    term: 'Vermeidungskreislauf',
    definition:
      'Anlass, Befürchtung, Ausweichen, Erleichterung: Die Erleichterung belohnt das Ausweichen, und die Befürchtung wird nie überprüft. Deshalb wächst die Angst vor Auftritten, je länger man ihnen aus dem Weg geht.',
    lessonId: 'stage-growth',
  },
  {
    term: 'Selbstwirksamkeit',
    definition:
      'Begriff nach Albert Bandura (1977): die Überzeugung, eine bestimmte Situation aus eigener Kraft bewältigen zu können. Stärkste Quelle ist die eigene Erfahrung, daneben Beobachten, Zuspruch und die Deutung der Körpersignale.',
    lessonId: 'stage-growth',
  },
  {
    term: 'Übungstreppe',
    definition:
      'Auftritte nach Schwierigkeit geordnet, von der vertrauten Runde bis zur großen Bühne. Die richtige nächste Stufe fordert bei einer Anspannung von etwa 4 bis 6 von 10 und wird wiederholt, bis sie sich gewöhnlich anfühlt.',
    lessonId: 'stage-growth',
  },
  {
    term: 'Sicherheitsverhalten',
    definition:
      'Kleine Schutzmaßnahmen beim Auftritt wie Ablesen, schnelles Sprechen oder Wegsehen. Sie helfen durch den Moment, verhindern aber die Erfahrung „Ich kann das" – der Erfolg wird der Krücke zugeschrieben.',
    lessonId: 'stage-growth',
  },
  {
    term: 'Auftrittsprotokoll (3 – 1 – 1)',
    definition:
      'Schriftliche Bilanz innerhalb einer Stunde nach dem Auftritt: 3 Dinge, die funktioniert haben, 1 Vorsatz fürs nächste Mal, 1 Beleg von außen. Ersetzt das Grübeln und wird mit der Zeit zur Belegsammlung.',
    lessonId: 'stage-growth',
  },
  // --- Mindset models ---
  {
    term: 'Statisches Selbstbild (Fixed Mindset)',
    definition:
      'Annahme, dass Können eine feste Eigenschaft ist. Jede Aufgabe wird damit zur Prüfung – man meidet Schwieriges, versteckt Fragen und wehrt Kritik ab (Carol Dweck).',
    lessonId: 'models-growth',
  },
  {
    term: 'Dynamisches Selbstbild (Growth Mindset)',
    definition:
      'Annahme, dass Können ein Stand ist, der sich durch Strategie, Anstrengung und Rückmeldung verändert. Die Effekte sind laut großen Studien bescheiden und vom Umfeld abhängig.',
    lessonId: 'models-growth',
  },
  {
    term: 'Vier Stufen der Kompetenz',
    definition:
      'Erfahrungsmodell, meist Noel Burch zugeschrieben: von unbewusster Inkompetenz über bewusste Inkompetenz und bewusste Kompetenz zu unbewusster Kompetenz. Auf Stufe 2 fühlt sich Lernen am schlechtesten an.',
    lessonId: 'models-growth',
  },
  {
    term: 'Hawkins-Skala',
    definition:
      'Ordnung von 17 inneren Zuständen von Scham bis Erleuchtung nach David R. Hawkins. Die Zahlen stammen aus Muskeltests und sind keine Messwerte; brauchbar ist die Reihenfolge als Vokabular für die Selbstbeobachtung.',
    lessonId: 'models-hawkins',
  },
  {
    term: 'Trennlinie 200 (Mut)',
    definition:
      'Bei Hawkins die Grenze zwischen Zuständen, die über Druck, Abwehr oder Angriff wirken, und Zuständen, die tragen. Mut heißt, Unbequemes als Ich-Aussage ohne Angriff anzusprechen.',
    lessonId: 'models-hawkins',
  },
  {
    term: 'Affect Labeling',
    definition:
      'Das Benennen eines Gefühls in Worten. Es dämpft die emotionale Reaktion (Lieberman und Kollegen, 2007) und schafft den Abstand, in dem du deine Antwort wählen kannst.',
    lessonId: 'models-hawkins',
  },
  {
    term: 'Lernzonenmodell',
    definition:
      'Faustregel mit drei Zonen, meist Tom Senninger zugeschrieben: Komfortzone für Routine und Erholung, Lernzone für fordernde, machbare Aufgaben, Panikzone für Überforderung. Die Grenzen sind persönlich und beweglich.',
    lessonId: 'models-learning-zone',
  },
  {
    term: 'Panikzone',
    definition:
      'Bereich der Überforderung, in dem du nichts mehr aufnimmst und vor allem lernst, ähnliche Situationen zu meiden. Sie entsteht meist, wenn mehrere Dinge gleichzeitig neu sind.',
    lessonId: 'models-learning-zone',
  },
  {
    term: 'Zone der nächsten Entwicklung',
    definition:
      'Gedanke von Lew Wygotski: Am besten lernst du, was du allein noch nicht schaffst, mit Unterstützung aber gerade so. Rückhalt kann eine Aufgabe aus der Panikzone in die Lernzone holen.',
    lessonId: 'models-learning-zone',
  },
  // --- Success principles ---
  {
    term: 'Gesetze der Gewinner',
    definition:
      'Buch von Bodo Schäfer mit dreißig Empfehlungen für Erfolg, begründet mit Geschichten und Erfahrung. Einige sind gut belegt, andere Faustregeln – wirksam werden sie, wenn du höchstens drei zu deinem Engpass auswählst.',
    lessonId: 'principles-winner-laws',
  },
  {
    term: 'Engpass',
    definition:
      'Die eine Sache, die dich in den nächsten Monaten am meisten bremst. Von ihr aus wählst du, welche Empfehlung du umsetzt – statt alle gleichzeitig zu versuchen.',
    lessonId: 'principles-winner-laws',
  },
  {
    term: '72-Stunden-Regel',
    definition:
      'Von Bodo Schäfer bekannt gemachte Faustregel: den ersten Schritt eines Vorhabens innerhalb von 72 Stunden tun, sonst bleibt es meist liegen. Die oft zitierte Ein-Prozent-Chance ist kein Forschungsergebnis.',
    lessonId: 'principles-decide-act',
  },
  {
    term: 'Umkehrbare Entscheidung',
    definition:
      'Entscheidung, die sich ohne großen Schaden zurücknehmen lässt (bei Jeff Bezos „two-way door"). Sie verdient Tempo und einen Prüftermin; nur schwer umkehrbare Entscheidungen verdienen lange Abwägung.',
    lessonId: 'principles-decide-act',
  },
  {
    term: 'Preis des Wartens',
    definition:
      'Was eine aufgeschobene Entscheidung jede Woche kostet – Verzug, Doppelarbeit oder Vertrauen. Wer ihn ausspricht, macht sichtbar, dass auch Nicht-Entscheiden eine Entscheidung ist.',
    lessonId: 'principles-decide-act',
  },
  {
    term: 'Erfolgsjournal',
    definition:
      'Regelmäßige Aufzeichnung dessen, was gelungen ist; Bodo Schäfer empfiehlt täglich mindestens fünf Einträge. Es gleicht aus, dass das Gedächtnis Fehler stärker speichert als Erfolge.',
    lessonId: 'principles-success-journal',
  },
  {
    term: 'Belegeintrag',
    definition:
      'Journaleintrag mit drei Teilen: was passiert ist, was dein Anteil war und woran man es sieht (Zahl, Rückmeldung, Ergebnis). Er bleibt nach einem Jahr noch verwendbar.',
    lessonId: 'principles-success-journal',
  },
  {
    term: 'Meisterungserfahrung',
    definition:
      'Eigenes Erlebnis, eine Aufgabe aus eigener Kraft bewältigt zu haben. Nach Albert Bandura die stärkste Quelle von Selbstwirksamkeit – sofern man sich daran erinnert.',
    lessonId: 'principles-success-journal',
  },
  {
    term: 'KLUW',
    definition:
      'Bodo Schäfers Abkürzung für „konstant lernen und wachsen": Lernen als tägliche Praxis statt als gelegentliche Schulung.',
    lessonId: 'principles-habits',
  },
  {
    term: 'Gewohnheitsschleife',
    definition:
      'Ablauf aus Auslöser, Routine und Belohnung (Charles Duhigg). Ein fester Auslöser startet das Verhalten, ohne dass du dich jedes Mal neu dafür entscheiden musst.',
    lessonId: 'principles-habits',
  },
  {
    term: 'Gezieltes Üben',
    definition:
      'Üben an der Grenze des eigenen Könnens mit Rückmeldung („deliberate practice", Anders Ericsson). Wiederholen dessen, was man schon kann, hält nur den Stand.',
    lessonId: 'principles-habits',
  },
  // --- Napoleon Hill ---
  {
    term: 'Denke nach und werde reich',
    definition:
      'Buch von Napoleon Hill (1937) mit dreizehn „Schritten zum Reichtum". Die Geschichte vom Auftrag Andrew Carnegies ist nicht belegt; brauchbar sind die prüfbaren Empfehlungen zu Ziel, Plan, Verbündeten und Ausdauer.',
    lessonId: 'hill-thirteen-steps',
  },
  {
    term: 'Überlebensirrtum',
    definition:
      'Denkfehler (Survivorship Bias): Wer nur die Erfolgreichen betrachtet, sieht nicht, wie viele dasselbe taten und scheiterten – und hält für Ursache, was beide Gruppen gemeinsam hatten.',
    lessonId: 'hill-thirteen-steps',
  },
  {
    term: 'Hills sechs Schritte',
    definition:
      'Napoleon Hills Vorgehen für ein Ziel: genau benennen, Gegenleistung festlegen, Datum setzen, Plan machen und sofort beginnen, aufschreiben, täglich lesen. Die ersten fünf decken sich mit der Forschung.',
    lessonId: 'hill-definite-goal',
  },
  {
    term: 'Gegenleistung',
    definition:
      'Hills zweiter Schritt: festlegen, was du für dein Ziel gibst. Im Beruf eine Aufgabe der angestrebten Rolle, die du ab sofort übernimmst – so wird aus einem Wunsch ein Angebot.',
    lessonId: 'hill-definite-goal',
  },
  {
    term: 'Mentale Kontrastierung',
    definition:
      'Methode von Gabriele Oettingen: erst das gewünschte Ergebnis vorstellen, direkt danach das eigene Hindernis. Sie erhöht den Einsatz für erreichbare Ziele; bloßes Ausmalen des Erfolgs senkt ihn.',
    lessonId: 'hill-definite-goal',
  },
  {
    term: 'WOOP',
    definition:
      'Merkhilfe für mentale Kontrastierung mit Wenn-Dann-Plan: Wish (Wunsch), Outcome (Ergebnis), Obstacle (Hindernis), Plan.',
    lessonId: 'hill-definite-goal',
  },
  {
    term: 'Mastermind-Gruppe',
    definition:
      'Bei Napoleon Hill eine feste Runde von Menschen, die einander bei einem klaren Ziel unterstützen. Praktisch: drei bis fünf Personen ohne Weisungsverhältnis, fester Rhythmus, ein Fall pro Treffen, Zusagen mit Nachfrage.',
    lessonId: 'hill-mastermind',
  },
  {
    term: 'Kollegiale Beratung',
    definition:
      'Beratung unter Kolleginnen und Kollegen nach festem Ablauf, ohne Trainer und Vorgesetzte: Fall schildern, Schlüsselfrage stellen, Beratung, Auswahl und Zusage.',
    lessonId: 'hill-mastermind',
  },
  {
    term: 'Schlüsselfrage',
    definition:
      'Der eine Satz, mit dem du in einer Beratungsrunde sagst, wozu du Rat brauchst – mit einem Ziel, das in deinem Einfluss liegt.',
    lessonId: 'hill-mastermind',
  },
  {
    term: 'Gruppendenken',
    definition:
      'Von Irving Janis beschriebene Neigung von Gruppen, Einigkeit über Prüfung zu stellen: Zweifel bleiben ungesagt, und die Gruppe wird sich schlechter Entscheidungen sicher.',
    lessonId: 'hill-mastermind',
  },
  {
    term: 'Versunkene Kosten',
    definition:
      'Was bereits ausgegeben ist und nicht zurückkommt, wie auch immer du entscheidest (Sunk Costs). Die Prüffrage: Würde ich heute, mit dem, was ich weiß, noch einmal damit anfangen?',
    lessonId: 'hill-persistence',
  },
  {
    term: 'Abbruchkriterium',
    definition:
      'Vor dem Start festgelegte Bedingung, unter der ein Vorhaben endet oder der Weg gewechselt wird: Messgröße, Wert und Datum.',
    lessonId: 'hill-persistence',
  },
]
