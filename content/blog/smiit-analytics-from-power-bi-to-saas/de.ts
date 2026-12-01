import type { BlogPostText } from "@/lib/blog"

const IMG = "/blog/smiit-analytics-from-power-bi-to-saas"

export const de: BlogPostText = {
  title: "Von individuellen Power-BI-Projekten zur SaaS-Plattform: Wie smiit Analytics für bexio entstanden ist",
  shortTitle: "smiit Analytics: Von Power BI zur SaaS",
  excerpt:
    "Was als Reihe individueller Power-BI-Projekte für bexio-Kunden begann, ist heute eine eigene Analytics-Plattform. Ein Erfahrungsbericht über ein Geschäftsmodell, das nicht funktionierte, die Architekturentscheidungen danach und das, was wir bei der Entwicklung mit KI-Agents gelernt haben.",
  metaTitle: "smiit Analytics: Von Power BI zur SaaS-Plattform für bexio",
  metaDescription:
    "Wie aus Power-BI-Projekten für bexio-Kunden eine SaaS-Plattform wurde: Geschäftsmodell, Architektur, Mandantentrennung, KI im Produkt und Entwicklung mit KI-Agents.",
  keywords: [
    "smiit Analytics",
    "bexio",
    "bexio Auswertungen",
    "Power BI",
    "SaaS",
    "Multi-Tenancy",
    "Row-Level-Security",
    "Semantic Layer",
    "Cube",
    "KI-Agents",
    "Softwareentwicklung mit KI",
  ],
  coverAlt: "Standardbericht in smiit Analytics, Seite «Übersicht» mit Kennzahlen, Umsatzverlauf, Top-Kunden und offenen Forderungen",
  blocks: [
    {
      type: "paragraph",
      text: "Die meisten Softwareprodukte entstehen nicht aus einer Idee am Reissbrett. Sie entstehen aus einem Muster, das man irgendwann nicht mehr übersehen kann. Bei uns war es eine Häufung von Anfragen aus einer Richtung, mit der wir nicht gerechnet hatten: Schweizer KMU, die ihre Daten aus bexio endlich vernünftig auswerten wollten.",
    },
    {
      type: "paragraph",
      text: "Dieser Beitrag erzählt, wie aus diesen Anfragen zunächst ein Power-BI-basiertes Produkt wurde, warum dieses Produkt wirtschaftlich an seine Grenzen stiess und wie wir smiit Analytics anschliessend als eigene SaaS-Plattform neu gebaut haben. Es geht um Architekturentscheidungen, um Fehler, die man erst mit echten Buchhaltungsdaten findet, und um die Frage, was KI-gestützte Softwareentwicklung in einem anspruchsvollen Projekt tatsächlich leistet und was nicht.",
    },
    {
      type: "heading",
      text: "Warum ausgerechnet bexio?",
    },
    {
      type: "paragraph",
      text: "smiit ist im Kern ein Dienstleister für Apps, Workflows und Analytics im Mittelstand. Unser Schwerpunkt lag lange auf Auftragsmanagement und individuellen Geschäftsanwendungen. Eine Software, die ausschliesslich in der Schweiz verbreitet ist, stand nicht auf unserem Radar.",
    },
    {
      type: "paragraph",
      text: "Zwischen Ende 2021 und Ende 2025 erreichten uns dann fünf bis sechs Anfragen, die sich konkret auf bexio bezogen. Das klingt nach wenig. Für ein einzelnes Drittsystem, noch dazu eines ausserhalb unseres Heimatmarkts, war es für uns aber bemerkenswert viel. Die Anfragen ähnelten sich stark: Die Daten liegen in bexio, das Tagesgeschäft läuft dort gut, aber für Auswertungen über Zeit, über Bereiche hinweg oder für die Steuerung des Unternehmens reicht das Bordmittel nicht.",
    },
    {
      type: "paragraph",
      text: "Im Nachhinein ist das Muster leicht zu erklären. bexio ist in der Schweiz weit verbreitet und meldete im Februar 2026 mehr als 100’000 KMU-Kunden. Diese Unternehmen haben Buchhaltung, Aufträge, Rechnungen, Projekte und Zeiterfassung in einem System. Damit liegen die Daten für ein gutes Controlling bereits vor, sie werden nur selten genutzt. Wer das einmal erkannt hat, sieht in jeder weiteren Anfrage nicht mehr ein Einzelprojekt, sondern einen Markt.",
      refs: [1],
    },
    {
      type: "heading",
      text: "Die erste Antwort: smiit Analytics auf Basis von Power BI",
    },
    {
      type: "paragraph",
      text: "Die naheliegende Reaktion war, das zu tun, was wir ohnehin gut konnten: Power BI. 2024 haben wir aus den bisherigen Projekten ein standardisiertes Produkt gebaut. Es bestand aus einem vollständigen Datenmodell für die bexio-Daten und einer grossen Zahl vorgefertigter Auswertungen. Ende 2025 kam es auf den bexio Marketplace.",
    },
    {
      type: "image",
      src: `${IMG}/screenshot-powerbi.webp`,
      width: 1523,
      height: 856,
      maxWidth: 960,
      alt: "Power-BI-Bericht «Verkauf – Rechnungen» der bisherigen Version von smiit Analytics: Rechnungsverlauf nach Monat, Rechnungen nach Status, ABC-Analyse der Rechnungen je Kunde und Rechnungen je Mitarbeiter",
      caption:
        "Die erste Version: ein standardisiertes Power-BI-Datenmodell mit vorgefertigten Berichten, eingerichtet in der Umgebung des Kunden.",
    },
    {
      type: "paragraph",
      text: "Das Produkt hatte echte Stärken:",
    },
    {
      type: "bullets",
      items: [
        "**Maximale Flexibilität.** Power BI ist ein ausgereiftes Werkzeug. Nahezu jede Auswertung liess sich umsetzen.",
        "**Datenhoheit beim Kunden.** Die Lösung wurde in der Umgebung des Kunden eingerichtet und dort betrieben.",
        "**Schneller Nutzen.** Mit den vorgefertigten Berichten war ein Grossteil des Standardbedarfs sofort abgedeckt.",
      ],
    },
    {
      type: "paragraph",
      text: "Die Schwächen zeigten sich nicht in der Technik, sondern im Geschäftsmodell.",
    },
    {
      type: "subheading",
      text: "Warum der Einmalpreis zur Falle wurde",
    },
    {
      type: "paragraph",
      text: "Weil die Lösung einmalig beim Kunden eingerichtet und dort gehostet wurde, hatten wir keine Kontrolle über Zugänge und Nutzung. Ein nutzungs- oder nutzerbasiertes Abo war damit praktisch nicht umsetzbar. Übrig blieb ein Einmalpreis.",
    },
    {
      type: "paragraph",
      text: "Hinzu kam: Fast jeder Kunde wollte Anpassungen. Und jede Anpassung war Entwicklungsarbeit, die wir nach Aufwand abrechnen mussten. Die Wünsche fielen dabei in zwei klar erkennbare Gruppen:",
    },
    {
      type: "bullets",
      items: [
        "**Operativ geführte Unternehmen** wollten vor allem Personalauswertungen. Gefragt waren Stundenrapporte, Auslastung und Soll-/Ist-Zeiten, oft kombiniert mit Automatisierungen wie dem regelmässigen Mailversand an Mitarbeitende.",
        "**Treuhänder und Buchhaltungsverantwortliche** interessierten sich für die Finanzdaten. Sie wollten Bilanz, Erfolgsrechnung und Kennzahlen genau so gegliedert sehen, wie sie es für ihre Mandate brauchen.",
      ],
    },
    {
      type: "paragraph",
      text: "Für viele Kunden, gerade kleinere, summierten sich Einmalpreis und Anpassungsaufwand auf einen Betrag, der zu ihrem Budget nicht passte. Wir hatten ein gutes Produkt mit einem Preismodell, das seine eigene Zielgruppe ausschloss.",
    },
    {
      type: "subheading",
      text: "Die Lehre dahinter",
    },
    {
      type: "paragraph",
      text: "Rückblickend standen wir mitten in einem Spannungsfeld, das in der Literatur gut beschrieben ist. Cusumano zeigt, wie sich das Softwaregeschäft vom Verkauf von Produktlizenzen hin zu Services und wiederkehrenden Erlösen verschiebt, und welche Folgen das für Margen und Geschäftsmodelle hat. Pine beschreibt unter dem Begriff Mass Customization die Herausforderung, individuelle Leistungen zu den Kosten eines Standardprodukts anzubieten.",
      refs: [2, 3],
    },
    {
      type: "paragraph",
      text: "Unser Power-BI-Produkt war an beiden Stellen falsch positioniert. Es war ein Produkt mit Projektlogik: standardisiert im Kern, aber jede Individualisierung kostete genauso viel wie im Projektgeschäft. Die Konsequenz war klar. Wir brauchten ein Produkt, bei dem Individualisierung nicht mehr Entwicklungsaufwand auf unserer Seite bedeutet.",
    },
    {
      type: "image",
      src: `${IMG}/business-model.webp`,
      width: 3509,
      height: 1496,
      maxWidth: 1040,
      alt: "Vergleich der Betriebsmodelle: Bisher wurde Power BI in jeder Kundenumgebung einzeln eingerichtet und angepasst, abgerechnet per Einmalpreis und Aufwand. Heute bedient eine zentral betriebene SaaS-Plattform viele bexio-Firmen per Abo, mit Standard und KI-Selfservice.",
      caption:
        "Vom Projekt mit Produktetikett zur echten SaaS: Erst der zentrale Betrieb macht ein faires Abo und Updates für alle möglich.",
    },
    {
      type: "heading",
      text: "Die Neuausrichtung: Was das neue Produkt leisten musste",
    },
    {
      type: "paragraph",
      text: "Bevor wir eine Zeile Code geschrieben haben, haben wir die Anforderungen neu formuliert. Die wichtigsten waren:",
    },
    {
      type: "numbered",
      items: [
        {
          title: "Echte SaaS statt Installation",
          description:
            "Eine zentral betriebene Anwendung, in der viele Kunden sicher voneinander getrennt arbeiten. Nur so werden Updates, Support und ein Abo-Modell überhaupt möglich.",
        },
        {
          title: "Ein faires, planbares Preismodell",
          description:
            "Ein Abonnement pro verbundener bexio-Firma und pro Nutzer, vertrieben über den bexio Marketplace, statt eines hohen Einmalpreises.",
        },
        {
          title: "Individualisierung ohne Entwicklungsaufwand",
          description:
            "Die Anpassungswünsche aus der Power-BI-Zeit sollten entweder im Standard enthalten sein oder vom Kunden selbst umgesetzt werden können.",
        },
        {
          title: "Keine Einrichtung beim Kunden",
          description: "Anmeldung, bexio verbinden, fertig. Die Daten sollen ohne manuelle Exporte automatisch aktuell bleiben.",
        },
        {
          title: "Datenschutz als Grundvoraussetzung",
          description:
            "Es geht um Buchhaltungs- und Personaldaten. Mandantentrennung, Verschlüsselung und nachvollziehbare Zugriffe sind hier nicht verhandelbar.",
        },
      ],
    },
    {
      type: "paragraph",
      text: "Aus Anforderung 3 folgte die wichtigste Produktentscheidung: Wir kombinieren einen starken Standard mit KI-Unterstützung. Die typischen Wünsche aus der Power-BI-Zeit, also Stunden, Auslastung, Bilanz, Erfolgsrechnung und Kennzahlen, haben wir direkt im Standardbericht abgebildet. Für alles, was darüber hinausgeht, können Kunden ihre Berichte selbst erstellen und anpassen, auf Wunsch mit Hilfe einer KI, die Fragen an die Daten beantwortet und Berichte bearbeitet. So lassen sich auch sehr individuelle Anforderungen in einem Standardprodukt abbilden.",
    },
    {
      type: "subheading",
      text: "Warum nicht einfach Power BI Embedded?",
    },
    {
      type: "paragraph",
      text: "Die Frage lag nahe, und wir haben sie ernsthaft geprüft. Power BI Embedded ist für klassische Berichte stark. Für unser Ziel hätte es uns aber an ein Lizenz- und Einbettungsmodell gebunden, das wir nicht kontrollieren, und damit genau die Kostenstruktur zurückgebracht, der wir entkommen wollten. Auch das Einbetten eines Open-Source-BI-Tools wie Metabase oder Superset haben wir verworfen: Es fühlt sich für Anwender schnell wie ein Fremdkörper an und lässt kaum Raum für eine KI, die tief in Datenmodell und Berichte integriert ist.",
    },
    {
      type: "paragraph",
      text: "Wir haben uns deshalb für eine eigene Anwendung entschieden, gebaut auf bewährten Open-Source-Bausteinen.",
    },
    {
      type: "heading",
      text: "Die Architektur im Überblick",
    },
    {
      type: "paragraph",
      text: "Der Datenfluss lässt sich in fünf Stufen beschreiben:",
    },
    {
      type: "image",
      src: `${IMG}/architecture.webp`,
      width: 3840,
      height: 1329,
      maxWidth: 1040,
      alt: "Datenfluss von smiit Analytics: Die bexio API wird vom .NET-Sync-Worker gelesen, in PostgreSQL über die Schemas raw, staging und mart (Sternschema) aufbereitet, im Semantic Layer Cube modelliert und in der Web-App (Next.js, ASP.NET Core) angezeigt. KI-Funktionen bearbeiten Berichte über Cube und erkunden das mart-Schema nur lesend. Alles läuft auf Microsoft Azure.",
      caption:
        "Von der bexio API bis zum Bericht: eine Datenbank mit getrennten Schemas, ein zentraler Semantic Layer und Row-Level-Security auf jeder analytischen Tabelle.",
    },
    {
      type: "table",
      headers: ["Schicht", "Technologie", "Aufgabe"],
      rows: [
        [
          "Datenanbindung",
          ".NET Worker Service",
          "Lädt rund 35 Objekttypen aus bexio: Buchhaltung, Aufträge, Rechnungen, Bank, Projekte, Zeiten, Personal",
        ],
        [
          "Rohdaten & Staging",
          "PostgreSQL (raw, staging)",
          "Speichert die Originalantworten unverändert und überführt sie in typisierte Tabellen",
        ],
        ["Analytisches Modell", "PostgreSQL (mart)", "Sternschema mit Fakten und Dimensionen, aufbereitet für Auswertungen"],
        ["Semantic Layer", "Cube", "Definiert Kennzahlen, Beziehungen und Zeitlogik zentral, eine Abfragesprache für Berichte und KI"],
        ["Anwendung", "Next.js/React, ASP.NET Core API", "Berichte, Filter, Bearbeitung, Benutzerverwaltung, KI-Funktionen"],
        ["Betrieb", "Microsoft Azure", "Container-basiert, automatisierte Deployments über getrennte Umgebungen"],
      ],
    },
    {
      type: "paragraph",
      text: "Das analytische Modell folgt der dimensionalen Modellierung nach Kimball und Ross: Fakten wie Buchungen, Rechnungspositionen oder Zeiteinträge werden über gemeinsame Dimensionen wie Datum, Kunde, Konto oder Projekt verbunden. So können Umsatz, offene Posten und Stunden in einem Bericht gemeinsam gefiltert werden, ohne dass jede Kombination einzeln programmiert werden muss.",
      refs: [4],
    },
    {
      type: "image",
      src: `${IMG}/star-schema.webp`,
      width: 3600,
      height: 1500,
      maxWidth: 940,
      alt: "Vereinfachtes Sternschema: Die Fakten Buchungen, Rechnungen und Zeiteinträge teilen sich die Dimensionen Datum, Währung, Kunde, Konto, Projekt und Mitarbeitende.",
      caption:
        "Gemeinsame Dimensionen verbinden die Fakten. Vereinfachter Ausschnitt: Das Modell umfasst rund 20 Fakten und 17 Dimensionen.",
    },
    {
      type: "paragraph",
      text: "Berichte sind in smiit Analytics keine fest programmierten Seiten, sondern deklarative Definitionen: Welche Visualisierung zeigt welche Kennzahl nach welcher Dimension. Das hat einen weitreichenden Vorteil. Was als Daten beschrieben ist, kann validiert, versioniert und verglichen werden, und es kann von einer KI bearbeitet werden, ohne dass Code entsteht.",
    },
    {
      type: "heading",
      text: "Die grössten Herausforderungen und wie wir sie gelöst haben",
    },
    {
      type: "subheading",
      text: "1. Mandantentrennung, die auch bei Fehlern hält",
    },
    {
      type: "paragraph",
      text: "In einer SaaS-Anwendung teilen sich viele Kunden dieselbe Infrastruktur. Das ist wirtschaftlich der Kern des Modells, und gleichzeitig das grösste Risiko. Bezemer und Zaidman weisen darauf hin, dass eine falsche Architekturentscheidung bei der Mandantenfähigkeit schnell zum Wartungsproblem wird. Die Architektur von Force.com zeigt, wie weit ein konsequent geteiltes Modell tragen kann, wenn die Trennung im Fundament verankert ist. Microsoft beschreibt in seinem Architekturleitfaden die Bandbreite von vollständig isolierten bis vollständig geteilten Modellen und die jeweiligen Kompromisse.",
      refs: [5, 6, 7],
    },
    {
      type: "paragraph",
      text: "Wir haben uns für ein geteiltes Modell mit mehreren Verteidigungslinien entschieden:",
    },
    {
      type: "bullets",
      items: [
        "**Die Datenbank ist die letzte Instanz.** Jede analytische Tabelle ist durch PostgreSQL Row-Level-Security geschützt. Diese Regeln gelten auch für den Eigentümer der Tabelle (`FORCE ROW LEVEL SECURITY`). Ein vergessener Filter im Anwendungscode führt damit nicht zu einem Datenleck, sondern zu einem leeren Ergebnis.",
        "**Der Kontext reist mit jeder Abfrage.** Welche bexio-Firma abgefragt wird, setzt die Anwendung pro Transaktion. Damit kann bei geteilten Datenbankverbindungen kein Kontext von einer Anfrage in die nächste «durchsickern».",
        "**Die Grenze liegt bei der Datenquelle.** Isoliert wird nicht der einzelne Bericht, sondern die verbundene bexio-Firma. Diese Entscheidung haben wir früh korrigiert. Sie macht es möglich, dass mehrere Berichte und Nutzer auf dieselbe Datenquelle zugreifen, ohne die Trennung aufzuweichen.",
        "**Tests beweisen die Trennung.** Automatisierte Tests versuchen gezielt, auf Daten anderer Mandanten zuzugreifen, und müssen daran scheitern.",
      ],
      itemRefs: {
        "0": [8],
      },
    },
    {
      type: "image",
      src: `${IMG}/tenant-isolation.webp`,
      width: 3840,
      height: 1034,
      maxWidth: 1040,
      alt: "Drei Verteidigungslinien der Mandantentrennung: Berechtigung auf die Datenquelle, Kontext je Transaktion und Row-Level-Security mit FORCE. In der Datenbank sind für eine Anfrage von Firma A nur die Zeilen von Firma A sichtbar; Isolationstests prüfen gezielt Fremdzugriffe.",
      caption:
        "Mehrere Verteidigungslinien: Selbst wenn der Anwendungscode einen Filter vergisst, sieht eine Anfrage von Firma A nur die Zeilen von Firma A.",
    },
    {
      type: "paragraph",
      text: "Dasselbe Prinzip gilt für den Plattformbetrieb. Auch Administratoren von smiit sehen keine Kundendaten, solange der Kunde keinen zeitlich befristeten und protokollierten Supportzugang freigibt.",
    },
    {
      type: "subheading",
      text: "2. Die bexio-Anbindung: robust statt schnell",
    },
    {
      type: "paragraph",
      text: "Eine Schnittstelle «anzubinden» ist schnell erledigt. Sie so anzubinden, dass die Daten vieler Kunden mehrmals täglich zuverlässig synchronisiert werden, ist eine andere Aufgabe. Einige Punkte, die uns beschäftigt haben:",
    },
    {
      type: "bullets",
      items: [
        "**Inkrementell, wo möglich.** Wo die API es erlaubt, laden wir nur geänderte Datensätze, mit einem Überlappungsfenster als Sicherheitsnetz. Wo das nicht geht, laden wir vollständig und verwerfen unveränderte Datensätze über einen Hash-Vergleich.",
        "**Gelöschte Daten erkennen.** Inkrementelle Abfragen liefern keine Löschungen. In regelmässigen Abständen gleichen wir deshalb vollständig ab, damit gelöschte Belege nicht dauerhaft in den Auswertungen verbleiben.",
        "**Faire Lastverteilung.** Die API-Limits gelten pro verbundener Firma. Wir begrenzen die Parallelität pro Verbindung und insgesamt, respektieren die Wartezeiten, die die API vorgibt, und verteilen automatische Aktualisierungen mit einem zufälligen Versatz, damit nicht alle Kunden zur vollen Stunde gleichzeitig synchronisieren.",
        "**Zeit ist nicht gleich Zeit.** Zeitstempel kommen ohne Zeitzonenangabe in Schweizer Ortszeit. Wer sie als UTC interpretiert, verschiebt Daten um ein bis zwei Stunden, und zweimal im Jahr zusätzlich durch die Sommerzeit.",
      ],
    },
    {
      type: "paragraph",
      text: "Aus Kundensicht stecken dahinter ganz einfache Einstellungen: Jede Datenquelle wird zu frei wählbaren Uhrzeiten automatisch aktualisiert, und eine manuelle Aktualisierung ist jederzeit möglich. Ein tägliches Budget an Aktualisierungen hält die Last und damit die Betriebskosten planbar. Auch das ist eine Voraussetzung für einen fairen Abopreis.",
    },
    {
      type: "image",
      src: `${IMG}/refresh-schedule.webp`,
      width: 1950,
      height: 753,
      maxWidth: 1040,
      alt: "Einstellungen «Automatische Aktualisierung» einer Datenquelle: Raster mit 24 Uhrzeiten, davon 05:00 und 12:00 gewählt (2 von 8). Darunter die nächste Aktualisierung ab 08.10.2026, 05:00 (Europe/Zurich), heute genutzt 0 von 12 automatischen, davon 0 durch die KI, sowie die Option «Alles neu laden», einmal pro Tag möglich.",
      caption:
        "Aktualisierung aus Kundensicht: bis zu acht frei wählbare Uhrzeiten, ein tägliches Kontingent und bei Bedarf ein vollständiges Neuladen.",
    },
    {
      type: "subheading",
      text: "3. Eine bewusste Abweichung vom Standard-Stack",
    },
    {
      type: "paragraph",
      text: "Für die Transformation von Rohdaten in das analytische Modell ist dbt heute der De-facto-Standard. Wir haben damit begonnen und uns nach nur einer Woche wieder davon verabschiedet.",
    },
    {
      type: "paragraph",
      text: "Der Grund war eine zentrale Anforderung: Eine Synchronisation muss **durchgängig** wirken. Wenn ein Kunde auf «Aktualisieren» klickt, sollen nicht nur die Rohdaten neu geladen werden. Genau die Daten dieses Kunden sollen bis in den Bericht durchgerechnet werden, und zwar sofort. dbt ist als Batch-Werkzeug konzipiert, das ganze Modelle neu baut. Es hätte ausserdem eine zweite Laufzeitumgebung und ein zweites Berechtigungskonzept neben die Row-Level-Security gestellt.",
    },
    {
      type: "flow",
      steps: [
        "Kunde klickt auf «Aktualisieren»",
        "Sync-Worker lädt geänderte Daten aus bexio (raw)",
        "Typisierung in staging",
        "SQL-Schritte bauen das Sternschema (mart)",
        "Alles pro Datenquelle in einer Transaktion",
        "Bericht zeigt sofort die neuen Zahlen",
      ],
    },
    {
      type: "paragraph",
      text: "Wir haben die Transformation deshalb als geordnete Abfolge von SQL-Schritten in den .NET-Worker integriert. Sie läuft pro Datenquelle in einer Transaktion, schreibt nur tatsächlich geänderte Zeilen und überspringt sich selbst, wenn sich nichts geändert hat. Das war mehr Eigenentwicklung, als uns lieb war. Aber es ist die Stelle, an der sich die Architektur nach dem Produkt richtet und nicht umgekehrt.",
    },
    {
      type: "subheading",
      text: "4. Zahlen, die plausibel aussehen und trotzdem falsch sind",
    },
    {
      type: "paragraph",
      text: "Das war die lehrreichste Kategorie von Problemen. Ein Absturz fällt sofort auf. Eine Bilanzsumme, die um den Faktor drei zu hoch ist, fällt womöglich erst dem Treuhänder auf. Einige Beispiele, die wir erst mit echten Daten gefunden haben:",
    },
    {
      type: "bullets",
      items: [
        "**Eröffnungsbilanzen pro Geschäftsjahr.** bexio bucht die Eröffnungssalden in jedem Geschäftsjahr neu. Eine Bilanzabfrage, die nicht auf ein Geschäftsjahr eingeschränkt ist, summiert diese Salden über alle Jahre und bläht das Ergebnis entsprechend auf. Unsere Lösung ist bewusst streng: Solche Abfragen werden vom Semantic Layer abgelehnt, bevor sie die Datenbank erreichen.",
        "**Top-N-Listen mit leeren Einträgen.** PostgreSQL sortiert fehlende Werte bei absteigender Sortierung zuerst ein. Eine «Top 10 Kunden nach Umsatz» zeigte dadurch in bestimmten Kombinationen Kunden ohne Umsatz ganz oben.",
        "**Vorjahresvergleiche mit 0 % Wachstum.** Wird ein Vorjahresvergleich nach der Jahres-Dimension statt nach einer echten Zeitachse gruppiert, vergleicht er jedes Jahr mit sich selbst. Das Ergebnis ist mathematisch korrekt und fachlich wertlos.",
        "**Fremdwährungen.** Jeder Betrag wird in Originalwährung und in Buchungswährung geführt, umgerechnet mit dem Kurs, der am Belegdatum gültig war, und nicht mit dem heutigen.",
      ],
    },
    {
      type: "paragraph",
      text: "Das gemeinsame Muster: Fachliche Regeln der Buchhaltung gehören an **eine** zentrale Stelle, und wo sie verletzt werden könnten, muss das System lieber ablehnen als raten. Diese Haltung prägt auch den Umgang mit KI.",
    },
    {
      type: "subheading",
      text: "5. Individuelle Anforderungen im Standardprodukt, mit KI",
    },
    {
      type: "paragraph",
      text: "Hier schliesst sich der Kreis zur Power-BI-Zeit. Die häufigsten Anpassungswünsche sind heute Teil des Standards. Jeder neue Arbeitsbereich startet mit einem Bericht, der Übersicht, Verkauf, Einkauf, Erfolgsrechnung, Bilanz, Arbeitszeiten, Projekte und Cashflow abdeckt. Dazu kommt ein Katalog betriebswirtschaftlicher Kennzahlen, von Liquiditätsgraden über EBITDA-Marge bis zur Eigenkapitalrendite.",
    },
    {
      type: "image",
      src: `${IMG}/screenshot-standard-report.webp`,
      width: 1916,
      height: 941,
      maxWidth: 1040,
      alt: "Standardbericht in smiit Analytics, Seite «Übersicht»: Kennzahlen zu Umsatz, Ergebnis, Zahlungseingängen und offenen Forderungen, Umsatz je Monat mit Vorjahr, Top-Kunden nach Umsatz, Ertrag, Aufwand und Ergebnis je Monat sowie Umsatz bezahlt und offen; links die Navigation von Verkauf bis Cashflow",
      caption:
        "Der Standardbericht deckt ab, was früher individuell entwickelt wurde: von der Übersicht bis zu Bilanz, Arbeitszeiten und Cashflow.",
    },
    {
      type: "paragraph",
      text: "Für die Kennzahlen muss festgelegt werden, welche Konten in welche Grösse einfliessen. Das ist genau die Arbeit, die früher Anpassungsaufwand verursacht hat. Heute schlägt das System die Zuordnung anhand der Kontenbereiche des Schweizer KMU-Kontenrahmens vor und nutzt bei unklaren Konten eine KI. Der Kunde prüft und bestätigt nur noch.",
    },
    {
      type: "image",
      src: `${IMG}/account-mapping.webp`,
      width: 1950,
      height: 1017,
      maxWidth: 1040,
      alt: "Einstellungen «Kennzahlen»: Bilanzkennzahlen wie Liquide Mittel (788.89), Liquiditätsgrad 1 (10.1 %), Working Capital (19’375.95) oder Debitorenfrist (303 d) und Erfolgsrechnungskennzahlen wie EBIT, EBITDA, Gesamtkapitalrentabilität (92.6 %) oder Materialaufwand (5’111.89), jeweils mit der Anzahl zugeordneter Konten und dem Hinweis «automatisch»; oben rechts die Schaltfläche «Neu vorschlagen».",
      caption:
        "Kontenzuordnung: Jede Kennzahl erhält ihre Konten automatisch zugeordnet, die Beträge rechnen sich live. Der Kunde prüft und passt bei Bedarf an.",
    },
    {
      type: "image",
      src: `${IMG}/screenshot-report-editor.webp`,
      width: 889,
      height: 995,
      maxWidth: 600,
      alt: "Bericht-Editor in smiit Analytics: Für das Diagramm «Top-Kunden nach Umsatz» sind Balkendiagramm, die Kennzahl Umsatz als Wert und Kontakt als Kategorie gewählt; darunter der Kennzahlenkatalog mit Rechnungskennzahlen wie Neukundenumsatz, Offener Rechnungsbetrag oder Mahnquote",
      caption:
        "Selbst anpassen statt beauftragen: Visualisierung wählen und Kennzahlen aus dem Katalog zuordnen, ohne Entwicklungsaufwand.",
    },
    {
      type: "paragraph",
      text: "Darüber hinaus gibt es zwei KI-Funktionen, die wir bewusst unterschiedlich abgesichert haben:",
    },
    {
      type: "bullets",
      items: [
        "**Berichte erstellen und bearbeiten.** Die KI arbeitet ausschliesslich über das definierte semantische Modell und verändert Berichtsdefinitionen, keinen Code. Änderungen landen zunächst in einem Entwurf. Gespeichert wird erst, wenn der Anwender zustimmt.",
        "**Daten frei erkunden.** Für Fragen, die kein Bericht vorhersieht («Welche Kunden haben ein Zahlungsziel über 60 Tage und eine offene Mahnung, nach Kanton?»), darf die KI lesende Abfragen erzeugen. Diese laufen über eine eigene, rein lesende Datenbankrolle, eine Positivliste erlaubter Tabellen und in einer schreibgeschützten Transaktion, zusätzlich zur Row-Level-Security.",
      ],
    },
    {
      type: "image",
      src: `${IMG}/ai-lanes.webp`,
      width: 3600,
      height: 1650,
      maxWidth: 1040,
      alt: "Zwei KI-Lanes: Beim Bearbeiten von Berichten ändert die KI nur die Berichtsdefinition über den Semantic Layer, das Ergebnis landet im Entwurf und wird erst nach Bestätigung zum Bericht. Beim freien Erkunden erzeugt die KI lesende Abfragen, die vier Schranken passieren: lesende Datenbankrolle, Positivliste, schreibgeschützte Transaktion und Row-Level-Security; das Ergebnis ist als ungeprüfte Rohdaten gekennzeichnet.",
      caption:
        "Zwei Wege, zwei Sicherheitsniveaus: Was in Berichten landet, läuft immer über das geprüfte Modell. Freies Erkunden ist erlaubt, aber abgeschottet.",
    },
    {
      type: "image",
      src: `${IMG}/ai-report-editing.webp`,
      width: 1950,
      height: 1054,
      maxWidth: 1040,
      alt: "Berichte bearbeiten mit KI in drei Schritten: 1. Anweisung im Chat «Bitte zeige mir Cashflow und Deckungsbeitrag auf der Übersichtsseite und auch im Graphen als Entwicklung an.» 2. Der Editor arbeitet am Bericht. 3. Die KI erklärt die Änderungen, weist darauf hin, dass der Deckungsbeitrag wegen fehlender interner Kostensätze leer ist, und listet vier Vorschläge für die Ansicht; übermittelt wurden 8 Zeilen und 0 Pseudonyme.",
      caption: "Berichte bearbeiten mit KI: Die KI arbeitet im Editor und liefert Vorschläge. Angewendet wird erst mit «Übernehmen».",
    },
    {
      type: "image",
      src: `${IMG}/ai-report-result.webp`,
      width: 1950,
      height: 1050,
      maxWidth: 1040,
      alt: "Übersicht vorher und nachher: Die KPI-Karte «Zahlungseingänge» (CHF 3’722.03) wird zu «Netto-Cashflow» (CHF 588.89), der Graph «Ertrag, Aufwand und Ergebnis je Monat» wird zu «Netto-Cashflow und Deckungsbeitrag je Monat». Der Deckungsbeitrag bleibt leer, weil interne Kostensätze fehlen.",
      caption:
        "Das Ergebnis auf der Übersicht. Der Deckungsbeitrag bleibt leer, bis interne Kostensätze erfasst sind: lieber leer als falsch.",
    },
    {
      type: "image",
      src: `${IMG}/ai-exploration.webp`,
      width: 1950,
      height: 1200,
      maxWidth: 1040,
      alt: "Daten frei erkunden in drei Schritten: 1. Frage, wie sich Netto-Cashflow und Deckungsbeitrag berechnen und welche bexio-Konten oder Buchungen herangezogen wurden. 2. Der Analyst prüft die Daten. 3. Antwort mit Herleitung: Netto-Cashflow CHF 588.89 aus CHF 3’722.03 Zuflüssen und CHF 3’133.14 Abflüssen auf dem Bankkonto «Example Bank»; der Deckungsbeitrag ist leer, nicht CHF 0, weil keine internen Kostensätze hinterlegt sind. Dazu eine Tabelle der Bankzuflüsse je Monat, gekennzeichnet als ungeprüfte Rohdaten.",
      caption:
        "Daten frei erkunden: Die KI legt offen, wie sie rechnet und welche bexio-Daten sie nutzt. Das Ergebnis ist als ungeprüfte Rohdaten gekennzeichnet.",
    },
    {
      type: "paragraph",
      text: "Warum diese Trennung? Die Forschung zu natürlichsprachlichen Datenbankabfragen zeigt, dass unternehmenstaugliche Text-zu-SQL-Übersetzung trotz grosser Sprachmodelle noch nicht gelöst ist. Komplexe Schemata und mehrdeutige Begriffe führen zu Abfragen, die plausibel wirken, aber nicht das Gemeinte berechnen. «Umsatz» ist in einer Buchhaltung eben keine Spalte, sondern eine Regel.",
      refs: [9],
    },
    {
      type: "paragraph",
      text: "Und jede Stelle, an der ein Sprachmodell Abfragen erzeugt, ist potenziell ein Angriffspunkt für Prompt Injection. Das Risiko führt die OWASP-Liste für LLM-Anwendungen an erster Stelle. Was im Bericht landet und geteilt wird, läuft deshalb immer über das geprüfte Modell. Freies Erkunden ist erlaubt, aber abgeschottet.",
      refs: [10],
    },
    {
      type: "paragraph",
      text: "Die KI-Nutzung ist pro Arbeitsbereich budgetiert und kann abgeschaltet werden.",
    },
    {
      type: "heading",
      text: "Entwickeln mit KI-Agents: ein ehrlicher Erfahrungsbericht",
    },
    {
      type: "paragraph",
      text: "smiit Analytics ist in rund drei Monaten entstanden. Die erste Zeile Code wurde Mitte Juni 2026 geschrieben, Mitte September waren Datenanbindung, Datenmodell, Berichtsumgebung, KI-Funktionen, Benutzerverwaltung und Betriebsoberfläche umgesetzt.",
    },
    {
      type: "grid",
      items: [
        {
          title: "~3 Monate",
          description: "von der ersten Zeile Code bis zur fertigen Plattform",
        },
        {
          title: "4 Sprachen",
          description: "Deutsch, Englisch, Französisch, Italienisch",
        },
        {
          title: "22 Architekturentscheidungen",
          description: "dokumentiert als Architecture Decision Records",
        },
        {
          title: "~1’800 Tests",
          description: "automatisiert, inklusive gezielter Isolationstests",
        },
      ],
    },
    {
      type: "paragraph",
      text: "Ohne KI-Coding-Agents wäre das in diesem Zeitraum nicht möglich gewesen. Die Geschwindigkeit ist aber nur ein Teil der Geschichte.",
    },
    {
      type: "subheading",
      text: "Was die Studienlage sagt",
    },
    {
      type: "paragraph",
      text: "Die Forschung zeichnet kein eindeutiges Bild. In einem kontrollierten Experiment lösten Entwickler mit GitHub Copilot eine abgegrenzte Programmieraufgabe um 55.8 % schneller. Eine randomisierte Studie von METR mit erfahrenen Open-Source-Entwicklern in grossen, gewachsenen Codebasen kam dagegen zu dem Ergebnis, dass KI-Werkzeuge die Bearbeitungszeit um 19 % verlängerten. Die Teilnehmenden selbst hatten eine Beschleunigung erwartet und auch im Nachhinein wahrgenommen. Der DORA-Report 2025 fasst die Lage so zusammen: KI wirkt als Verstärker. Starke Teams werden besser, bestehende Probleme werden grösser.",
      refs: [11, 12, 13],
    },
    {
      type: "paragraph",
      text: "Unsere Erfahrung passt zu dieser Lesart, und sie erklärt, warum es bei uns funktioniert hat.",
    },
    {
      type: "subheading",
      text: "Was bei uns den Unterschied gemacht hat",
    },
    {
      type: "bullets",
      items: [
        "**Architekturentscheidungen bleiben beim Menschen.** Jede grundlegende Entscheidung, etwa zur Mandantentrennung, zum Ersatz von dbt oder zur Absicherung der KI-Funktionen, haben wir als Architecture Decision Record dokumentiert: Kontext, Optionen, Entscheidung, Konsequenzen. Die KI hat Optionen ausgearbeitet und Konsequenzen aufgezeigt. Entschieden haben wir. Diese Dokumente waren zugleich der wichtigste Kontext für die Agents, denn eine KI, die die Gründe einer Entscheidung kennt, hält sich deutlich zuverlässiger daran.",
        "**Tests sind die Leitplanken.** Gerade bei Mandantentrennung und Kennzahlenlogik haben wir Regeln nicht nur beschrieben, sondern als Tests festgeschrieben. Eine Änderung, die eine Regel bricht, fällt sofort auf, egal ob sie von einem Menschen oder einer KI stammt.",
        "**Systematische Review-Runden.** In regelmässigen Abständen haben wir den gesamten Stand gezielt auf Sicherheit, Performance und fachliche Korrektheit geprüft. Jeder Befund bekam eine Kennung, wurde behoben und mit einem Test abgesichert. Ein Grossteil der oben beschriebenen «plausibel falschen» Zahlen wurde in solchen Runden gefunden.",
        "**Fachwissen ist nicht delegierbar.** Dass bexio Eröffnungssalden jährlich neu bucht oder wie Treuhänder eine Bilanz gegliedert sehen wollen, weiss keine KI von allein. Die Erfahrung aus vier Jahren bexio-Projekten war die eigentliche Grundlage, auf der die Geschwindigkeit überhaupt sinnvoll nutzbar wurde.",
      ],
      itemRefs: {
        "0": [14],
      },
    },
    {
      type: "subheading",
      text: "Wo wir aufpassen mussten",
    },
    {
      type: "paragraph",
      text: "Hohe Geschwindigkeit erzeugt auch schnell technische Schulden. Cunningham, der den Begriff geprägt hat, beschreibt schon 1992, dass etwas Schuld die Entwicklung beschleunigt, solange sie zeitnah zurückgezahlt wird. Mit KI-Agents gilt das verstärkt. Code entsteht schneller, als man ihn lesen kann. Lösungen sehen auf den ersten Blick vollständig aus, auch wenn ein Randfall fehlt. Und Dokumentation veraltet, wenn man sie nicht aktiv mitpflegt. Wir haben früh angefangen, Aufräumen als festen Teil jeder Phase einzuplanen, etwa beim Zusammenfassen von Datenbankmigrationen oder bei der Konsolidierung des semantischen Modells von 29 auf 9 zentrale Sichten.",
      refs: [15],
    },
    {
      type: "paragraph",
      text: "Unser Fazit zu diesem Punkt: KI-Agents haben uns nicht die Denkarbeit abgenommen, aber einen Grossteil der Schreibarbeit. Wer klar weiss, was er bauen will, und die Qualität konsequent absichert, kann damit in Wochen umsetzen, wofür früher Monate nötig waren.",
    },
    {
      type: "heading",
      text: "Was wir gelernt haben",
    },
    {
      type: "numbered",
      items: [
        {
          title: "Das Geschäftsmodell ist Teil der Architektur",
          description:
            "Unser erstes Produkt ist nicht an der Technik gescheitert, sondern daran, dass sein Betriebsmodell kein faires Preismodell zuliess.",
        },
        {
          title: "Individualisierung muss skalieren",
          description:
            "Ein Standardprodukt, bei dem jede Anpassung Entwicklungsaufwand bedeutet, ist ein Projektgeschäft mit anderem Etikett.",
        },
        {
          title: "Mandantentrennung gehört in die Datenbank",
          description: "Anwendungscode ist die erste Verteidigungslinie, aber nicht die letzte.",
        },
        {
          title: "Lieber ablehnen als falsch rechnen",
          description: "In der Finanzanalyse ist eine Fehlermeldung besser als eine plausible, falsche Zahl.",
        },
        {
          title: "Standards sind Empfehlungen, keine Pflicht",
          description: "dbt ist ein hervorragendes Werkzeug, es passte nur nicht zu unserer zentralen Anforderung.",
        },
        {
          title: "KI braucht Leitplanken, im Produkt wie in der Entwicklung",
          description: "In beiden Fällen gilt: klare Grenzen, nachvollziehbare Entscheidungen, Tests.",
        },
        {
          title: "Domänenwissen ist der eigentliche Wettbewerbsvorteil",
          description: "Code lässt sich heute schnell schreiben. Zu wissen, welcher Code der richtige ist, lässt sich nicht beschleunigen.",
        },
      ],
    },
    {
      type: "heading",
      text: "Fazit und Ausblick",
    },
    {
      type: "paragraph",
      text: "smiit Analytics ist das Ergebnis eines Umwegs, der sich gelohnt hat. Die Power-BI-Version hat uns gezeigt, was bexio-Kunden wirklich brauchen, und gleichzeitig, wie man es ihnen nicht verkaufen sollte. Die neue Plattform nimmt beides auf: Sie bildet den typischen Bedarf im Standard ab und ermöglicht individuelle Auswertungen, ohne dass dafür Entwicklungsaufwand entsteht.",
    },
    {
      type: "paragraph",
      text: "smiit Analytics wird in Kürze über den bexio Marketplace verfügbar sein, als Abonnement pro verbundener bexio-Firma und Nutzer. Wir freuen uns darauf, die Plattform gemeinsam mit den ersten Kunden weiterzuentwickeln. Und wir sind ehrlich gesagt ein wenig stolz darauf, was in den letzten Monaten entstanden ist.",
    },
  ],
  faq: [
    {
      question: "Für wen ist smiit Analytics gedacht?",
      answer:
        "Für Schweizer KMU, die bexio nutzen und ihre Finanz-, Verkaufs-, Projekt- und Personaldaten auswerten wollen, sowie für Treuhänder, die ihre Mandanten mit aussagekräftigen Auswertungen unterstützen.",
    },
    {
      question: "Was unterscheidet die neue Version von der bisherigen Power-BI-Lösung?",
      answer:
        "Die bisherige Lösung wurde beim Kunden installiert und einmalig bezahlt, Anpassungen wurden nach Aufwand abgerechnet. Die neue Version ist eine zentral betriebene SaaS-Anwendung mit Abonnement. Individuelle Auswertungen erstellen Kunden selbst, auf Wunsch mit KI-Unterstützung.",
    },
    {
      question: "Welche Daten aus bexio werden ausgewertet?",
      answer:
        "Rund 35 Objekttypen, darunter Buchhaltung und Kontenplan, Rechnungen, Offerten und Aufträge, Einkauf und Ausgaben, Bank, Projekte, Zeiterfassung sowie Personaldaten, sofern die entsprechenden Berechtigungen erteilt werden.",
    },
    {
      question: "Wie aktuell sind die Daten?",
      answer:
        "Jede Datenquelle wird zu frei wählbaren Uhrzeiten automatisch aktualisiert. Zusätzlich ist eine manuelle Aktualisierung möglich.",
    },
    {
      question: "Wie werden die Daten geschützt?",
      answer:
        "Die Daten jedes Kunden sind auf Datenbankebene durch Row-Level-Security getrennt, Zugangsdaten zu bexio werden verschlüsselt gespeichert, und auch Administratoren erhalten nur mit ausdrücklicher, befristeter Freigabe des Kunden Zugriff.",
    },
    {
      question: "Ist die KI-Nutzung verpflichtend?",
      answer:
        "Nein. Die KI-Funktionen sind pro Arbeitsbereich budgetiert und lassen sich abschalten. Alle Standardberichte funktionieren ohne KI.",
    },
    {
      question: "Braucht man Power BI oder andere Lizenzen?",
      answer: "Nein. smiit Analytics läuft vollständig im Browser, eine zusätzliche Software oder Lizenz ist nicht erforderlich.",
    },
  ],
  sources: [
    {
      title: "bexio AG (2026): 100’000 Schweizer KMU setzen für ihre Administration auf bexio. Medienmitteilung vom 18.02.2026",
      url: "https://www.presseportal.ch/de/pm/100058603/100938493",
    },
    {
      title: "Cusumano (2008): The Changing Software Business – Moving from Products to Services (IEEE Computer, 41(1))",
      url: "https://doi.org/10.1109/MC.2008.29",
    },
    {
      title: "Pine (1993): Mass Customization – The New Frontier in Business Competition (Harvard Business School Press)",
    },
    {
      title: "Kimball & Ross (2013): The Data Warehouse Toolkit – The Definitive Guide to Dimensional Modeling, 3. Auflage (Wiley)",
    },
    {
      title: "Bezemer & Zaidman (2010): Multi-Tenant SaaS Applications – Maintenance Dream or Nightmare? (EVOL/IWPSE, ACM)",
      url: "https://doi.org/10.1145/1862372.1862393",
    },
    {
      title: "Weissman & Bobrowski (2009): The Design of the Force.com Multitenant Internet Application Development Platform (ACM SIGMOD)",
      url: "https://doi.org/10.1145/1559845.1559942",
    },
    {
      title: "Microsoft Azure Architecture Center: Tenancy Models for a Multitenant Solution",
      url: "https://learn.microsoft.com/en-us/azure/architecture/guide/multitenant/considerations/tenancy-models",
    },
    {
      title: "PostgreSQL 16 Documentation, Kapitel 5.8: Row Security Policies",
      url: "https://www.postgresql.org/docs/16/ddl-rowsecurity.html",
    },
    {
      title: "Floratou et al. (2024): NL2SQL is a Solved Problem... Not! (CIDR 2024)",
      url: "https://www.cidrdb.org/cidr2024/papers/p74-floratou.pdf",
    },
    {
      title: "OWASP Gen AI Security Project (2025): OWASP Top 10 for LLM Applications 2025 – LLM01: Prompt Injection",
      url: "https://genai.owasp.org/llm-top-10/",
    },
    {
      title: "Peng, Kalliamvakou, Cihon & Demirer (2023): The Impact of AI on Developer Productivity – Evidence from GitHub Copilot",
      url: "https://arxiv.org/abs/2302.06590",
    },
    {
      title:
        "Becker, Rush, Barnes & Rein (2025): Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity (METR)",
      url: "https://arxiv.org/abs/2507.09089",
    },
    {
      title: "DORA / Google Cloud (2025): State of AI-assisted Software Development 2025",
      url: "https://dora.dev/dora-report-2025/",
    },
    {
      title: "Nygard (2011): Documenting Architecture Decisions (Cognitect Blog)",
      url: "https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions",
    },
    {
      title: "Cunningham (1992): The WyCash Portfolio Management System (OOPSLA '92 Addendum, ACM)",
      url: "https://doi.org/10.1145/157709.157715",
    },
  ],
}
