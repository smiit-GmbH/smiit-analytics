import type { BlogPostText } from "@/lib/blog"

const IMG = "/blog/smiit-analytics-from-power-bi-to-saas"

export const fr: BlogPostText = {
  title: "Des projets Power BI sur mesure à la plateforme SaaS : comment est né smiit Analytics pour bexio",
  shortTitle: "smiit Analytics : de Power BI au SaaS",
  excerpt:
    "Ce qui a commencé comme une série de projets Power BI individuels pour des clients bexio est aujourd'hui une plateforme d'analyse à part entière. Un retour d'expérience sur un modèle d'affaires qui n'a pas fonctionné, les choix d'architecture qui ont suivi et ce que nous avons appris en développant avec des agents IA.",
  metaTitle: "smiit Analytics : de Power BI au SaaS pour bexio",
  metaDescription:
    "Comment des projets Power BI pour clients bexio sont devenus une plateforme SaaS : modèle d'affaires, architecture, cloisonnement des clients, IA et agents IA.",
  keywords: [
    "smiit Analytics",
    "bexio",
    "analyses bexio",
    "reporting bexio",
    "Power BI",
    "SaaS",
    "multi-tenant",
    "Row-Level Security",
    "Semantic Layer",
    "Cube",
    "agents IA",
    "développement logiciel avec l'IA",
  ],
  coverAlt:
    "Rapport standard dans smiit Analytics, page «Übersicht» (aperçu) avec indicateurs, évolution du chiffre d'affaires, meilleurs clients et créances ouvertes",
  blocks: [
    {
      type: "paragraph",
      text: "La plupart des produits logiciels ne naissent pas d'une idée sur la planche à dessin. Ils naissent d'un schéma qu'on finit par ne plus pouvoir ignorer. Chez nous, ce fut une série de demandes venues d'un côté que nous n'attendions pas : des PME suisses qui voulaient enfin analyser correctement leurs données bexio.",
    },
    {
      type: "paragraph",
      text: "Cet article raconte comment ces demandes ont d'abord donné naissance à un produit basé sur Power BI, pourquoi ce produit a atteint ses limites économiques et comment nous avons ensuite reconstruit smiit Analytics sous la forme d'une plateforme SaaS à part entière. Il y est question de choix d'architecture, d'erreurs que l'on ne découvre qu'avec de vraies données comptables, et de ce que le développement logiciel assisté par l'IA apporte réellement dans un projet exigeant – et de ce qu'il n'apporte pas.",
    },
    {
      type: "heading",
      text: "Pourquoi justement bexio ?",
    },
    {
      type: "paragraph",
      text: "smiit est avant tout un prestataire de services pour les apps, les workflows et l'analyse de données dans les entreprises de taille moyenne. Pendant longtemps, nous nous sommes concentrés sur la gestion des commandes et les applications métier sur mesure. Un logiciel diffusé uniquement en Suisse n'était pas sur notre radar.",
    },
    {
      type: "paragraph",
      text: "Entre fin 2021 et fin 2025, nous avons pourtant reçu cinq ou six demandes portant précisément sur bexio. Cela paraît peu. Mais pour un seul système tiers, de surcroît hors de notre marché d'origine, c'était remarquablement beaucoup. Les demandes se ressemblaient fortement : les données se trouvent dans bexio, les affaires courantes y fonctionnent bien, mais pour des analyses dans le temps, à travers plusieurs domaines ou pour piloter l'entreprise, les outils intégrés ne suffisent pas.",
    },
    {
      type: "paragraph",
      text: "Avec le recul, ce schéma s'explique facilement. bexio est très répandu en Suisse et annonçait en février 2026 plus de 100 000 PME clientes. Ces entreprises gèrent comptabilité, commandes, factures, projets et saisie des temps dans un seul et même système. Les données nécessaires à un bon controlling existent donc déjà ; elles sont simplement rarement exploitées. Une fois qu'on l'a compris, chaque nouvelle demande n'apparaît plus comme un projet isolé, mais comme le signe d'un marché.",
      refs: [1],
    },
    {
      type: "heading",
      text: "La première réponse : smiit Analytics basé sur Power BI",
    },
    {
      type: "paragraph",
      text: "La réaction la plus évidente était de faire ce que nous savions déjà bien faire : du Power BI. En 2024, nous avons tiré de nos projets précédents un produit standardisé. Il comprenait un modèle de données complet pour les données bexio et un grand nombre d'analyses prêtes à l'emploi. Fin 2025, il a fait son entrée sur le bexio Marketplace.",
    },
    {
      type: "image",
      src: `${IMG}/screenshot-powerbi.webp`,
      width: 1523,
      height: 856,
      maxWidth: 960,
      alt: "Rapport Power BI «Verkauf – Rechnungen» (ventes – factures) de l'ancienne version de smiit Analytics : évolution des factures par mois, factures par statut, analyse ABC des factures par client et factures par collaborateur",
      caption:
        "La première version : un modèle de données Power BI standardisé avec des rapports prêts à l'emploi, installé dans l'environnement du client.",
    },
    {
      type: "paragraph",
      text: "Le produit avait de réels atouts :",
    },
    {
      type: "bullets",
      items: [
        "**Flexibilité maximale.** Power BI est un outil mûr. Presque toutes les analyses pouvaient être réalisées.",
        "**Les données restent chez le client.** La solution était installée et exploitée dans l'environnement du client.",
        "**Bénéfice immédiat.** Les rapports prêts à l'emploi couvraient d'emblée une grande partie des besoins courants.",
      ],
    },
    {
      type: "paragraph",
      text: "Les faiblesses ne se sont pas révélées dans la technique, mais dans le modèle d'affaires.",
    },
    {
      type: "subheading",
      text: "Pourquoi le prix unique est devenu un piège",
    },
    {
      type: "paragraph",
      text: "Comme la solution était installée une fois pour toutes chez le client et hébergée chez lui, nous n'avions aucun contrôle sur les accès et l'utilisation. Un abonnement basé sur l'utilisation ou sur le nombre d'utilisateurs était donc pratiquement impossible. Restait un prix unique.",
    },
    {
      type: "paragraph",
      text: "À cela s'ajoutait que presque chaque client voulait des adaptations. Et chaque adaptation représentait du travail de développement que nous devions facturer en régie. Les demandes se répartissaient en deux groupes bien distincts :",
    },
    {
      type: "bullets",
      items: [
        "**Les entreprises axées sur l'opérationnel** voulaient surtout des analyses du personnel. Elles demandaient des rapports d'heures, le taux d'occupation et la comparaison entre heures prévues et heures effectives, souvent combinés avec des automatisations comme l'envoi régulier d'e-mails aux collaborateurs.",
        "**Les fiduciaires et les responsables comptables** s'intéressaient aux données financières. Ils voulaient voir le bilan, le compte de résultat et les indicateurs structurés exactement comme ils en ont besoin pour leurs mandants.",
      ],
    },
    {
      type: "paragraph",
      text: "Pour beaucoup de clients, surtout les plus petits, le prix unique et les frais d'adaptation s'additionnaient pour atteindre un montant qui ne correspondait pas à leur budget. Nous avions un bon produit, avec un modèle de prix qui excluait son propre public cible.",
    },
    {
      type: "subheading",
      text: "La leçon à en tirer",
    },
    {
      type: "paragraph",
      text: "Avec le recul, nous étions pris dans une tension bien décrite dans la littérature. Cusumano montre comment le secteur du logiciel passe de la vente de licences à des services et à des revenus récurrents, et ce que cela implique pour les marges et les modèles d'affaires. Sous le terme de mass customization, Pine décrit le défi qui consiste à proposer des prestations individualisées au coût d'un produit standard.",
      refs: [2, 3],
    },
    {
      type: "paragraph",
      text: "Notre produit Power BI était mal positionné sur ces deux plans. C'était un produit qui suivait une logique de projet : standardisé dans son noyau, mais chaque personnalisation coûtait autant que dans le travail sur projet. La conclusion était claire. Il nous fallait un produit dans lequel la personnalisation ne signifie plus de travail de développement de notre côté.",
    },
    {
      type: "image",
      src: `${IMG}/business-model-en.webp`,
      width: 3840,
      height: 1432,
      maxWidth: 1040,
      alt: "Comparaison des modèles d'exploitation : auparavant, Power BI était installé et adapté séparément dans chaque environnement client, facturé au prix unique et en régie. Aujourd'hui, une plateforme SaaS exploitée de manière centralisée sert de nombreuses entreprises bexio par abonnement, avec des rapports standard et un libre-service assisté par l'IA.",
      caption:
        "Du projet déguisé en produit à un vrai SaaS : seule l'exploitation centralisée rend possibles un abonnement équitable et des mises à jour pour tous.",
    },
    {
      type: "heading",
      text: "Le nouveau départ : ce que le nouveau produit devait apporter",
    },
    {
      type: "paragraph",
      text: "Avant d'écrire la moindre ligne de code, nous avons reformulé les exigences. Les principales étaient les suivantes :",
    },
    {
      type: "numbered",
      items: [
        {
          title: "Un vrai SaaS plutôt qu'une installation",
          description:
            "Une application exploitée de manière centralisée, dans laquelle de nombreux clients travaillent en toute sécurité, séparés les uns des autres. C'est la seule façon de rendre possibles les mises à jour, le support et un modèle d'abonnement.",
        },
        {
          title: "Un modèle de prix équitable et prévisible",
          description:
            "Un abonnement par entreprise bexio connectée et par utilisateur, distribué via le bexio Marketplace, au lieu d'un prix unique élevé.",
        },
        {
          title: "La personnalisation sans développement",
          description:
            "Les demandes d'adaptation de l'époque Power BI devaient soit être couvertes par le standard, soit pouvoir être réalisées par le client lui-même.",
        },
        {
          title: "Aucune installation chez le client",
          description: "S'inscrire, connecter bexio, c'est tout. Les données doivent rester à jour automatiquement, sans exports manuels.",
        },
        {
          title: "La protection des données comme condition de base",
          description:
            "Il s'agit de données comptables et de données du personnel. Le cloisonnement des clients, le chiffrement et la traçabilité des accès ne sont pas négociables.",
        },
      ],
    },
    {
      type: "paragraph",
      text: "De l'exigence 3 découle la décision produit la plus importante : nous combinons un standard solide et l'assistance de l'IA. Les demandes typiques de l'époque Power BI – heures, taux d'occupation, bilan, compte de résultat et indicateurs – sont directement intégrées au rapport standard. Pour tout ce qui va au-delà, les clients peuvent créer et adapter eux-mêmes leurs rapports, s'ils le souhaitent avec l'aide d'une IA qui répond aux questions sur les données et modifie les rapports. Ainsi, même des besoins très spécifiques trouvent leur place dans un produit standard.",
    },
    {
      type: "subheading",
      text: "Pourquoi pas simplement Power BI Embedded ?",
    },
    {
      type: "paragraph",
      text: "La question allait de soi, et nous l'avons examinée sérieusement. Power BI Embedded est performant pour le reporting classique. Pour notre objectif, il nous aurait toutefois liés à un modèle de licences et d'intégration que nous ne maîtrisons pas, ramenant ainsi exactement la structure de coûts à laquelle nous voulions échapper. Nous avons aussi écarté l'intégration d'un outil BI open source comme Metabase ou Superset : pour les utilisateurs, il fait vite l'effet d'un corps étranger et laisse peu de place à une IA profondément intégrée au modèle de données et aux rapports.",
    },
    {
      type: "paragraph",
      text: "Nous avons donc opté pour une application développée en interne, construite sur des briques open source éprouvées.",
    },
    {
      type: "heading",
      text: "L'architecture en bref",
    },
    {
      type: "paragraph",
      text: "Le flux de données se décrit en cinq étapes :",
    },
    {
      type: "image",
      src: `${IMG}/architecture-en.webp`,
      width: 3840,
      height: 1323,
      maxWidth: 1040,
      alt: "Flux de données de smiit Analytics : le worker de synchronisation .NET lit l'API bexio, les données sont préparées dans PostgreSQL à travers les schémas raw, staging et mart (schéma en étoile), modélisées dans le Semantic Layer Cube et affichées dans l'application web (Next.js, ASP.NET Core). Les fonctions IA modifient les rapports via Cube et explorent le schéma mart en lecture seule. Le tout tourne sur Microsoft Azure.",
      caption:
        "De l'API bexio au rapport : une base de données avec des schémas séparés, un Semantic Layer central et la Row-Level Security sur chaque table analytique.",
    },
    {
      type: "table",
      headers: ["Couche", "Technologie", "Rôle"],
      rows: [
        [
          "Connexion des données",
          ".NET Worker Service",
          "Charge environ 35 types d'objets depuis bexio : comptabilité, commandes, factures, banque, projets, temps, personnel",
        ],
        [
          "Données brutes & staging",
          "PostgreSQL (raw, staging)",
          "Enregistre les réponses originales sans les modifier et les convertit en tables typées",
        ],
        ["Modèle analytique", "PostgreSQL (mart)", "Schéma en étoile avec faits et dimensions, préparé pour les analyses"],
        [
          "Semantic Layer",
          "Cube",
          "Définit de manière centrale les indicateurs, les relations et la logique temporelle – un seul langage de requête pour les rapports et l'IA",
        ],
        ["Application", "Next.js/React, ASP.NET Core API", "Rapports, filtres, édition, gestion des utilisateurs, fonctions IA"],
        ["Exploitation", "Microsoft Azure", "Basée sur des conteneurs, déploiements automatisés sur des environnements séparés"],
      ],
    },
    {
      type: "paragraph",
      text: "Le modèle analytique suit la modélisation dimensionnelle de Kimball et Ross : des faits comme les écritures, les positions de facture ou les saisies de temps sont reliés par des dimensions communes comme la date, le client, le compte ou le projet. Le chiffre d'affaires, les postes ouverts et les heures peuvent ainsi être filtrés ensemble dans un même rapport, sans qu'il faille programmer chaque combinaison séparément.",
      refs: [4],
    },
    {
      type: "image",
      src: `${IMG}/star-schema-en.webp`,
      width: 3600,
      height: 1500,
      maxWidth: 940,
      alt: "Schéma en étoile simplifié : les faits écritures, factures et saisies de temps partagent les dimensions date, devise, client, compte, projet et collaborateur.",
      caption: "Des dimensions communes relient les faits. Extrait simplifié : le modèle compte environ 20 faits et 17 dimensions.",
    },
    {
      type: "paragraph",
      text: "Dans smiit Analytics, les rapports ne sont pas des pages programmées en dur, mais des définitions déclaratives : quelle visualisation montre quel indicateur selon quelle dimension. Cela présente un avantage considérable. Ce qui est décrit sous forme de données peut être validé, versionné et comparé – et peut être modifié par une IA sans qu'aucun code ne soit généré.",
    },
    {
      type: "heading",
      text: "Les plus grands défis et comment nous les avons relevés",
    },
    {
      type: "subheading",
      text: "1. Un cloisonnement des clients qui tient même en cas d'erreur",
    },
    {
      type: "paragraph",
      text: "Dans une application SaaS, de nombreux clients partagent la même infrastructure. C'est le cœur économique du modèle, et en même temps son plus grand risque. Bezemer et Zaidman soulignent qu'un mauvais choix d'architecture en matière de multi-tenancy devient vite un problème de maintenance. L'architecture de Force.com montre jusqu'où peut aller un modèle entièrement partagé lorsque la séparation est ancrée dans les fondations. Dans son guide d'architecture, Microsoft décrit l'éventail qui va des modèles entièrement isolés aux modèles entièrement partagés, avec les compromis propres à chacun.",
      refs: [5, 6, 7],
    },
    {
      type: "paragraph",
      text: "Nous avons opté pour un modèle partagé doté de plusieurs lignes de défense :",
    },
    {
      type: "bullets",
      items: [
        "**La base de données a le dernier mot.** Chaque table analytique est protégée par la Row-Level Security de PostgreSQL. Ces règles s'appliquent aussi au propriétaire de la table (`FORCE ROW LEVEL SECURITY`). Un filtre oublié dans le code de l'application ne provoque donc pas de fuite de données, mais un résultat vide.",
        "**Le contexte voyage avec chaque requête.** L'application définit, pour chaque transaction, quelle entreprise bexio est interrogée. Ainsi, avec des connexions partagées à la base de données, aucun contexte ne peut «fuiter» d'une requête vers la suivante.",
        "**La frontière, c'est la source de données.** Ce n'est pas le rapport individuel qui est isolé, mais l'entreprise bexio connectée. Nous avons corrigé cette décision très tôt. Elle permet à plusieurs rapports et utilisateurs d'accéder à la même source de données sans affaiblir le cloisonnement.",
        "**Les tests prouvent le cloisonnement.** Des tests automatisés tentent délibérément d'accéder aux données d'autres clients – et doivent échouer.",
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
      alt: "Trois lignes de défense pour le cloisonnement des clients : autorisation sur la source de données, contexte par transaction et Row-Level Security avec FORCE. Dans la base de données, une requête de l'entreprise A ne voit que les lignes de l'entreprise A ; des tests d'isolation tentent délibérément des accès croisés.",
      caption:
        "Plusieurs lignes de défense : même si le code de l'application oublie un filtre, une requête de l'entreprise A ne voit que les lignes de l'entreprise A.",
    },
    {
      type: "paragraph",
      text: "Le même principe s'applique à l'exploitation de la plateforme. Même les administrateurs de smiit ne voient pas les données des clients, tant que le client n'a pas autorisé un accès support limité dans le temps et journalisé.",
    },
    {
      type: "subheading",
      text: "2. La connexion à bexio : robuste plutôt que rapide",
    },
    {
      type: "paragraph",
      text: "«Connecter» une interface, c'est vite fait. La connecter de façon à synchroniser de manière fiable, plusieurs fois par jour, les données de nombreux clients, c'est une autre affaire. Voici quelques points qui nous ont occupés :",
    },
    {
      type: "bullets",
      items: [
        "**Incrémental quand c'est possible.** Là où l'API le permet, nous ne chargeons que les enregistrements modifiés, avec une fenêtre de chevauchement comme filet de sécurité. Sinon, nous chargeons tout et écartons les enregistrements inchangés grâce à une comparaison de hash.",
        "**Détecter les suppressions.** Les requêtes incrémentales ne signalent pas les suppressions. Nous effectuons donc à intervalles réguliers une réconciliation complète, afin que des pièces supprimées ne restent pas durablement dans les analyses.",
        "**Une répartition équitable de la charge.** Les limites de l'API s'appliquent par entreprise connectée. Nous limitons le parallélisme par connexion et au total, respectons les temps d'attente imposés par l'API et répartissons les actualisations automatiques avec un décalage aléatoire, pour que tous les clients ne se synchronisent pas en même temps à l'heure pile.",
        "**Une heure n'est pas l'autre.** Les horodatages arrivent sans indication de fuseau horaire, en heure locale suisse. Les interpréter comme UTC décale les données d'une à deux heures – et, deux fois par an, le changement d'heure vient encore s'y ajouter.",
      ],
    },
    {
      type: "paragraph",
      text: "Du point de vue du client, tout cela se résume à des réglages très simples : chaque source de données est actualisée automatiquement aux heures de son choix, et une actualisation manuelle est possible à tout moment. Un budget quotidien d'actualisations rend la charge – et donc les coûts d'exploitation – prévisible. C'est aussi une condition pour un prix d'abonnement équitable.",
    },
    {
      type: "image",
      src: `${IMG}/refresh-schedule-en.webp`,
      width: 1950,
      height: 753,
      maxWidth: 1040,
      alt: "Réglages «Actualisation automatique» d'une source de données : grille de 24 heures, dont 05:00 et 12:00 sélectionnées (2 sur 8). En dessous, la prochaine actualisation à partir du 08.10.2026, 05:00 (Europe/Zurich), l'utilisation du jour – 0 sur 12 actualisations automatiques, dont 0 par l'IA – ainsi que l'option «Tout recharger», possible une fois par jour.",
      caption:
        "L'actualisation du point de vue du client : jusqu'à huit heures librement choisies, un contingent quotidien et, si nécessaire, un rechargement complet.",
    },
    {
      type: "subheading",
      text: "3. Un écart délibéré par rapport à la stack standard",
    },
    {
      type: "paragraph",
      text: "Pour transformer les données brutes en modèle analytique, dbt est aujourd'hui le standard de fait. Nous avons commencé avec dbt – et l'avons abandonné au bout d'une semaine seulement.",
    },
    {
      type: "paragraph",
      text: "La raison tenait à une exigence centrale : une synchronisation doit agir **de bout en bout**. Quand un client clique sur «Actualiser», il ne s'agit pas seulement de recharger les données brutes. Ce sont précisément les données de ce client qui doivent être recalculées jusqu'au rapport, et ce immédiatement. dbt est conçu comme un outil batch qui reconstruit des modèles entiers. Il aurait en outre ajouté un deuxième environnement d'exécution et un deuxième concept d'autorisations à côté de la Row-Level Security.",
    },
    {
      type: "flow",
      steps: [
        "Le client clique sur «Actualiser»",
        "Le worker de synchronisation charge les données modifiées depuis bexio (raw)",
        "Typage dans staging",
        "Des étapes SQL construisent le schéma en étoile (mart)",
        "Le tout dans une seule transaction par source de données",
        "Le rapport affiche aussitôt les nouveaux chiffres",
      ],
    },
    {
      type: "paragraph",
      text: "Nous avons donc intégré la transformation au worker .NET sous la forme d'une suite ordonnée d'étapes SQL. Elle s'exécute dans une transaction par source de données, n'écrit que les lignes réellement modifiées et ne se lance pas du tout lorsque rien n'a changé. Cela a représenté plus de développement maison que nous ne l'aurions souhaité. Mais c'est précisément là que l'architecture s'adapte au produit, et non l'inverse.",
    },
    {
      type: "subheading",
      text: "4. Des chiffres plausibles, et pourtant faux",
    },
    {
      type: "paragraph",
      text: "Ce fut la catégorie de problèmes la plus instructive. Un plantage se remarque immédiatement. Un total du bilan trois fois trop élevé, en revanche, ne sautera peut-être aux yeux que de la fiduciaire. Voici quelques exemples que nous n'avons découverts qu'avec de vraies données :",
    },
    {
      type: "bullets",
      items: [
        "**Bilans d'ouverture par exercice.** bexio comptabilise à nouveau les soldes d'ouverture à chaque exercice. Une requête de bilan qui n'est pas limitée à un exercice additionne ces soldes sur toutes les années et gonfle le résultat d'autant. Notre solution est volontairement stricte : de telles requêtes sont refusées par le Semantic Layer avant même d'atteindre la base de données.",
        "**Listes Top N avec des entrées vides.** En tri décroissant, PostgreSQL place les valeurs manquantes en premier. Dans certaines combinaisons, un «Top 10 des clients par chiffre d'affaires» affichait ainsi tout en haut des clients sans aucun chiffre d'affaires.",
        "**Comparaisons avec l'année précédente à 0 % de croissance.** Si une comparaison avec l'année précédente est groupée selon la dimension Année plutôt que selon un véritable axe temporel, elle compare chaque année avec elle-même. Le résultat est mathématiquement correct, mais sans aucune valeur sur le plan métier.",
        "**Devises étrangères.** Chaque montant est conservé dans sa devise d'origine et dans la devise comptable, converti au cours valable à la date de la pièce, et non au cours du jour.",
      ],
    },
    {
      type: "paragraph",
      text: "Le point commun : les règles métier de la comptabilité doivent se trouver à **un seul** endroit central, et là où elles risquent d'être enfreintes, le système doit refuser plutôt que deviner. Cette attitude guide aussi notre approche de l'IA.",
    },
    {
      type: "subheading",
      text: "5. Des besoins spécifiques dans un produit standard, grâce à l'IA",
    },
    {
      type: "paragraph",
      text: "C'est ici que la boucle est bouclée avec l'époque Power BI. Les demandes d'adaptation les plus fréquentes font aujourd'hui partie du standard. Chaque nouveau workspace démarre avec un rapport qui couvre l'aperçu, les ventes, les achats, le compte de résultat, le bilan, les heures de travail, les projets et le cash-flow. S'y ajoute un catalogue d'indicateurs de gestion, des degrés de liquidité à la rentabilité des fonds propres, en passant par la marge EBITDA.",
    },
    {
      type: "image",
      src: `${IMG}/screenshot-standard-report.webp`,
      width: 1916,
      height: 941,
      maxWidth: 1040,
      alt: "Rapport standard dans smiit Analytics, page «Übersicht» (aperçu) : indicateurs sur le chiffre d'affaires, le résultat, les encaissements et les créances ouvertes, chiffre d'affaires par mois comparé à l'année précédente, meilleurs clients par chiffre d'affaires, produits, charges et résultat par mois, ainsi que chiffre d'affaires payé et ouvert ; à gauche, la navigation des ventes au cash-flow",
      caption:
        "Le rapport standard couvre ce qui était autrefois développé sur mesure : de l'aperçu au bilan, en passant par les heures de travail et le cash-flow.",
    },
    {
      type: "paragraph",
      text: "Pour les indicateurs, il faut définir quels comptes alimentent quelle grandeur. C'est exactement le travail qui générait autrefois des frais d'adaptation. Aujourd'hui, le système propose l'attribution sur la base des classes de comptes du plan comptable suisse pour PME et recourt à une IA pour les comptes ambigus. Le client n'a plus qu'à vérifier et confirmer.",
    },
    {
      type: "image",
      src: `${IMG}/account-mapping-en.webp`,
      width: 1950,
      height: 1017,
      maxWidth: 1040,
      alt: "Réglages «Indicateurs» : indicateurs du bilan comme les liquidités (788,89), le degré de liquidité 1 (10,1 %), le fonds de roulement (19 375,95) ou le délai de recouvrement des débiteurs (303 jours), et indicateurs du compte de résultat comme l'EBIT, l'EBITDA, la rentabilité des capitaux totaux (92,6 %) ou les charges de matériel (5 111,89), chacun avec le nombre de comptes attribués et la mention «automatique» ; en haut à droite, le bouton «Proposer à nouveau».",
      caption:
        "Attribution des comptes : chaque indicateur se voit attribuer automatiquement ses comptes, et les montants sont calculés en direct. Le client vérifie et ajuste si nécessaire.",
    },
    {
      type: "image",
      src: `${IMG}/screenshot-report-editor.webp`,
      width: 889,
      height: 995,
      maxWidth: 600,
      alt: "Éditeur de rapports dans smiit Analytics : pour le graphique «Top-Kunden nach Umsatz» (meilleurs clients par chiffre d'affaires), un diagramme à barres est sélectionné, avec l'indicateur chiffre d'affaires comme valeur et le contact comme catégorie ; en dessous, le catalogue d'indicateurs avec des indicateurs de facturation comme le chiffre d'affaires nouveaux clients, le montant des factures ouvertes ou le taux de rappels",
      caption:
        "Adapter soi-même plutôt que commander : choisir une visualisation et lui attribuer des indicateurs du catalogue, sans aucun développement. (Capture d'écran de l'interface en allemand.)",
    },
    {
      type: "paragraph",
      text: "Il existe en outre deux fonctions IA que nous avons délibérément sécurisées de manière différente :",
    },
    {
      type: "bullets",
      items: [
        "**Créer et modifier des rapports.** L'IA travaille exclusivement via le modèle sémantique défini et modifie des définitions de rapports, pas du code. Les modifications atterrissent d'abord dans un brouillon. Rien n'est enregistré tant que l'utilisateur n'a pas donné son accord.",
        "**Explorer librement les données.** Pour les questions qu'aucun rapport ne prévoit («Quels clients ont un délai de paiement de plus de 60 jours et un rappel ouvert, par canton ?»), l'IA peut générer des requêtes en lecture. Celles-ci passent par un rôle de base de données dédié en lecture seule, une liste d'autorisation des tables permises et une transaction en lecture seule, en plus de la Row-Level Security.",
      ],
    },
    {
      type: "image",
      src: `${IMG}/ai-lanes-en.webp`,
      width: 3600,
      height: 1650,
      maxWidth: 1040,
      alt: "Deux voies pour l'IA : pour la modification de rapports, l'IA ne change que la définition du rapport via le Semantic Layer ; le résultat atterrit dans un brouillon et ne devient un rapport qu'après confirmation. Pour l'exploration libre, l'IA génère des requêtes en lecture qui franchissent quatre barrières : rôle de base de données en lecture seule, liste d'autorisation, transaction en lecture seule et Row-Level Security ; le résultat est signalé comme données brutes non vérifiées.",
      caption:
        "Deux voies, deux niveaux de sécurité : ce qui finit dans les rapports passe toujours par le modèle vérifié. L'exploration libre est permise, mais cloisonnée.",
    },
    {
      type: "image",
      src: `${IMG}/ai-report-editing-en.webp`,
      width: 1950,
      height: 1050,
      maxWidth: 1040,
      alt: "Modifier des rapports avec l'IA en trois étapes : 1. Consigne dans le chat : «Montre-moi le cash-flow et la marge contributive sur la page d'aperçu, et aussi leur évolution dans le graphique.» 2. L'éditeur travaille sur le rapport. 3. L'IA explique les modifications, signale que la marge contributive est vide faute de taux de coûts internes et propose quatre suggestions pour la vue ; 8 lignes et 0 pseudonyme ont été transmis à l'IA.",
      caption:
        "Modifier des rapports avec l'IA : l'IA travaille dans l'éditeur et fait des propositions. Rien n'est appliqué avant un clic sur «Appliquer».",
    },
    {
      type: "image",
      src: `${IMG}/ai-report-result-en.webp`,
      width: 1950,
      height: 1050,
      maxWidth: 1040,
      alt: "Aperçu avant et après : la carte d'indicateur «Encaissements» (CHF 3 722,03) devient «Cash-flow net» (CHF 588,89), et le graphique «Produits, charges et résultat par mois» devient «Cash-flow net et marge contributive par mois». La marge contributive reste vide, car les taux de coûts internes manquent.",
      caption:
        "Le résultat sur l'aperçu. La marge contributive reste vide tant que les taux de coûts internes ne sont pas saisis : mieux vaut vide que faux.",
    },
    {
      type: "image",
      src: `${IMG}/ai-exploration-en.webp`,
      width: 1950,
      height: 1170,
      maxWidth: 1040,
      alt: "Explorer librement les données en trois étapes : 1. Question sur la manière dont le cash-flow net et la marge contributive sont calculés et sur les comptes ou écritures bexio utilisés. 2. L'analyste vérifie les données. 3. Réponse avec le détail du calcul : cash-flow net de CHF 588,89, issu de CHF 3 722,03 d'entrées et de CHF 3 133,14 de sorties sur le compte bancaire «Example Bank» ; la marge contributive est vide, et non de CHF 0, car aucun taux de coûts internes n'est enregistré. En plus, un tableau des entrées bancaires par mois, signalé comme données brutes non vérifiées.",
      caption:
        "Explorer librement les données : l'IA montre comment elle calcule et quelles données bexio elle utilise. Le résultat est signalé comme données brutes non vérifiées.",
    },
    {
      type: "paragraph",
      text: "Pourquoi cette séparation ? La recherche sur les requêtes de bases de données en langage naturel montre que la traduction text-to-SQL à l'échelle de l'entreprise n'est toujours pas résolue, malgré les grands modèles de langage. Des schémas complexes et des termes ambigus conduisent à des requêtes qui paraissent plausibles, mais ne calculent pas ce qui était voulu. Dans une comptabilité, le «chiffre d'affaires» n'est justement pas une colonne, mais une règle.",
      refs: [9],
    },
    {
      type: "paragraph",
      text: "Et chaque endroit où un modèle de langage génère des requêtes est une cible potentielle pour la prompt injection, le risque qui figure en tête de la liste OWASP pour les applications LLM. Ce qui finit dans un rapport et est partagé passe donc toujours par le modèle vérifié. L'exploration libre est permise, mais cloisonnée.",
      refs: [10],
    },
    {
      type: "paragraph",
      text: "L'utilisation de l'IA est budgétée par workspace et peut être désactivée.",
    },
    {
      type: "heading",
      text: "Développer avec des agents IA : un retour d'expérience honnête",
    },
    {
      type: "paragraph",
      text: "smiit Analytics a vu le jour en trois mois environ. La première ligne de code a été écrite mi-juin 2026 ; à la mi-septembre, la connexion des données, le modèle de données, l'environnement de reporting, les fonctions IA, la gestion des utilisateurs et l'interface d'exploitation étaient en place.",
    },
    {
      type: "grid",
      items: [
        {
          title: "~3 mois",
          description: "de la première ligne de code à la plateforme achevée",
        },
        {
          title: "4 langues",
          description: "allemand, anglais, français, italien",
        },
        {
          title: "22 décisions d'architecture",
          description: "documentées sous forme d'architecture decision records",
        },
        {
          title: "~1 800 tests",
          description: "automatisés, y compris des tests d'isolation ciblés",
        },
      ],
    },
    {
      type: "paragraph",
      text: "Sans agents de codage IA, cela n'aurait pas été possible dans ce délai. Mais la vitesse n'est qu'une partie de l'histoire.",
    },
    {
      type: "subheading",
      text: "Ce que disent les études",
    },
    {
      type: "paragraph",
      text: "La recherche ne dresse pas un tableau univoque. Dans une expérience contrôlée, des développeurs équipés de GitHub Copilot ont résolu une tâche de programmation bien délimitée 55,8 % plus vite. Une étude randomisée de METR menée auprès de développeurs open source expérimentés, dans de grandes bases de code ayant évolué au fil des années, a en revanche conclu que les outils d'IA allongeaient le temps de traitement de 19 %. Les participants eux-mêmes s'attendaient pourtant à une accélération et l'ont encore perçue après coup. Le rapport DORA 2025 résume la situation ainsi : l'IA agit comme un amplificateur. Les bonnes équipes s'améliorent, les problèmes existants s'aggravent.",
      refs: [11, 12, 13],
    },
    {
      type: "paragraph",
      text: "Notre expérience correspond à cette lecture, et elle explique pourquoi cela a fonctionné chez nous.",
    },
    {
      type: "subheading",
      text: "Ce qui a fait la différence chez nous",
    },
    {
      type: "bullets",
      items: [
        "**Les décisions d'architecture restent l'affaire de l'humain.** Chaque décision fondamentale, par exemple sur le cloisonnement des clients, le remplacement de dbt ou la sécurisation des fonctions IA, a été documentée sous forme d'architecture decision record : contexte, options, décision, conséquences. L'IA a élaboré des options et mis en évidence les conséquences. C'est nous qui avons décidé. Ces documents étaient aussi le contexte le plus important pour les agents, car une IA qui connaît les raisons d'une décision la respecte nettement plus fidèlement.",
        "**Les tests servent de garde-fous.** Pour le cloisonnement des clients et la logique des indicateurs en particulier, nous n'avons pas seulement décrit les règles, nous les avons inscrites dans des tests. Une modification qui enfreint une règle se remarque immédiatement, qu'elle vienne d'un humain ou d'une IA.",
        "**Des cycles de revue systématiques.** À intervalles réguliers, nous avons passé en revue l'ensemble du code sous l'angle de la sécurité, des performances et de l'exactitude métier. Chaque constat recevait un identifiant, était corrigé et verrouillé par un test. Une grande partie des chiffres «plausibles mais faux» décrits plus haut a été découverte lors de ces cycles.",
        "**Le savoir métier ne se délègue pas.** Aucune IA ne sait d'elle-même que bexio comptabilise à nouveau les soldes d'ouverture chaque année, ni comment les fiduciaires veulent voir un bilan structuré. L'expérience de quatre années de projets bexio a été le véritable fondement qui a permis de tirer réellement parti de cette vitesse.",
      ],
      itemRefs: {
        "0": [14],
      },
    },
    {
      type: "subheading",
      text: "Là où nous avons dû être vigilants",
    },
    {
      type: "paragraph",
      text: "Une grande vitesse fait aussi vite naître de la dette technique. Cunningham, qui a forgé le terme, expliquait dès 1992 qu'un peu de dette accélère le développement, à condition d'être remboursée rapidement. Avec des agents IA, c'est encore plus vrai. Le code est produit plus vite qu'on ne peut le lire. Des solutions paraissent complètes au premier coup d'œil, même s'il manque un cas limite. Et la documentation devient obsolète si on ne la tient pas activement à jour. Très tôt, nous avons prévu le nettoyage comme une partie fixe de chaque phase, par exemple en regroupant des migrations de base de données ou en consolidant le modèle sémantique de 29 à 9 vues centrales.",
      refs: [15],
    },
    {
      type: "paragraph",
      text: "Notre bilan sur ce point : les agents IA ne nous ont pas dispensés de réfléchir, mais ils nous ont épargné une grande partie de l'écriture. Quand on sait clairement ce qu'on veut construire et qu'on assure la qualité avec rigueur, on peut réaliser en quelques semaines ce qui demandait autrefois des mois.",
    },
    {
      type: "heading",
      text: "Ce que nous avons appris",
    },
    {
      type: "numbered",
      items: [
        {
          title: "Le modèle d'affaires fait partie de l'architecture",
          description:
            "Notre premier produit n'a pas échoué à cause de la technique, mais parce que son modèle d'exploitation ne permettait pas de modèle de prix équitable.",
        },
        {
          title: "La personnalisation doit passer à l'échelle",
          description:
            "Un produit standard dans lequel chaque adaptation implique du développement, c'est du travail sur projet sous une autre étiquette.",
        },
        {
          title: "Le cloisonnement des clients a sa place dans la base de données",
          description: "Le code de l'application est la première ligne de défense, mais pas la dernière.",
        },
        {
          title: "Mieux vaut refuser que mal calculer",
          description: "En analyse financière, un message d'erreur vaut mieux qu'un chiffre plausible, mais faux.",
        },
        {
          title: "Les standards sont des recommandations, pas des obligations",
          description: "dbt est un excellent outil ; il ne correspondait simplement pas à notre exigence centrale.",
        },
        {
          title: "L'IA a besoin de garde-fous, dans le produit comme dans le développement",
          description: "Dans les deux cas : des limites claires, des décisions traçables, des tests.",
        },
        {
          title: "Le savoir métier est le véritable avantage concurrentiel",
          description: "Aujourd'hui, le code s'écrit vite. Savoir quel code est le bon, cela ne s'accélère pas.",
        },
      ],
    },
    {
      type: "heading",
      text: "Conclusion et perspectives",
    },
    {
      type: "paragraph",
      text: "smiit Analytics est le fruit d'un détour qui en valait la peine. La version Power BI nous a montré ce dont les clients bexio ont réellement besoin – et, en même temps, comment il ne faut pas le leur vendre. La nouvelle plateforme tient compte des deux : elle couvre les besoins typiques dans le standard et permet des analyses individuelles sans travail de développement.",
    },
    {
      type: "paragraph",
      text: "smiit Analytics sera bientôt disponible sur le bexio Marketplace, sous forme d'abonnement par entreprise bexio connectée et par utilisateur. Nous nous réjouissons de continuer à développer la plateforme avec nos premiers clients. Et, pour être honnêtes, nous sommes un peu fiers de ce qui a vu le jour ces derniers mois.",
    },
  ],
  faq: [
    {
      question: "À qui s'adresse smiit Analytics ?",
      answer:
        "Aux PME suisses qui utilisent bexio et souhaitent analyser leurs données financières, commerciales, de projets et du personnel, ainsi qu'aux fiduciaires qui veulent accompagner leurs mandants avec des analyses pertinentes.",
    },
    {
      question: "Qu'est-ce qui distingue la nouvelle version de l'ancienne solution Power BI ?",
      answer:
        "L'ancienne solution était installée chez le client et payée une seule fois ; les adaptations étaient facturées en régie. La nouvelle version est une application SaaS exploitée de manière centralisée, sur abonnement. Les clients créent eux-mêmes leurs analyses individuelles, s'ils le souhaitent avec l'aide de l'IA.",
    },
    {
      question: "Quelles données bexio sont analysées ?",
      answer:
        "Environ 35 types d'objets, dont la comptabilité et le plan comptable, les factures, les offres et les commandes, les achats et les dépenses, la banque, les projets, la saisie des temps ainsi que les données du personnel, pour autant que les autorisations correspondantes soient accordées.",
    },
    {
      question: "Les données sont-elles à jour ?",
      answer:
        "Chaque source de données est actualisée automatiquement aux heures de votre choix. Une actualisation manuelle est également possible.",
    },
    {
      question: "Comment les données sont-elles protégées ?",
      answer:
        "Les données de chaque client sont séparées au niveau de la base de données par la Row-Level Security, les identifiants d'accès à bexio sont enregistrés sous forme chiffrée, et même les administrateurs n'obtiennent l'accès qu'avec l'autorisation expresse et limitée dans le temps du client.",
    },
    {
      question: "L'utilisation de l'IA est-elle obligatoire ?",
      answer:
        "Non. Les fonctions IA sont budgétées par workspace et peuvent être désactivées. Tous les rapports standard fonctionnent sans IA.",
    },
    {
      question: "Faut-il Power BI ou d'autres licences ?",
      answer:
        "Non. smiit Analytics fonctionne entièrement dans le navigateur ; aucun logiciel ni aucune licence supplémentaire n'est nécessaire.",
    },
  ],
  sources: [
    {
      title: "bexio AG (2026): 100’000 Schweizer KMU setzen für ihre Administration auf bexio. Communiqué de presse du 18.02.2026",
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
      title: "Kimball & Ross (2013): The Data Warehouse Toolkit – The Definitive Guide to Dimensional Modeling, 3e édition (Wiley)",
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
      title: "PostgreSQL 16 Documentation, chapitre 5.8: Row Security Policies",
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
