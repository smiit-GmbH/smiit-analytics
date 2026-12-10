import type { BlogPostText } from "@/lib/blog"

const IMG = "/blog/ai-analysis-for-bexio"

export const fr: BlogPostText = {
  title: "L'IA pour bexio : comment smiit Analytics répond aux questions, crée des rapports et travaille dans bexio",
  shortTitle: "L'IA pour bexio",
  excerpt:
    "«Quels clients ont généré le plus de chiffre d'affaires cette année ?» – dans bexio, il faut pour cela plusieurs clics et le plus souvent un export. Cet article montre comment l'IA de smiit Analytics répond à ce type de questions, crée des rapports complets et, en tant qu'assistant bexio, accomplit des tâches dans bexio – et quels garde-fous garantissent qu'elle calcule juste et traite les données avec soin.",
  metaTitle: "L'IA pour bexio : questions, rapports IA et assistant bexio",
  metaDescription:
    "L'IA pour les données bexio : questions en langage courant, rapports créés par l'IA et assistant bexio qui demande l'accord avant chaque modification – et ce que l'IA voit ou ne voit jamais.",
  keywords: [
    "bexio IA",
    "IA comptabilité",
    "analyse IA bexio",
    "assistant bexio",
    "rapports IA",
    "protection des données IA",
    "analyses bexio",
    "smiit Analytics",
  ],
  coverAlt:
    "Modifier des rapports avec l'IA dans smiit Analytics : consigne dans le chat, l'éditeur travaille sur le rapport, l'IA explique les modifications et propose des suggestions",
  blocks: [
    // ── 01 ──
    { type: "heading", text: "L'IA sur des chiffres d'entreprise a besoin de garde-fous" },
    {
      type: "paragraph",
      text: "La plupart des outils d'IA impressionnent avec du texte et manquent de fiabilité avec des chiffres. Donnez un tableau Excel à un chatbot et demandez-lui le chiffre d'affaires du troisième trimestre : vous obtiendrez une réponse plausible. Qu'elle soit juste est une autre question. Pour des chiffres d'entreprise, «plausible» ne suffit pas.",
    },
    {
      type: "paragraph",
      text: "C'est pourquoi nous avons conçu l'IA de smiit Analytics de sorte que le modèle de langage **ne calcule rien lui-même**. Il comprend la question et formule une requête ; c'est la base de données qui calcule les chiffres. Il existe pour cela deux voies clairement séparées :",
    },
    {
      type: "bullets",
      items: [
        "**Indicateurs vérifiés :** Partout où c'est possible, l'IA utilise les mêmes indicateurs que les rapports – chiffre d'affaires, créances ouvertes, heures, taux de fonds propres et bien d'autres. Ces résultats sont aussi fiables que le rapport lui-même et peuvent être repris directement dans un rapport.",
        "**Exploration libre :** Pour les questions qu'aucun indicateur prêt à l'emploi ne couvre, l'IA peut interroger directement les données bexio préparées – en lecture seule et uniquement dans son propre jeu de données. Ces résultats sont signalés comme «données brutes non vérifiées», et l'IA montre comment elle a calculé.",
      ],
    },
    {
      type: "paragraph",
      text: "À cela s'ajoutent des limites claires en matière de droits : l'IA ne voit jamais plus que la personne qui pose la question, et elle ne modifie rien que cette personne n'ait expressément confirmé. Les fonctions d'IA sont facultatives et sont activées par le propriétaire de l'espace de travail.",
    },
    {
      type: "image",
      src: `${IMG}/ai-lanes-en.webp`,
      width: 3600,
      height: 1650,
      maxWidth: 1040,
      alt: "Deux voies pour l'IA : pour la modification de rapports, l'IA ne change que la définition du rapport via le modèle d'indicateurs vérifiés ; le résultat atterrit dans un brouillon et ne devient un rapport qu'après confirmation. Pour l'exploration libre, l'IA génère des requêtes en lecture qui franchissent quatre barrières : rôle de base de données en lecture seule, liste d'autorisation, transaction en lecture seule et Row-Level Security ; le résultat est signalé comme données brutes non vérifiées.",
      caption:
        "Deux voies, deux niveaux de sécurité : ce qui arrive dans les rapports passe toujours par les indicateurs vérifiés. L'exploration libre est permise, mais cloisonnée et signalée.",
    },

    // ── 02 ──
    { type: "heading", text: "L'analyste IA : des questions en langage courant" },
    {
      type: "paragraph",
      text: "L'**analyste IA** est le chemin le plus direct vers une réponse. On pose une question avec ses propres mots et on obtient la réponse sous forme de tableaux et de graphiques, directement à partir des données bexio :",
    },
    {
      type: "bullets",
      items: [
        "«Comment le chiffre d'affaires a-t-il évolué mois par mois cette année ?»",
        "«Quels sont les dix clients qui génèrent le plus de chiffre d'affaires ?»",
        "«Quelles factures sont échues depuis plus de 60 jours ?»",
        "«Combien d'heures facturables l'équipe a-t-elle réalisées au dernier trimestre ?»",
        "«Compare les coûts fournisseurs avec l'année précédente.»",
      ],
    },
    {
      type: "paragraph",
      text: "Les questions de suivi fonctionnent comme dans une conversation : «Et par trimestre ?» ou «Seulement les nouveaux clients» modifient la dernière analyse sans qu'il faille reformuler la question. Si une question est ambiguë, l'IA demande des précisions.",
    },
    {
      type: "paragraph",
      text: "**Des résultats qui restent à jour.** Lorsqu'une réponse provient des indicateurs vérifiés, ce n'est pas un instantané : à la réouverture, les chiffres sont interrogés à nouveau, sans nouvel appel à l'IA. Une analyse vous plaît ? Un clic suffit pour la **reprendre dans un rapport**. Elle y est insérée sous forme de graphique et se met ensuite à jour avec les données.",
    },
    {
      type: "paragraph",
      text: "**Un effort de réflexion à la demande.** Pour un chiffre rapide, l'IA n'a besoin que de quelques secondes ; pour une analyse sur plusieurs domaines, de plus de temps. Par défaut, elle choisit elle-même le niveau adapté à la demande ; on peut aussi le régler sur «Rapide», «Approfondi» ou «Maximal».",
    },
    {
      type: "paragraph",
      text: "**Transparence.** Sous chaque réponse, on peut voir quelles étapes l'IA a suivies – par exemple quels indicateurs ou tableaux elle a lus – et quelles données ont été transmises au fournisseur d'IA.",
    },
    {
      type: "image",
      src: `${IMG}/ai-exploration-en.webp`,
      width: 1950,
      height: 1170,
      maxWidth: 1040,
      alt: "Explorer librement les données en trois étapes : 1. Question sur la manière dont le cash-flow net et la marge contributive sont calculés et sur les comptes ou écritures bexio utilisés. 2. L'analyste vérifie les données. 3. Réponse avec le détail du calcul : cash-flow net de CHF 588,89, issu de CHF 3 722,03 d'entrées et de CHF 3 133,14 de sorties sur le compte bancaire «Example Bank» ; la marge contributive est vide, et non de CHF 0, car aucun taux de coûts internes n'est enregistré. En plus, un tableau des entrées bancaires par mois, signalé comme données brutes non vérifiées.",
      caption:
        "Exploration libre : l'IA montre comment elle calcule et quelles données bexio elle utilise. Le résultat est signalé comme données brutes non vérifiées.",
    },

    // ── 03 ──
    { type: "heading", text: "Créer et modifier des rapports avec l'IA" },
    {
      type: "paragraph",
      text: "Le deuxième domaine d'intervention de l'IA est l'**éditeur de rapports**. Ici, elle ne se contente pas de répondre à des questions : elle crée et modifie des rapports. Les consignes sont celles que l'on donnerait à une collègue :",
    },
    {
      type: "bullets",
      items: [
        "«Ajoute une page Clients avec le chiffre d'affaires par client et les postes ouverts.»",
        "«Affiche ici le chiffre d'affaires par trimestre plutôt que par mois.»",
        "«Crée un rapport pour la direction avec le chiffre d'affaires, le résultat, la liquidité et le taux d'occupation des projets.»",
      ],
    },
    {
      type: "paragraph",
      text: "Pour les tâches plus importantes, l'IA planifie d'abord les pages du rapport, puis les construit page par page. Elle vérifie son propre travail : elle examine l'aperçu de chaque page, corrige les graphiques peu lisibles et retire les visuels dont la requête échoue ou qui n'ont pas de données sur la période du rapport. Dans l'éditeur, l'IA travaille exclusivement avec les indicateurs vérifiés.",
    },
    {
      type: "paragraph",
      text: "**Rien n'est appliqué sans confirmation.** Ce que l'IA modifie apparaît sous forme de proposition, avec un aperçu avant/après. L'enregistrement n'a lieu qu'une fois que la personne a confirmé. Chaque version enregistrée figure dans l'historique du rapport, où les modifications de l'IA sont signalées.",
    },
    {
      type: "image",
      src: `${IMG}/ai-report-editing-en.webp`,
      width: 1950,
      height: 1050,
      maxWidth: 1040,
      alt: "Modifier des rapports avec l'IA en trois étapes : 1. Consigne dans le chat : «Montre-moi le cash-flow et la marge contributive sur la page d'aperçu, et aussi leur évolution dans le graphique.» 2. L'éditeur travaille sur le rapport. 3. L'IA explique les modifications, signale que la marge contributive est vide faute de taux de coûts internes et propose quatre suggestions pour la vue ; 8 lignes et 0 pseudonyme ont été transmis à l'IA.",
      caption: "L'IA travaille dans l'éditeur et fait des propositions. Rien n'est appliqué avant un clic sur «Appliquer».",
    },
    {
      type: "image",
      src: `${IMG}/ai-report-result-en.webp`,
      width: 1950,
      height: 1050,
      maxWidth: 1040,
      alt: "Aperçu avant et après : la carte d'indicateur «Encaissements» (CHF 3 722,03) devient «Cash-flow net» (CHF 588,89), et le graphique «Produits, charges et résultat par mois» devient «Cash-flow net et marge contributive par mois». La marge contributive reste vide, car les taux de coûts internes manquent.",
      caption:
        "Le résultat avant et après. La marge contributive reste vide tant que les taux de coûts internes ne sont pas saisis : mieux vaut vide que faux.",
    },
    {
      type: "paragraph",
      text: "**Règles maison.** Les propriétaires et les administrateurs peuvent définir pour l'espace de travail des règles qui s'appliquent à chaque réponse et à chaque modification – par exemple «Toujours avec comparaison à l'année précédente», «Montants en milliers de CHF» ou «Pas de champs de texte».",
    },
    {
      type: "paragraph",
      text: "Les personnes qui ne peuvent pas modifier le rapport peuvent tout de même utiliser l'IA : dans la vue personnelle, elle n'adapte les filtres et l'affichage que pour la personne qui pose la question. Elle n'y modifie pas le rapport pour tout le monde.",
    },

    // ── 04 ──
    { type: "heading", text: "L'IA connaît l'application et les droits de ses utilisateurs" },
    {
      type: "paragraph",
      text: "Une IA qui ne connaît que des chiffres aide peu face à la question «Comment est-ce que j'active cela ?». L'IA de smiit Analytics connaît donc aussi l'application elle-même : où se trouve chaque réglage, ce que chaque rôle a le droit de faire et quelles fonctions existent. Et elle sait quel rôle a la personne qui pose la question. Il en découle quelques capacités pratiques :",
    },
    {
      type: "bullets",
      items: [
        "**«Montre-moi où» :** Au lieu de seulement décrire où cliquer, l'IA propose un bouton qui mène directement au bon réglage, à la bonne page de rapport ou au bon graphique et le met en évidence.",
        "**Des réponses adaptées au rôle :** Si un membre demande quelque chose que seuls les propriétaires peuvent autoriser, l'IA le dit et propose de demander l'autorisation aux propriétaires en un clic.",
        "**Des indications sans qu'on les demande :** Si la connexion bexio doit être renouvelée, si une actualisation échoue ou si les données ont plus de trois jours, l'IA le signale d'elle-même dans le chat vide. Les propriétaires et les administrateurs voient en outre ce qui manque encore dans la configuration, par exemple des comptes pour les indicateurs ou des taux de coûts.",
      ],
    },
    {
      type: "paragraph",
      text: "Point important : ce savoir ne donne à l'IA aucun droit supplémentaire. Elle explique et guide, c'est toujours la personne qui clique. Et elle ne peut jamais affirmer plus que ce que l'application applique réellement, car elle tire ses informations des mêmes règles que celles qui régissent l'accès.",
    },

    // ── 05 ──
    { type: "heading", text: "L'assistant bexio : consulter et accomplir directement dans bexio" },
    {
      type: "paragraph",
      text: "Tout ce qui a été décrit jusqu'ici **lit** des données. L'**assistant bexio** va un pas plus loin : c'est un chat qui travaille directement avec bexio. On pose sa question avec ses propres mots, l'assistant consulte bexio en direct – et y modifie quelque chose une fois qu'on l'a autorisé.",
    },
    {
      type: "paragraph",
      text: "**Consulter :** les factures ouvertes d'un client, les données d'un contact, les heures saisies sur un projet – sans naviguer dans bexio.",
    },
    {
      type: "paragraph",
      text: "**Accomplir :** créer et modifier des contacts, des offres, des factures ou des saisies de temps. L'assistant peut lire des fichiers joints comme des PDF, des images ou des tableaux Excel et les déposer dans bexio – par exemple une facture fournisseur au format PDF.",
    },
    { type: "paragraph", text: "Pour que cela reste sûr, des règles fixes s'appliquent :" },
    {
      type: "bullets",
      items: [
        "**Liaisons personnelles :** Chaque personne connecte son propre accès bexio et choisit elle-même les domaines auxquels l'assistant peut accéder, en lecture seule ou aussi en modification. Ce sont toujours ses propres droits dans bexio qui s'appliquent.",
        "**Autoriser chaque modification individuellement :** Avant que l'assistant ne crée, modifie ou supprime quoi que ce soit dans bexio, il affiche un aperçu. La modification n'est exécutée qu'après autorisation.",
        "**Privé :** Les liaisons et les chats ne sont visibles que par la personne concernée – pas même par les propriétaires de l'espace de travail.",
        "**Activation délibérée :** L'assistant bexio est désactivé par défaut. Un propriétaire l'active en confirmant expressément ce que cela implique – par exemple qu'avec les domaines «Banque» ou «Factures fournisseurs», des ordres de paiement peuvent aussi être préparés.",
      ],
    },
    {
      type: "paragraph",
      text: "Les liaisons peuvent être supprimées à tout moment ; l'autorisation est alors aussi retirée dans bexio.",
    },

    // ── 06 ──
    { type: "heading", text: "Protection des données : ce que l'IA voit – et ce qu'elle ne voit jamais" },
    {
      type: "paragraph",
      text: "Avec l'IA sur des données d'entreprise, la question essentielle n'est pas «Que sait-elle faire ?», mais «Que voit le fournisseur d'IA ?». Nous y répondons aussi concrètement que possible.",
    },
    {
      type: "paragraph",
      text: "**L'IA est facultative.** Elle reste désactivée jusqu'à ce qu'un propriétaire de l'espace de travail l'active ; l'activation explique quelles données sont transmises au fournisseur d'IA. Le fournisseur est actuellement OpenAI, via son service européen, dans le cadre du contrat de traitement des données. Les données bexio et les rapports eux-mêmes sont stockés exclusivement en Suisse.",
    },
    {
      type: "paragraph",
      text: "**Sobriété des données par défaut.** Pour l'analyste IA, le fournisseur d'IA reçoit la question, la structure du modèle de données et les résultats des requêtes, c'est-à-dire des indicateurs et au maximum 100 lignes par requête. Au niveau standard, les noms de personnes ne sont transmis que sous forme de pseudonymes, et les textes libres sont masqués.",
    },
    { type: "paragraph", text: "**Quatre niveaux, définis par le propriétaire :**" },
    {
      type: "table",
      headers: ["Niveau", "Ce qui est transmis en clair"],
      rows: [
        ["Standard", "Noms d'entreprises ; noms de personnes uniquement pseudonymisés, pas de textes libres"],
        ["Noms", "En plus, noms des personnes de contact ainsi que des clients, fournisseurs et bénéficiaires privés"],
        ["Noms + textes", "En plus, textes libres comme les libellés d'écritures et de positions, les titres et les commentaires"],
        [
          "Tout",
          "En plus, noms des collaborateurs (uniquement avec autorisation RH), des utilisateurs bexio, des membres et adresses e-mail",
        ],
      ],
    },
    {
      type: "paragraph",
      text: "Chaque passage à un niveau supérieur doit être confirmé individuellement ; le retour en arrière est possible à tout moment sans confirmation.",
    },
    {
      type: "paragraph",
      text: "**Jamais transmis**, quel que soit le niveau : e-mail, téléphone, rue, date de naissance et remarques des contacts, coordonnées bancaires, données d'absence liées à la santé, contenu des notes et identifiants d'accès.",
    },
    {
      type: "paragraph",
      text: "**L'assistant bexio est un cas particulier.** Comme il travaille en direct avec bexio, le fournisseur d'IA reçoit en clair les questions et les données qu'il lit dans bexio pour y répondre. Les niveaux de l'analyste IA ne s'appliquent pas ici. C'est pourquoi il s'active séparément, avec la confirmation expresse du propriétaire.",
    },
    {
      type: "paragraph",
      text: "**Contrôle de l'utilisation.** Les propriétaires et les administrateurs voient combien de requêtes d'IA chaque personne effectue.",
    },

    // ── 07 ──
    { type: "heading", text: "Conclusion" },
    {
      type: "paragraph",
      text: "L'IA de smiit Analytics n'est pas un chatbot qui improvise avec des chiffres. Le modèle de langage ne calcule rien lui-même, il ne travaille qu'avec les droits de la personne qui pose la question, et chaque modification nécessite une confirmation. Ainsi, l'IA répond en quelques secondes aux questions sur vos propres données bexio, crée des rapports complets à partir d'une description et, grâce à l'assistant bexio, prend en charge des tâches de routine directement dans bexio.",
    },
    {
      type: "paragraph",
      text: "Pour découvrir d'abord les données sans IA, l'article [Reporting pour bexio](post:bexio-reporting-reports-and-kpis) présente en détail tous les rapports et indicateurs. La manière dont les équipes et les fiduciaires travaillent avec smiit Analytics est décrite dans l'article [smiit Analytics en équipe et pour les fiduciaires](post:bexio-reporting-for-teams-and-trustees).",
    },
    { type: "subheading", text: "En bref" },
    {
      type: "numbered",
      items: [
        {
          title: "La base de données calcule, pas le modèle de langage",
          description: "L'IA formule des requêtes ; partout où c'est possible, elle utilise les indicateurs vérifiés des rapports.",
        },
        {
          title: "Des questions en langage courant",
          description: "Avec des questions de suivi dans la conversation et des résultats sous forme de tableau ou de graphique.",
        },
        {
          title: "Reprendre les réponses dans un rapport",
          description: "En un clic, sous forme de visuel qui se met à jour avec les données.",
        },
        {
          title: "Des rapports créés par l'IA",
          description: "Planifier, construire, vérifier – enregistré seulement après confirmation, avec historique des versions.",
        },
        {
          title: "L'IA connaît l'application",
          description: "«Montre-moi où», indications sur la configuration manquante et réponses adaptées au rôle.",
        },
        {
          title: "Assistant bexio",
          description: "Consulter et accomplir en direct dans bexio, chaque modification autorisée individuellement, chats privés.",
        },
        {
          title: "Protection des données par niveaux",
          description: "IA facultative, pseudonymisée par défaut, données sensibles jamais transmises.",
        },
      ],
    },
  ],
  faq: [
    {
      question: "Puis-je analyser mes données bexio avec l'IA ?",
      answer:
        "Oui. Avec l'analyste IA de smiit Analytics, vous posez en langage courant des questions sur le chiffre d'affaires, les clients, les factures ouvertes, le bilan, les heures ou les projets, et obtenez des réponses avec tableaux et graphiques directement à partir de vos données bexio.",
    },
    {
      question: "L'IA invente-t-elle des chiffres ?",
      answer:
        "Le modèle de langage ne calcule rien lui-même : il formule des requêtes, et c'est la base de données qui calcule les chiffres. Partout où c'est possible, l'IA utilise les mêmes indicateurs vérifiés que les rapports. Pour les questions qui sortent de ces indicateurs, elle répond par une requête en lecture seule sur les données bexio préparées ; ces résultats sont signalés comme «données brutes non vérifiées», et l'IA montre comment elle a calculé.",
    },
    {
      question: "L'IA peut-elle créer des factures ou des contacts dans bexio ?",
      answer:
        "Oui, grâce à l'assistant bexio facultatif. Il peut créer et modifier des contacts, des offres, des factures et des saisies de temps. Il présente d'abord chaque modification sous forme d'aperçu et ne l'exécute qu'après votre autorisation.",
    },
    {
      question: "L'utilisation de l'IA est-elle obligatoire ?",
      answer:
        "Non. Toutes les fonctions d'IA restent désactivées jusqu'à ce qu'un propriétaire de l'espace de travail les active. Les rapports, les filtres et l'export fonctionnent entièrement sans IA.",
    },
    {
      question: "Quel fournisseur d'IA est utilisé et où les données sont-elles traitées ?",
      answer:
        "Le fournisseur est actuellement OpenAI, via son service européen, dans le cadre du contrat de traitement des données. Nous stockons les données bexio et les rapports eux-mêmes exclusivement en Suisse.",
    },
    {
      question: "Quelles données le fournisseur d'IA voit-il ?",
      answer:
        "Au niveau standard : la question, la structure du modèle de données et les résultats des requêtes avec au maximum 100 lignes par requête, les noms de personnes étant pseudonymisés. Les coordonnées comme l'e-mail, le téléphone et l'adresse, les coordonnées bancaires, les données de santé et les identifiants d'accès ne sont jamais transmis. Sous chaque réponse, il est indiqué ce qui a été transmis.",
    },
    {
      question: "D'autres collaborateurs peuvent-ils voir mes chats avec l'assistant bexio ?",
      answer:
        "Non. Les liaisons et les chats de l'assistant bexio ne sont visibles que par la personne concernée, pas même par les propriétaires de l'espace de travail.",
    },
  ],
}
