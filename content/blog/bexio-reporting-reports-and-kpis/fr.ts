import type { BlogPostText } from "@/lib/blog"

const IMG = "/blog/bexio-reporting-reports-and-kpis"

export const fr: BlogPostText = {
  title: "Reporting pour bexio : les analyses que smiit Analytics tire de vos données bexio",
  shortTitle: "Reporting pour bexio",
  excerpt:
    "Chiffre d'affaires, factures ouvertes, bilan, heures, projets – les chiffres se trouvent dans bexio, mais la vue d'ensemble manque souvent. Cet article montre, page par page, quels rapports et indicateurs smiit Analytics établit à partir des données bexio et comment ils s'adaptent à votre propre entreprise.",
  metaTitle: "Reporting bexio : rapports, indicateurs et projets",
  metaDescription:
    "Les rapports et indicateurs que smiit Analytics tire de bexio : ventes, débiteurs, compte de résultat, bilan, liquidités, trésorerie, heures et projets.",
  keywords: [
    "reporting bexio",
    "analyses bexio",
    "indicateurs bexio",
    "rapports bexio",
    "degré de liquidité",
    "ratio de fonds propres",
    "débiteurs",
    "contrôle de projets",
    "rapport financier",
    "smiit Analytics",
  ],
  coverAlt:
    "Réglages «Indicateurs» dans smiit Analytics : indicateurs du bilan et du compte de résultat avec leurs valeurs et le nombre de comptes attribués",
  blocks: [
    // ── 01 ──
    { type: "heading", text: "Pourquoi les analyses passent souvent au second plan dans bexio" },
    {
      type: "paragraph",
      text: "La plupart des PME suisses qui travaillent avec bexio ont toutes leurs données au même endroit : factures, offres, contacts, comptabilité, saisie des temps, projets. bexio est conçu pour saisir ces données proprement et régler l'administration quotidienne. À la question «Où en sommes-nous vraiment ?», il ne répond qu'en partie.",
    },
    {
      type: "paragraph",
      text: "Qui veut savoir comment évolue le chiffre d'affaires par rapport à l'année précédente, quels clients paient régulièrement en retard ou si un projet a déjà dépassé son budget finit, en pratique, le plus souvent dans Excel. Exporter les données, fusionner des tableaux, construire des graphiques – et quand le rapport mensuel est prêt, les chiffres sont déjà dépassés.",
    },
    {
      type: "paragraph",
      text: "C'est précisément là qu'intervient **smiit Analytics** : un logiciel suisse de reporting et d'analyse pour bexio. Il lit les données via l'interface officielle de bexio, les prépare pour l'analyse et met à disposition des rapports prêts à l'emploi – sans installation, sans Excel et sans programmation. Nous avons décrit la genèse du logiciel dans un [article dédié](post:smiit-analytics-from-power-bi-to-saas). Il s'agit ici de ce qu'il montre concrètement.",
    },
    {
      type: "image",
      src: `${IMG}/screenshot-standard-report.webp`,
      width: 1916,
      height: 941,
      maxWidth: 1040,
      alt: "Rapport standard dans smiit Analytics, page «Übersicht» (aperçu) : indicateurs sur le chiffre d'affaires, le résultat, les encaissements et les créances ouvertes, chiffre d'affaires par mois comparé à l'année précédente, meilleurs clients par chiffre d'affaires, produits, charges et résultat par mois, ainsi que chiffre d'affaires payé et ouvert ; à gauche, la navigation des ventes à la trésorerie",
      caption:
        "L'aperçu répond d'un coup d'œil aux quatre questions les plus fréquentes : chiffre d'affaires, résultat, encaissements et créances ouvertes.",
    },

    // ── 02 ──
    { type: "heading", text: "Connecté en cinq minutes environ : connexion et actualisation" },
    {
      type: "paragraph",
      text: "La mise en place est volontairement courte. On crée un compte, on ouvre un workspace et on connecte bexio. La connexion passe par l'interface officielle de bexio (OAuth 2.0 / OpenID Connect) : l'accès est autorisé directement chez bexio, et nous n'avons jamais connaissance du mot de passe bexio. Chaque entreprise bexio connectée devient un **jeu de données** dans smiit Analytics.",
    },
    {
      type: "flow",
      steps: [
        "Créer un compte et ouvrir un workspace",
        "Connecter bexio et autoriser l'accès directement chez bexio",
        "Première synchronisation des données – quelques minutes pour la plupart des entreprises",
        "Le rapport standard est créé et rempli automatiquement",
      ],
    },
    {
      type: "paragraph",
      text: "smiit Analytics charge ensuite les données. Pour la plupart des entreprises, cela prend quelques minutes ; pour les entreprises plus grandes comptant de nombreuses écritures, la première synchronisation peut durer plus longtemps. Dès qu'elle est terminée, un **rapport standard** est créé automatiquement – personne ne doit définir d'indicateurs ni construire de graphiques avant de voir les premiers chiffres.",
    },
    { type: "paragraph", text: "**Les données sont-elles à jour ?** Chaque client le décide lui-même :" },
    {
      type: "bullets",
      items: [
        "**Actualisation automatique :** pour chaque jeu de données, on peut choisir jusqu'à huit horaires par jour auxquels les données sont rechargées depuis bexio – par exemple le matin avant le début du travail et en début d'après-midi.",
        "**Actualisation manuelle :** à tout moment, en un clic. Elle ne charge que les modifications depuis la dernière exécution et est donc rapide.",
        "**Tout recharger :** une fois par jour, toutes les données bexio peuvent être rechargées intégralement, si beaucoup de choses ont été modifiées rétroactivement dans bexio.",
      ],
    },
    {
      type: "paragraph",
      text: "Les paramètres d'un jeu de données indiquent en outre quand les données ont été actualisées pour la dernière fois et où il manque dans bexio des informations importantes pour une analyse – avec un lien direct vers la pièce concernée dans bexio.",
    },
    {
      type: "image",
      src: `${IMG}/refresh-schedule-en.webp`,
      width: 1950,
      height: 753,
      maxWidth: 1040,
      alt: "Réglages «Actualisation automatique» d'un jeu de données : grille de 24 heures, dont 05:00 et 12:00 sélectionnées (2 sur 8). En dessous, la prochaine actualisation à partir du 08.10.2026, 05:00 (Europe/Zurich), l'utilisation du jour – 0 sur 12 actualisations automatiques, dont 0 par l'IA – ainsi que l'option «Tout recharger», possible une fois par jour.",
      caption: "Chaque client détermine lui-même quand les données sont rechargées depuis bexio – jusqu'à huit fois par jour.",
    },

    // ── 03 ──
    { type: "heading", text: "Le rapport standard : neuf pages dès le premier jour" },
    {
      type: "paragraph",
      text: "Le rapport standard est la pièce maîtresse pour démarrer. Il couvre les domaines pertinents pour presque toutes les PME et il est rempli dès la première connexion. Chaque page comporte en haut une rangée d'indicateurs (cartes d'indicateurs) et, en dessous, des graphiques et des tableaux pour approfondir.",
    },
    {
      type: "table",
      headers: ["Page", "Indicateurs en haut de la page"],
      rows: [
        ["Aperçu", "Chiffre d'affaires, résultat, encaissements, créances ouvertes"],
        ["Ventes", "Factures, valeur moyenne des factures, taux de réussite des offres"],
        ["Clients", "Clients avec chiffre d'affaires, nouveaux clients, chiffre d'affaires par client, taux de rappel"],
        ["Achats", "Coûts fournisseurs (nets), factures fournisseurs, dettes ouvertes et échues"],
        ["Compte de résultat", "Produits, charges, résultat, marge EBIT"],
        ["Bilan", "Total du bilan, ratio de fonds propres, liquidités, ratio d'endettement"],
        ["Temps de travail", "Heures, taux d'occupation, heures supplémentaires / manquantes, jours d'absence"],
        ["Projets", "Statut du projet, projets en cours, facturé à ce jour, budget disponible"],
        ["Trésorerie", "Entrées bancaires, sorties bancaires, variation nette de trésorerie, délai moyen d'encaissement"],
      ],
    },
    { type: "subheading", text: "Aperçu" },
    {
      type: "paragraph",
      text: "La page d'accueil résume l'essentiel : **chiffre d'affaires, résultat, encaissements et créances ouvertes**. Suivent le chiffre d'affaires par mois par rapport à l'année précédente, les meilleurs clients par chiffre d'affaires, les produits, charges et bénéfice par mois ainsi que les factures de la période – réparties entre payé, crédité et ouvert.",
    },
    { type: "subheading", text: "Ventes" },
    {
      type: "paragraph",
      text: "La page des ventes va un niveau plus loin : nombre de factures, **valeur moyenne des factures** et **taux de réussite des offres**. Les graphiques montrent le chiffre d'affaires avec les clients existants et les nouveaux clients par mois, le chemin **de l'offre à la commande** sous forme d'entonnoir, la **concentration du chiffre d'affaires par client** (dans quelle mesure le chiffre d'affaires dépend-il de quelques clients ?) et le chiffre d'affaires par article et prestation.",
    },
    { type: "subheading", text: "Clients" },
    {
      type: "paragraph",
      text: "Ici, chaque client est au centre : clients avec chiffre d'affaires, nouveaux clients, chiffre d'affaires par client et **taux de rappel**. S'y ajoutent le chiffre d'affaires par client par rapport à l'année précédente, le **chiffre d'affaires par canton** sur une carte de la Suisse et tout ce qui concerne les postes ouverts : **créances par échéance** (non échu, 1–30, 31–60, 61–90 et plus de 90 jours), créances échues par client, factures par niveau de rappel et **comportement de paiement par client**.",
    },
    {
      type: "image",
      src: `${IMG}/customers-canton-overdue.webp`,
      width: 1617,
      height: 402,
      maxWidth: 1040,
      alt: "Rapport standard, page «Kunden» (interface en allemand) : carte de la Suisse avec le chiffre d'affaires par canton, Zurich en tête devant Saint-Gall, Soleure, Lucerne, Vaud et Zoug, à côté du graphique à barres des créances échues par client, avec Rheintal Logistik AG en tête.",
      caption:
        "D'où vient le chiffre d'affaires et qui est en retard de paiement ? Chiffre d'affaires par canton et créances échues par client, sans recherche dans bexio.",
    },
    { type: "subheading", text: "Achats" },
    {
      type: "paragraph",
      text: "Le pendant côté fournisseurs : coûts fournisseurs (nets), factures fournisseurs, dettes ouvertes et échues. Les graphiques montrent les coûts fournisseurs par mois par rapport à l'année précédente, la part des coûts des principaux fournisseurs, les **dettes par échéance** ainsi que les frais et dépenses par fournisseur.",
    },
    { type: "subheading", text: "Compte de résultat" },
    {
      type: "paragraph",
      text: "Produits, charges, résultat et **marge EBIT** comme indicateurs, en dessous la structure des charges, le compte de résultat détaillé sous forme de tableau dépliable par groupe de comptes et l'évolution du résultat par mois.",
    },
    { type: "subheading", text: "Bilan" },
    {
      type: "paragraph",
      text: "Total du bilan, **ratio de fonds propres**, liquidités et **ratio d'endettement**, le bilan avec les actifs et les passifs par groupe de comptes, les soldes bancaires par compte et d'autres indicateurs comme la **liquidité immédiate** (degré de liquidité 1), la **rentabilité des fonds propres** et la **quote-part des charges de personnel**.",
    },
    { type: "subheading", text: "Temps de travail" },
    {
      type: "paragraph",
      text: "Pour tous ceux qui saisissent leurs temps dans bexio : heures, **taux d'occupation**, **heures supplémentaires et manquantes** et jours d'absence. Les graphiques montrent les heures facturables et internes avec la part facturable, les jours d'absence par mois, les heures par collaborateur et par prestation ainsi que **cible, réel et absences par collaborateur**. Pour que le taux d'occupation et les heures supplémentaires soient justes, on saisit une fois le temps de travail théorique (voir la section 06).",
    },
    { type: "subheading", text: "Projets" },
    {
      type: "paragraph",
      text: "Statut du projet, projets en cours, montant facturé à ce jour et **budget disponible**. Un nuage de points met en regard **budget et facturé par projet** (la taille des bulles correspond aux heures saisies), complété par l'**utilisation du budget par projet** et les durées des projets sous forme de diagramme de Gantt.",
    },
    { type: "subheading", text: "Trésorerie" },
    {
      type: "paragraph",
      text: "Entrées bancaires, sorties bancaires, **variation nette de trésorerie** et **délai moyen d'encaissement**. En dessous, les entrées et sorties par mois, le solde bancaire par mois, la variation nette par compte bancaire et les encaissements par client.",
    },

    // ── 04 ──
    { type: "heading", text: "Le rapport financier : compte de résultat, bilan et indicateurs en comparaison" },
    {
      type: "paragraph",
      text: "En plus du rapport standard, d'autres rapports peuvent être créés à partir de **modèles**. Le **rapport financier** s'adresse à la direction, aux responsables financiers et aux fiduciaires qui souhaitent entrer plus en profondeur dans la comptabilité. Son cœur est la comparaison – sous trois formes :",
    },
    {
      type: "bullets",
      items: [
        "**avec l'année précédente** sur la même période, par exemple pour le compte de résultat,",
        "**mois par mois**, avec une colonne par mois,",
        "**exercice par exercice** pour tout ce qui provient du bilan.",
      ],
    },
    { type: "paragraph", text: "Le rapport financier comporte sept pages :" },
    {
      type: "numbered",
      items: [
        {
          title: "Aperçu",
          description:
            "Produits, charges, résultat, marge EBIT, liquidités et ratio de fonds propres, chaque fois avec l'année précédente.",
        },
        { title: "Compte de résultat", description: "EBITDA, EBIT et le compte de résultat avec l'année précédente et la variation." },
        { title: "Évolution mensuelle", description: "Le compte de résultat par mois et la formation du résultat au fil de l'année." },
        {
          title: "Structure des coûts",
          description:
            "Part des charges de matériel, part des charges de personnel, part des autres charges d'exploitation et les comptes de charges comparés à l'année précédente.",
        },
        {
          title: "Bilan",
          description: "Total du bilan, fonds propres, fonds étrangers et fonds de roulement net, actifs et passifs par exercice.",
        },
        {
          title: "Indicateurs",
          description:
            "Degrés de liquidité 1, 2 et 3, taux d'endettement, délai débiteurs ainsi que chiffre d'affaires, résultat et ratio de fonds propres par exercice.",
        },
        {
          title: "Comptes et écritures",
          description: "Le mouvement par compte avec l'année précédente et les dernières lignes d'écriture de la période.",
        },
      ],
    },
    {
      type: "paragraph",
      text: "Un détail souvent négligé en pratique : les valeurs du bilan sont des valeurs à une date de référence et ne peuvent pas être additionnées sur plusieurs années comme des chiffres d'affaires. Le rapport financier les traite donc par exercice et l'indique dans le sous-titre des graphiques concernés.",
    },
    {
      type: "image",
      src: `${IMG}/finance-kpis.webp`,
      width: 1618,
      height: 465,
      maxWidth: 1040,
      alt: "Rapport financier, page «Kennzahlen» (interface en allemand) : cartes d'indicateurs pour les degrés de liquidité 1, 2 et 3, le taux d'endettement et le délai débiteurs (45 jours), chacun avec la variation par rapport à l'année précédente ; en dessous, le chiffre d'affaires et le résultat par exercice ainsi que le ratio de fonds propres par exercice, de 2022 à 2026.",
      caption:
        "Degrés de liquidité, taux d'endettement et délai débiteurs comparés à l'année précédente ; en dessous, les valeurs par exercice, indépendamment de la période du rapport.",
    },

    // ── 05 ──
    { type: "heading", text: "Le rapport de projets : budget, heures et valeur des prestations" },
    {
      type: "paragraph",
      text: "Le troisième modèle est le **rapport de projets**, destiné aux entreprises qui travaillent avec des projets et la saisie des temps dans bexio – bureaux d'ingénieurs, agences, entreprises artisanales, sociétés de conseil. Il comporte six pages :",
    },
    {
      type: "numbered",
      items: [
        {
          title: "Aperçu",
          description:
            "Chiffre d'affaires des projets, heures de projet, valeur des prestations et tarif horaire effectif ; en plus, le chiffre d'affaires des projets avec l'année précédente, les meilleurs projets et «Facturé et presté par mois».",
        },
        {
          title: "Budget",
          description:
            "Budget, facturé à ce jour, budget disponible, budget pas encore facturé par projet ainsi que budget et prestations par projet.",
        },
        {
          title: "Heures",
          description: "Heures facturables, part facturable, tarif horaire facturable moyen et heures non facturables par projet.",
        },
        { title: "Collaborateurs", description: "Taux d'occupation, heures moyennes et valeur moyenne des prestations par collaborateur." },
        { title: "Clients", description: "Chiffre d'affaires des projets, heures de projet et tarif horaire par client." },
        { title: "Calendrier", description: "Projets en cours et à venir, durées des projets et facturé par chef de projet." },
      ],
    },
    {
      type: "paragraph",
      text: "Le rapport de projets compare délibérément le **facturé au travail presté**. On voit ainsi où des heures ont été prestées sans être encore facturées – même lorsqu'aucun coût horaire interne n'est encore saisi. En saisissant ses coûts horaires internes, on obtient en plus la marge et la marge contributive.",
    },
    {
      type: "paragraph",
      text: "Si un jeu de données ne contient aucune donnée pour un modèle, par exemple parce qu'aucun projet n'est géré dans bexio, smiit Analytics le signale lors de la création. Le modèle peut tout de même être sélectionné.",
    },
    {
      type: "image",
      src: `${IMG}/project-budget.webp`,
      width: 1622,
      height: 370,
      maxWidth: 1040,
      alt: "Rapport de projets, page «Budget» (interface en allemand) : nuage de points du budget et du facturé par projet, la taille des bulles indiquant les heures saisies, à côté du graphique à barres du budget pas encore facturé par projet, avec Seeland Versicherungen, Gotthard Energie et Reuss Optik en tête.",
      caption:
        "Budget et facturé par projet, à côté du budget pas encore facturé : là où de l'argent reste ouvert, cela saute immédiatement aux yeux.",
    },

    // ── 06 ──
    { type: "heading", text: "Des indicateurs adaptés à votre propre plan comptable" },
    {
      type: "paragraph",
      text: "Un ratio de fonds propres se définit partout de la même façon. Quels comptes d'une entreprise bexio donnée font partie des fonds propres, en revanche, varie : chaque plan comptable est construit un peu différemment. smiit Analytics sépare donc la **formule** (fixe) de l'**attribution des comptes** (paramétrable par entreprise). Quelques-unes des formules telles qu'elles sont enregistrées dans smiit Analytics :",
    },
    {
      type: "table",
      headers: ["Indicateur", "Formule"],
      rows: [
        ["Degré de liquidité 1", "Liquidités ÷ dettes à court terme"],
        ["Degré de liquidité 2", "(Liquidités + créances) ÷ dettes à court terme"],
        ["Degré de liquidité 3", "(Liquidités + créances + stocks) ÷ dettes à court terme"],
        ["Fonds propres", "Total du bilan − dettes à court terme − dettes à long terme"],
        ["Ratio de fonds propres", "Fonds propres ÷ total du bilan"],
        ["Taux d'endettement", "Fonds étrangers ÷ fonds propres"],
        ["Marge EBIT", "EBIT ÷ chiffre d'affaires"],
        ["Délai débiteurs", "Créances ÷ chiffre d'affaires × 365"],
      ],
    },
    {
      type: "paragraph",
      text: "smiit Analytics déduit les fonds propres du bilan, au lieu de les lire dans les comptes de fonds propres. Le résultat de l'exercice en cours y est ainsi déjà inclus – même des mois avant la clôture.",
    },
    {
      type: "bullets",
      items: [
        "**Attribution des comptes avec proposition :** à partir du plan comptable, smiit Analytics propose quels comptes appartiennent à quel indicateur. L'IA classe les comptes ambigus. On vérifie la proposition et on l'applique entièrement ou indicateur par indicateur. Les attributions manuelles restent intactes, et les montants se recalculent en direct pendant l'édition.",
        "**Un compte, plusieurs indicateurs :** un compte bancaire fait partie à la fois des liquidités, des actifs circulants et du total du bilan. L'attribution le permet expressément.",
        "**Base de calcul des ratios :** pour chaque indicateur, on peut définir s'il est divisé par le chiffre d'affaires ou par les produits totaux.",
        "**Comptes de clôture :** des écritures comme le report de solde au début de l'exercice ne sont pas des opérations commerciales. smiit Analytics reconnaît ces comptes de clôture au type de compte dans bexio et ne les compte ni comme entrée ou sortie, ni comme produit ou charge. La détection peut être corrigée.",
      ],
    },
    {
      type: "image",
      src: `${IMG}/account-mapping-en.webp`,
      width: 1950,
      height: 1017,
      maxWidth: 1040,
      alt: "Réglages «Indicateurs» : indicateurs du bilan comme les liquidités (788,89), le degré de liquidité 1 (10,1 %), le fonds de roulement (19 375,95) ou le délai de recouvrement des débiteurs (303 jours), et indicateurs du compte de résultat comme l'EBIT, l'EBITDA, la rentabilité des capitaux totaux (92,6 %) ou les charges de matériel (5 111,89), chacun avec le nombre de comptes attribués et la mention «automatique» ; en haut à droite, le bouton «Nouvelle proposition».",
      caption:
        "Les formules sont fixes, les comptes paramétrables par entreprise : chaque indicateur montre combien de comptes lui sont attribués et si l'attribution a été proposée.",
    },
    {
      type: "paragraph",
      text: "Pour les analyses du temps de travail et des projets, il existe deux autres paramètres, car bexio ne connaît pas ces informations :",
    },
    {
      type: "bullets",
      items: [
        "**Temps de travail théorique :** jours de travail par collaborateur, changements de taux d'occupation à partir d'une date et jours fériés. Les jours fériés courants sont saisis automatiquement chaque année ; on ajoute soi-même les jours fériés cantonaux et les demi-journées. On en déduit le taux d'occupation ainsi que les heures supplémentaires et manquantes.",
        "**Coûts horaires internes :** ce que coûte une heure de travail par collaborateur. Ils sont la base de la marge et de la marge contributive. Si un taux change, on en crée un nouveau à partir d'une date ; les heures antérieures restent évaluées à l'ancien taux.",
      ],
    },
    {
      type: "paragraph",
      text: "Cette configuration est facultative. Les rapports fonctionnent dès le premier jour, les paramètres les rendent plus précis. Seuls les propriétaires et les admins voient les détails personnels comme les motifs d'absence ou les soldes d'heures des différents collaborateurs.",
    },

    // ── 07 ──
    { type: "heading", text: "Filtrer, comparer, déplier : comment travailler avec les rapports" },
    {
      type: "paragraph",
      text: "Dans smiit Analytics, un rapport n'est pas un PDF figé, mais un outil interactif. Les principaux outils :",
    },
    {
      type: "bullets",
      items: [
        "**Période :** exercice entier, depuis le début de l'année, mois ou semaines isolés et périodes relatives. Les périodes suivent l'exercice de l'entreprise bexio concernée.",
        "**Filtres** au niveau du rapport, d'une page ou d'un seul graphique, par exemple par client, projet, collaborateur ou canton – aussi sous forme de **Top N** («les dix plus grands clients»).",
        "**Slicers :** des listes de sélection directement sur la page, qui filtrent plusieurs graphiques à la fois.",
        "**Filtrage croisé :** un clic sur une barre ou un segment filtre aussi les autres graphiques de la page.",
        "**Drilldown :** descendre d'un niveau, par exemple de l'année aux mois ou du groupe de comptes au compte individuel, puis remonter.",
      ],
    },
    {
      type: "paragraph",
      text: "Chaque personne peut régler les rapports selon ses besoins, sans les modifier pour les autres. Le fonctionnement de ces vues personnelles, leur partage et l'export des rapports en PDF, PowerPoint ou Excel sont décrits dans l'article [smiit Analytics en équipe et pour les fiduciaires](post:bexio-reporting-for-teams-and-trustees).",
    },

    // ── 08 ──
    { type: "heading", text: "Contrôle de projets : ce que bexio ne connaît pas" },
    {
      type: "paragraph",
      text: "Pour les entreprises dont l'activité repose sur des projets, un rapport seul ne suffit souvent pas. Il manque des informations qui n'existent tout simplement pas dans bexio : à quel taux horaire les heures d'un collaborateur donné sont-elles facturées sur ce projet ? Où en est réellement le projet du point de vue de son responsable ? Quels frais spéciaux appartiennent à quel lot de travaux ?",
    },
    {
      type: "paragraph",
      text: "Pour cela, smiit Analytics dispose d'un espace **Contrôle de projets** distinct, à côté des rapports. Il complète les données de bexio par des saisies propres, sans rien modifier dans bexio :",
    },
    {
      type: "bullets",
      items: [
        "**Taux horaires externes :** pour chaque projet, un tableau avec les collaborateurs et les taux horaires valables à partir d'une date donnée. Un taux ultérieur remplace le précédent.",
        "**Avancement des projets :** le responsable de projet saisit l'avancement évalué en pour cent, par projet ou par lot de travaux, avec la date. En parallèle, smiit Analytics calcule l'**avancement effectif** : (heures × taux externe + frais spéciaux) ÷ budget. Si l'avancement évalué et l'avancement effectif divergent fortement, un examen attentif s'impose.",
        "**Frais spéciaux :** les dépenses de bexio peuvent être attribuées à des lots de travaux.",
        "**Budgétisation :** libérations et annulations de budget avec date et montant. Le budget est la somme de ces mouvements.",
        "**Détails du projet :** champs propres par projet ou lot de travaux, données de bexio affichables, fichiers joints directement (p. ex. offres, contrats ou e-mails).",
        "**Validations :** sur demande, les modifications des responsables de projet doivent d'abord être validées par les propriétaires ou les admins, avec un historique indiquant qui a modifié quoi et quand.",
      ],
    },
    { type: "paragraph", text: "Un exemple simplifié pour un lot de travaux :" },
    {
      type: "grid",
      items: [
        { title: "120 h × CHF 150", description: "Heures saisies au taux horaire externe : CHF 18 000" },
        { title: "+ CHF 2 000", description: "Frais spéciaux attribués au lot de travaux" },
        { title: "÷ CHF 40 000", description: "Budget issu des libérations et annulations" },
        {
          title: "= 50 %",
          description:
            "Avancement effectif. Si le responsable de projet évalue l'avancement à 40 %, plus de budget a été consommé que de travail accompli.",
        },
      ],
    },
    {
      type: "paragraph",
      text: "Les responsables de projet ne voient que leurs propres projets ; l'attribution aux utilisateurs bexio se fait automatiquement lorsque c'est possible. Les propriétaires et les admins voient tous les projets.",
    },
    {
      type: "image",
      src: `${IMG}/project-progress-en.webp`,
      width: 2880,
      height: 1002,
      maxWidth: 1040,
      alt: "Contrôle de projets, vue «Project progress» (interface en anglais) : tableau avec projet, direction de projet, lot de travaux, début, fin, avancement évalué, avancement effectif et date de saisie. Pour le lot «Datenmigration» de P-861, un avancement évalué de 40 % fait face à un avancement effectif de 58,42 %, en rouge ; pour P-848, l'avancement effectif de 66,04 % reste sous les 70 % évalués, en vert.",
      caption:
        "Avancement évalué et avancement effectif côte à côte : le rouge signale que plus de budget a été consommé que l'avancement évalué par la direction de projet.",
    },

    // ── 09 ──
    { type: "heading", text: "Conclusion" },
    {
      type: "paragraph",
      text: "smiit Analytics transforme les données qui se trouvent de toute façon dans bexio en un reporting complet : un rapport standard de neuf pages dès le premier jour, des modèles pour les finances et les projets, des indicateurs adaptés à votre propre plan comptable et un contrôle de projets pour tout ce que bexio ne connaît pas. bexio reste la seule source des données. smiit Analytics les lit et n'y modifie rien.",
    },
    {
      type: "paragraph",
      text: "Pour aller plus loin, on peut concevoir soi-même des rapports ou poser à l'IA des questions sur ses propres chiffres. Pour en savoir plus, consultez les articles [L'IA pour bexio](post:ai-analysis-for-bexio) et [smiit Analytics en équipe et pour les fiduciaires](post:bexio-reporting-for-teams-and-trustees).",
    },
    { type: "subheading", text: "En bref" },
    {
      type: "numbered",
      items: [
        {
          title: "Mise en place rapide",
          description:
            "Connecter bexio via l'interface officielle : après la première synchronisation des données, le rapport standard est là.",
        },
        {
          title: "Neuf domaines dans le rapport standard",
          description: "Aperçu, ventes, clients, achats, compte de résultat, bilan, temps de travail, projets et trésorerie.",
        },
        {
          title: "Des modèles pour aller plus loin",
          description: "Rapport financier (sept pages) et rapport de projets (six pages).",
        },
        { title: "Comparaisons intégrées", description: "Année précédente, mois par mois et exercice par exercice." },
        {
          title: "Des indicateurs adaptés au plan comptable",
          description: "Formules fixes, attribution des comptes avec proposition et assistance de l'IA.",
        },
        {
          title: "Actualisation planifiée",
          description: "Jusqu'à huit horaires fixes par jour, plus une actualisation manuelle à tout moment.",
        },
        {
          title: "Contrôle de projets",
          description:
            "Taux horaires externes, avancement des projets, frais spéciaux, budgets et validations – sans modification dans bexio.",
        },
      ],
    },
  ],
  faq: [
    {
      question: "Quelles données bexio smiit Analytics analyse-t-il ?",
      answer:
        "Les factures, notes de crédit, offres et commandes, les contacts, les articles, les factures fournisseurs et les dépenses, la comptabilité avec ses comptes et ses écritures, les comptes bancaires, la saisie des temps, les absences ainsi que les projets avec leurs lots de travaux. Les domaines disponibles dépendent de ce qui est utilisé dans l'entreprise bexio concernée et autorisé pour smiit Analytics.",
    },
    {
      question: "Les chiffres sont-ils à jour ?",
      answer:
        "Pour chaque jeu de données, on peut définir jusqu'à huit horaires par jour pour l'actualisation automatique. On peut en outre actualiser manuellement à tout moment ; seules les modifications depuis la dernière exécution sont alors chargées.",
    },
    {
      question: "Dois-je configurer les rapports moi-même ?",
      answer:
        "Non. Après la première connexion, le rapport standard est créé et rempli automatiquement. Le rapport financier et le rapport de projets se créent au besoin en deux clics à partir du modèle.",
    },
    {
      question: "Comment smiit Analytics calcule-t-il des indicateurs comme le ratio de fonds propres ou le degré de liquidité ?",
      answer:
        "Les formules sont fixes. Quels comptes d'une entreprise font partie de chaque grandeur, smiit Analytics le propose à partir du plan comptable ; l'IA classe les comptes ambigus. L'attribution peut être vérifiée et adaptée à tout moment.",
    },
    {
      question: "Puis-je analyser le taux d'occupation et les heures supplémentaires, alors que bexio ne connaît pas de temps théorique ?",
      answer:
        "Oui. Dans smiit Analytics, on saisit une fois les jours de travail par collaborateur et les jours fériés. Les jours fériés courants sont proposés automatiquement, on ajoute soi-même les jours fériés cantonaux.",
    },
    {
      question: "smiit Analytics modifie-t-il quelque chose dans bexio ?",
      answer:
        "Les rapports et le contrôle de projets ne font que lire les données de bexio. Les saisies dans le contrôle de projets, comme les taux horaires ou l'avancement des projets, sont enregistrées dans smiit Analytics. Seule exception : l'assistant bexio facultatif, qui peut effectuer des modifications dans bexio – mais uniquement après validation expresse de chaque modification.",
    },
    {
      question: "Faut-il Power BI ou d'autres licences ?",
      answer: "Non. smiit Analytics fonctionne entièrement dans le navigateur et ne nécessite aucune autre licence que bexio.",
    },
  ],
}
