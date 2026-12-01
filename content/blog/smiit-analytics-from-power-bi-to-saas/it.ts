import type { BlogPostText } from "@/lib/blog"

const IMG = "/blog/smiit-analytics-from-power-bi-to-saas"

export const it: BlogPostText = {
  title: "Dai progetti Power BI su misura a una piattaforma SaaS: come è nato smiit Analytics per bexio",
  shortTitle: "smiit Analytics: da Power BI al SaaS",
  excerpt:
    "Quella che era iniziata come una serie di progetti Power BI su misura per clienti bexio è oggi una piattaforma di analisi a sé stante. Un resoconto di esperienza su un modello di business che non funzionava, sulle scelte di architettura che ne sono seguite e su ciò che abbiamo imparato sviluppando con gli agenti IA.",
  metaTitle: "smiit Analytics: da Power BI a piattaforma SaaS per bexio",
  metaDescription:
    "Da progetti Power BI per clienti bexio a piattaforma SaaS: modello di business, architettura, separazione dei tenant, IA nel prodotto e sviluppo con agenti IA.",
  keywords: [
    "smiit Analytics",
    "bexio",
    "report bexio",
    "Power BI",
    "SaaS",
    "multi-tenancy",
    "Row-Level Security",
    "Semantic Layer",
    "Cube",
    "agenti IA",
    "sviluppo software con l'IA",
  ],
  coverAlt:
    "Report standard in smiit Analytics, pagina «Übersicht» (Panoramica) con indicatori, andamento del fatturato, clienti principali e crediti aperti",
  blocks: [
    {
      type: "paragraph",
      text: "La maggior parte dei prodotti software non nasce da un'idea sul tavolo da disegno. Nasce da uno schema che, a un certo punto, non si può più ignorare. Per noi è stato un accumularsi di richieste da una direzione che non ci aspettavamo: PMI svizzere che volevano finalmente analizzare come si deve i loro dati bexio.",
    },
    {
      type: "paragraph",
      text: "Questo articolo racconta come da queste richieste sia nato dapprima un prodotto basato su Power BI, perché questo prodotto abbia raggiunto i suoi limiti economici e come abbiamo poi ricostruito smiit Analytics come piattaforma SaaS a sé stante. Parla di scelte di architettura, di errori che si scoprono solo con dati contabili reali e di che cosa lo sviluppo software assistito dall'IA offra davvero in un progetto impegnativo, e che cosa no.",
    },
    {
      type: "heading",
      text: "Perché proprio bexio?",
    },
    {
      type: "paragraph",
      text: "smiit è in sostanza un fornitore di servizi per app, workflow e analytics per le medie imprese. A lungo ci siamo concentrati sulla gestione degli ordini e sulle applicazioni aziendali su misura. Un software diffuso esclusivamente in Svizzera non era nel nostro radar.",
    },
    {
      type: "paragraph",
      text: "Tra la fine del 2021 e la fine del 2025 abbiamo poi ricevuto cinque o sei richieste che riguardavano specificamente bexio. Sembra poco. Ma per un singolo sistema di terzi, per di più al di fuori del nostro mercato d'origine, per noi erano davvero tante. Le richieste si somigliavano molto: i dati sono in bexio, l'attività quotidiana lì funziona bene, ma per analisi nel tempo, trasversali ai vari settori o per la gestione dell'azienda gli strumenti integrati non bastano.",
    },
    {
      type: "paragraph",
      text: "A posteriori lo schema è facile da spiegare. bexio è molto diffuso in Svizzera e a febbraio 2026 contava oltre 100’000 PMI clienti. Queste aziende gestiscono contabilità, ordini, fatture, progetti e registrazione delle ore in un unico sistema. I dati per un buon controlling ci sono quindi già, solo che vengono sfruttati di rado. Chi se ne accorge non vede più in ogni nuova richiesta un singolo progetto, ma un mercato.",
      refs: [1],
    },
    {
      type: "heading",
      text: "La prima risposta: smiit Analytics basato su Power BI",
    },
    {
      type: "paragraph",
      text: "La reazione più ovvia era fare ciò che sapevamo già fare bene: Power BI. Nel 2024 abbiamo trasformato i progetti realizzati fino ad allora in un prodotto standardizzato. Era composto da un modello di dati completo per i dati bexio e da un gran numero di analisi predefinite. A fine 2025 è approdato sul bexio Marketplace.",
    },
    {
      type: "image",
      src: `${IMG}/screenshot-powerbi.webp`,
      width: 1523,
      height: 856,
      maxWidth: 960,
      alt: "Report Power BI «Verkauf – Rechnungen» (Vendite – Fatture) della versione precedente di smiit Analytics: andamento delle fatture per mese, fatture per stato, analisi ABC delle fatture per cliente e fatture per collaboratore",
      caption:
        "La prima versione: un modello di dati Power BI standardizzato con report predefiniti, configurato nell'ambiente del cliente.",
    },
    {
      type: "paragraph",
      text: "Il prodotto aveva veri punti di forza:",
    },
    {
      type: "bullets",
      items: [
        "**Massima flessibilità.** Power BI è uno strumento maturo. Si poteva realizzare quasi qualsiasi analisi.",
        "**I dati restano al cliente.** La soluzione veniva configurata e gestita nell'ambiente del cliente.",
        "**Benefici immediati.** Con i report predefiniti gran parte delle esigenze standard era coperta da subito.",
      ],
    },
    {
      type: "paragraph",
      text: "I punti deboli non stavano nella tecnica, ma nel modello di business.",
    },
    {
      type: "subheading",
      text: "Perché il prezzo unico è diventato una trappola",
    },
    {
      type: "paragraph",
      text: "Poiché la soluzione veniva configurata una sola volta presso il cliente e ospitata lì, non avevamo alcun controllo su accessi e utilizzo. Un abbonamento basato sull'utilizzo o sul numero di utenti era quindi praticamente impossibile. Restava un prezzo unico.",
    },
    {
      type: "paragraph",
      text: "A ciò si aggiungeva che quasi ogni cliente voleva degli adattamenti. E ogni adattamento era lavoro di sviluppo che dovevamo fatturare a consuntivo. Le richieste rientravano in due gruppi ben distinti:",
    },
    {
      type: "bullets",
      items: [
        "**Le aziende a forte vocazione operativa** volevano soprattutto analisi sul personale: rapporti ore, tasso di occupazione e ore previste/effettive, spesso combinati con automazioni come l'invio regolare di e-mail ai collaboratori.",
        "**Fiduciari e responsabili della contabilità** si interessavano ai dati finanziari. Volevano vedere bilancio, conto economico e indicatori strutturati esattamente come servono per i loro mandati.",
      ],
    },
    {
      type: "paragraph",
      text: "Per molti clienti, soprattutto quelli più piccoli, prezzo unico e costi di adattamento sommati davano un importo che non rientrava nel loro budget. Avevamo un buon prodotto con un modello di prezzo che escludeva il suo stesso pubblico di riferimento.",
    },
    {
      type: "subheading",
      text: "La lezione",
    },
    {
      type: "paragraph",
      text: "Ripensandoci, ci trovavamo nel mezzo di una tensione ben descritta in letteratura. Cusumano mostra come il business del software si stia spostando dalla vendita di licenze di prodotto verso servizi e ricavi ricorrenti, e quali conseguenze ciò abbia su margini e modelli di business. Con il concetto di mass customization, Pine descrive la sfida di offrire prestazioni personalizzate ai costi di un prodotto standard.",
      refs: [2, 3],
    },
    {
      type: "paragraph",
      text: "Il nostro prodotto Power BI era posizionato male su entrambi i fronti. Era un prodotto con una logica da progetto: standardizzato nel nucleo, ma ogni personalizzazione costava quanto nel lavoro su progetto. La conseguenza era chiara. Ci serviva un prodotto in cui la personalizzazione non significasse più lavoro di sviluppo da parte nostra.",
    },
    {
      type: "image",
      src: `${IMG}/business-model-en.webp`,
      width: 3840,
      height: 1432,
      maxWidth: 1040,
      alt: "Confronto tra modelli operativi: prima Power BI veniva configurato e adattato singolarmente in ogni ambiente cliente, fatturato con un prezzo unico e a consuntivo. Oggi una piattaforma SaaS gestita centralmente serve molte aziende bexio in abbonamento, con report standard e self-service con l'IA.",
      caption:
        "Da progetto con l'etichetta di prodotto a vero SaaS: solo la gestione centralizzata rende possibili un abbonamento equo e aggiornamenti per tutti.",
    },
    {
      type: "heading",
      text: "Il nuovo orientamento: che cosa doveva offrire il nuovo prodotto",
    },
    {
      type: "paragraph",
      text: "Prima di scrivere una sola riga di codice, abbiamo riformulato i requisiti. I più importanti erano:",
    },
    {
      type: "numbered",
      items: [
        {
          title: "Vero SaaS invece di un'installazione",
          description:
            "Un'applicazione gestita centralmente in cui molti clienti lavorano separati l'uno dall'altro in modo sicuro. Solo così aggiornamenti, supporto e un modello in abbonamento diventano possibili.",
        },
        {
          title: "Un modello di prezzo equo e pianificabile",
          description:
            "Un abbonamento per ogni azienda bexio collegata e per utente, distribuito tramite il bexio Marketplace, invece di un prezzo unico elevato.",
        },
        {
          title: "Personalizzazione senza lavoro di sviluppo",
          description:
            "Le richieste di adattamento dell'epoca Power BI dovevano essere incluse nello standard oppure poter essere realizzate dal cliente stesso.",
        },
        {
          title: "Nessuna configurazione presso il cliente",
          description: "Registrarsi, collegare bexio, fatto. I dati devono restare aggiornati automaticamente, senza esportazioni manuali.",
        },
        {
          title: "La protezione dei dati come presupposto",
          description:
            "Si tratta di dati contabili e del personale. Separazione tra i clienti, crittografia e accessi tracciabili non sono negoziabili.",
        },
      ],
    },
    {
      type: "paragraph",
      text: "Dal requisito 3 è derivata la decisione di prodotto più importante: combiniamo uno standard solido con il supporto dell'IA. Le richieste tipiche dell'epoca Power BI, cioè ore, tasso di occupazione, bilancio, conto economico e indicatori, le abbiamo integrate direttamente nel report standard. Per tutto ciò che va oltre, i clienti possono creare e adattare i propri report da soli, se lo desiderano con l'aiuto di un'IA che risponde a domande sui dati e modifica i report. Così anche esigenze molto specifiche trovano posto in un prodotto standard.",
    },
    {
      type: "subheading",
      text: "Perché non semplicemente Power BI Embedded?",
    },
    {
      type: "paragraph",
      text: "La domanda era ovvia e l'abbiamo esaminata seriamente. Power BI Embedded è forte per i report classici. Per il nostro obiettivo, però, ci avrebbe legati a un modello di licenze e di integrazione che non controlliamo, riportando esattamente la struttura dei costi da cui volevamo uscire. Abbiamo scartato anche l'integrazione di uno strumento di BI open source come Metabase o Superset: per gli utenti dà presto l'impressione di un corpo estraneo e lascia poco spazio a un'IA profondamente integrata nel modello di dati e nei report.",
    },
    {
      type: "paragraph",
      text: "Abbiamo quindi optato per un'applicazione nostra, costruita su componenti open source collaudati.",
    },
    {
      type: "heading",
      text: "L'architettura in sintesi",
    },
    {
      type: "paragraph",
      text: "Il flusso dei dati si può descrivere in cinque fasi:",
    },
    {
      type: "image",
      src: `${IMG}/architecture-en.webp`,
      width: 3840,
      height: 1323,
      maxWidth: 1040,
      alt: "Flusso dei dati di smiit Analytics: il sync worker .NET legge la bexio API, i dati vengono preparati in PostgreSQL negli schemi raw, staging e mart (schema a stella), modellati nel Semantic Layer Cube e visualizzati nella web app (Next.js, ASP.NET Core). Le funzioni IA modificano i report tramite Cube ed esplorano lo schema mart in sola lettura. Tutto gira su Microsoft Azure.",
      caption:
        "Dalla bexio API al report: un database con schemi separati, un Semantic Layer centrale e Row-Level Security su ogni tabella analitica.",
    },
    {
      type: "table",
      headers: ["Livello", "Tecnologia", "Compito"],
      rows: [
        [
          "Integrazione dei dati",
          ".NET Worker Service",
          "Carica circa 35 tipi di oggetti da bexio: contabilità, ordini, fatture, banca, progetti, ore, personale",
        ],
        [
          "Dati grezzi & staging",
          "PostgreSQL (raw, staging)",
          "Salva le risposte originali senza modifiche e le trasferisce in tabelle tipizzate",
        ],
        ["Modello analitico", "PostgreSQL (mart)", "Schema a stella con fatti e dimensioni, preparato per le analisi"],
        [
          "Semantic Layer",
          "Cube",
          "Definisce centralmente indicatori, relazioni e logica temporale: un unico linguaggio di interrogazione per report e IA",
        ],
        ["Applicazione", "Next.js/React, ASP.NET Core API", "Report, filtri, modifica, gestione utenti, funzioni IA"],
        ["Gestione operativa", "Microsoft Azure", "Basata su container, deployment automatizzati su ambienti separati"],
      ],
    },
    {
      type: "paragraph",
      text: "Il modello analitico segue la modellazione dimensionale di Kimball e Ross: fatti come registrazioni contabili, posizioni di fattura o ore registrate sono collegati tramite dimensioni comuni come data, cliente, conto o progetto. Così fatturato, partite aperte e ore possono essere filtrati insieme in un unico report, senza dover programmare ogni combinazione singolarmente.",
      refs: [4],
    },
    {
      type: "image",
      src: `${IMG}/star-schema-en.webp`,
      width: 3600,
      height: 1500,
      maxWidth: 940,
      alt: "Schema a stella semplificato: i fatti registrazioni contabili, fatture e ore registrate condividono le dimensioni data, valuta, cliente, conto, progetto e collaboratore.",
      caption: "Le dimensioni comuni collegano i fatti. Estratto semplificato: il modello comprende circa 20 fatti e 17 dimensioni.",
    },
    {
      type: "paragraph",
      text: "In smiit Analytics i report non sono pagine programmate in modo fisso, ma definizioni dichiarative: quale visualizzazione mostra quale indicatore secondo quale dimensione. Questo comporta un vantaggio di ampia portata. Ciò che è descritto come dati può essere validato, versionato e confrontato, e può essere modificato da un'IA senza che venga generato codice.",
    },
    {
      type: "heading",
      text: "Le sfide più grandi e come le abbiamo risolte",
    },
    {
      type: "subheading",
      text: "1. Una separazione dei tenant che regge anche in caso di errori",
    },
    {
      type: "paragraph",
      text: "In un'applicazione SaaS molti clienti, i cosiddetti tenant, condividono la stessa infrastruttura. Dal punto di vista economico è il cuore del modello, e al tempo stesso il rischio più grande. Bezemer e Zaidman sottolineano che una scelta di architettura sbagliata in materia di multi-tenancy diventa presto un problema di manutenzione. L'architettura di Force.com mostra fin dove può arrivare un modello condiviso in modo coerente, se la separazione è ancorata nelle fondamenta. Nella sua guida all'architettura, Microsoft descrive lo spettro che va dai modelli completamente isolati a quelli completamente condivisi, con i rispettivi compromessi.",
      refs: [5, 6, 7],
    },
    {
      type: "paragraph",
      text: "Abbiamo scelto un modello condiviso con più linee di difesa:",
    },
    {
      type: "bullets",
      items: [
        "**Il database ha l'ultima parola.** Ogni tabella analitica è protetta dalla Row-Level Security di PostgreSQL. Queste regole valgono anche per il proprietario della tabella (`FORCE ROW LEVEL SECURITY`). Un filtro dimenticato nel codice dell'applicazione non porta quindi a una fuga di dati, ma a un risultato vuoto.",
        "**Il contesto viaggia con ogni interrogazione.** Quale azienda bexio viene interrogata, l'applicazione lo stabilisce per ogni transazione. Così, con connessioni al database condivise, nessun contesto può «trapelare» da una richiesta alla successiva.",
        "**Il confine è la fonte dati.** A essere isolato non è il singolo report, ma l'azienda bexio collegata. Abbiamo corretto presto questa decisione. Permette a più report e utenti di accedere alla stessa fonte dati senza indebolire la separazione.",
        "**I test dimostrano la separazione.** Test automatizzati cercano deliberatamente di accedere ai dati di altri tenant, e devono fallire.",
      ],
      itemRefs: {
        "0": [8],
      },
    },
    {
      type: "image",
      src: `${IMG}/tenant-isolation-en.webp`,
      width: 3840,
      height: 1052,
      maxWidth: 1040,
      alt: "Tre linee di difesa per la separazione dei tenant: autorizzazione sulla fonte dati, contesto per transazione e Row-Level Security con FORCE. Nel database, una richiesta dell'azienda A vede solo le righe dell'azienda A; i test di isolamento verificano in modo mirato gli accessi a dati altrui.",
      caption:
        "Più linee di difesa: anche se il codice dell'applicazione dimentica un filtro, una richiesta dell'azienda A vede solo le righe dell'azienda A.",
    },
    {
      type: "paragraph",
      text: "Lo stesso principio vale per la gestione della piattaforma. Nemmeno gli amministratori di smiit vedono i dati dei clienti, finché il cliente non concede un accesso di supporto limitato nel tempo e tracciato.",
    },
    {
      type: "subheading",
      text: "2. Il collegamento a bexio: robusto anziché rapido",
    },
    {
      type: "paragraph",
      text: "«Collegare» un'interfaccia è presto fatto. Collegarla in modo che i dati di molti clienti vengano sincronizzati in modo affidabile più volte al giorno è tutt'altra cosa. Alcuni punti che ci hanno tenuti impegnati:",
    },
    {
      type: "bullets",
      items: [
        "**Incrementale, dove possibile.** Dove l'API lo consente, carichiamo solo i record modificati, con una finestra di sovrapposizione come rete di sicurezza. Dove non è possibile, carichiamo tutto e scartiamo i record invariati tramite un confronto di hash.",
        "**Riconoscere i dati cancellati.** Le interrogazioni incrementali non restituiscono le cancellazioni. A intervalli regolari eseguiamo quindi un confronto completo, affinché i giustificativi cancellati non restino per sempre nelle analisi.",
        "**Distribuzione equa del carico.** I limiti dell'API valgono per ogni azienda collegata. Limitiamo il parallelismo per connessione e complessivamente, rispettiamo i tempi di attesa indicati dall'API e distribuiamo gli aggiornamenti automatici con uno sfasamento casuale, affinché non tutti i clienti si sincronizzino contemporaneamente allo scoccare dell'ora.",
        "**Un'ora non vale l'altra.** I timestamp arrivano senza indicazione del fuso orario, in ora locale svizzera. Chi li interpreta come UTC sposta i dati di una o due ore, e due volte all'anno anche a causa dell'ora legale.",
      ],
    },
    {
      type: "paragraph",
      text: "Dal punto di vista del cliente, dietro tutto questo ci sono impostazioni molto semplici: ogni fonte dati viene aggiornata automaticamente agli orari scelti liberamente, e un aggiornamento manuale è possibile in qualsiasi momento. Un budget giornaliero di aggiornamenti mantiene pianificabili il carico e quindi i costi d'esercizio. Anche questo è un presupposto per un prezzo d'abbonamento equo.",
    },
    {
      type: "image",
      src: `${IMG}/refresh-schedule-en.webp`,
      width: 1950,
      height: 753,
      maxWidth: 1040,
      alt: "Impostazioni dell'aggiornamento automatico di una fonte dati: griglia con 24 orari, di cui selezionati 05:00 e 12:00 (2 di 8). Sotto, il prossimo aggiornamento dal 08.10.2026, 05:00 (Europe/Zurich), oggi utilizzati 0 aggiornamenti automatici su 12, di cui 0 dall'IA, e l'opzione per ricaricare tutto, possibile una volta al giorno.",
      caption:
        "L'aggiornamento visto dal cliente: fino a otto orari a scelta, un contingente giornaliero e, se necessario, un ricaricamento completo.",
    },
    {
      type: "subheading",
      text: "3. Una deviazione consapevole dallo stack standard",
    },
    {
      type: "paragraph",
      text: "Per trasformare i dati grezzi nel modello analitico, oggi dbt è lo standard de facto. Abbiamo iniziato con dbt e lo abbiamo abbandonato dopo appena una settimana.",
    },
    {
      type: "paragraph",
      text: "Il motivo era un requisito centrale: una sincronizzazione deve avere effetto **dall'inizio alla fine**. Quando un cliente clicca su «Aggiorna», non devono essere ricaricati solo i dati grezzi. Proprio i dati di quel cliente devono essere ricalcolati fino al report, e subito. dbt è concepito come strumento batch che ricostruisce interi modelli. Avrebbe inoltre affiancato alla Row-Level Security un secondo ambiente di esecuzione e un secondo sistema di autorizzazioni.",
    },
    {
      type: "flow",
      steps: [
        "Il cliente clicca su «Aggiorna»",
        "Il sync worker carica da bexio i dati modificati (raw)",
        "Tipizzazione in staging",
        "Passaggi SQL costruiscono lo schema a stella (mart)",
        "Tutto in un'unica transazione per fonte dati",
        "Il report mostra subito i nuovi numeri",
      ],
    },
    {
      type: "paragraph",
      text: "Abbiamo quindi integrato la trasformazione nel worker .NET come sequenza ordinata di passaggi SQL. Viene eseguita per ogni fonte dati in un'unica transazione, scrive solo le righe effettivamente modificate e si salta da sola se non è cambiato nulla. È stato più sviluppo interno di quanto avremmo voluto. Ma è il punto in cui l'architettura si adegua al prodotto, e non viceversa.",
    },
    {
      type: "subheading",
      text: "4. Numeri che sembrano plausibili e sono comunque sbagliati",
    },
    {
      type: "paragraph",
      text: "È stata la categoria di problemi più istruttiva. Un crash si nota subito. Un totale di bilancio tre volte troppo alto lo nota forse solo il fiduciario. Alcuni esempi che abbiamo trovato soltanto con dati reali:",
    },
    {
      type: "bullets",
      items: [
        "**Bilanci di apertura per esercizio.** bexio registra i saldi di apertura di nuovo in ogni esercizio. Un'interrogazione sul bilancio non limitata a un esercizio somma questi saldi su tutti gli anni e gonfia di conseguenza il risultato. La nostra soluzione è volutamente rigorosa: il Semantic Layer rifiuta tali interrogazioni prima che raggiungano il database.",
        "**Classifiche top N con voci vuote.** Nell'ordinamento decrescente PostgreSQL mette per primi i valori mancanti. Così una «Top 10 clienti per fatturato», in determinate combinazioni, mostrava in cima clienti senza alcun fatturato.",
        "**Confronti con l'anno precedente con una crescita dello 0%.** Se un confronto con l'anno precedente viene raggruppato per la dimensione anno anziché per un vero asse temporale, confronta ogni anno con sé stesso. Il risultato è matematicamente corretto e, dal punto di vista aziendale, privo di valore.",
        "**Valute estere.** Ogni importo è registrato nella valuta originale e nella valuta di registrazione, convertito al cambio valido alla data del giustificativo, non a quello odierno.",
      ],
    },
    {
      type: "paragraph",
      text: "Lo schema comune: le regole contabili vanno in **un unico** punto centrale e, dove potrebbero essere violate, il sistema deve piuttosto rifiutare che tirare a indovinare. Questo atteggiamento caratterizza anche il nostro approccio all'IA.",
    },
    {
      type: "subheading",
      text: "5. Esigenze individuali nel prodotto standard, con l'IA",
    },
    {
      type: "paragraph",
      text: "Qui si chiude il cerchio con l'epoca Power BI. Le richieste di adattamento più frequenti oggi fanno parte dello standard. Ogni nuovo workspace parte con un report che copre panoramica, vendite, acquisti, conto economico, bilancio, ore di lavoro, progetti e flusso di cassa. A questo si aggiunge un catalogo di indicatori aziendali, dai gradi di liquidità al margine EBITDA fino alla redditività del capitale proprio.",
    },
    {
      type: "image",
      src: `${IMG}/screenshot-standard-report.webp`,
      width: 1916,
      height: 941,
      maxWidth: 1040,
      alt: "Report standard in smiit Analytics, pagina «Übersicht» (Panoramica): indicatori su fatturato, risultato, incassi e crediti aperti, fatturato mensile con anno precedente, clienti principali per fatturato, ricavi, costi e risultato per mese, nonché fatturato pagato e aperto; a sinistra la navigazione da «Verkauf» (Vendite) a «Cashflow»",
      caption:
        "Il report standard copre ciò che prima veniva sviluppato su misura: dalla panoramica al bilancio, alle ore di lavoro e al flusso di cassa.",
    },
    {
      type: "paragraph",
      text: "Per gli indicatori bisogna stabilire quali conti confluiscono in quale grandezza. È proprio il lavoro che prima causava costi di adattamento. Oggi il sistema propone l'attribuzione in base ai gruppi di conti del piano contabile svizzero PMI e, per i conti poco chiari, ricorre a un'IA. Il cliente deve solo verificare e confermare.",
    },
    {
      type: "image",
      src: `${IMG}/account-mapping-en.webp`,
      width: 1950,
      height: 1017,
      maxWidth: 1040,
      alt: "Impostazioni degli indicatori: indicatori di bilancio come liquidità (788.89), grado di liquidità 1 (10.1%), working capital (19’375.95) o durata media dei crediti (303 giorni) e indicatori del conto economico come EBIT, EBITDA, redditività del capitale totale (92.6%) o costi del materiale (5’111.89), ciascuno con il numero di conti attribuiti e l'indicazione che l'attribuzione è automatica; in alto a destra il pulsante per una nuova proposta.",
      caption:
        "Attribuzione dei conti: ogni indicatore riceve automaticamente i suoi conti e gli importi si calcolano in tempo reale. Il cliente verifica e, se necessario, adatta.",
    },
    {
      type: "image",
      src: `${IMG}/screenshot-report-editor.webp`,
      width: 889,
      height: 995,
      maxWidth: 600,
      alt: "Editor di report in smiit Analytics: per il grafico «Top-Kunden nach Umsatz» (clienti principali per fatturato) sono selezionati un grafico a barre, l'indicatore fatturato come valore e il contatto come categoria; sotto, il catalogo degli indicatori con indicatori sulle fatture come fatturato con nuovi clienti, importo delle fatture aperte o tasso di solleciti",
      caption:
        "Adattare da sé invece di commissionare: scegliere la visualizzazione e attribuire gli indicatori dal catalogo, senza lavoro di sviluppo. (Schermata dell'interfaccia in tedesco.)",
    },
    {
      type: "paragraph",
      text: "Ci sono inoltre due funzioni IA che abbiamo protetto volutamente in modo diverso:",
    },
    {
      type: "bullets",
      items: [
        "**Creare e modificare report.** L'IA lavora esclusivamente tramite il modello semantico definito e modifica le definizioni dei report, non il codice. Le modifiche finiscono dapprima in una bozza. Vengono salvate solo quando l'utente approva.",
        "**Esplorare liberamente i dati.** Per domande che nessun report prevede («Quali clienti hanno un termine di pagamento superiore a 60 giorni e un sollecito aperto, per cantone?»), l'IA può generare interrogazioni in sola lettura. Queste passano attraverso un ruolo di database dedicato con soli diritti di lettura, un elenco delle tabelle ammesse e una transazione di sola lettura, in aggiunta alla Row-Level Security.",
      ],
    },
    {
      type: "image",
      src: `${IMG}/ai-lanes-en.webp`,
      width: 3600,
      height: 1650,
      maxWidth: 1040,
      alt: "Due corsie per l'IA: nella modifica dei report l'IA cambia solo la definizione del report tramite il Semantic Layer; il risultato finisce in una bozza e diventa un report solo dopo la conferma. Nell'esplorazione libera l'IA genera interrogazioni in sola lettura che superano quattro barriere: ruolo di database di sola lettura, elenco delle tabelle ammesse, transazione di sola lettura e Row-Level Security; il risultato è contrassegnato come dati grezzi non verificati.",
      caption:
        "Due strade, due livelli di sicurezza: ciò che finisce nei report passa sempre dal modello verificato. L'esplorazione libera è consentita, ma isolata.",
    },
    {
      type: "image",
      src: `${IMG}/ai-report-editing-en.webp`,
      width: 1950,
      height: 1050,
      maxWidth: 1040,
      alt: "Modificare i report con l'IA in tre passi: 1. istruzione in chat: mostrare il flusso di cassa e il margine di contribuzione nella pagina di panoramica e, nel grafico, anche il loro andamento. 2. L'editor lavora al report. 3. L'IA spiega le modifiche, segnala che il margine di contribuzione è vuoto perché mancano le tariffe di costo interne ed elenca quattro proposte per la vista; all'IA sono state trasmesse 8 righe e 0 pseudonimi.",
      caption:
        "Modificare i report con l'IA: l'IA lavora nell'editor e fornisce proposte. Le modifiche vengono applicate solo quando l'utente le accetta.",
    },
    {
      type: "image",
      src: `${IMG}/ai-report-result-en.webp`,
      width: 1950,
      height: 1050,
      maxWidth: 1040,
      alt: "Panoramica prima e dopo: la scheda KPI degli incassi (CHF 3’722.03) diventa quella del flusso di cassa netto (CHF 588.89) e il grafico di ricavi, costi e risultato per mese diventa quello del flusso di cassa netto e del margine di contribuzione per mese. Il margine di contribuzione resta vuoto perché mancano le tariffe di costo interne.",
      caption:
        "Il risultato nella panoramica. Il margine di contribuzione resta vuoto finché non vengono registrate le tariffe di costo interne: meglio vuoto che sbagliato.",
    },
    {
      type: "image",
      src: `${IMG}/ai-exploration-en.webp`,
      width: 1950,
      height: 1170,
      maxWidth: 1040,
      alt: "Esplorare liberamente i dati in tre passi: 1. domanda su come si calcolano il flusso di cassa netto e il margine di contribuzione e su quali conti o registrazioni bexio sono stati utilizzati. 2. L'analista verifica i dati. 3. Risposta con derivazione: flusso di cassa netto di CHF 588.89, da CHF 3’722.03 di entrate e CHF 3’133.14 di uscite sul conto bancario «Example Bank»; il margine di contribuzione è vuoto, non CHF 0, perché non sono state inserite tariffe di costo interne. Inoltre una tabella delle entrate bancarie per mese, contrassegnata come dati grezzi non verificati.",
      caption:
        "Esplorare liberamente i dati: l'IA rende trasparente come calcola e quali dati bexio utilizza. Il risultato è contrassegnato come dati grezzi non verificati.",
    },
    {
      type: "paragraph",
      text: "Perché questa separazione? La ricerca sulle interrogazioni di database in linguaggio naturale mostra che una traduzione da testo a SQL adatta all'uso aziendale non è ancora un problema risolto, nonostante i grandi modelli linguistici. Schemi complessi e termini ambigui portano a interrogazioni che sembrano plausibili, ma non calcolano ciò che si intendeva. In contabilità il «fatturato» non è una colonna, ma una regola.",
      refs: [9],
    },
    {
      type: "paragraph",
      text: "E ogni punto in cui un modello linguistico genera interrogazioni è un potenziale bersaglio di prompt injection. Questo rischio è al primo posto nella lista OWASP per le applicazioni LLM. Ciò che finisce in un report e viene condiviso passa quindi sempre dal modello verificato. L'esplorazione libera è consentita, ma isolata.",
      refs: [10],
    },
    {
      type: "paragraph",
      text: "L'utilizzo dell'IA ha un budget per ogni workspace e può essere disattivato.",
    },
    {
      type: "heading",
      text: "Sviluppare con gli agenti IA: un resoconto onesto",
    },
    {
      type: "paragraph",
      text: "smiit Analytics è nato in circa tre mesi. La prima riga di codice è stata scritta a metà giugno 2026; a metà settembre integrazione dei dati, modello di dati, ambiente di reporting, funzioni IA, gestione utenti e interfaccia di gestione operativa erano realizzati.",
    },
    {
      type: "grid",
      items: [
        {
          title: "~3 mesi",
          description: "dalla prima riga di codice alla piattaforma finita",
        },
        {
          title: "4 lingue",
          description: "tedesco, inglese, francese, italiano",
        },
        {
          title: "22 decisioni di architettura",
          description: "documentate come architecture decision records",
        },
        {
          title: "~1’800 test",
          description: "automatizzati, compresi test di isolamento mirati",
        },
      ],
    },
    {
      type: "paragraph",
      text: "Senza agenti IA per la programmazione non sarebbe stato possibile in questo lasso di tempo. Ma la velocità è solo una parte della storia.",
    },
    {
      type: "subheading",
      text: "Che cosa dicono gli studi",
    },
    {
      type: "paragraph",
      text: "La ricerca non offre un quadro univoco. In un esperimento controllato, gli sviluppatori che usavano GitHub Copilot hanno risolto un compito di programmazione circoscritto il 55.8% più velocemente. Uno studio randomizzato di METR con sviluppatori open source esperti, in codebase grandi e cresciute nel tempo, è invece giunto alla conclusione che gli strumenti di IA allungavano i tempi di lavoro del 19%. I partecipanti stessi si aspettavano un'accelerazione e l'hanno percepita anche a posteriori. Il DORA Report 2025 riassume così la situazione: l'IA agisce come un amplificatore. I team forti migliorano, i problemi esistenti si ingigantiscono.",
      refs: [11, 12, 13],
    },
    {
      type: "paragraph",
      text: "La nostra esperienza corrisponde a questa lettura, e spiega perché da noi ha funzionato.",
    },
    {
      type: "subheading",
      text: "Che cosa ha fatto la differenza per noi",
    },
    {
      type: "bullets",
      items: [
        "**Le decisioni di architettura restano alle persone.** Ogni decisione fondamentale, ad esempio sulla separazione dei tenant, sulla sostituzione di dbt o sulla protezione delle funzioni IA, l'abbiamo documentata come architecture decision record: contesto, opzioni, decisione, conseguenze. L'IA ha elaborato le opzioni e illustrato le conseguenze. A decidere siamo stati noi. Questi documenti erano anche il contesto più importante per gli agenti, perché un'IA che conosce le ragioni di una decisione vi si attiene in modo molto più affidabile.",
        "**I test fanno da guardrail.** Proprio per la separazione dei tenant e la logica degli indicatori non ci siamo limitati a descrivere le regole, ma le abbiamo fissate sotto forma di test. Una modifica che viola una regola salta subito all'occhio, che provenga da una persona o da un'IA.",
        "**Cicli di revisione sistematici.** A intervalli regolari abbiamo verificato in modo mirato l'intero stato del progetto sotto il profilo di sicurezza, prestazioni e correttezza funzionale. Ogni riscontro riceveva un identificativo, veniva corretto e messo in sicurezza con un test. Gran parte dei numeri «plausibilmente sbagliati» descritti sopra è stata trovata in questi cicli.",
        "**Le competenze di settore non si delegano.** Che bexio registri di nuovo i saldi di apertura ogni anno o come i fiduciari vogliano vedere strutturato un bilancio, nessuna IA lo sa da sola. L'esperienza di quattro anni di progetti bexio è stata la vera base che ha reso davvero utilizzabile questa velocità.",
      ],
      itemRefs: {
        "0": [14],
      },
    },
    {
      type: "subheading",
      text: "Dove abbiamo dovuto fare attenzione",
    },
    {
      type: "paragraph",
      text: "Un'elevata velocità genera rapidamente anche debito tecnico. Cunningham, che ha coniato il termine, già nel 1992 scriveva che un po' di debito accelera lo sviluppo, purché venga ripagato in tempi brevi. Con gli agenti IA questo vale ancora di più. Il codice nasce più in fretta di quanto lo si possa leggere. Le soluzioni sembrano complete a prima vista, anche quando manca un caso limite. E la documentazione invecchia se non la si aggiorna attivamente. Abbiamo cominciato presto a pianificare il riordino come parte fissa di ogni fase, ad esempio accorpando le migrazioni del database o consolidando il modello semantico da 29 a 9 viste centrali.",
      refs: [15],
    },
    {
      type: "paragraph",
      text: "La nostra conclusione su questo punto: gli agenti IA non ci hanno risparmiato il lavoro di riflessione, ma gran parte del lavoro di scrittura. Chi sa chiaramente che cosa vuole costruire e garantisce la qualità con coerenza può realizzare in settimane ciò per cui prima servivano mesi.",
    },
    {
      type: "heading",
      text: "Che cosa abbiamo imparato",
    },
    {
      type: "numbered",
      items: [
        {
          title: "Il modello di business fa parte dell'architettura",
          description:
            "Il nostro primo prodotto non è fallito per la tecnica, ma perché il suo modello operativo non consentiva un modello di prezzo equo.",
        },
        {
          title: "La personalizzazione deve essere scalabile",
          description:
            "Un prodotto standard in cui ogni adattamento comporta lavoro di sviluppo è un'attività su progetto con un'altra etichetta.",
        },
        {
          title: "La separazione dei tenant va nel database",
          description: "Il codice dell'applicazione è la prima linea di difesa, ma non l'ultima.",
        },
        {
          title: "Meglio rifiutare che calcolare male",
          description: "Nell'analisi finanziaria un messaggio d'errore è meglio di un numero plausibile ma sbagliato.",
        },
        {
          title: "Gli standard sono raccomandazioni, non obblighi",
          description: "dbt è uno strumento eccellente, solo che non si adattava al nostro requisito centrale.",
        },
        {
          title: "L'IA ha bisogno di guardrail, nel prodotto come nello sviluppo",
          description: "In entrambi i casi valgono limiti chiari, decisioni tracciabili e test.",
        },
        {
          title: "La conoscenza del settore è il vero vantaggio competitivo",
          description: "Oggi il codice si scrive in fretta. Sapere quale codice è quello giusto non si può accelerare.",
        },
      ],
    },
    {
      type: "heading",
      text: "Conclusione e prospettive",
    },
    {
      type: "paragraph",
      text: "smiit Analytics è il frutto di una deviazione che ne è valsa la pena. La versione Power BI ci ha mostrato di che cosa i clienti bexio hanno davvero bisogno, e al tempo stesso come non bisogna venderglielo. La nuova piattaforma riprende entrambe le lezioni: copre le esigenze tipiche nello standard e permette analisi individuali senza che ciò richieda lavoro di sviluppo.",
    },
    {
      type: "paragraph",
      text: "smiit Analytics sarà disponibile a breve sul bexio Marketplace, in abbonamento per ogni azienda bexio collegata e per utente. Non vediamo l'ora di sviluppare ulteriormente la piattaforma insieme ai primi clienti. E, a dire il vero, siamo un po' orgogliosi di ciò che è nato negli ultimi mesi.",
    },
  ],
  faq: [
    {
      question: "A chi si rivolge smiit Analytics?",
      answer:
        "Alle PMI svizzere che utilizzano bexio e desiderano analizzare i propri dati finanziari, di vendita, di progetto e del personale, nonché ai fiduciari che vogliono supportare i loro mandanti con analisi significative.",
    },
    {
      question: "In che cosa si differenzia la nuova versione dalla precedente soluzione Power BI?",
      answer:
        "La soluzione precedente veniva installata presso il cliente e pagata una tantum, mentre gli adattamenti venivano fatturati a consuntivo. La nuova versione è un'applicazione SaaS gestita centralmente, in abbonamento. Le analisi individuali le crea il cliente stesso, se lo desidera con il supporto dell'IA.",
    },
    {
      question: "Quali dati di bexio vengono analizzati?",
      answer:
        "Circa 35 tipi di oggetti, tra cui contabilità e piano dei conti, fatture, offerte e ordini, acquisti e spese, banca, progetti, registrazione delle ore e dati del personale, purché vengano concesse le relative autorizzazioni.",
    },
    {
      question: "Quanto sono aggiornati i dati?",
      answer: "Ogni fonte dati viene aggiornata automaticamente agli orari che Lei sceglie. È inoltre possibile un aggiornamento manuale.",
    },
    {
      question: "Come vengono protetti i dati?",
      answer:
        "I dati di ogni cliente sono separati a livello di database tramite Row-Level Security, le credenziali di accesso a bexio sono salvate in forma crittografata e anche gli amministratori ottengono l'accesso solo con l'autorizzazione esplicita e limitata nel tempo del cliente.",
    },
    {
      question: "L'uso dell'IA è obbligatorio?",
      answer:
        "No. Le funzioni IA hanno un budget per ogni workspace e possono essere disattivate. Tutti i report standard funzionano senza IA.",
    },
    {
      question: "Servono Power BI o altre licenze?",
      answer: "No. smiit Analytics funziona interamente nel browser; non sono necessari software o licenze aggiuntivi.",
    },
  ],
  sources: [
    {
      title: "bexio AG (2026): 100’000 Schweizer KMU setzen für ihre Administration auf bexio. Comunicato stampa del 18.02.2026",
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
      title: "Kimball & Ross (2013): The Data Warehouse Toolkit – The Definitive Guide to Dimensional Modeling, 3a edizione (Wiley)",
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
      title: "PostgreSQL 16 Documentation, capitolo 5.8: Row Security Policies",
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
