import type { BlogPostText } from "@/lib/blog"

const IMG = "/blog/ai-analysis-for-bexio"

export const de: BlogPostText = {
  title: "KI für bexio: Wie smiit Analytics Fragen beantwortet, Berichte baut und in bexio mitarbeitet",
  shortTitle: "KI für bexio",
  excerpt:
    "«Welche Kunden haben dieses Jahr am meisten Umsatz gebracht?» – in bexio braucht das mehrere Klicks und meist einen Export. Dieser Beitrag zeigt, wie die KI in smiit Analytics solche Fragen beantwortet, ganze Berichte baut und als bexio-Assistent Arbeit in bexio erledigt – und welche Leitplanken dafür sorgen, dass sie richtig rechnet und sorgfältig mit den Daten umgeht.",
  metaTitle: "KI für bexio: Fragen, KI-Berichte und bexio-Assistent",
  metaDescription:
    "KI für bexio-Daten: Fragen in normaler Sprache, Berichte per KI und der bexio-Assistent mit Freigabe jeder Änderung – und welche Daten die KI sieht und welche nie.",
  keywords: [
    "bexio KI",
    "KI Buchhaltung",
    "KI-Analyse bexio",
    "bexio Assistent",
    "KI Berichte",
    "KI Datenschutz",
    "Auswertungen bexio",
    "smiit Analytics",
  ],
  coverAlt:
    "Berichte bearbeiten mit KI in smiit Analytics: Anweisung im Chat, der Editor arbeitet am Bericht, die KI erklärt die Änderungen und listet Vorschläge auf",
  blocks: [
    // ── 01 ──
    { type: "heading", text: "KI auf Geschäftszahlen braucht Leitplanken" },
    {
      type: "paragraph",
      text: "Die meisten KI-Werkzeuge sind beeindruckend, wenn es um Texte geht, und unzuverlässig, wenn es um Zahlen geht. Wer einem Chatbot eine Excel-Tabelle gibt und nach dem Umsatz des dritten Quartals fragt, bekommt eine Antwort, die plausibel klingt. Ob sie stimmt, ist eine andere Frage. Für Geschäftszahlen ist «klingt plausibel» zu wenig.",
    },
    {
      type: "paragraph",
      text: "Wir haben die KI in smiit Analytics deshalb so gebaut, dass das Sprachmodell **nicht selbst rechnet**. Es versteht die Frage und formuliert eine Abfrage, die Zahlen berechnet die Datenbank. Dafür gibt es zwei klar getrennte Wege:",
    },
    {
      type: "bullets",
      items: [
        "**Geprüfte Kennzahlen:** Wo immer es geht, greift die KI auf dieselben Kennzahlen zu, auf denen auch die Berichte beruhen – Umsatz, offene Forderungen, Stunden, Eigenkapitalquote und viele weitere. Diese Ergebnisse sind so verlässlich wie der Bericht selbst und lassen sich direkt in einen Bericht übernehmen.",
        "**Freies Erkunden:** Für Fragen, die keine fertige Kennzahl abdeckt, darf die KI die aufbereiteten bexio-Daten direkt abfragen – nur lesend und nur innerhalb des eigenen Datensatzes. Solche Ergebnisse sind als «Ungeprüfte Rohdaten» gekennzeichnet, und die KI legt offen, wie sie gerechnet hat.",
      ],
    },
    {
      type: "paragraph",
      text: "Dazu kommen klare Grenzen bei den Rechten: Die KI sieht nie mehr als die Person, die sie fragt, und sie ändert nichts, was diese Person nicht ausdrücklich bestätigt. Die KI-Funktionen sind optional und werden vom Inhaber des Workspace eingeschaltet.",
    },
    {
      type: "image",
      src: `${IMG}/ai-lanes.webp`,
      width: 3600,
      height: 1650,
      maxWidth: 1040,
      alt: "Zwei KI-Wege: Beim Bearbeiten von Berichten ändert die KI nur die Berichtsdefinition über das geprüfte Kennzahlenmodell, das Ergebnis landet im Entwurf und wird erst nach Bestätigung zum Bericht. Beim freien Erkunden erzeugt die KI lesende Abfragen, die vier Schranken passieren: lesende Datenbankrolle, Positivliste, schreibgeschützte Transaktion und Row-Level-Security; das Ergebnis ist als ungeprüfte Rohdaten gekennzeichnet.",
      caption:
        "Zwei Wege, zwei Sicherheitsniveaus: Was in Berichten landet, läuft immer über die geprüften Kennzahlen. Freies Erkunden ist erlaubt, aber abgeschottet und gekennzeichnet.",
    },

    // ── 02 ──
    { type: "heading", text: "Der KI-Analyst: Fragen in ganz normaler Sprache" },
    {
      type: "paragraph",
      text: "Der **KI-Analyst** ist der direkteste Weg zu einer Antwort. Man stellt eine Frage in eigenen Worten und erhält die Antwort mit Tabellen und Grafiken, direkt aus den bexio-Daten:",
    },
    {
      type: "bullets",
      items: [
        "«Wie hat sich der Umsatz in diesem Jahr pro Monat entwickelt?»",
        "«Welche zehn Kunden bringen den meisten Umsatz?»",
        "«Welche Rechnungen sind seit mehr als 60 Tagen überfällig?»",
        "«Wie viele verrechenbare Stunden hat das Team im letzten Quartal geleistet?»",
        "«Vergleiche die Lieferantenkosten mit dem Vorjahr.»",
      ],
    },
    {
      type: "paragraph",
      text: "Rückfragen funktionieren wie in einem Gespräch: «Und das pro Quartal?» oder «Nur Neukunden» verändern die letzte Auswertung, ohne dass man die Frage neu formulieren muss. Ist eine Frage mehrdeutig, fragt die KI nach.",
    },
    {
      type: "paragraph",
      text: "**Ergebnisse, die live bleiben.** Stammt eine Antwort aus den geprüften Kennzahlen, ist sie keine Momentaufnahme: Beim erneuten Öffnen werden die Zahlen direkt neu abgefragt, ohne erneuten KI-Aufruf. Gefällt eine Auswertung, lässt sie sich mit einem Klick **in einen Bericht übernehmen**. Dort wird sie als Diagramm eingefügt und aktualisiert sich künftig mit den Daten.",
    },
    {
      type: "paragraph",
      text: "**Denkaufwand nach Bedarf.** Für eine schnelle Zahl braucht die KI wenige Sekunden, für eine Analyse über mehrere Bereiche mehr Zeit. Standardmässig wählt sie die Stufe passend zur Anfrage selbst; wer möchte, stellt sie auf «Schnell», «Gründlich» oder «Maximal».",
    },
    {
      type: "paragraph",
      text: "**Transparenz.** Unter jeder Antwort ist nachvollziehbar, welche Schritte die KI gemacht hat – etwa welche Kennzahlen oder Tabellen sie gelesen hat – und welche Daten dabei an den KI-Anbieter übermittelt wurden.",
    },
    {
      type: "image",
      src: `${IMG}/ai-exploration.webp`,
      width: 1950,
      height: 1200,
      maxWidth: 1040,
      alt: "Daten frei erkunden in drei Schritten: 1. Frage, wie sich Netto-Cashflow und Deckungsbeitrag berechnen und welche bexio-Konten oder Buchungen herangezogen wurden. 2. Der Analyst prüft die Daten. 3. Antwort mit Herleitung: Netto-Cashflow CHF 588.89 aus CHF 3’722.03 Zuflüssen und CHF 3’133.14 Abflüssen auf dem Bankkonto «Example Bank»; der Deckungsbeitrag ist leer, nicht CHF 0, weil keine internen Kostensätze hinterlegt sind. Dazu eine Tabelle der Bankzuflüsse je Monat, gekennzeichnet als ungeprüfte Rohdaten.",
      caption:
        "Freies Erkunden: Die KI legt offen, wie sie rechnet und welche bexio-Daten sie verwendet. Das Ergebnis ist als ungeprüfte Rohdaten gekennzeichnet.",
    },

    // ── 03 ──
    { type: "heading", text: "Berichte mit der KI erstellen und ändern" },
    {
      type: "paragraph",
      text: "Der zweite Einsatzort der KI ist der **Berichtseditor**. Hier beantwortet sie nicht nur Fragen, sondern baut und verändert Berichte. Die Anweisungen sind dieselben, die man einer Kollegin geben würde:",
    },
    {
      type: "bullets",
      items: [
        "«Füge eine Seite Kunden hinzu mit Umsatz je Kunde und offenen Posten.»",
        "«Zeig den Umsatz hier pro Quartal statt pro Monat.»",
        "«Erstelle einen Bericht für die Geschäftsleitung mit Umsatz, Ergebnis, Liquidität und Projektauslastung.»",
      ],
    },
    {
      type: "paragraph",
      text: "Bei grösseren Aufträgen plant die KI zuerst die Seiten des Berichts und baut sie danach Seite für Seite auf. Dabei prüft sie ihre eigene Arbeit: Sie sieht sich die Vorschau jeder Seite an, korrigiert Diagramme, die schlecht lesbar sind, und entfernt Visuals wieder, deren Abfrage fehlschlägt oder die im Berichtszeitraum keine Daten haben. Im Editor arbeitet die KI ausschliesslich mit den geprüften Kennzahlen.",
    },
    {
      type: "paragraph",
      text: "**Nichts wird ohne Bestätigung übernommen.** Was die KI ändert, erscheint als Vorschlag, mit Vorher-Nachher-Vorschau. Gespeichert wird erst, wenn die Person es bestätigt. Jede gespeicherte Version landet im Verlauf des Berichts, Änderungen der KI sind dort gekennzeichnet.",
    },
    {
      type: "image",
      src: `${IMG}/ai-report-editing.webp`,
      width: 1950,
      height: 1054,
      maxWidth: 1040,
      alt: "Berichte bearbeiten mit KI in drei Schritten: 1. Anweisung im Chat «Bitte zeige mir Cashflow und Deckungsbeitrag auf der Übersichtsseite und auch im Graphen als Entwicklung an.» 2. Der Editor arbeitet am Bericht. 3. Die KI erklärt die Änderungen, weist darauf hin, dass der Deckungsbeitrag wegen fehlender interner Kostensätze leer ist, und listet vier Vorschläge für die Ansicht; übermittelt wurden 8 Zeilen und 0 Pseudonyme.",
      caption: "Die KI arbeitet im Editor und liefert Vorschläge. Angewendet wird erst mit «Übernehmen».",
    },
    {
      type: "image",
      src: `${IMG}/ai-report-result.webp`,
      width: 1950,
      height: 1050,
      maxWidth: 1040,
      alt: "Übersicht vorher und nachher: Die KPI-Karte «Zahlungseingänge» (CHF 3’722.03) wird zu «Netto-Cashflow» (CHF 588.89), der Graph «Ertrag, Aufwand und Ergebnis je Monat» wird zu «Netto-Cashflow und Deckungsbeitrag je Monat». Der Deckungsbeitrag bleibt leer, weil interne Kostensätze fehlen.",
      caption:
        "Das Ergebnis vorher und nachher. Der Deckungsbeitrag bleibt leer, bis interne Kostensätze erfasst sind: lieber leer als falsch.",
    },
    {
      type: "paragraph",
      text: "**Hausregeln.** Inhaber und Admins können für den Workspace Regeln festlegen, die für jede Antwort und jede Bearbeitung gelten – zum Beispiel «Immer mit Vorjahresvergleich», «Beträge in Tausend CHF» oder «Keine Textfelder».",
    },
    {
      type: "paragraph",
      text: "Wer den Bericht nicht bearbeiten darf, kann die KI trotzdem nutzen: In der persönlichen Ansicht passt sie Filter und Darstellung nur für die fragende Person an. Den Bericht für alle verändert sie dort nicht.",
    },

    // ── 04 ──
    { type: "heading", text: "Die KI kennt die App und die Rechte ihrer Nutzer" },
    {
      type: "paragraph",
      text: "Eine KI, die nur Zahlen kennt, hilft bei der Frage «Wie schalte ich das ein?» wenig. Die KI in smiit Analytics kennt deshalb auch die App selbst: wo welche Einstellung liegt, was die einzelnen Rollen dürfen und welche Funktionen es gibt. Und sie weiss, welche Rolle die fragende Person hat. Daraus ergeben sich ein paar praktische Fähigkeiten:",
    },
    {
      type: "bullets",
      items: [
        "**«Zeig mir wo»:** Statt nur zu beschreiben, wohin man klicken muss, bietet die KI einen Knopf an, der direkt zur richtigen Einstellung, Berichtsseite oder zum richtigen Diagramm führt und es hervorhebt.",
        "**Antworten passend zur Rolle:** Fragt ein Mitglied nach etwas, das nur Inhaber freigeben können, sagt die KI das und bietet an, die Inhaber mit einem Klick um die Freigabe zu bitten.",
        "**Hinweise ohne Nachfrage:** Muss die bexio-Verbindung erneuert werden, schlägt eine Aktualisierung fehl oder sind die Daten älter als drei Tage, weist die KI im leeren Chat von sich aus darauf hin. Inhaber und Admins sehen zusätzlich, wenn bei der Einrichtung noch etwas fehlt, etwa Konten für Kennzahlen oder Kostensätze.",
      ],
    },
    {
      type: "paragraph",
      text: "Wichtig dabei: Dieses Wissen gibt der KI keine zusätzlichen Rechte. Sie erklärt und führt, klicken muss weiterhin der Mensch. Und sie kann nie mehr behaupten, als die App tatsächlich durchsetzt, weil sie ihre Angaben aus denselben Regeln bezieht, die auch den Zugriff steuern.",
    },

    // ── 05 ──
    { type: "heading", text: "Der bexio-Assistent: live in bexio nachsehen und erledigen" },
    {
      type: "paragraph",
      text: "Alles bisher Beschriebene **liest** Daten. Der **bexio-Assistent** geht einen Schritt weiter: Er ist ein Chat, der direkt mit bexio arbeitet. Man fragt in eigenen Worten, der Assistent sieht live in bexio nach – und ändert dort etwas, wenn man es vorher freigibt.",
    },
    {
      type: "paragraph",
      text: "**Nachsehen:** offene Rechnungen eines Kunden, die Angaben eines Kontakts, die erfassten Zeiten eines Projekts – ohne durch bexio zu klicken.",
    },
    {
      type: "paragraph",
      text: "**Erledigen:** Kontakte, Offerten, Rechnungen oder Zeiteinträge anlegen und ändern. Angehängte Dateien wie PDFs, Bilder oder Excel-Tabellen kann der Assistent lesen und in bexio ablegen – etwa eine Lieferantenrechnung als PDF.",
    },
    { type: "paragraph", text: "Damit das sicher bleibt, gelten feste Regeln:" },
    {
      type: "bullets",
      items: [
        "**Persönliche Verknüpfungen:** Jede Person verbindet ihre eigene bexio-Anmeldung und wählt selbst aus, auf welche Bereiche der Assistent zugreifen darf, jeweils nur lesend oder auch bearbeitend. Es gelten immer die eigenen Rechte in bexio.",
        "**Jede Änderung einzeln freigeben:** Bevor der Assistent in bexio etwas anlegt, ändert oder löscht, zeigt er eine Vorschau. Erst nach der Freigabe wird die Änderung ausgeführt.",
        "**Privat:** Verknüpfungen und Chats sieht nur die jeweilige Person – auch die Inhaber des Workspace nicht.",
        "**Bewusst einschalten:** Der bexio-Assistent ist standardmässig aus. Ein Inhaber schaltet ihn ein und bestätigt dabei ausdrücklich, was das bedeutet – zum Beispiel, dass mit den Bereichen «Bank» oder «Lieferantenrechnungen» auch Zahlungsaufträge vorbereitet werden können.",
      ],
    },
    {
      type: "paragraph",
      text: "Verknüpfungen lassen sich jederzeit löschen; dabei wird auch die Berechtigung bei bexio zurückgezogen.",
    },

    // ── 06 ──
    { type: "heading", text: "Datenschutz: Was die KI sieht – und was nie" },
    {
      type: "paragraph",
      text: "Bei KI auf Geschäftsdaten ist die wichtigste Frage nicht «Was kann sie?», sondern «Was bekommt der KI-Anbieter zu sehen?». Wir beantworten sie so konkret wie möglich.",
    },
    {
      type: "paragraph",
      text: "**Die KI ist optional.** Sie ist ausgeschaltet, bis ein Inhaber des Workspace sie aktiviert. Dabei wird erklärt, welche Daten an den KI-Anbieter gehen. Anbieter ist derzeit OpenAI, über seinen europäischen Dienst, geregelt im Auftragsverarbeitungsvertrag. Die bexio-Daten und Berichte selbst liegen ausschliesslich in der Schweiz.",
    },
    {
      type: "paragraph",
      text: "**Datensparsam als Standard.** Für den KI-Analysten erhält der KI-Anbieter die Frage, die Struktur des Datenmodells und Abfrageergebnisse, das heisst Kennzahlen und höchstens 100 Zeilen je Abfrage. Namen von Personen gehen in der Standardstufe nur als Pseudonym hinaus, Freitexte werden ausgeblendet.",
    },
    { type: "paragraph", text: "**Vier Stufen, vom Inhaber bestimmt:**" },
    {
      type: "table",
      headers: ["Stufe", "Was im Klartext übermittelt wird"],
      rows: [
        ["Standard", "Firmennamen; Namen von Personen nur pseudonymisiert, keine Freitexte"],
        ["Namen", "zusätzlich Namen von Kontaktpersonen sowie von privaten Kunden, Lieferanten und Zahlungsempfängern"],
        ["Namen + Texte", "zusätzlich Freitexte wie Buchungs- und Positionstexte, Titel und Kommentare"],
        ["Alles", "zusätzlich Namen von Mitarbeitenden (nur mit HR-Freigabe), bexio-Benutzern, Mitgliedern und E-Mail-Adressen"],
      ],
    },
    {
      type: "paragraph",
      text: "Jeder Schritt nach oben muss einzeln bestätigt werden, zurück geht es jederzeit ohne Bestätigung.",
    },
    {
      type: "paragraph",
      text: "**Was nie übermittelt wird**, unabhängig von der Stufe: E-Mail, Telefon, Strasse, Geburtstag und Bemerkungen von Kontakten, Bankverbindungen, gesundheitsbezogene Absenzdaten, Notizinhalte und Zugangsdaten.",
    },
    {
      type: "paragraph",
      text: "**Der bexio-Assistent ist ein Sonderfall.** Weil er live mit bexio arbeitet, gehen an den KI-Anbieter die Fragen und die Daten, die er dafür aus bexio liest, im Klartext. Die Stufen des KI-Analysten gelten hier nicht. Deshalb ist er separat einzuschalten, und der Inhaber bestätigt das ausdrücklich.",
    },
    {
      type: "paragraph",
      text: "**Kontrolle über die Nutzung.** Inhaber und Admins sehen, wie viele KI-Anfragen pro Person anfallen.",
    },

    // ── 07 ──
    { type: "heading", text: "Fazit" },
    {
      type: "paragraph",
      text: "Die KI in smiit Analytics ist kein Chatbot, der über Zahlen fabuliert. Das Sprachmodell rechnet nicht selbst, es arbeitet nur mit den Rechten der fragenden Person, und jede Änderung braucht eine Bestätigung. Damit beantwortet die KI Fragen zu den eigenen bexio-Daten in Sekunden, baut ganze Berichte aus einer Beschreibung und erledigt über den bexio-Assistenten Routinearbeit direkt in bexio.",
    },
    {
      type: "paragraph",
      text: "Wer die Daten zuerst ohne KI kennenlernen möchte, findet im Beitrag [Reporting für bexio](post:bexio-reporting-reports-and-kpis) alle Berichte und Kennzahlen im Detail. Wie Teams und Treuhandbüros mit smiit Analytics arbeiten, zeigt der Beitrag [smiit Analytics im Team und für Treuhänder](post:bexio-reporting-for-teams-and-trustees).",
    },
    { type: "subheading", text: "Auf einen Blick" },
    {
      type: "numbered",
      items: [
        {
          title: "Die Datenbank rechnet, nicht das Sprachmodell",
          description: "Die KI formuliert Abfragen; wo möglich nutzt sie die geprüften Kennzahlen der Berichte.",
        },
        {
          title: "Fragen in normaler Sprache",
          description: "Mit Rückfragen im Gespräch und Ergebnissen als Tabelle oder Grafik.",
        },
        {
          title: "Antworten in den Bericht übernehmen",
          description: "Mit einem Klick als Visual, das sich mit den Daten aktualisiert.",
        },
        {
          title: "Berichte per KI",
          description: "Planen, bauen, prüfen – gespeichert wird erst nach Bestätigung, mit Versionsverlauf.",
        },
        {
          title: "Die KI kennt die App",
          description: "«Zeig mir wo», Hinweise auf fehlende Einrichtung und Antworten passend zur Rolle.",
        },
        {
          title: "bexio-Assistent",
          description: "Live in bexio nachsehen und erledigen, jede Änderung einzeln freigegeben, Chats privat.",
        },
        {
          title: "Datenschutz in Stufen",
          description: "KI optional, standardmässig pseudonymisiert, sensible Daten nie übermittelt.",
        },
      ],
    },
  ],
  faq: [
    {
      question: "Kann ich meine bexio-Daten mit KI auswerten?",
      answer:
        "Ja. Mit dem KI-Analysten in smiit Analytics stellen Sie Fragen zu Umsatz, Kunden, offenen Rechnungen, Bilanz, Stunden oder Projekten in normaler Sprache und erhalten Antworten mit Tabellen und Grafiken direkt aus Ihren bexio-Daten.",
    },
    {
      question: "Erfindet die KI Zahlen?",
      answer:
        "Das Sprachmodell rechnet nicht selbst: Es formuliert Abfragen, die Zahlen berechnet die Datenbank. Wo möglich nutzt die KI dieselben geprüften Kennzahlen wie die Berichte. Fragen ausserhalb dieser Kennzahlen beantwortet sie mit einer nur lesenden Abfrage auf die aufbereiteten bexio-Daten; solche Ergebnisse sind als «Ungeprüfte Rohdaten» gekennzeichnet, und die KI legt offen, wie sie gerechnet hat.",
    },
    {
      question: "Kann die KI Rechnungen oder Kontakte in bexio anlegen?",
      answer:
        "Ja, über den optionalen bexio-Assistenten. Er kann Kontakte, Offerten, Rechnungen und Zeiteinträge anlegen und ändern. Jede einzelne Änderung zeigt er zuerst als Vorschau, ausgeführt wird sie erst nach Ihrer Freigabe.",
    },
    {
      question: "Ist die KI-Nutzung verpflichtend?",
      answer:
        "Nein. Alle KI-Funktionen sind ausgeschaltet, bis ein Inhaber des Workspace sie aktiviert. Berichte, Filter und Export funktionieren vollständig ohne KI.",
    },
    {
      question: "Welcher KI-Anbieter wird verwendet und wo werden die Daten verarbeitet?",
      answer:
        "Anbieter ist derzeit OpenAI, über seinen europäischen Dienst, geregelt im Auftragsverarbeitungsvertrag. Die bexio-Daten und Berichte selbst speichern wir ausschliesslich in der Schweiz.",
    },
    {
      question: "Welche Daten sieht der KI-Anbieter?",
      answer:
        "In der Standardstufe die Frage, die Struktur des Datenmodells und Abfrageergebnisse mit höchstens 100 Zeilen je Abfrage, Personennamen nur pseudonymisiert. Kontaktdaten wie E-Mail, Telefon und Adresse, Bankverbindungen, Gesundheitsdaten und Zugangsdaten werden nie übermittelt. Unter jeder Antwort steht, was übermittelt wurde.",
    },
    {
      question: "Sehen andere Mitarbeitende meine Chats mit dem bexio-Assistenten?",
      answer: "Nein. Verknüpfungen und Chats des bexio-Assistenten sieht nur die jeweilige Person, auch die Inhaber des Workspace nicht.",
    },
  ],
}
