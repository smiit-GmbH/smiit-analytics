import type { BlogPostText } from "@/lib/blog"

const IMG = "/blog/bexio-reporting-reports-and-kpis"

export const it: BlogPostText = {
  title: "Reporting per bexio: quali analisi crea smiit Analytics dai Suoi dati bexio",
  shortTitle: "Reporting per bexio",
  excerpt:
    "Fatturato, fatture aperte, bilancio, ore, progetti – i numeri sono in bexio, ma spesso manca comunque la visione d'insieme. Questo articolo mostra pagina per pagina quali report e indicatori smiit Analytics crea dai dati bexio e come si adattano alla propria azienda.",
  metaTitle: "Reporting bexio: report standard, KPI e controllo progetti",
  metaDescription:
    "Quali report e indicatori crea smiit Analytics da bexio: vendite, debitori, conto economico, bilancio, liquidità, flusso di cassa, ore e progetti.",
  keywords: [
    "reporting bexio",
    "analisi bexio",
    "indicatori bexio",
    "report bexio",
    "grado di liquidità",
    "quota di capitale proprio",
    "debitori",
    "controllo progetti",
    "report finanziario",
    "smiit Analytics",
  ],
  coverAlt:
    "Impostazioni degli indicatori in smiit Analytics: indicatori di bilancio e di conto economico con i loro valori e il numero di conti assegnati",
  blocks: [
    // ── 01 ──
    { type: "heading", text: "Perché in bexio le analisi restano spesso in secondo piano" },
    {
      type: "paragraph",
      text: "La maggior parte delle PMI svizzere che lavorano con bexio ha tutti i propri numeri in un unico posto: fatture, offerte, contatti, contabilità, registrazione delle ore, progetti. bexio è concepito per registrare questi dati in modo ordinato e sbrigare l'amministrazione quotidiana. Alla domanda «A che punto siamo davvero?» risponde però solo in parte.",
    },
    {
      type: "paragraph",
      text: "Chi vuole sapere come si sviluppa il fatturato rispetto all'anno precedente, quali clienti pagano regolarmente in ritardo o se un progetto ha già superato il budget, nella pratica finisce quasi sempre in Excel. Esportare dati, unire tabelle, costruire grafici – e quando il report mensile è pronto, i numeri sono già superati.",
    },
    {
      type: "paragraph",
      text: "È proprio qui che interviene **smiit Analytics**: un software svizzero di reporting e analisi per bexio. Legge i dati tramite l'interfaccia ufficiale di bexio, li prepara per le analisi e mette a disposizione report pronti – senza installazione, senza Excel e senza programmare. Come è nato il software lo abbiamo descritto in un [articolo dedicato](post:smiit-analytics-from-power-bi-to-saas). Qui ci concentriamo su ciò che mostra concretamente.",
    },
    {
      type: "image",
      src: `${IMG}/screenshot-standard-report.webp`,
      width: 1916,
      height: 941,
      maxWidth: 1040,
      alt: "Report standard in smiit Analytics, pagina «Übersicht» (Panoramica): indicatori su fatturato, risultato, incassi e crediti aperti, fatturato mensile con anno precedente, clienti principali per fatturato, ricavi, costi e risultato per mese, nonché fatturato pagato e aperto; a sinistra la navigazione da «Verkauf» (Vendite) a «Cashflow»",
      caption:
        "La panoramica risponde a colpo d'occhio alle quattro domande più frequenti: fatturato, risultato, incassi e crediti aperti.",
    },

    // ── 02 ──
    { type: "heading", text: "Collegato in circa cinque minuti: connessione e aggiornamento" },
    {
      type: "paragraph",
      text: "La configurazione è volutamente breve. Si crea un account, si apre un workspace e si collega bexio. La connessione avviene tramite l'interfaccia ufficiale di bexio (OAuth 2.0 / OpenID Connect): l'accesso si autorizza direttamente in bexio e noi non conosciamo mai la password bexio. Ogni azienda bexio collegata diventa in smiit Analytics un **set di dati**.",
    },
    {
      type: "flow",
      steps: [
        "Creare un account e aprire un workspace",
        "Collegare bexio e autorizzare l'accesso direttamente in bexio",
        "Prima sincronizzazione dei dati – per la maggior parte delle aziende in pochi minuti",
        "Il report standard viene creato e compilato automaticamente",
      ],
    },
    {
      type: "paragraph",
      text: "In seguito smiit Analytics carica i dati. Per la maggior parte delle aziende bastano pochi minuti; per aziende più grandi con molte registrazioni la prima sincronizzazione può richiedere più tempo. Non appena è conclusa, viene creato automaticamente un **report standard**: nessuno deve definire indicatori o costruire grafici prima di vedere i primi numeri.",
    },
    { type: "paragraph", text: "**Quanto sono aggiornati i dati?** Lo decide ogni cliente:" },
    {
      type: "bullets",
      items: [
        "**Aggiornamento automatico:** per ogni set di dati si possono scegliere fino a otto orari al giorno in cui i dati vengono ricaricati da bexio – ad esempio al mattino prima dell'inizio del lavoro e nel primo pomeriggio.",
        "**Aggiornamento manuale:** in qualsiasi momento con un clic. Carica solo le modifiche dall'ultima esecuzione ed è quindi rapido.",
        "**Ricaricare tutto:** una volta al giorno si possono ricaricare completamente tutti i dati bexio, se in bexio sono state fatte molte modifiche retroattive.",
      ],
    },
    {
      type: "paragraph",
      text: "Le impostazioni di un set di dati mostrano inoltre quando i dati sono stati aggiornati l'ultima volta e dove in bexio mancano informazioni importanti per un'analisi – con un link diretto al documento interessato in bexio.",
    },
    {
      type: "image",
      src: `${IMG}/refresh-schedule-en.webp`,
      width: 1950,
      height: 753,
      maxWidth: 1040,
      alt: "Impostazioni dell'aggiornamento automatico di un set di dati: griglia con 24 orari, di cui selezionati 05:00 e 12:00 (2 di 8). Sotto, il prossimo aggiornamento dal 08.10.2026, 05:00 (Europe/Zurich), oggi utilizzati 0 aggiornamenti automatici su 12, di cui 0 dall'IA, e l'opzione per ricaricare tutto, possibile una volta al giorno.",
      caption: "Quando i dati vengono ricaricati da bexio lo decide ogni cliente – fino a otto volte al giorno.",
    },

    // ── 03 ──
    { type: "heading", text: "Il report standard: nove pagine dal primo giorno" },
    {
      type: "paragraph",
      text: "Il report standard è il cuore per iniziare. Copre gli ambiti rilevanti per quasi ogni PMI ed è compilato subito dopo il primo collegamento. Ogni pagina ha in alto una serie di indicatori (schede KPI) e sotto grafici e tabelle per approfondire.",
    },
    {
      type: "table",
      headers: ["Pagina", "Indicatori in cima alla pagina"],
      rows: [
        ["Panoramica", "Fatturato, risultato, incassi, crediti aperti"],
        ["Vendite", "Numero di fatture, valore medio fattura, tasso di successo delle offerte"],
        ["Clienti", "Clienti con fatturato, nuovi clienti, fatturato per cliente, tasso di sollecito"],
        ["Acquisti", "Costi fornitori (netti), fatture fornitori, debiti aperti e scaduti"],
        ["Conto economico", "Ricavi, costi, risultato, margine EBIT"],
        ["Bilancio", "Totale di bilancio, quota di capitale proprio, liquidità, quota di indebitamento"],
        ["Orari di lavoro", "Ore, utilizzo, ore in più / in meno, giorni di assenza"],
        ["Progetti", "Stato del progetto, progetti in corso, fatturato finora, budget disponibile"],
        ["Flusso di cassa", "Entrate bancarie, uscite bancarie, variazione netta di cassa, giorni medi all'incasso"],
      ],
    },
    { type: "subheading", text: "Panoramica" },
    {
      type: "paragraph",
      text: "La pagina iniziale riassume l'essenziale: **fatturato, risultato, incassi e crediti aperti**. Seguono il fatturato per mese rispetto all'anno precedente, i migliori clienti per fatturato, ricavi, costi e utile per mese e le fatture del periodo – suddivise in pagato, accreditato e aperto.",
    },
    { type: "subheading", text: "Vendite" },
    {
      type: "paragraph",
      text: "La pagina delle vendite scende di un livello: numero di fatture, **valore medio fattura** e **tasso di successo delle offerte**. I grafici mostrano il fatturato con clienti esistenti e nuovi per mese, il percorso **dall'offerta all'ordine** come funnel, la **concentrazione del fatturato per cliente** (quanto dipende il fatturato da pochi clienti?) e il fatturato per articolo e prestazione.",
    },
    { type: "subheading", text: "Clienti" },
    {
      type: "paragraph",
      text: "Qui al centro c'è il singolo cliente: clienti con fatturato, nuovi clienti, fatturato per cliente e **tasso di sollecito**. A ciò si aggiungono il fatturato per cliente rispetto all'anno precedente, il **fatturato per cantone** su una mappa della Svizzera e tutto ciò che riguarda le partite aperte: **crediti per scadenza** (non scaduti, 1–30, 31–60, 61–90 e oltre 90 giorni), crediti scaduti per cliente, fatture per livello di sollecito e il **comportamento di pagamento per cliente**.",
    },
    {
      type: "image",
      src: `${IMG}/customers-canton-overdue.webp`,
      width: 1617,
      height: 402,
      maxWidth: 1040,
      alt: "Report standard, pagina «Kunden» (interfaccia in tedesco): mappa della Svizzera con il fatturato per cantone, guidato da Zurigo davanti a San Gallo, Soletta, Lucerna, Vaud e Zugo, accanto al grafico a barre dei crediti scaduti per cliente con Rheintal Logistik AG in testa.",
      caption:
        "Da dove viene il fatturato e chi è in ritardo con i pagamenti: fatturato per cantone e crediti scaduti per cliente, senza dover cercare in bexio.",
    },
    { type: "subheading", text: "Acquisti" },
    {
      type: "paragraph",
      text: "La controparte sul lato fornitori: costi fornitori (netti), fatture fornitori, debiti aperti e scaduti. I grafici mostrano i costi fornitori per mese rispetto all'anno precedente, la quota di costo dei principali fornitori, i **debiti per scadenza** e le spese per fornitore.",
    },
    { type: "subheading", text: "Conto economico" },
    {
      type: "paragraph",
      text: "Ricavi, costi, risultato e **margine EBIT** come indicatori, sotto la struttura dei costi, il conto economico come tabella espandibile per gruppi di conti e l'andamento del risultato per mese.",
    },
    { type: "subheading", text: "Bilancio" },
    {
      type: "paragraph",
      text: "Totale di bilancio, **quota di capitale proprio**, liquidità e **quota di indebitamento**, il bilancio con attivi e passivi per gruppi di conti, i saldi bancari per conto e altri indicatori come **grado di liquidità 1**, **redditività del capitale proprio** e **quota dei costi del personale**.",
    },
    { type: "subheading", text: "Orari di lavoro" },
    {
      type: "paragraph",
      text: "Per chi registra le ore in bexio: ore, **utilizzo**, **ore in più / in meno** e giorni di assenza. I grafici mostrano le ore fatturabili e interne con la quota fatturabile, i giorni di assenza per mese, le ore per collaboratore e per prestazione, nonché **obiettivo, effettivo e assenze per collaboratore**. Affinché utilizzo e ore in più siano corretti, si registra una volta il tempo di lavoro previsto (maggiori dettagli nella sezione 06).",
    },
    { type: "subheading", text: "Progetti" },
    {
      type: "paragraph",
      text: "Stato del progetto, progetti in corso, importo fatturato finora e **budget disponibile**. Un grafico a dispersione mette a confronto **budget e fatturato per progetto** (la dimensione delle bolle indica le ore registrate); in più l'**utilizzo del budget per progetto** e le durate dei progetti come diagramma di Gantt.",
    },
    { type: "subheading", text: "Flusso di cassa" },
    {
      type: "paragraph",
      text: "Entrate bancarie, uscite bancarie, **variazione netta di cassa** e **giorni medi all'incasso**. Sotto, entrate e uscite per mese, il saldo bancario per mese, la variazione netta per conto bancario e gli incassi per cliente.",
    },

    // ── 04 ──
    { type: "heading", text: "Il report finanziario: conto economico, bilancio e indicatori a confronto" },
    {
      type: "paragraph",
      text: "Oltre al report standard, si possono creare altri report a partire da **modelli**. Il **report finanziario** si rivolge a direzione, responsabili delle finanze e fiduciarie che desiderano approfondire la contabilità. Il suo nucleo è il confronto – in tre forme:",
    },
    {
      type: "bullets",
      items: [
        "**con l'anno precedente** sullo stesso periodo, ad esempio nel conto economico,",
        "**mese per mese**, con una colonna per mese,",
        "**esercizio per esercizio** per tutto ciò che proviene dal bilancio.",
      ],
    },
    { type: "paragraph", text: "Il report finanziario ha sette pagine:" },
    {
      type: "numbered",
      items: [
        {
          title: "Panoramica",
          description: "Ricavi, costi, risultato, margine EBIT, liquidità e quota di capitale proprio, ciascuno con l'anno precedente.",
        },
        { title: "Conto economico", description: "EBITDA, EBIT e il conto economico con anno precedente e variazione." },
        {
          title: "Andamento mensile",
          description: "Il conto economico per mese e la formazione del risultato nel corso dell'anno.",
        },
        {
          title: "Struttura dei costi",
          description:
            "Quota dei costi del materiale, quota dei costi del personale, quota degli altri costi d'esercizio e i conti di costo rispetto all'anno precedente.",
        },
        {
          title: "Bilancio",
          description:
            "Totale di bilancio, capitale proprio, capitale di terzi e capitale circolante netto, attivi e passivi per esercizio.",
        },
        {
          title: "Indicatori",
          description:
            "Grado di liquidità 1, 2 e 3, grado di indebitamento, durata dei crediti nonché fatturato, risultato e quota di capitale proprio per esercizio.",
        },
        {
          title: "Conti e registrazioni",
          description: "Il movimento per conto con anno precedente e le righe di registrazione più recenti del periodo.",
        },
      ],
    },
    {
      type: "paragraph",
      text: "Un dettaglio che nella pratica viene spesso trascurato: i valori di bilancio si riferiscono a una data di riferimento e non si possono sommare su più anni come i fatturati. Il report finanziario li tratta quindi per esercizio e lo indica nel sottotitolo dei grafici interessati.",
    },
    {
      type: "image",
      src: `${IMG}/finance-kpis.webp`,
      width: 1618,
      height: 465,
      maxWidth: 1040,
      alt: "Report finanziario, pagina «Kennzahlen» (interfaccia in tedesco): schede con grado di liquidità 1, 2 e 3, grado di indebitamento e durata dei crediti (45 giorni), ciascuna con la variazione rispetto all'anno precedente; sotto, fatturato e risultato per esercizio e quota di capitale proprio per esercizio dal 2022 al 2026.",
      caption:
        "Gradi di liquidità, grado di indebitamento e durata dei crediti a confronto con l'anno precedente; sotto, i valori per esercizio, indipendentemente dal periodo del report.",
    },

    // ── 05 ──
    { type: "heading", text: "Il report dei progetti: budget, ore e valore delle prestazioni" },
    {
      type: "paragraph",
      text: "Il terzo modello è il **report dei progetti**, per le aziende che in bexio lavorano con progetti e registrazione delle ore – studi di ingegneria, agenzie, aziende artigianali, società di consulenza. Ha sei pagine:",
    },
    {
      type: "numbered",
      items: [
        {
          title: "Panoramica",
          description:
            "Fatturato dei progetti, ore di progetto, valore delle prestazioni e tariffa oraria effettiva; inoltre il fatturato dei progetti con anno precedente, i migliori progetti e «Fatturato e prestato per mese».",
        },
        {
          title: "Budget",
          description:
            "Budget, fatturato finora, budget disponibile, budget non ancora fatturato per progetto nonché budget e prestazioni per progetto.",
        },
        {
          title: "Ore",
          description: "Ore fatturabili, quota fatturabile, tariffa oraria fatturabile media e le ore non fatturabili per progetto.",
        },
        { title: "Collaboratori", description: "Utilizzo, ore medie e valore medio delle prestazioni per collaboratore." },
        { title: "Clienti", description: "Fatturato dei progetti, ore di progetto e tariffa oraria per cliente." },
        {
          title: "Calendario",
          description: "Progetti in corso e in arrivo, durate dei progetti e fatturato per capoprogetto.",
        },
      ],
    },
    {
      type: "paragraph",
      text: "Il report dei progetti confronta volutamente il **fatturato con il lavoro prestato**. Così si vede dove sono state prestate ore non ancora fatturate – anche quando non sono ancora registrati costi orari interni. Chi registra i propri costi orari interni ottiene inoltre margine e margine di contribuzione.",
    },
    {
      type: "paragraph",
      text: "Se un set di dati non contiene dati per un modello, ad esempio perché in bexio non si gestiscono progetti, smiit Analytics lo segnala al momento della creazione. Il modello si può comunque selezionare.",
    },
    {
      type: "image",
      src: `${IMG}/project-budget.webp`,
      width: 1622,
      height: 370,
      maxWidth: 1040,
      alt: "Report dei progetti, pagina «Budget» (interfaccia in tedesco): grafico a dispersione di budget e fatturato per progetto, con la dimensione delle bolle pari alle ore registrate, accanto al grafico a barre del budget non ancora fatturato per progetto, guidato da Seeland Versicherungen, Gotthard Energie e Reuss Optik.",
      caption:
        "Budget e fatturato per progetto, accanto al budget non ancora fatturato: dove restano importi aperti salta subito all'occhio.",
    },

    // ── 06 ──
    { type: "heading", text: "Indicatori adatti al proprio piano dei conti" },
    {
      type: "paragraph",
      text: "La quota di capitale proprio ha ovunque la stessa definizione. Quali conti di una determinata azienda bexio rientrano nel capitale proprio, invece, no: ogni piano dei conti è strutturato in modo un po' diverso. smiit Analytics separa quindi la **formula** (fissa) dall'**assegnazione dei conti** (impostabile per ogni azienda). Alcune delle formule come sono definite in smiit Analytics:",
    },
    {
      type: "table",
      headers: ["Indicatore", "Formula"],
      rows: [
        ["Grado di liquidità 1 (liquidità primaria)", "Liquidità ÷ debiti a breve termine"],
        ["Grado di liquidità 2 (liquidità secondaria)", "(Liquidità + crediti) ÷ debiti a breve termine"],
        ["Grado di liquidità 3 (liquidità corrente)", "(Liquidità + crediti + scorte) ÷ debiti a breve termine"],
        ["Capitale proprio", "Totale di bilancio − debiti a breve termine − debiti a lungo termine"],
        ["Quota di capitale proprio", "Capitale proprio ÷ totale di bilancio"],
        ["Grado di indebitamento", "Capitale di terzi ÷ capitale proprio"],
        ["Margine EBIT", "EBIT ÷ ricavi delle vendite"],
        ["Durata dei crediti (giorni di incasso)", "Crediti ÷ ricavi delle vendite × 365"],
      ],
    },
    {
      type: "paragraph",
      text: "smiit Analytics ricava il capitale proprio dal bilancio, invece di leggerlo dai conti del capitale proprio. Così il risultato dell'esercizio in corso è già incluso – anche mesi prima della chiusura.",
    },
    {
      type: "bullets",
      items: [
        "**Assegnazione dei conti con proposta:** dal piano dei conti smiit Analytics ricava una proposta su quali conti appartengono a quale indicatore. I conti ambigui li classifica l'IA. La proposta va verificata e si applica per intero o per singolo indicatore. Le assegnazioni manuali restano invariate e durante la modifica gli importi si ricalcolano in tempo reale.",
        "**Un conto, più indicatori:** un conto bancario rientra contemporaneamente nella liquidità, nell'attivo circolante e nel totale di bilancio. L'assegnazione lo consente espressamente.",
        "**Base di calcolo degli indici:** per ogni indicatore si può stabilire se viene diviso per i ricavi delle vendite o per i ricavi totali.",
        "**Conti di chiusura:** registrazioni come il riporto del saldo all'inizio dell'esercizio non sono operazioni aziendali. smiit Analytics riconosce questi conti di chiusura dal tipo di conto in bexio e non li conta come entrate o uscite, ricavi o costi. Il riconoscimento si può correggere.",
      ],
    },
    {
      type: "image",
      src: `${IMG}/account-mapping-en.webp`,
      width: 1950,
      height: 1017,
      maxWidth: 1040,
      alt: "Impostazioni degli indicatori: indicatori di bilancio come liquidità (788.89), grado di liquidità 1 (10.1%), working capital (19’375.95) o durata media dei crediti (303 giorni) e indicatori del conto economico come EBIT, EBITDA, redditività del capitale totale (92.6%) o costi del materiale (5’111.89), ciascuno con il numero di conti assegnati e l'indicazione che l'assegnazione è automatica; in alto a destra il pulsante per una nuova proposta.",
      caption:
        "Le formule sono fisse, i conti impostabili per ogni azienda: ogni indicatore mostra quanti conti gli sono assegnati e se l'assegnazione è stata proposta.",
    },
    {
      type: "paragraph",
      text: "Per le analisi su orari di lavoro e progetti ci sono due ulteriori impostazioni, perché bexio non conosce queste informazioni:",
    },
    {
      type: "bullets",
      items: [
        "**Tempo di lavoro previsto:** giorni lavorativi per collaboratore, variazioni del grado di occupazione a partire da una data e giorni festivi. Le festività più comuni vengono inserite automaticamente ogni anno; le festività cantonali e le mezze giornate si aggiungono autonomamente. Da qui risultano l'utilizzo e le ore in più / in meno.",
        "**Costi orari interni:** quanto costa un'ora di lavoro per collaboratore. Sono la base per margine e margine di contribuzione. Se una tariffa cambia, se ne crea una nuova a partire da una data; le ore precedenti restano valutate con la tariffa precedente.",
      ],
    },
    {
      type: "paragraph",
      text: "Questa configurazione è facoltativa. I report funzionano dal primo giorno, le impostazioni li rendono più precisi. I dettagli personali come i motivi di assenza o i saldi delle ore delle singole persone li vedono solo proprietari e admin.",
    },

    // ── 07 ──
    { type: "heading", text: "Filtrare, confrontare, espandere: come si lavora con i report" },
    { type: "paragraph", text: "In smiit Analytics un report non è un PDF statico, ma interattivo. Gli strumenti principali:" },
    {
      type: "bullets",
      items: [
        "**Periodo:** intero esercizio, da inizio anno, singoli mesi o settimane e periodi relativi. I periodi seguono l'esercizio della rispettiva azienda bexio.",
        "**Filtri** a livello di report, di pagina o di singolo grafico, ad esempio per cliente, progetto, collaboratore o cantone – anche come **Top N** («i dieci clienti più grandi»).",
        "**Slicer:** elenchi di selezione direttamente sulla pagina che filtrano più grafici contemporaneamente.",
        "**Filtro incrociato:** un clic su una barra o un segmento filtra anche gli altri grafici della pagina.",
        "**Drilldown:** un livello più in basso, ad esempio dall'anno ai mesi o dal gruppo di conti al singolo conto, e ritorno.",
      ],
    },
    {
      type: "paragraph",
      text: "Ogni persona può impostare i report come le servono, senza modificarli per gli altri. Come funzionano queste viste personali, come si condividono e come si esportano i report in PDF, PowerPoint o Excel lo descriviamo nell'articolo [smiit Analytics in team e per le fiduciarie](post:bexio-reporting-for-teams-and-trustees).",
    },

    // ── 08 ──
    { type: "heading", text: "Controllo progetti: ciò che bexio non conosce" },
    {
      type: "paragraph",
      text: "Per le aziende la cui attività è fatta di progetti, spesso un report da solo non basta. Mancano informazioni che in bexio semplicemente non esistono: a quale tariffa oraria vengono fatturate le ore di una determinata persona su questo progetto? A che punto è davvero il progetto secondo chi lo dirige? Quali spese speciali appartengono a quale pacchetto di lavoro?",
    },
    {
      type: "paragraph",
      text: "Per questo smiit Analytics ha, accanto ai report, un'area dedicata: il **controllo progetti**. Integra i dati di bexio con inserimenti propri, senza modificare nulla in bexio:",
    },
    {
      type: "bullets",
      items: [
        "**Tariffe orarie esterne:** per ogni progetto una tabella con collaboratori e tariffe orarie valide da una determinata data. Una tariffa successiva sostituisce quella precedente.",
        "**Stato dei progetti:** chi è responsabile del progetto registra lo stato valutato di completamento in percentuale, per progetto o pacchetto di lavoro, con data. Accanto, smiit Analytics calcola lo **stato effettivo**: (ore × tariffa oraria esterna + spese speciali) ÷ budget. Se stato valutato ed effettivo divergono molto, vale la pena guardare più da vicino.",
        "**Spese speciali:** le spese di bexio si possono assegnare ai singoli pacchetti di lavoro.",
        "**Budget:** rilasci e storni di budget con data e importo. Il budget è la somma di questi movimenti.",
        "**Dettagli progetto:** campi propri per progetto o pacchetto di lavoro, informazioni di bexio visualizzabili, file allegabili direttamente (ad es. offerte, contratti o e-mail).",
        "**Approvazioni:** se lo si desidera, le modifiche dei responsabili di progetto devono prima essere approvate da proprietari o admin, con una cronologia di chi ha modificato cosa e quando.",
      ],
    },
    { type: "paragraph", text: "Un esempio semplificato per un pacchetto di lavoro:" },
    {
      type: "grid",
      items: [
        { title: "120 h × CHF 150", description: "Ore registrate alla tariffa oraria esterna: CHF 18’000" },
        { title: "+ CHF 2’000", description: "Spese speciali assegnate al pacchetto di lavoro" },
        { title: "÷ CHF 40’000", description: "Budget da rilasci e storni" },
        {
          title: "= 50%",
          description:
            "Stato effettivo. Se chi dirige il progetto valuta lo stato al 40%, è stato consumato più budget di quanto lavoro sia stato svolto.",
        },
      ],
    },
    {
      type: "paragraph",
      text: "I responsabili di progetto vedono solo i propri progetti; l'assegnazione agli utenti bexio avviene automaticamente, dove possibile. Proprietari e admin vedono tutti i progetti.",
    },
    {
      type: "image",
      src: `${IMG}/project-progress-en.webp`,
      width: 2880,
      height: 1002,
      maxWidth: 1040,
      alt: "Controllo progetti, vista «Project progress» (interfaccia in inglese): tabella con progetto, responsabile, pacchetto di lavoro, inizio, fine, stato valutato, stato effettivo e data di rilevazione. Per il pacchetto «Datenmigration» di P-861 a uno stato valutato del 40% corrisponde uno stato effettivo del 58.42%, in rosso; per P-848 lo stato effettivo del 66.04% resta sotto il 70% valutato, in verde.",
      caption:
        "Stato valutato ed effettivo fianco a fianco: il rosso indica che è stato consumato più budget di quanto chi dirige il progetto abbia valutato come avanzamento.",
    },

    // ── 09 ──
    { type: "heading", text: "Conclusione" },
    {
      type: "paragraph",
      text: "smiit Analytics trasforma i dati che si trovano comunque in bexio in un reporting completo: nove pagine di report standard dal primo giorno, modelli per finanze e progetti, indicatori adatti al proprio piano dei conti e un controllo progetti per tutto ciò che bexio non conosce. bexio resta l'unica fonte dei dati. smiit Analytics li legge e lì non modifica nulla.",
    },
    {
      type: "paragraph",
      text: "Chi vuole andare oltre può creare report propri o porre all'IA domande sui propri numeri. Maggiori informazioni negli articoli [IA per bexio](post:ai-analysis-for-bexio) e [smiit Analytics in team e per le fiduciarie](post:bexio-reporting-for-teams-and-trustees).",
    },
    { type: "subheading", text: "In sintesi" },
    {
      type: "numbered",
      items: [
        {
          title: "Configurazione rapida",
          description:
            "Collegare bexio tramite l'interfaccia ufficiale: dopo la prima sincronizzazione dei dati il report standard è pronto.",
        },
        {
          title: "Nove ambiti nel report standard",
          description: "Panoramica, vendite, clienti, acquisti, conto economico, bilancio, orari di lavoro, progetti e flusso di cassa.",
        },
        { title: "Modelli per approfondire", description: "Report finanziario (sette pagine) e report dei progetti (sei pagine)." },
        { title: "Confronti integrati", description: "Anno precedente, mese per mese ed esercizio per esercizio." },
        {
          title: "Indicatori adatti al piano dei conti",
          description: "Formule fisse, assegnazione dei conti con proposta e supporto dell'IA.",
        },
        {
          title: "Aggiornamento pianificato",
          description: "Fino a otto orari fissi al giorno, più l'aggiornamento manuale in qualsiasi momento.",
        },
        {
          title: "Controllo progetti",
          description: "Tariffe orarie esterne, stato dei progetti, spese speciali, budget e approvazioni – senza modifiche in bexio.",
        },
      ],
    },
  ],
  faq: [
    {
      question: "Quali dati bexio analizza smiit Analytics?",
      answer:
        "Fatture, note di credito, offerte e ordini, contatti, articoli, fatture fornitori e spese, la contabilità con conti e registrazioni, conti bancari, registrazione delle ore, assenze e progetti con pacchetti di lavoro. Quali ambiti sono disponibili dipende da ciò che viene utilizzato nella rispettiva azienda bexio e autorizzato per smiit Analytics.",
    },
    {
      question: "Quanto sono aggiornati i numeri?",
      answer:
        "Per ogni set di dati si possono stabilire fino a otto orari al giorno per l'aggiornamento automatico. Inoltre è possibile aggiornare manualmente in qualsiasi momento; in questo caso vengono caricate solo le modifiche dall'ultima esecuzione.",
    },
    {
      question: "Devo configurare io i report?",
      answer:
        "No. Dopo il primo collegamento il report standard viene creato e compilato automaticamente. Il report finanziario e il report dei progetti li crea Lei dal modello con due clic, quando Le servono.",
    },
    {
      question: "Come calcola smiit Analytics indicatori come la quota di capitale proprio o il grado di liquidità?",
      answer:
        "Le formule sono definite in modo fisso. Quali conti di un'azienda rientrano nelle singole grandezze lo propone smiit Analytics a partire dal piano dei conti; i conti ambigui li classifica l'IA. L'assegnazione si può verificare e adattare in qualsiasi momento.",
    },
    {
      question: "Posso analizzare utilizzo e ore in più, anche se bexio non conosce il tempo di lavoro previsto?",
      answer:
        "Sì. In smiit Analytics Lei registra una volta i giorni lavorativi per collaboratore e i giorni festivi. Le festività più comuni vengono proposte automaticamente, quelle cantonali si aggiungono autonomamente.",
    },
    {
      question: "smiit Analytics modifica qualcosa in bexio?",
      answer:
        "I report e il controllo progetti leggono solo da bexio. Gli inserimenti nel controllo progetti, ad esempio tariffe orarie o stato dei progetti, vengono salvati in smiit Analytics. L'unica eccezione è l'assistente bexio facoltativo, che può apportare modifiche in bexio – ma solo dopo l'approvazione esplicita di ogni singola modifica.",
    },
    {
      question: "Servono Power BI o altre licenze?",
      answer: "No. smiit Analytics funziona interamente nel browser e, oltre a bexio, non richiede altre licenze.",
    },
  ],
}
