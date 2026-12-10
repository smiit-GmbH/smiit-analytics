import type { BlogPostText } from "@/lib/blog"

const IMG = "/blog/ai-analysis-for-bexio"

export const it: BlogPostText = {
  title: "IA per bexio: come smiit Analytics risponde alle domande, crea report e lavora in bexio",
  shortTitle: "IA per bexio",
  excerpt:
    "«Quali clienti hanno generato il maggior fatturato quest'anno?» – in bexio servono diversi clic e di solito un'esportazione. Questo articolo mostra come l'IA di smiit Analytics risponde a domande di questo tipo, crea interi report e, come assistente bexio, svolge lavoro direttamente in bexio – e quali paletti garantiscono che calcoli correttamente e tratti i dati con cura.",
  metaTitle: "IA per bexio: domande, report con IA e assistente bexio",
  metaDescription:
    "IA per i dati bexio: domande in linguaggio comune, report creati dall'IA e l'assistente bexio che chiede conferma per ogni modifica – e quali dati l'IA vede e quali mai.",
  keywords: [
    "bexio IA",
    "IA contabilità",
    "analisi IA bexio",
    "assistente bexio",
    "report IA",
    "protezione dei dati IA",
    "analisi bexio",
    "smiit Analytics",
  ],
  coverAlt:
    "Modificare i report con l'IA in smiit Analytics: istruzione in chat, l'editor lavora al report, l'IA spiega le modifiche ed elenca le proposte",
  blocks: [
    // ── 01 ──
    { type: "heading", text: "L'IA sui numeri aziendali ha bisogno di paletti" },
    {
      type: "paragraph",
      text: "La maggior parte degli strumenti di IA è impressionante con i testi e poco affidabile con i numeri. Se si dà a un chatbot una tabella Excel e gli si chiede il fatturato del terzo trimestre, si ottiene una risposta che sembra plausibile. Che sia giusta è un'altra questione. Per i numeri aziendali, «sembra plausibile» non basta.",
    },
    {
      type: "paragraph",
      text: "Per questo abbiamo costruito l'IA di smiit Analytics in modo che il modello linguistico **non calcoli nulla da sé**. Capisce la domanda e formula un'interrogazione; i numeri li calcola il database. Per farlo ci sono due vie nettamente separate:",
    },
    {
      type: "bullets",
      items: [
        "**Indicatori verificati:** Ovunque possibile, l'IA usa gli stessi indicatori su cui si basano i report – fatturato, crediti aperti, ore, quota di capitale proprio e molti altri. Questi risultati sono affidabili quanto il report stesso e si possono riprendere direttamente in un report.",
        "**Esplorazione libera:** Per le domande che nessun indicatore già pronto copre, l'IA può interrogare direttamente i dati bexio preparati – in sola lettura e solo all'interno del proprio set di dati. Questi risultati sono contrassegnati come «dati grezzi non verificati», e l'IA mostra come ha calcolato.",
      ],
    },
    {
      type: "paragraph",
      text: "A questo si aggiungono limiti chiari sui diritti: l'IA non vede mai più della persona che pone la domanda e non modifica nulla che questa persona non abbia espressamente confermato. Le funzioni di IA sono facoltative e vengono attivate dal titolare del workspace.",
    },
    {
      type: "image",
      src: `${IMG}/ai-lanes-en.webp`,
      width: 3600,
      height: 1650,
      maxWidth: 1040,
      alt: "Due corsie per l'IA: nella modifica dei report l'IA cambia solo la definizione del report tramite il modello di indicatori verificati; il risultato finisce in una bozza e diventa un report solo dopo la conferma. Nell'esplorazione libera l'IA genera interrogazioni in sola lettura che superano quattro barriere: ruolo di database di sola lettura, elenco delle tabelle ammesse, transazione di sola lettura e Row-Level Security; il risultato è contrassegnato come dati grezzi non verificati.",
      caption:
        "Due vie, due livelli di sicurezza: ciò che finisce nei report passa sempre dagli indicatori verificati. L'esplorazione libera è consentita, ma isolata e contrassegnata.",
    },

    // ── 02 ──
    { type: "heading", text: "L'analista IA: domande in linguaggio comune" },
    {
      type: "paragraph",
      text: "L'**analista IA** è la via più diretta verso una risposta. Si pone una domanda con parole proprie e si ottiene la risposta con tabelle e grafici, direttamente dai dati bexio:",
    },
    {
      type: "bullets",
      items: [
        "«Come si è evoluto il fatturato mese per mese quest'anno?»",
        "«Quali sono i dieci clienti che portano più fatturato?»",
        "«Quali fatture sono scadute da più di 60 giorni?»",
        "«Quante ore fatturabili ha registrato il team nell'ultimo trimestre?»",
        "«Confronta i costi dei fornitori con l'anno precedente.»",
      ],
    },
    {
      type: "paragraph",
      text: "Le domande di approfondimento funzionano come in una conversazione: «E per trimestre?» o «Solo i nuovi clienti» modificano l'ultima analisi senza dover riformulare la domanda. Se una domanda è ambigua, l'IA chiede chiarimenti.",
    },
    {
      type: "paragraph",
      text: "**Risultati che restano aggiornati.** Se una risposta proviene dagli indicatori verificati, non è un'istantanea: quando la si riapre, i numeri vengono interrogati di nuovo, senza un'ulteriore chiamata all'IA. Se un'analisi è utile, con un clic la si può **riprendere in un report**. Lì viene inserita come grafico e d'ora in poi si aggiorna con i dati.",
    },
    {
      type: "paragraph",
      text: "**Impegno su misura.** Per un numero veloce all'IA bastano pochi secondi, per un'analisi su più ambiti serve più tempo. Di norma sceglie da sé il livello adatto alla richiesta; chi vuole può impostarlo su «Veloce», «Approfondito» o «Massimo».",
    },
    {
      type: "paragraph",
      text: "**Trasparenza.** Sotto ogni risposta si vede quali passi ha compiuto l'IA – ad esempio quali indicatori o tabelle ha letto – e quali dati sono stati trasmessi al fornitore di IA.",
    },
    {
      type: "image",
      src: `${IMG}/ai-exploration-en.webp`,
      width: 1950,
      height: 1170,
      maxWidth: 1040,
      alt: "Esplorare liberamente i dati in tre passi: 1. domanda su come si calcolano il flusso di cassa netto e il margine di contribuzione e su quali conti o registrazioni bexio sono stati utilizzati. 2. L'analista verifica i dati. 3. Risposta con derivazione: flusso di cassa netto di CHF 588.89, da CHF 3’722.03 di entrate e CHF 3’133.14 di uscite sul conto bancario «Example Bank»; il margine di contribuzione è vuoto, non CHF 0, perché non sono state inserite tariffe di costo interne. Inoltre una tabella delle entrate bancarie per mese, contrassegnata come dati grezzi non verificati.",
      caption:
        "Esplorazione libera: l'IA mostra come calcola e quali dati bexio utilizza. Il risultato è contrassegnato come dati grezzi non verificati.",
    },

    // ── 03 ──
    { type: "heading", text: "Creare e modificare report con l'IA" },
    {
      type: "paragraph",
      text: "Il secondo ambito di lavoro dell'IA è l'**editor dei report**. Qui non si limita a rispondere alle domande, ma crea e modifica i report. Le istruzioni sono quelle che si darebbero a una collega:",
    },
    {
      type: "bullets",
      items: [
        "«Aggiungi una pagina Clienti con il fatturato per cliente e le partite aperte.»",
        "«Mostra qui il fatturato per trimestre invece che per mese.»",
        "«Crea un report per la direzione con fatturato, risultato, liquidità e utilizzo dei progetti.»",
      ],
    },
    {
      type: "paragraph",
      text: "Per gli incarichi più ampi, l'IA pianifica prima le pagine del report e poi le costruisce pagina per pagina. Nel farlo controlla il proprio lavoro: guarda l'anteprima di ogni pagina, corregge i grafici poco leggibili e rimuove i visual la cui interrogazione fallisce o che non hanno dati nel periodo del report. Nell'editor l'IA lavora esclusivamente con gli indicatori verificati.",
    },
    {
      type: "paragraph",
      text: "**Nulla viene applicato senza conferma.** Ciò che l'IA modifica compare come proposta, con anteprima prima e dopo. Viene salvato solo quando la persona conferma. Ogni versione salvata finisce nella cronologia del report, dove le modifiche dell'IA sono contrassegnate.",
    },
    {
      type: "image",
      src: `${IMG}/ai-report-editing-en.webp`,
      width: 1950,
      height: 1050,
      maxWidth: 1040,
      alt: "Modificare i report con l'IA in tre passi: 1. istruzione in chat: mostrare il flusso di cassa e il margine di contribuzione nella pagina di panoramica e, nel grafico, anche il loro andamento. 2. L'editor lavora al report. 3. L'IA spiega le modifiche, segnala che il margine di contribuzione è vuoto perché mancano le tariffe di costo interne ed elenca quattro proposte per la vista; all'IA sono state trasmesse 8 righe e 0 pseudonimi.",
      caption: "L'IA lavora nell'editor e fa proposte. Nulla viene applicato prima di un clic su «Applica».",
    },
    {
      type: "image",
      src: `${IMG}/ai-report-result-en.webp`,
      width: 1950,
      height: 1050,
      maxWidth: 1040,
      alt: "Panoramica prima e dopo: la scheda KPI degli incassi (CHF 3’722.03) diventa quella del flusso di cassa netto (CHF 588.89) e il grafico di ricavi, costi e risultato per mese diventa quello del flusso di cassa netto e del margine di contribuzione per mese. Il margine di contribuzione resta vuoto perché mancano le tariffe di costo interne.",
      caption:
        "Il risultato prima e dopo. Il margine di contribuzione resta vuoto finché non vengono inserite le tariffe di costo interne: meglio vuoto che sbagliato.",
    },
    {
      type: "paragraph",
      text: "**Regole della casa.** Titolari e amministratori possono definire per il workspace regole che valgono per ogni risposta e ogni modifica – ad esempio «Sempre con confronto con l'anno precedente», «Importi in migliaia di CHF» o «Niente campi di testo».",
    },
    {
      type: "paragraph",
      text: "Chi non può modificare il report può comunque usare l'IA: nella vista personale adatta filtri e visualizzazione solo per la persona che pone la domanda. Lì non modifica il report per tutti.",
    },

    // ── 04 ──
    { type: "heading", text: "L'IA conosce l'app e i diritti dei suoi utenti" },
    {
      type: "paragraph",
      text: "Un'IA che conosce solo i numeri aiuta poco davanti alla domanda «Come si attiva questa funzione?». Per questo l'IA di smiit Analytics conosce anche l'app stessa: dove si trova ogni impostazione, cosa possono fare i singoli ruoli e quali funzioni esistono. E sa quale ruolo ha la persona che pone la domanda. Ne derivano alcune capacità pratiche:",
    },
    {
      type: "bullets",
      items: [
        "**«Mostrami dove»:** Invece di limitarsi a descrivere dove cliccare, l'IA offre un pulsante che porta direttamente all'impostazione, alla pagina del report o al grafico giusto e lo evidenzia.",
        "**Risposte adatte al ruolo:** Se un membro chiede qualcosa che solo i titolari possono autorizzare, l'IA lo dice e propone di chiedere l'autorizzazione ai titolari con un clic.",
        "**Indicazioni senza doverle chiedere:** Se la connessione a bexio va rinnovata, un aggiornamento non riesce o i dati hanno più di tre giorni, l'IA lo segnala di propria iniziativa nella chat vuota. Titolari e amministratori vedono inoltre quando manca ancora qualcosa nella configurazione, ad esempio i conti per gli indicatori o le tariffe di costo.",
      ],
    },
    {
      type: "paragraph",
      text: "Importante: queste conoscenze non danno all'IA alcun diritto in più. Spiega e guida, a cliccare resta la persona. E non può mai affermare più di quanto l'app applichi davvero, perché trae le sue informazioni dalle stesse regole che governano l'accesso.",
    },

    // ── 05 ──
    { type: "heading", text: "L'assistente bexio: consultare e sbrigare direttamente in bexio" },
    {
      type: "paragraph",
      text: "Tutto ciò descritto finora **legge** dati. L'**assistente bexio** fa un passo in più: è una chat che lavora direttamente con bexio. Si chiede con parole proprie, l'assistente consulta bexio in tempo reale – e vi modifica qualcosa dopo che lo si è autorizzato.",
    },
    {
      type: "paragraph",
      text: "**Consultare:** le fatture aperte di un cliente, i dati di un contatto, le ore registrate su un progetto – senza navigare in bexio.",
    },
    {
      type: "paragraph",
      text: "**Sbrigare:** creare e modificare contatti, offerte, fatture o registrazioni delle ore. L'assistente può leggere file allegati come PDF, immagini o tabelle Excel e archiviarli in bexio – ad esempio una fattura fornitore in formato PDF.",
    },
    { type: "paragraph", text: "Perché tutto resti sicuro, valgono regole fisse:" },
    {
      type: "bullets",
      items: [
        "**Collegamenti personali:** Ogni persona collega il proprio accesso a bexio e sceglie da sé a quali ambiti l'assistente può accedere, in sola lettura o anche in modifica. Valgono sempre i propri diritti in bexio.",
        "**Autorizzare ogni modifica singolarmente:** Prima che l'assistente crei, modifichi o elimini qualcosa in bexio, mostra un'anteprima. La modifica viene eseguita solo dopo l'autorizzazione.",
        "**Privato:** Collegamenti e chat sono visibili solo alla persona interessata – nemmeno ai titolari del workspace.",
        "**Attivazione consapevole:** L'assistente bexio è disattivato per impostazione predefinita. Un titolare lo attiva confermando espressamente cosa comporta – ad esempio che con gli ambiti «Banca» o «Fatture fornitori» si possono anche preparare ordini di pagamento.",
      ],
    },
    {
      type: "paragraph",
      text: "I collegamenti si possono eliminare in qualsiasi momento; in tal caso viene revocata anche l'autorizzazione in bexio.",
    },

    // ── 06 ──
    { type: "heading", text: "Protezione dei dati: cosa vede l'IA – e cosa mai" },
    {
      type: "paragraph",
      text: "Con l'IA sui dati aziendali, la domanda più importante non è «Che cosa sa fare?», ma «Che cosa vede il fornitore di IA?». Rispondiamo nel modo più concreto possibile.",
    },
    {
      type: "paragraph",
      text: "**L'IA è facoltativa.** Resta disattivata finché un titolare del workspace non la attiva; al momento dell'attivazione viene spiegato quali dati vanno al fornitore di IA. Il fornitore è attualmente OpenAI, tramite il suo servizio europeo, nel quadro del contratto per il trattamento dei dati. I dati bexio e i report stessi si trovano esclusivamente in Svizzera.",
    },
    {
      type: "paragraph",
      text: "**Dati ridotti al minimo per impostazione predefinita.** Per l'analista IA, il fornitore di IA riceve la domanda, la struttura del modello di dati e i risultati delle interrogazioni, cioè indicatori e al massimo 100 righe per interrogazione. Al livello standard i nomi delle persone escono solo come pseudonimi e i testi liberi vengono nascosti.",
    },
    { type: "paragraph", text: "**Quattro livelli, stabiliti dal titolare:**" },
    {
      type: "table",
      headers: ["Livello", "Cosa viene trasmesso in chiaro"],
      rows: [
        ["Standard", "Nomi delle aziende; nomi delle persone solo pseudonimizzati, nessun testo libero"],
        ["Nomi", "In più, nomi delle persone di contatto e di clienti, fornitori e beneficiari privati"],
        ["Nomi + testi", "In più, testi liberi come i testi delle registrazioni e delle posizioni, titoli e commenti"],
        ["Tutto", "In più, nomi dei collaboratori (solo con autorizzazione HR), degli utenti bexio, dei membri e indirizzi e-mail"],
      ],
    },
    {
      type: "paragraph",
      text: "Ogni passo verso l'alto va confermato singolarmente; tornare indietro è possibile in qualsiasi momento senza conferma.",
    },
    {
      type: "paragraph",
      text: "**Mai trasmesso**, indipendentemente dal livello: e-mail, telefono, via, data di nascita e osservazioni dei contatti, coordinate bancarie, dati sulle assenze legati alla salute, contenuto delle note e credenziali di accesso.",
    },
    {
      type: "paragraph",
      text: "**L'assistente bexio è un caso particolare.** Poiché lavora in tempo reale con bexio, il fornitore di IA riceve in chiaro le domande e i dati che l'assistente legge da bexio per rispondere. I livelli dell'analista IA qui non valgono. Per questo si attiva separatamente, con la conferma espressa del titolare.",
    },
    {
      type: "paragraph",
      text: "**Controllo sull'utilizzo.** Titolari e amministratori vedono quante richieste all'IA effettua ogni persona.",
    },

    // ── 07 ──
    { type: "heading", text: "Conclusione" },
    {
      type: "paragraph",
      text: "L'IA di smiit Analytics non è un chatbot che improvvisa con i numeri. Il modello linguistico non calcola nulla da sé, lavora solo con i diritti della persona che pone la domanda e ogni modifica richiede una conferma. Così l'IA risponde in pochi secondi alle domande sui propri dati bexio, crea interi report a partire da una descrizione e, tramite l'assistente bexio, sbriga il lavoro di routine direttamente in bexio.",
    },
    {
      type: "paragraph",
      text: "Chi vuole conoscere prima i dati senza IA trova tutti i report e gli indicatori in dettaglio nell'articolo [Reporting per bexio](post:bexio-reporting-reports-and-kpis). Come lavorano i team e le fiduciarie con smiit Analytics lo mostra l'articolo [smiit Analytics in team e per le fiduciarie](post:bexio-reporting-for-teams-and-trustees).",
    },
    { type: "subheading", text: "In sintesi" },
    {
      type: "numbered",
      items: [
        {
          title: "Calcola il database, non il modello linguistico",
          description: "L'IA formula interrogazioni; ovunque possibile usa gli indicatori verificati dei report.",
        },
        {
          title: "Domande in linguaggio comune",
          description: "Con domande di approfondimento nella conversazione e risultati come tabella o grafico.",
        },
        {
          title: "Riprendere le risposte in un report",
          description: "Con un clic, come visual che si aggiorna con i dati.",
        },
        {
          title: "Report creati dall'IA",
          description: "Pianificare, costruire, verificare – salvato solo dopo la conferma, con cronologia delle versioni.",
        },
        {
          title: "L'IA conosce l'app",
          description: "«Mostrami dove», indicazioni sulla configurazione mancante e risposte adatte al ruolo.",
        },
        {
          title: "Assistente bexio",
          description: "Consultare e sbrigare in tempo reale in bexio, ogni modifica autorizzata singolarmente, chat private.",
        },
        {
          title: "Protezione dei dati a livelli",
          description: "IA facoltativa, pseudonimizzata per impostazione predefinita, dati sensibili mai trasmessi.",
        },
      ],
    },
  ],
  faq: [
    {
      question: "Posso analizzare i miei dati bexio con l'IA?",
      answer:
        "Sì. Con l'analista IA di smiit Analytics ponete in linguaggio comune domande su fatturato, clienti, fatture aperte, bilancio, ore o progetti e ricevete risposte con tabelle e grafici direttamente dai vostri dati bexio.",
    },
    {
      question: "L'IA inventa numeri?",
      answer:
        "Il modello linguistico non calcola nulla da sé: formula interrogazioni, e i numeri li calcola il database. Ovunque possibile l'IA usa gli stessi indicatori verificati dei report. Alle domande che vanno oltre questi indicatori risponde con un'interrogazione in sola lettura sui dati bexio preparati; questi risultati sono contrassegnati come «dati grezzi non verificati», e l'IA mostra come ha calcolato.",
    },
    {
      question: "L'IA può creare fatture o contatti in bexio?",
      answer:
        "Sì, tramite l'assistente bexio facoltativo. Può creare e modificare contatti, offerte, fatture e registrazioni delle ore. Mostra prima ogni singola modifica come anteprima e la esegue solo dopo la vostra autorizzazione.",
    },
    {
      question: "L'uso dell'IA è obbligatorio?",
      answer:
        "No. Tutte le funzioni di IA restano disattivate finché un titolare del workspace non le attiva. Report, filtri ed esportazione funzionano completamente senza IA.",
    },
    {
      question: "Quale fornitore di IA viene utilizzato e dove vengono trattati i dati?",
      answer:
        "Il fornitore è attualmente OpenAI, tramite il suo servizio europeo, nel quadro del contratto per il trattamento dei dati. I dati bexio e i report stessi li conserviamo esclusivamente in Svizzera.",
    },
    {
      question: "Quali dati vede il fornitore di IA?",
      answer:
        "Al livello standard: la domanda, la struttura del modello di dati e i risultati delle interrogazioni con al massimo 100 righe per interrogazione, con i nomi delle persone pseudonimizzati. Dati di contatto come e-mail, telefono e indirizzo, coordinate bancarie, dati sanitari e credenziali di accesso non vengono mai trasmessi. Sotto ogni risposta è indicato cosa è stato trasmesso.",
    },
    {
      question: "Altri collaboratori possono vedere le mie chat con l'assistente bexio?",
      answer:
        "No. Collegamenti e chat dell'assistente bexio sono visibili solo alla persona interessata, nemmeno ai titolari del workspace.",
    },
  ],
}
