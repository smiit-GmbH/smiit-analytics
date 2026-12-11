import type { BlogPostText } from "@/lib/blog"

const IMG = "/blog/bexio-reporting-reports-and-kpis"

export const de: BlogPostText = {
  title: "Reporting für bexio: Welche Auswertungen smiit Analytics aus Ihren bexio-Daten macht",
  shortTitle: "Reporting für bexio",
  excerpt:
    "Umsatz, offene Rechnungen, Bilanz, Stunden, Projekte – die Zahlen liegen in bexio, der Überblick fehlt oft trotzdem. Dieser Beitrag zeigt Seite für Seite, welche Berichte und Kennzahlen smiit Analytics aus bexio-Daten erstellt und wie sie zum eigenen Unternehmen passen.",
  metaTitle: "bexio Reporting: Berichte, Kennzahlen & Projektcontrolling",
  metaDescription:
    "Welche Berichte und Kennzahlen smiit Analytics aus bexio erstellt: Verkauf, Debitoren, Erfolgsrechnung, Bilanz, Liquidität, Cashflow, Stunden und Projekte.",
  keywords: [
    "bexio Reporting",
    "bexio Auswertungen",
    "bexio Kennzahlen",
    "bexio Berichte",
    "Liquiditätsgrad",
    "Eigenkapitalquote",
    "Debitoren",
    "Projektcontrolling",
    "Finanzbericht",
    "smiit Analytics",
  ],
  coverAlt:
    "Einstellungen «Kennzahlen» in smiit Analytics: Bilanz- und Erfolgsrechnungskennzahlen mit ihren Werten und der Zahl zugeordneter Konten",
  blocks: [
    // ── 01 ──
    { type: "heading", text: "Warum Auswertungen in bexio oft zu kurz kommen" },
    {
      type: "paragraph",
      text: "Die meisten Schweizer KMU, die mit bexio arbeiten, haben ihre Zahlen vollständig an einem Ort: Rechnungen, Offerten, Kontakte, Buchhaltung, Zeiterfassung, Projekte. bexio ist dafür gebaut, diese Daten sauber zu erfassen und die tägliche Administration zu erledigen. Die Frage «Wie stehen wir eigentlich da?» beantwortet es nur bedingt.",
    },
    {
      type: "paragraph",
      text: "Wer wissen will, wie sich der Umsatz im Vergleich zum Vorjahr entwickelt, welche Kunden regelmässig zu spät zahlen oder ob ein Projekt sein Budget schon überschritten hat, landet in der Praxis meist bei Excel. Daten exportieren, Tabellen zusammenführen, Diagramme bauen – und wenn der Monatsbericht fertig ist, sind die Zahlen schon wieder alt.",
    },
    {
      type: "paragraph",
      text: "Genau hier setzt **smiit Analytics** an: eine Schweizer Reporting- und Analyse-Software für bexio. Sie liest die Daten über die offizielle bexio-Schnittstelle, bereitet sie für Auswertungen auf und stellt fertige Berichte bereit – ohne Installation, ohne Excel und ohne Programmieraufwand. Wie die Software entstanden ist, haben wir in einem [eigenen Beitrag](post:smiit-analytics-from-power-bi-to-saas) beschrieben. Hier geht es darum, was sie konkret zeigt.",
    },
    {
      type: "image",
      src: `${IMG}/screenshot-standard-report.webp`,
      width: 1916,
      height: 941,
      maxWidth: 1040,
      alt: "Standardbericht in smiit Analytics, Seite «Übersicht»: Kennzahlen zu Umsatz, Ergebnis, Zahlungseingängen und offenen Forderungen, Umsatz je Monat mit Vorjahr, Top-Kunden nach Umsatz, Ertrag, Aufwand und Ergebnis je Monat sowie Umsatz bezahlt und offen; links die Navigation von Verkauf bis Cashflow",
      caption:
        "Die Übersicht beantwortet die vier häufigsten Fragen auf einen Blick: Umsatz, Ergebnis, Zahlungseingänge und offene Forderungen.",
    },

    // ── 02 ──
    { type: "heading", text: "In rund fünf Minuten verbunden: Anbindung und Aktualisierung" },
    {
      type: "paragraph",
      text: "Die Einrichtung ist bewusst kurz gehalten. Man erstellt ein Konto, legt einen Workspace an und verbindet bexio. Die Verbindung läuft über die offizielle Schnittstelle von bexio (OAuth 2.0 / OpenID Connect): Den Zugriff gibt man direkt bei bexio frei, das bexio-Passwort erfahren wir nie. Jede verbundene bexio-Firma wird in smiit Analytics zu einem **Datensatz**.",
    },
    {
      type: "flow",
      steps: [
        "Konto erstellen und einen Workspace anlegen",
        "bexio verbinden und den Zugriff direkt bei bexio freigeben",
        "Erster Datenabgleich – bei den meisten Firmen in wenigen Minuten",
        "Der Standardbericht ist automatisch angelegt und gefüllt",
      ],
    },
    {
      type: "paragraph",
      text: "Danach lädt smiit Analytics die Daten. Bei den meisten Firmen dauert das wenige Minuten; bei grösseren Firmen mit vielen Buchungen kann der erste Abgleich länger dauern. Sobald er abgeschlossen ist, wird automatisch ein **Standardbericht** angelegt – niemand muss Kennzahlen definieren oder Diagramme bauen, bevor er die ersten Zahlen sieht.",
    },
    { type: "paragraph", text: "**Wie aktuell sind die Daten?** Das legt jeder Kunde selbst fest:" },
    {
      type: "bullets",
      items: [
        "**Automatische Aktualisierung:** Pro Datensatz lassen sich bis zu acht Uhrzeiten am Tag wählen, zu denen die Daten aus bexio nachgeladen werden – etwa morgens vor Arbeitsbeginn und am frühen Nachmittag.",
        "**Manuelle Aktualisierung:** Jederzeit per Klick. Sie lädt nur die Änderungen seit dem letzten Lauf und ist deshalb schnell.",
        "**Alles neu laden:** Einmal pro Tag lassen sich sämtliche bexio-Daten komplett neu laden, falls in bexio rückwirkend viel geändert wurde.",
      ],
    },
    {
      type: "paragraph",
      text: "Die Einstellungen eines Datensatzes zeigen ausserdem, wann die Daten zuletzt aktualisiert wurden und wo in bexio Angaben fehlen, die für eine Auswertung wichtig wären – mit einem Link direkt zum betroffenen Beleg in bexio.",
    },
    {
      type: "image",
      src: `${IMG}/refresh-schedule.webp`,
      width: 1950,
      height: 753,
      maxWidth: 1040,
      alt: "Einstellungen «Automatische Aktualisierung» eines Datensatzes: Raster mit 24 Uhrzeiten, davon 05:00 und 12:00 gewählt (2 von 8). Darunter die nächste Aktualisierung ab 08.10.2026, 05:00 (Europe/Zurich), heute genutzt 0 von 12 automatischen, davon 0 durch die KI, sowie die Option «Alles neu laden», einmal pro Tag möglich.",
      caption: "Wann die Daten aus bexio nachgeladen werden, bestimmt jeder Kunde selbst – bis zu achtmal am Tag.",
    },

    // ── 03 ──
    { type: "heading", text: "Der Standardbericht: neun Seiten ab dem ersten Tag" },
    {
      type: "paragraph",
      text: "Der Standardbericht ist das Herzstück für den Einstieg. Er deckt die Bereiche ab, die für fast jedes KMU relevant sind, und ist nach der ersten Verbindung sofort gefüllt. Jede Seite hat oben eine Reihe von Kennzahlen (KPI-Karten) und darunter Diagramme und Tabellen zur Vertiefung.",
    },
    {
      type: "table",
      headers: ["Seite", "Kennzahlen oben auf der Seite"],
      rows: [
        ["Übersicht", "Umsatz, Ergebnis, Zahlungseingänge, offene Forderungen"],
        ["Verkauf", "Anzahl Rechnungen, Ø Rechnungswert, Offerten-Erfolgsquote"],
        ["Kunden", "Kunden mit Umsatz, Neukunden, Umsatz je Kunde, Mahnquote"],
        ["Einkauf", "Lieferantenkosten (netto), Lieferantenrechnungen, offene und überfällige Verbindlichkeiten"],
        ["Erfolgsrechnung", "Ertrag, Aufwand, Ergebnis, EBIT-Marge"],
        ["Bilanz", "Bilanzsumme, Eigenkapitalquote, liquide Mittel, Fremdkapitalquote"],
        ["Arbeitszeiten", "Stunden, Auslastung, Über- und Unterstunden, Absenztage"],
        ["Projekte", "Projektstatus, laufende Projekte, bisher fakturiert, offenes Budget"],
        ["Cashflow", "Bank-Zuflüsse, Bank-Abflüsse, Netto-Cashveränderung, Ø Tage bis Zahlungseingang"],
      ],
    },
    { type: "subheading", text: "Übersicht" },
    {
      type: "paragraph",
      text: "Die Startseite fasst das Wichtigste zusammen: **Umsatz, Ergebnis, Zahlungseingänge und offene Forderungen**. Darunter folgen der Umsatz je Monat im Vergleich zum Vorjahr, die Top-Kunden nach Umsatz, Ertrag, Aufwand und Gewinn je Monat sowie die Rechnungen der Periode – aufgeteilt in bezahlt, gutgeschrieben und offen.",
    },
    { type: "subheading", text: "Verkauf" },
    {
      type: "paragraph",
      text: "Die Verkaufsseite geht eine Ebene tiefer: Anzahl Rechnungen, **Ø Rechnungswert** und **Offerten-Erfolgsquote**. Diagramme zeigen den Umsatz mit Bestands- und Neukunden je Monat, den Weg **von der Offerte zum Auftrag** als Funnel, die **Umsatzkonzentration je Kunde** (wie stark hängt der Umsatz an wenigen Kunden?) und den Umsatz je Artikel und Leistung.",
    },
    { type: "subheading", text: "Kunden" },
    {
      type: "paragraph",
      text: "Hier steht der einzelne Kunde im Mittelpunkt: Kunden mit Umsatz, Neukunden, Umsatz je Kunde und die **Mahnquote**. Dazu kommen der Umsatz je Kunde im Vorjahresvergleich, der **Umsatz nach Kanton** auf einer Schweizer Karte und alles rund um offene Posten: **Debitoren nach Fälligkeit** (nicht fällig, 1–30, 31–60, 61–90 und über 90 Tage), überfällige Forderungen je Kunde, Rechnungen je Mahnstufe und das **Zahlungsverhalten je Kunde**.",
    },
    {
      type: "image",
      src: `${IMG}/customers-canton-overdue.webp`,
      width: 1617,
      height: 402,
      maxWidth: 1040,
      alt: "Standardbericht, Seite «Kunden»: Karte der Schweiz mit dem Umsatz nach Kanton, angeführt von Zürich vor St. Gallen, Solothurn, Luzern, Waadt und Zug, daneben das Balkendiagramm «Überfällige Forderungen je Kunde» mit Rheintal Logistik AG an der Spitze.",
      caption:
        "Wo der Umsatz entsteht und wer im Zahlungsverzug ist: Umsatz nach Kanton und überfällige Forderungen je Kunde, ohne Suchen in bexio.",
    },
    { type: "subheading", text: "Einkauf" },
    {
      type: "paragraph",
      text: "Das Gegenstück auf der Lieferantenseite: Lieferantenkosten (netto), Lieferantenrechnungen, offene und überfällige Verbindlichkeiten. Diagramme zeigen die Lieferantenkosten je Monat im Vorjahresvergleich, den Kostenanteil der grössten Lieferanten, **Kreditoren nach Fälligkeit** sowie Spesen und Ausgaben je Lieferant.",
    },
    { type: "subheading", text: "Erfolgsrechnung" },
    {
      type: "paragraph",
      text: "Ertrag, Aufwand, Ergebnis und **EBIT-Marge** als Kennzahlen, darunter die Aufwandstruktur, die Erfolgsrechnung als aufklappbare Tabelle nach Kontengruppen und der Ergebnisverlauf je Monat.",
    },
    { type: "subheading", text: "Bilanz" },
    {
      type: "paragraph",
      text: "Bilanzsumme, **Eigenkapitalquote**, liquide Mittel und **Fremdkapitalquote**, die Bilanz mit Aktiven und Passiven nach Kontengruppen, die Bankguthaben je Konto und weitere Kennzahlen wie **Liquiditätsgrad 1**, **Eigenkapitalrendite** und **Personalaufwandquote**.",
    },
    { type: "subheading", text: "Arbeitszeiten" },
    {
      type: "paragraph",
      text: "Für alle, die Zeiten in bexio erfassen: Stunden, **Auslastung**, **Über- und Unterstunden** und Absenztage. Diagramme zeigen verrechenbare und interne Stunden mit dem Anteil verrechenbar, Absenztage je Monat, Stunden je Mitarbeitende und je Leistung sowie **Soll, Ist und Absenzen je Mitarbeitende**. Damit Auslastung und Überstunden stimmen, hinterlegt man einmal die Sollarbeitszeit (mehr dazu in Abschnitt 06).",
    },
    { type: "subheading", text: "Projekte" },
    {
      type: "paragraph",
      text: "Projektstatus, laufende Projekte, bisher fakturierter Betrag und **offenes Budget**. Ein Streudiagramm stellt **Budget und Fakturiertes je Projekt** gegenüber (die Blasengrösse zeigt die erfassten Stunden), dazu die **Budgetausschöpfung je Projekt** und die Projektlaufzeiten als Gantt-Diagramm.",
    },
    { type: "subheading", text: "Cashflow" },
    {
      type: "paragraph",
      text: "Bank-Zuflüsse, Bank-Abflüsse, **Netto-Cashveränderung** und die **Ø Tage bis Zahlungseingang**. Darunter Zu- und Abflüsse je Monat, der Kontostand je Monat, die Netto-Veränderung je Bankkonto und die Zahlungseingänge je Kunde.",
    },

    // ── 04 ──
    { type: "heading", text: "Der Finanzbericht: Erfolgsrechnung, Bilanz und Kennzahlen im Vergleich" },
    {
      type: "paragraph",
      text: "Neben dem Standardbericht lassen sich weitere Berichte aus **Vorlagen** anlegen. Der **Finanzbericht** richtet sich an Geschäftsführung, Finanzverantwortliche und Treuhänder, die tiefer in die Buchhaltung einsteigen möchten. Sein Kern ist der Vergleich – in drei Formen:",
    },
    {
      type: "bullets",
      items: [
        "**mit dem Vorjahr** über denselben Zeitraum, etwa bei der Erfolgsrechnung,",
        "**Monat für Monat**, mit einer Spalte pro Monat,",
        "**Geschäftsjahr für Geschäftsjahr** für alles, was aus der Bilanz kommt.",
      ],
    },
    { type: "paragraph", text: "Der Finanzbericht hat sieben Seiten:" },
    {
      type: "numbered",
      items: [
        {
          title: "Übersicht",
          description: "Ertrag, Aufwand, Ergebnis, EBIT-Marge, liquide Mittel und Eigenkapitalquote, jeweils mit Vorjahr.",
        },
        { title: "Erfolgsrechnung", description: "EBITDA, EBIT und die Erfolgsrechnung mit Vorjahr und Veränderung." },
        { title: "Monatsverlauf", description: "Die Erfolgsrechnung nach Monaten und der Ergebnisaufbau im Jahresverlauf." },
        {
          title: "Kostenstruktur",
          description: "Materialquote, Personalquote, Quote übriger Betriebsaufwand und die Aufwandkonten im Vorjahresvergleich.",
        },
        {
          title: "Bilanz",
          description: "Bilanzsumme, Eigenkapital, Fremdkapital und Nettoumlaufvermögen, Aktiven und Passiven je Geschäftsjahr.",
        },
        {
          title: "Kennzahlen",
          description:
            "Liquiditätsgrad 1, 2 und 3, Verschuldungsgrad, Debitorenlaufzeit sowie Umsatz, Ergebnis und Eigenkapitalquote je Geschäftsjahr.",
        },
        { title: "Konten und Buchungen", description: "Die Bewegung je Konto mit Vorjahr und die neuesten Buchungszeilen des Zeitraums." },
      ],
    },
    {
      type: "paragraph",
      text: "Ein Detail, das in der Praxis oft übersehen wird: Bilanzwerte sind Stichtagswerte und lassen sich nicht wie Umsätze über mehrere Jahre aufsummieren. Der Finanzbericht behandelt sie deshalb je Geschäftsjahr und weist das im Untertitel der betroffenen Diagramme aus.",
    },
    {
      type: "image",
      src: `${IMG}/finance-kpis.webp`,
      width: 1618,
      height: 465,
      maxWidth: 1040,
      alt: "Finanzbericht, Seite «Kennzahlen»: Kennzahlen-Karten zu Liquiditätsgrad 1 (369.5 %), 2 (581.5 %) und 3 (597.5 %), Verschuldungsgrad (60.8 %) und Debitorenlaufzeit (45 Tage), jeweils mit Veränderung gegenüber dem Vorjahr; darunter «Umsatz und Ergebnis je Geschäftsjahr» und «Eigenkapitalquote je Geschäftsjahr» von 2022 bis 2026.",
      caption:
        "Liquiditätsgrade, Verschuldungsgrad und Debitorenlaufzeit im Vorjahresvergleich; darunter die Werte je Geschäftsjahr, unabhängig vom Berichtszeitraum.",
    },

    // ── 05 ──
    { type: "heading", text: "Der Projektbericht: Budget, Stunden und Leistungswert" },
    {
      type: "paragraph",
      text: "Die dritte Vorlage ist der **Projektbericht** für Unternehmen, die mit Projekten und Zeiterfassung in bexio arbeiten – Ingenieurbüros, Agenturen, Handwerksbetriebe, Beratungen. Er hat sechs Seiten:",
    },
    {
      type: "numbered",
      items: [
        {
          title: "Übersicht",
          description:
            "Projektumsatz, Projektstunden, Leistungswert und effektiver Stundensatz; dazu der Projektumsatz mit Vorjahr, die Top-Projekte und «Fakturiert und geleistet pro Monat».",
        },
        {
          title: "Budget",
          description:
            "Budget, bisher fakturiert, offenes Budget, noch nicht fakturiertes Budget je Projekt sowie Budget und Leistung je Projekt.",
        },
        {
          title: "Stunden",
          description: "Verrechenbare Stunden, Anteil verrechenbar, Ø Stundensatz und die nicht verrechenbaren Stunden je Projekt.",
        },
        { title: "Mitarbeitende", description: "Auslastung, Ø Stunden und Ø Leistungswert je Mitarbeitende." },
        { title: "Kunden", description: "Projektumsatz, Projektstunden und Stundensatz je Kunde." },
        { title: "Zeitplan", description: "Laufende und anstehende Projekte, Projektlaufzeiten und Fakturiertes je Projektleitung." },
      ],
    },
    {
      type: "paragraph",
      text: "Der Projektbericht vergleicht bewusst **Fakturiertes mit geleisteter Arbeit**. So sieht man, wo Stunden geleistet, aber noch nicht verrechnet wurden – auch dann, wenn noch keine internen Kostensätze hinterlegt sind. Wer seine Kostensätze erfasst, erhält zusätzlich Marge und Deckungsbeitrag.",
    },
    {
      type: "paragraph",
      text: "Enthält ein Datensatz für eine Vorlage keine Daten, etwa weil in bexio keine Projekte geführt werden, weist smiit Analytics beim Anlegen darauf hin. Auswählen lässt sich die Vorlage trotzdem.",
    },
    {
      type: "image",
      src: `${IMG}/project-budget.webp`,
      width: 1622,
      height: 370,
      maxWidth: 1040,
      alt: "Projektbericht, Seite «Budget»: Streudiagramm «Budget vs. Fakturiert je Projekt», die Blasengrösse zeigt die erfassten Stunden, daneben das Balkendiagramm «Noch nicht fakturiertes Budget je Projekt», angeführt von Seeland Versicherungen, Gotthard Energie und Reuss Optik.",
      caption: "Budget und Fakturiertes je Projekt, daneben das noch nicht fakturierte Budget: Wo noch Geld offen ist, fällt sofort auf.",
    },

    // ── 06 ──
    { type: "heading", text: "Kennzahlen, die zum eigenen Kontenplan passen" },
    {
      type: "paragraph",
      text: "Eine Eigenkapitalquote ist überall gleich definiert. Welche Konten in einer bestimmten bexio-Firma zum Eigenkapital zählen, ist es nicht: Jeder Kontenplan ist etwas anders aufgebaut. smiit Analytics trennt deshalb die **Formel** (fest) von der **Zuordnung der Konten** (pro Firma einstellbar). Einige der Formeln, wie sie in smiit Analytics hinterlegt sind:",
    },
    {
      type: "table",
      headers: ["Kennzahl", "Formel"],
      rows: [
        ["Liquiditätsgrad 1", "Flüssige Mittel ÷ kurzfristiges Fremdkapital"],
        ["Liquiditätsgrad 2", "(Flüssige Mittel + Forderungen) ÷ kurzfristiges Fremdkapital"],
        ["Liquiditätsgrad 3", "(Flüssige Mittel + Forderungen + Vorräte) ÷ kurzfristiges Fremdkapital"],
        ["Eigenkapital", "Bilanzsumme − kurzfristiges Fremdkapital − langfristiges Fremdkapital"],
        ["Eigenkapitalquote", "Eigenkapital ÷ Bilanzsumme"],
        ["Verschuldungsgrad", "Fremdkapital ÷ Eigenkapital"],
        ["EBIT-Marge", "EBIT ÷ Umsatzerlöse"],
        ["Debitorenlaufzeit", "Forderungen ÷ Umsatzerlöse × 365"],
      ],
    },
    {
      type: "paragraph",
      text: "Das Eigenkapital leitet smiit Analytics aus der Bilanz ab, statt es aus den Eigenkapitalkonten zu lesen. So ist das Ergebnis des laufenden Geschäftsjahres schon enthalten – auch Monate vor dem Abschluss.",
    },
    {
      type: "bullets",
      items: [
        "**Kontenzuordnung mit Vorschlag:** smiit Analytics leitet aus dem Kontenrahmen einen Vorschlag ab, welche Konten zu welcher Kennzahl gehören. Unklare Konten ordnet die KI ein. Den Vorschlag prüft man und übernimmt ihn ganz oder je Kennzahl. Manuelle Zuordnungen bleiben unberührt, und die Beträge rechnen sich beim Bearbeiten live mit.",
        "**Ein Konto, mehrere Kennzahlen:** Ein Bankkonto zählt gleichzeitig zu den flüssigen Mitteln, zum Umlaufvermögen und zur Bilanzsumme. Die Zuordnung erlaubt das ausdrücklich.",
        "**Bezugsgrösse der Quoten:** Pro Kennzahl lässt sich festlegen, ob sie durch die Umsatzerlöse oder durch den Gesamtertrag geteilt wird.",
        "**Abschlusskonten:** Buchungen wie der Saldovortrag zu Beginn des Geschäftsjahres sind keine Geschäftsvorfälle. smiit Analytics erkennt solche Abschlusskonten am Kontotyp in bexio und zählt sie nicht als Zu- oder Abfluss, Ertrag oder Aufwand. Die Erkennung lässt sich korrigieren.",
      ],
    },
    {
      type: "image",
      src: `${IMG}/account-mapping.webp`,
      width: 1950,
      height: 1017,
      maxWidth: 1040,
      alt: "Einstellungen «Kennzahlen»: Bilanzkennzahlen wie Liquide Mittel (788.89), Liquiditätsgrad 1 (10.1 %), Working Capital (19’375.95) oder Debitorenfrist (303 d) und Erfolgsrechnungskennzahlen wie EBIT, EBITDA, Gesamtkapitalrentabilität (92.6 %) oder Materialaufwand (5’111.89), jeweils mit der Anzahl zugeordneter Konten und dem Hinweis «automatisch»; oben rechts die Schaltfläche «Neu vorschlagen».",
      caption:
        "Die Formeln sind fest, die Konten pro Firma einstellbar: Jede Kennzahl zeigt, wie viele Konten ihr zugeordnet sind und ob die Zuordnung vorgeschlagen wurde.",
    },
    {
      type: "paragraph",
      text: "Für Auswertungen zu Arbeitszeit und Projekten gibt es zwei weitere Einstellungen, weil bexio diese Angaben nicht kennt:",
    },
    {
      type: "bullets",
      items: [
        "**Sollarbeitszeit:** Arbeitstage pro Mitarbeitende, Pensumsänderungen ab einem Datum und Feiertage. Die gängigen Feiertage werden jedes Jahr automatisch eingetragen; kantonale Feiertage und halbe Tage ergänzt man selbst. Daraus ergeben sich Auslastung sowie Über- und Unterstunden.",
        "**Interne Kostensätze:** Was eine Arbeitsstunde pro Mitarbeitende kostet. Sie sind die Grundlage für Marge und Deckungsbeitrag. Ändert sich ein Satz, legt man einen neuen ab einem Datum an; frühere Stunden bleiben mit dem alten Satz bewertet.",
      ],
    },
    {
      type: "paragraph",
      text: "Diese Einrichtung ist optional. Die Berichte funktionieren ab dem ersten Tag, die Einstellungen machen sie genauer. Personenbezogene Details wie Abwesenheitsgründe oder Stundensaldi einzelner Mitarbeitender sehen nur Inhaber und Admins.",
    },

    // ── 07 ──
    { type: "heading", text: "Filtern, vergleichen, aufklappen: So arbeitet man mit den Berichten" },
    { type: "paragraph", text: "Ein Bericht ist in smiit Analytics kein starres PDF, sondern interaktiv. Die wichtigsten Werkzeuge:" },
    {
      type: "bullets",
      items: [
        "**Zeitraum:** ganzes Geschäftsjahr, Jahr bis heute, einzelne Monate oder Wochen und relative Zeiträume. Die Zeiträume richten sich nach dem Geschäftsjahr der jeweiligen bexio-Firma.",
        "**Filter** auf Ebene des Berichts, einer Seite oder eines einzelnen Diagramms, zum Beispiel nach Kunde, Projekt, Mitarbeitenden oder Kanton – auch als **Top-N** («die zehn grössten Kunden»).",
        "**Slicer:** Auswahllisten direkt auf der Seite, die mehrere Diagramme gleichzeitig filtern.",
        "**Querfilter:** Ein Klick auf einen Balken oder ein Segment filtert die anderen Diagramme der Seite mit.",
        "**Drilldown:** Eine Ebene tiefer, etwa vom Jahr in die Monate oder von der Kontengruppe auf das einzelne Konto, und wieder zurück.",
      ],
    },
    {
      type: "paragraph",
      text: "Jede Person kann sich die Berichte so einstellen, wie sie sie braucht, ohne sie für andere zu verändern. Wie diese persönlichen Ansichten funktionieren, wie man sie teilt und Berichte als PDF, PowerPoint oder Excel exportiert, beschreiben wir im Beitrag [smiit Analytics im Team und für Treuhänder](post:bexio-reporting-for-teams-and-trustees).",
    },

    // ── 08 ──
    { type: "heading", text: "Projektcontrolling: Was bexio nicht kennt" },
    {
      type: "paragraph",
      text: "Für Unternehmen, deren Geschäft aus Projekten besteht, reicht ein Bericht allein oft nicht. Es fehlen Angaben, die es in bexio schlicht nicht gibt: Zu welchem Stundensatz werden die Stunden eines bestimmten Mitarbeitenden auf diesem Projekt verrechnet? Wie weit ist das Projekt aus Sicht der Projektleitung wirklich? Welche Sonderaufwendungen gehören zu welchem Arbeitspaket?",
    },
    {
      type: "paragraph",
      text: "Dafür hat smiit Analytics einen eigenen Bereich **Projektcontrolling** neben den Berichten. Er ergänzt die Daten aus bexio um eigene Eingaben, ohne etwas in bexio zu verändern:",
    },
    {
      type: "bullets",
      items: [
        "**Externe Stundensätze:** Pro Projekt eine Tabelle mit Mitarbeitenden und Stundensätzen, die ab einem bestimmten Datum gelten. Ein späterer Satz löst den früheren ab.",
        "**Projektstand:** Die Projektleitung erfasst den bewerteten Fertigstellungsgrad in Prozent, je Projekt oder Arbeitspaket, mit Datum. Daneben berechnet smiit Analytics den **effektiven Stand**: (Stunden × externer Stundensatz + Sonderaufwendungen) ÷ Budget. Weichen bewerteter und effektiver Stand stark voneinander ab, lohnt sich ein genauer Blick.",
        "**Sonderaufwendungen:** Ausgaben aus bexio lassen sich einzelnen Arbeitspaketen zuweisen.",
        "**Budgetierung:** Freigaben und Stornierungen von Budget mit Datum und Betrag. Das Budget ist die Summe dieser Bewegungen.",
        "**Projektdetails:** Eigene Felder je Projekt oder Arbeitspaket, Angaben aus bexio einblendbar, Dateien direkt anhängen (z. B. Offerten, Verträge oder E-Mails).",
        "**Freigaben:** Auf Wunsch müssen Änderungen von Projektleitungen erst von Inhabern oder Admins freigegeben werden, mit Verlauf, wer was wann geändert hat.",
      ],
    },
    { type: "paragraph", text: "Ein vereinfachtes Beispiel für ein Arbeitspaket:" },
    {
      type: "grid",
      items: [
        { title: "120 h × CHF 150", description: "Erfasste Stunden zum externen Stundensatz: CHF 18’000" },
        { title: "+ CHF 2’000", description: "Sonderaufwendungen, dem Arbeitspaket zugewiesen" },
        { title: "÷ CHF 40’000", description: "Budget aus Freigaben und Stornierungen" },
        {
          title: "= 50 %",
          description: "Effektiver Stand. Bewertet die Projektleitung den Stand mit 40 %, ist mehr Budget verbraucht als Arbeit erledigt.",
        },
      ],
    },
    {
      type: "paragraph",
      text: "Projektleitungen sehen dabei nur ihre eigenen Projekte; die Zuordnung zu den bexio-Benutzern erfolgt automatisch, wo möglich. Inhaber und Admins sehen alle Projekte.",
    },
    {
      type: "image",
      src: `${IMG}/project-progress.webp`,
      width: 2880,
      height: 1002,
      maxWidth: 1040,
      alt: "Projektcontrolling, Ansicht «Projektstand»: Tabelle mit Projekt, Projektleitung, Arbeitspaket, Start, Ende, Stand bewertet, Stand effektiv und Datum der Stand-Erfassung. Beim Arbeitspaket «Datenmigration» von P-861 steht einem bewerteten Stand von 40 % ein effektiver Stand von 58.42 % gegenüber, rot markiert; bei P-848 liegt der effektive Stand mit 66.04 % unter den bewerteten 70 %, grün markiert.",
      caption:
        "Bewerteter und effektiver Stand nebeneinander: Rot heisst, es ist mehr Budget verbraucht, als die Projektleitung an Fortschritt bewertet hat.",
    },

    // ── 09 ──
    { type: "heading", text: "Fazit" },
    {
      type: "paragraph",
      text: "smiit Analytics macht aus den Daten, die ohnehin in bexio liegen, ein vollständiges Reporting: neun Seiten Standardbericht ab dem ersten Tag, Vorlagen für Finanzen und Projekte, Kennzahlen, die zum eigenen Kontenplan passen, und ein Projektcontrolling für alles, was bexio nicht kennt. Die Daten bleiben dabei in bexio die einzige Quelle. smiit Analytics liest sie und verändert dort nichts.",
    },
    {
      type: "paragraph",
      text: "Wer weitergehen möchte, kann Berichte selbst gestalten oder der KI Fragen zu den eigenen Zahlen stellen. Mehr dazu in den Beiträgen [KI für bexio](post:ai-analysis-for-bexio) und [smiit Analytics im Team und für Treuhänder](post:bexio-reporting-for-teams-and-trustees).",
    },
    { type: "subheading", text: "Auf einen Blick" },
    {
      type: "numbered",
      items: [
        {
          title: "Schnell eingerichtet",
          description: "bexio über die offizielle Schnittstelle verbinden, nach dem ersten Datenabgleich ist der Standardbericht da.",
        },
        {
          title: "Neun Bereiche im Standardbericht",
          description: "Übersicht, Verkauf, Kunden, Einkauf, Erfolgsrechnung, Bilanz, Arbeitszeiten, Projekte und Cashflow.",
        },
        { title: "Vorlagen für mehr Tiefe", description: "Finanzbericht (sieben Seiten) und Projektbericht (sechs Seiten)." },
        { title: "Vergleiche eingebaut", description: "Vorjahr, Monat für Monat und Geschäftsjahr für Geschäftsjahr." },
        { title: "Kennzahlen passend zum Kontenplan", description: "Formeln fest, Kontenzuordnung mit Vorschlag und KI-Unterstützung." },
        { title: "Aktualisierung nach Plan", description: "Bis zu acht feste Zeiten am Tag, dazu jederzeit manuell." },
        {
          title: "Projektcontrolling",
          description: "Externe Stundensätze, Projektstand, Sonderaufwendungen, Budgets und Freigaben – ohne Änderungen in bexio.",
        },
      ],
    },
  ],
  faq: [
    {
      question: "Welche bexio-Daten wertet smiit Analytics aus?",
      answer:
        "Rechnungen, Gutschriften, Offerten und Aufträge, Kontakte, Artikel, Lieferantenrechnungen und Ausgaben, die Buchhaltung mit Konten und Buchungen, Bankkonten, Zeiterfassung, Absenzen sowie Projekte mit Arbeitspaketen. Welche Bereiche verfügbar sind, hängt davon ab, was in der jeweiligen bexio-Firma genutzt und für smiit Analytics freigegeben wird.",
    },
    {
      question: "Wie aktuell sind die Zahlen?",
      answer:
        "Pro Datensatz lassen sich bis zu acht Uhrzeiten am Tag für die automatische Aktualisierung festlegen. Zusätzlich kann man jederzeit manuell aktualisieren; dabei werden nur die Änderungen seit dem letzten Lauf geladen.",
    },
    {
      question: "Muss ich die Berichte selbst einrichten?",
      answer:
        "Nein. Nach der ersten Verbindung wird der Standardbericht automatisch angelegt und gefüllt. Finanz- und Projektbericht legt man bei Bedarf mit zwei Klicks aus der Vorlage an.",
    },
    {
      question: "Wie berechnet smiit Analytics Kennzahlen wie Eigenkapitalquote oder Liquiditätsgrad?",
      answer:
        "Die Formeln sind fest hinterlegt. Welche Konten in einer Firma zu den einzelnen Grössen zählen, schlägt smiit Analytics aus dem Kontenrahmen vor; unklare Konten ordnet die KI ein. Die Zuordnung lässt sich prüfen und jederzeit anpassen.",
    },
    {
      question: "Kann ich Auslastung und Überstunden auswerten, obwohl bexio keine Sollzeit kennt?",
      answer:
        "Ja. In smiit Analytics hinterlegt man einmal die Arbeitstage pro Mitarbeitende und die Feiertage. Die gängigen Feiertage werden automatisch vorgeschlagen, kantonale Feiertage ergänzt man selbst.",
    },
    {
      question: "Ändert smiit Analytics etwas in bexio?",
      answer:
        "Die Berichte und das Projektcontrolling lesen nur aus bexio. Eingaben im Projektcontrolling, etwa Stundensätze oder Projektstand, werden in smiit Analytics gespeichert. Einzige Ausnahme ist der optionale bexio-Assistent, der Änderungen in bexio vornehmen kann – aber nur nach ausdrücklicher Freigabe jeder einzelnen Änderung.",
    },
    {
      question: "Brauche ich Power BI oder andere Lizenzen?",
      answer: "Nein. smiit Analytics läuft vollständig im Browser und benötigt neben bexio keine weiteren Lizenzen.",
    },
  ],
}
