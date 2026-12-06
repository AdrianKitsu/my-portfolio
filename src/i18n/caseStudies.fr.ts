import type { CaseStudyContent, CaseStudyId } from "./caseStudyTypes";

const caseStudiesFr: Record<CaseStudyId, CaseStudyContent> = {
  xtalks: {
    label: "Xtalks",
    client: "Xtalks",
    title: "Rétablir une intégration critique d'inscription Zoom",
    focus: [
      "Développement back-end",
      "Intégration d'API tierces",
      "Migration OAuth",
      "Dépannage en production",
    ],
    technologies: [
      "PHP",
      "WordPress",
      "WooCommerce",
      "Zoom API",
      "OAuth 2.0",
      "JavaScript",
    ],
    sections: [
      {
        heading: "Le défi",
        blocks: [
          {
            type: "paragraph",
            text: "Xtalks utilisait une intégration WordPress sur mesure pour inscrire automatiquement les clients aux rencontres Zoom Peer Circle après un achat WooCommerce réussi.",
          },
          {
            type: "paragraph",
            text: "Lorsque l'intégration a cessé de fonctionner, les clients recevaient toujours leur confirmation d'achat, mais n'étaient plus inscrits aux rencontres Zoom associées. Ce parcours client essentiel était perturbé et exigeait une intervention manuelle pour donner accès aux rencontres.",
          },
          {
            type: "paragraph",
            text: "En analysant le problème, j'ai découvert que l'intégration dépendait du système d'authentification JWT de Zoom, abandonné en septembre 2023.",
          },
        ],
      },
      {
        heading: "Mon approche",
        blocks: [
          {
            type: "paragraph",
            text: "J'ai pris en charge l'analyse, la mise à jour et la validation de l'intégration existante. Le travail comprenait :",
          },
          {
            type: "list",
            items: [
              {
                lead: "Migration de l'authentification",
                text: "Refonte de l'authentification à l'API Zoom de l'extension sur mesure pour utiliser OAuth, en remplacement du mécanisme JWT obsolète.",
              },
              {
                lead: "Dépannage de l'API",
                text: "Analyse des demandes de jetons d'accès échouées, des identifiants manquants et des réponses inattendues de l'API.",
              },
              {
                lead: "Débogage back-end",
                text: "Suivi des données de commande WooCommerce à travers le flux d'inscription, afin de cerner les problèmes liés aux identifiants de rencontre, aux informations client et aux données envoyées à l'API.",
              },
              {
                lead: "Rétablissement du flux",
                text: "Correction de la logique de création des utilisateurs Zoom, de leur affectation aux bons groupes et de leur inscription aux rencontres.",
              },
              {
                lead: "Tests de bout en bout",
                text: "Validation de l'intégration au moyen d'achats tests, d'activations de nouveaux utilisateurs, d'affectations de groupes Zoom, d'inscriptions aux rencontres et de courriels de confirmation, en local et en préproduction.",
              },
            ],
          },
        ],
      },
      {
        heading: "Le résultat",
        blocks: [
          {
            type: "paragraph",
            text: "L'intégration a été reconstruite autour de l'authentification OAuth, et l'ensemble du flux d'inscription a été validé en préproduction.",
          },
          {
            type: "paragraph",
            text: "Les tests ont confirmé que les nouveaux clients pouvaient effectuer un achat, activer leur compte Zoom, être affectés aux bons groupes et recevoir la confirmation de leur inscription.",
          },
          {
            type: "paragraph",
            text: "Après la validation en préproduction, les modifications ont été fusionnées et déployées en production pour une vérification finale par le client.",
          },
        ],
      },
      {
        heading: "Leçons techniques",
        blocks: [
          {
            type: "paragraph",
            text: "Ce projet exigeait de diagnostiquer des défaillances à travers plusieurs systèmes interconnectés, plutôt que de simplement remplacer une méthode d'authentification.",
          },
          {
            type: "paragraph",
            text: "Il a renforcé l'importance de maintenir la compatibilité avec les API tierces, de suivre les données d'un système à l'autre et de valider les parcours utilisateurs complets avant tout déploiement en production.",
          },
        ],
      },
    ],
  },
  stackadapt: {
    label: "StackAdapt",
    client: "StackAdapt",
    title: "Optimiser la performance front-end et l'exécution JavaScript",
    focus: [
      "Performance web",
      "Optimisation JavaScript",
      "Intégrations tierces",
      "Dépannage en production",
    ],
    technologies: [
      "TypeScript",
      "JavaScript",
      "PHP",
      "WordPress VIP",
      "Gutenberg",
      "HubSpot",
      "Google reCAPTCHA",
      "Lighthouse",
    ],
    sections: [
      {
        heading: "Le défi",
        blocks: [
          {
            type: "paragraph",
            text: "StackAdapt souhaitait améliorer la performance de son site marketing sur ordinateur et sur mobile, en particulier en réduisant le Total Blocking Time (TBT) et l'exécution JavaScript superflue.",
          },
          {
            type: "paragraph",
            text: "Les premières analyses ont révélé que des scripts tiers, notamment les intégrations de formulaires HubSpot et Google reCAPTCHA, alourdissaient le traitement par le navigateur lors du chargement.",
          },
          {
            type: "paragraph",
            text: "Ces ressources étaient chargées sur des pages qui n'en avaient pas forcément besoin, ce qui pouvait nuire au temps de chargement et à la réactivité.",
          },
          {
            type: "paragraph",
            text: "Le défi consistait à réduire l'exécution JavaScript inutile sans perturber les formulaires de génération de prospects, l'analytique ni les fonctionnalités existantes du site.",
          },
        ],
      },
      {
        heading: "Mon approche",
        blocks: [
          {
            type: "paragraph",
            text: "J'ai dirigé l'analyse technique et mis en œuvre des optimisations ciblées pour alléger la charge du navigateur.",
          },
          { type: "subheading", text: "1. Audit de l'exécution JavaScript" },
          {
            type: "paragraph",
            text: "À l'aide de Lighthouse, de PageSpeed Insights et d'une analyse du code, j'ai examiné le temps d'exécution JavaScript, l'activité du thread principal, les dépendances tierces et les ressources des blocs Gutenberg sur mesure.",
          },
          {
            type: "paragraph",
            text: "J'ai ciblé les ressources HubSpot et reCAPTCHA chargées globalement comme pistes d'amélioration, tout en confirmant que plusieurs scripts de blocs Gutenberg étaient déjà chargés de façon conditionnelle.",
          },
          {
            type: "subheading",
            text: "2. Mise en place du chargement conditionnel des scripts",
          },
          {
            type: "paragraph",
            text: "J'ai modifié le front-end pour n'initialiser reCAPTCHA qu'en présence des composants de formulaire concernés.",
          },
          {
            type: "paragraph",
            text: "J'ai aussi mis en place le chargement conditionnel des scripts HubSpot, évitant une initialisation inutile sur les pages sans formulaire.",
          },
          {
            type: "paragraph",
            text: "Ces changements visaient la surcharge d'exécution JavaScript tout en préservant le fonctionnement des intégrations existantes.",
          },
          {
            type: "subheading",
            text: "3. Résolution des problèmes de compatibilité entre environnements",
          },
          {
            type: "paragraph",
            text: "Pendant les tests, des différences entre le développement, la préproduction et la production ont mis au jour plusieurs problèmes d'intégration.",
          },
          {
            type: "paragraph",
            text: "J'ai analysé des incohérences liées aux modèles de page WordPress, à la détection des blocs Gutenberg et au comportement de la mise en cache de WordPress VIP.",
          },
          {
            type: "paragraph",
            text: "La solution finale tenait compte des formulaires affichés à la fois dans le contenu des pages et dans des modèles réutilisables, afin que les scripts se chargent au besoin sans revenir à un chargement systématique sur tout le site.",
          },
          { type: "subheading", text: "4. Tests et déploiement" },
          {
            type: "paragraph",
            text: "J'ai mené plusieurs séries de tests Lighthouse, d'analyses de régression, d'assurance qualité et de validation en préproduction avant le déploiement en production.",
          },
          {
            type: "paragraph",
            text: "Il fallait concilier les gains de performance et la fiabilité de formulaires essentiels pour l'entreprise.",
          },
        ],
      },
      {
        heading: "Résultats mesurés",
        blocks: [
          {
            type: "stats",
            items: [
              {
                value: "35 %",
                label: "De travail en moins sur le thread principal",
              },
              { value: "4,0 s → 2,6 s", label: "Travail du thread principal" },
              {
                value: "50–80 ms",
                label: "TBT sur la plupart des pages testées",
              },
            ],
          },
          {
            type: "paragraph",
            text: "Pour une page représentative testée en préproduction :",
          },
          {
            type: "table",
            head: ["Indicateur", "Avant", "Après"],
            rows: [
              { cells: ["Travail du thread principal", "4,0 s", "2,6 s"] },
              {
                cells: [
                  "Réduction du travail du thread principal",
                  "—",
                  "35 %",
                ],
                highlight: true,
              },
              { cells: ["Évaluation du TBT", "Jaune", "Vert"] },
              {
                cells: [
                  "Diagnostic d'exécution JavaScript",
                  "2,2 s signalées",
                  "Plus signalé",
                ],
              },
              { cells: ["Score de performance Lighthouse", "66", "81"] },
            ],
          },
          {
            type: "paragraph",
            text: "Des tests d'assurance qualité supplémentaires en préproduction ont relevé des valeurs de TBT d'environ 50 à 80 ms sur la plupart des pages testées.",
          },
          {
            type: "paragraph",
            text: "Le score Lighthouse global n'a pas augmenté de façon constante, ce qui souligne l'influence d'autres facteurs, notamment le Largest Contentful Paint (LCP), les médias d'en-tête et le rendu visuel.",
          },
          {
            type: "paragraph",
            text: "Les modifications ont ensuite été déployées en production, et d'autres analyses de performance restent possibles.",
          },
        ],
      },
      {
        heading: "Leçons techniques",
        blocks: [
          {
            type: "paragraph",
            text: "Ce projet a démontré qu'une optimisation efficace de la performance web ne se limite pas à réduire la taille des fichiers ou à retirer des scripts.",
          },
          {
            type: "paragraph",
            text: "Le travail exigeait de comprendre les dépendances tierces, de distinguer les ressources nécessaires du travail évitable pour le navigateur, de tenir compte du rendu et de la mise en cache de WordPress, et de tester les changements dans différents environnements.",
          },
          {
            type: "paragraph",
            text: "Surtout, il a renforcé la nécessité d'évaluer les gains de performance en parallèle avec la fiabilité de l'application, en particulier lorsqu'on optimise des intégrations responsables de la génération de prospects.",
          },
        ],
      },
    ],
  },
  "rbc-forms": {
    label: "RBC · Formulaires",
    client: "RBC Assurances",
    title: "Remplacer quatre formulaires d'inscription par un seul bloc Gutenberg bilingue",
    focus: [
      "Développement de blocs Gutenberg",
      "Sécurité des formulaires",
      "UX bilingue",
      "Migration de code hérité",
    ],
    technologies: [
      "PHP",
      "WordPress",
      "Gutenberg",
      "JavaScript",
      "WordPress AJAX",
      "ACF",
      "SCSS",
    ],
    sections: [
      {
        heading: "Le défi",
        blocks: [
          {
            type: "paragraph",
            text: "Le Centre de ressources de vente de RBC Assurances utilisait quatre Ninja Forms distincts pour les formulaires d'inscription des conseillers BIC et i360 : un par programme et par langue.",
          },
          {
            type: "paragraph",
            text: "Ces formulaires étaient identiques sur le plan structurel, mais maintenus séparément, avec une logique conditionnelle selon le rôle, un gestionnaire de soumission sur mesure et deux scripts du thème superposés à l'extension pour obtenir le comportement voulu.",
          },
          {
            type: "paragraph",
            text: "L'objectif était d'éliminer la dépendance à Ninja Forms tout en conservant exactement le comportement existant : les mêmes champs, la même logique selon le rôle, les mêmes textes français et les mêmes données envoyées au point de terminaison d'inscription externe, sans rien stocker dans WordPress.",
          },
        ],
      },
      {
        heading: "Mon approche",
        blocks: [
          { type: "subheading", text: "1. Un bloc, quatre variantes" },
          {
            type: "paragraph",
            text: "J'ai regroupé les quatre formulaires en un seul bloc dynamique dans l'extension de blocs partagée, avec un attribut de variante pour le programme (BIC ou i360) et la langue (anglais ou français). Les variantes partagent un même schéma de champs et ne diffèrent que par leurs textes et le PDF lié dans les instructions destinées au personnel.",
          },
          {
            type: "paragraph",
            text: "J'ai suivi la structure existante : le bloc choisit la configuration de la variante, puis un gabarit du thème affiche le formulaire. Un nonce WordPress est ajouté lors du rendu côté serveur et vérifié à la soumission.",
          },
          {
            type: "paragraph",
            text: "J'ai aussi enregistré quatre compositions de blocs dans une catégorie « RBC Insurance », pour que les éditeurs puissent insérer directement « BIC Registration Form (FR) » au lieu d'ajouter un bloc générique et de le configurer.",
          },
          { type: "subheading", text: "2. Un front-end sans dépendances" },
          {
            type: "paragraph",
            text: "J'ai remplacé deux anciens scripts jQuery et Ninja Forms par un seul fichier JavaScript natif, entièrement piloté par des attributs data sur le formulaire, sans aucune configuration codée en dur.",
          },
          {
            type: "list",
            items: [
              {
                lead: "Affichage selon le rôle",
                text: "Le choix « Conseiller en assurance » affiche le formulaire complet, tandis que les deux rôles du personnel ne voient que des instructions pour télécharger un PDF et l'envoyer par courriel. Les champs masqués sont désactivés : ils ne sont ni soumis ni pris en compte dans la validation.",
              },
              {
                lead: "Amélioration progressive",
                text: "Les champs par défaut destinés aux conseillers sont rendus visibles côté serveur, de sorte que le bon formulaire s'affiche avant même le chargement du JavaScript.",
              },
              {
                lead: "Validation des champs",
                text: "Les champs obligatoires sont vérifiés à la perte de focus et à la soumission, avec le style d'erreur existant du thème, des messages localisés et le focus placé sur le premier champ invalide.",
              },
              {
                lead: "Rétroaction à la soumission",
                text: "Le bouton de soumission est désactivé pendant la requête, puis un message de réussite ou d'erreur localisé s'affiche.",
              },
            ],
          },
          {
            type: "subheading",
            text: "3. Renforcer le gestionnaire de soumission",
          },
          {
            type: "paragraph",
            text: "J'ai conservé le même point de terminaison et le même format de données, puis ajouté des vérifications au gestionnaire AJAX :",
          },
          {
            type: "list",
            items: [
              {
                lead: "Protection CSRF",
                text: "Un nonce WordPress est généré au rendu et vérifié avant toute autre opération.",
              },
              {
                lead: "Liste blanche et assainissement",
                text: "Seuls dix champs nommés sont traités, et chacun est déséchappé puis assaini selon son type, une amélioration par rapport au gestionnaire d'origine.",
              },
              {
                lead: "Validation côté serveur",
                text: "Les champs obligatoires sont revérifiés sur le serveur, ce qui empêche de contourner la validation en désactivant JavaScript ou en forgeant une requête.",
              },
              {
                lead: "Pot de miel",
                text: "Les soumissions qui remplissent un champ caché servant de piège à robots sont écartées.",
              },
              {
                lead: "Erreurs génériques",
                text: "Les échecs du point de terminaison sont consignés uniquement côté serveur : aucun détail interne n'atteint le navigateur.",
              },
            ],
          },
        ],
      },
      {
        heading: "Le résultat",
        blocks: [
          {
            type: "stats",
            items: [
              { value: "4 → 1", label: "Formulaires regroupés en un seul bloc" },
              { value: "0", label: "Soumission stockée dans WordPress" },
              { value: "0", label: "Dépendance à jQuery ou à une extension de formulaires" },
            ],
          },
          {
            type: "paragraph",
            text: "Les quatre formulaires d'inscription forment désormais un seul bloc facile à maintenir, offert en quatre compositions prêtes à l'emploi, et les conseillers comme le personnel retrouvent le comportement qu'ils connaissaient déjà.",
          },
          {
            type: "paragraph",
            text: "J'ai validé le parcours complet en local à l'aide d'un point de terminaison de test (validation, soumission, message de réussite et réinitialisation) et confirmé que les données correspondaient au format de l'ancien formulaire.",
          },
          {
            type: "paragraph",
            text: "J'ai également documenté les anciens scripts et gestionnaires à retirer, afin qu'il ne reste qu'un seul point de terminaison et un seul mécanisme de jeton, ainsi que les suivis à prévoir pour l'équipe.",
          },
        ],
      },
      {
        heading: "Leçons techniques",
        blocks: [
          {
            type: "paragraph",
            text: "Quatre formulaires en apparence distincts n'étaient en fait qu'un seul formulaire avec des textes différents. Les modéliser comme un schéma unique avec des variantes a éliminé l'essentiel du fardeau de maintenance.",
          },
          {
            type: "paragraph",
            text: "Les formulaires existants m'ont servi de liste de contrôle : reproduire les données envoyées, la sélection par défaut, le comportement selon le rôle et les textes français. J'ai ainsi pu simplifier le code sans demander aux utilisateurs de s'habituer à un autre formulaire.",
          },
          {
            type: "paragraph",
            text: "Ce projet m'a aussi rappelé l'importance de documenter les contraintes d'environnement. Le point de terminaison d'inscription n'est accessible qu'à partir de certains environnements; j'ai donc expliqué pourquoi les soumissions locales expirent et comment tester le scénario de réussite sans lui.",
          },
        ],
      },
    ],
  },
  "rbc-outage-banner": {
    label: "RBC · Bannière de panne",
    client: "RBC Assurances",
    title: "Créer une bannière de panne en temps réel avec résolution automatique planifiée",
    focus: [
      "Développement de blocs Gutenberg",
      "Conception d'API REST",
      "Tâches planifiées",
      "Contenu bilingue",
    ],
    technologies: [
      "PHP",
      "WordPress VIP",
      "Gutenberg",
      "React",
      "JavaScript",
      "WP REST API",
      "WP-Cron",
    ],
    sections: [
      {
        heading: "Le défi",
        blocks: [
          {
            type: "paragraph",
            text: "RBC Assurances utilise une extension de page d'état sur mesure dans laquelle le personnel publie des rapports lorsqu'une application destinée aux conseillers subit une panne, une baisse de performance ou une maintenance planifiée.",
          },
          {
            type: "paragraph",
            text: "Ces rapports n'apparaissaient que sur la page d'état. L'équipe avait besoin d'afficher un incident actif sur toute page qui dépend de l'application touchée, puis de le faire disparaître une fois l'incident résolu, sans que les éditeurs aient à modifier ces pages.",
          },
          {
            type: "paragraph",
            text: "Les rapports devaient aussi être résolus manuellement. Si personne ne cliquait sur « Marquer comme résolu » à la fin d'une fenêtre de maintenance, le rapport restait actif.",
          },
        ],
      },
      {
        heading: "Mon approche",
        blocks: [
          {
            type: "subheading",
            text: "1. Des réglages de bannière dans l'éditeur de rapports",
          },
          {
            type: "paragraph",
            text: "J'ai ajouté un panneau Réglages à l'éditeur de rapports, conçu en React, avec un titre de bannière, une description, un texte de lien, une URL de redirection facultative et une heure de résolution automatique facultative.",
          },
          {
            type: "paragraph",
            text: "Les trois champs de texte sont stockés dans les données traduisibles existantes du rapport : ils bénéficient donc du même indicateur « pas encore traduit » que les autres champs bilingues, sans aucune modification des fonctions de sérialisation. L'URL et l'heure planifiée sont des réglages structurels; comme les autres champs de ce type, elles se modifient sur le site anglais et sont synchronisées à sens unique vers le français.",
          },
          {
            type: "paragraph",
            text: "L'heure de résolution automatique est toujours interprétée à l'heure de l'Est, quel que soit le fuseau horaire du navigateur : un administrateur à Vancouver qui saisit 15 h désigne 15 h, heure de l'Est. Il a fallu deux nouvelles fonctions de conversion, car les fonctions de date existantes utilisaient le décalage du navigateur.",
          },
          { type: "subheading", text: "2. Le bloc de bannière" },
          {
            type: "paragraph",
            text: "Les éditeurs choisissent une application dans une liste déroulante. Le bloc est rendu côté serveur : il trouve le rapport actif de cette application, récupère le texte de la bannière et choisit une couleur selon le type de rapport. Un titre ou un lien vide est remplacé par une valeur par défaut appropriée.",
          },
          {
            type: "table",
            head: ["Type de rapport", "Variante de bannière"],
            rows: [
              { cells: ["Panne majeure ou partielle", "Rouge"] },
              { cells: ["Performance", "Jaune"] },
              { cells: ["Maintenance planifiée", "Bleu"] },
            ],
          },
          {
            type: "paragraph",
            text: "Le bloc et le point de terminaison REST utilisent la même fonction pour repérer les rapports actifs, ce qui centralise cette règle. J'ai aussi repris le balisage et le comportement de repli du bloc Banner Notice pour intégrer la bannière au reste du site.",
          },
          {
            type: "subheading",
            text: "3. Des mises à jour en direct, sans rechargement",
          },
          {
            type: "paragraph",
            text: "Le bloc produit toujours son balisage, masqué en l'absence de rapport actif, afin que le front-end puisse l'afficher plus tard. Un petit script interroge un nouveau point de terminaison REST public toutes les 10 secondes : il masque la bannière lorsque le rapport est résolu et met son contenu à jour lorsqu'un nouveau rapport devient actif. La première interrogation a lieu dès le chargement, au cas où la page proviendrait du cache.",
          },
          {
            type: "paragraph",
            text: "L'interrogation périodique permet des mises à jour fréquentes sans ajouter de service de notification. Le point de terminaison envoie des en-têtes anti-cache pour que le script puisse vérifier l'état actuel du rapport indépendamment de la page en cache.",
          },
          { type: "subheading", text: "4. Planifier la résolution de chaque rapport" },
          {
            type: "paragraph",
            text: "Ma première version reposait sur un balayage cron récurrent aux cinq minutes, ce qui pouvait laisser un rapport actif plusieurs minutes après l'heure prévue. Je l'ai remplacé par un événement unique planifié pour chaque rapport, à l'heure exacte :",
          },
          {
            type: "list",
            items: [
              {
                lead: "Replanification à l'enregistrement",
                text: "Chaque fois que l'heure de résolution change, l'événement en attente est supprimé et un nouvel événement est planifié. Vider le champ ramène le rapport à une résolution manuelle.",
              },
              {
                lead: "Vérifications avant résolution",
                text: "L'événement revérifie que le rapport est toujours actif et échu, puis le résout avec le même appel que l'action manuelle, ce qui déclenche automatiquement la synchronisation existante vers le français.",
              },
              {
                lead: "Nettoyage",
                text: "Résoudre un rapport manuellement avant l'heure prévue supprime l'événement en attente.",
              },
              {
                lead: "Rattrapage unique",
                text: "Une migration versionnée planifie les événements des rapports qui avaient déjà une heure définie avant le déploiement de la fonctionnalité.",
              },
            ],
          },
        ],
      },
      {
        heading: "Le résultat",
        blocks: [
          {
            type: "stats",
            items: [
              { value: "10 s", label: "Actualisation de l'état de la bannière" },
              { value: "~1 min", label: "Précision de la résolution automatique sur WP VIP" },
              { value: "0", label: "Modification de page requise pendant un incident" },
            ],
          },
          {
            type: "paragraph",
            text: "Le personnel peut désormais publier un rapport une seule fois et le voir apparaître sur chaque page qui intègre la bannière de cette application, avec des mises à jour et une disparition automatiques.",
          },
          {
            type: "paragraph",
            text: "Une maintenance planifiée peut se résoudre d'elle-même à environ une minute près, puisque WP-Cron sur WP VIP s'exécute environ une fois par minute, peu importe l'achalandage.",
          },
          {
            type: "paragraph",
            text: "La fonctionnalité respecte les règles existantes de l'extension : la résolution ne se fait qu'à partir du site anglais, les textes bilingues suivent le flux de traduction établi, et les planifications sont réenregistrées à l'initialisation, car l'extension est chargée comme extension MU, où les crochets d'activation ne se déclenchent jamais.",
          },
        ],
      },
      {
        heading: "Leçons techniques",
        blocks: [
          {
            type: "paragraph",
            text: "Préférer l'interrogation périodique à la notification en temps réel était un compromis délibéré. Ce n'est pas instantané, mais cela offre un comportement quasi immédiat sans nouvelle infrastructure, tout en contournant une lacune de mise en cache.",
          },
          {
            type: "paragraph",
            text: "Passer d'un balayage cron à des événements par rapport a montré l'intérêt de remettre en question une première version fonctionnelle : le balayage marchait, mais son délai faisait partie intégrante de sa conception.",
          },
          {
            type: "paragraph",
            text: "Réutiliser les modèles existants (stockage des traductions, synchronisation à sens unique, balisage de la bannière et appel de résolution) a gardé la fonctionnalité cohérente avec le reste de l'extension et réduit les risques de bogues.",
          },
        ],
      },
    ],
  },
  "rbc-popularity": {
    label: "RBC · Tri par popularité",
    client: "RBC Assurances",
    title: "Trier les ressources Bynder par popularité quand l'API ne le permet pas",
    focus: [
      "Développement back-end",
      "Intégration d'API tierces",
      "Stratégie de mise en cache",
    ],
    technologies: [
      "PHP",
      "WordPress",
      "Bynder API",
      "Gutenberg",
      "AJAX",
      "WP-Cron",
    ],
    sections: [
      {
        heading: "Le défi",
        blocks: [
          {
            type: "paragraph",
            text: "Le bloc Asset Dropdown du Centre de ressources de vente affiche des formulaires, des documents et des vidéos provenant de Bynder, la plateforme de gestion des ressources numériques de RBC Assurances, filtrés par type de contenu.",
          },
          {
            type: "paragraph",
            text: "Le client voulait que les ressources les plus utilisées apparaissent en premier, selon un score de popularité personnalisé maintenu dans Bynder. Or, l'API de Bynder ne permet pas de trier selon des métapropriétés personnalisées : le bloc ne pouvait donc renvoyer que l'ordre par défaut de Bynder.",
          },
        ],
      },
      {
        heading: "Mon approche",
        blocks: [
          {
            type: "paragraph",
            text: "J'ai déplacé le tri en PHP, en trois étapes, dans la fonction de données du bloc :",
          },
          {
            type: "list",
            items: [
              {
                lead: "Récupérer un bassin",
                text: "Lorsqu'une option est sélectionnée, le gestionnaire AJAX demande jusqu'à 100 ressources correspondantes à Bynder, filtrées par type de contenu et par tout filtre parent ou de langue.",
              },
              {
                lead: "Trier en PHP",
                text: "Le bassin est trié par popularité, de la plus élevée à la plus faible. Bynder renvoie les scores sous forme de chaînes; ils sont donc convertis en entiers avant la comparaison.",
              },
              {
                lead: "Réduire au nombre affiché",
                text: "Seuls les premiers résultats (sept par défaut) sont renvoyés et affichés.",
              },
            ],
          },
          {
            type: "paragraph",
            text: "La plupart des options correspondent à bien moins de 100 ressources : l'ensemble complet se trouve donc dans le bassin et le tri est exact. Le bassin ne devient une limite que si une option dépasse 100 correspondances.",
          },
          {
            type: "paragraph",
            text: "Comme la popularité est le seul mode de tri, j'ai gardé la modification entièrement côté serveur. Le code de l'éditeur, du rendu et du front-end du bloc est resté inchangé, et aucun nouvel attribut n'a été nécessaire.",
          },
          { type: "subheading", text: "Garder les données à jour" },
          {
            type: "paragraph",
            text: "Les réponses de Bynder passaient déjà par une couche de cache : la récupération des 100 ressources n'atteint Bynder qu'en cas d'absence dans le cache, et le tri lui-même est une opération peu coûteuse en mémoire.",
          },
          {
            type: "paragraph",
            text: "Un script externe met à jour les scores de popularité chaque mois sans avertir WordPress. J'ai ajouté un vidage du cache au début du mois pour que les requêtes suivantes puissent récupérer les nouveaux scores, trier les ressources et mettre les résultats en cache.",
          },
        ],
      },
      {
        heading: "Le résultat",
        blocks: [
          {
            type: "stats",
            items: [
              { value: "100", label: "Ressources candidates par option" },
              { value: "Top 7", label: "Ressources les plus populaires affichées par défaut" },
              { value: "Mensuel", label: "Actualisation du cache, alignée sur les scores" },
            ],
          },
          {
            type: "paragraph",
            text: "Chaque Asset Dropdown affiche désormais en premier les ressources les plus populaires parmi celles récupérées, sans réglage supplémentaire pour les éditeurs. Le cache existant limite la fréquence des requêtes plus volumineuses vers Bynder.",
          },
          {
            type: "paragraph",
            text: "J'ai documenté deux limites : un vidage mensuel retardé peut laisser d'anciens scores en cache, et les options de plus de 100 ressources ne sont classées qu'à partir des ressources récupérées.",
          },
        ],
      },
      {
        heading: "Leçons techniques",
        blocks: [
          {
            type: "paragraph",
            text: "Le tri en PHP a contourné la limite de l'API, mais a rendu importante la limite du nombre de ressources récupérées. Je l'ai documentée pour que l'équipe sache quand augmenter ce nombre ou ajouter une pagination.",
          },
          {
            type: "paragraph",
            text: "Aligner l'invalidation du cache sur la façon dont les données changent réellement (chaque mois, et en dehors de WordPress) a gardé la solution simple et évité de construire un mécanisme de synchronisation que le système en amont ne pouvait pas prendre en charge.",
          },
        ],
      },
    ],
  },
  "rbc-linked-assets": {
    label: "RBC · Ressources liées",
    client: "RBC Assurances",
    title: "Relier les versions anglaise et française des ressources dans les résultats de recherche",
    focus: [
      "Développement front-end",
      "UX bilingue",
      "Intégration d'API tierces",
      "Performance",
    ],
    technologies: [
      "JavaScript",
      "WordPress",
      "Bynder API",
      "Gutenberg",
      "REST API",
    ],
    sections: [
      {
        heading: "Le défi",
        blocks: [
          {
            type: "paragraph",
            text: "De nombreuses ressources du Centre de ressources de vente existent en anglais et en français sous forme de ressources Bynder distinctes. Les résultats de recherche affichaient chaque version séparément, sans moyen de passer de l'une à l'autre.",
          },
          {
            type: "paragraph",
            text: "Une approche précédente retrouvait les ressources liées au moyen d'appels supplémentaires à un point de terminaison de ressource unique et à un point de terminaison de résolution distinct, ce qui ajoutait des requêtes pour chaque résultat.",
          },
        ],
      },
      {
        heading: "Mon approche",
        blocks: [
          {
            type: "paragraph",
            text: "J'ai repensé la fonctionnalité autour de deux métapropriétés Bynder personnalisées que le client maintient sur chaque ressource : l'URL de la ressource liée et son code de langue. Comme il s'agit de valeurs simples plutôt que d'un champ relationnel, elles sont incluses directement dans la réponse de recherche habituelle : aucune requête supplémentaire n'est nécessaire.",
          },
          {
            type: "paragraph",
            text: "Pour chaque résultat, le front-end :",
          },
          {
            type: "list",
            items: [
              {
                text: "Sépare les deux champs aux virgules, qu'il y ait une seule ressource liée ou plusieurs.",
              },
              { text: "Associe chaque URL à sa langue selon leur position." },
              {
                text: "Affiche un lien pour chaque paire après le lien du résultat lui-même : un résultat anglais affiche « Open in English | Ouvrir en français », et un résultat français, l'inverse.",
              },
            ],
          },
          {
            type: "paragraph",
            text: "Les libellés sont liés à la langue de chaque document plutôt que traduits selon la langue du site : un document français est donc toujours « Ouvrir en français », où qu'il apparaisse. La structure permet d'ajouter d'autres langues plus tard.",
          },
          {
            type: "paragraph",
            text: "J'ai appliqué ce comportement partout où des résultats de recherche apparaissent : dans le bloc Bynder Search et dans la fenêtre de recherche globale de l'en-tête. Dans la fenêtre, j'ai restructuré la carte de résultat pour que l'icône, le titre et la description restent un seul lien cliquable, avec une rangée d'actions distincte qui ne s'affiche que lorsqu'un lien connexe existe.",
          },
          {
            type: "paragraph",
            text: "Le back-end transmettait déjà l'objet Bynder complet au front-end : la fonctionnalité n'a donc nécessité aucune modification PHP.",
          },
        ],
      },
      {
        heading: "Le résultat",
        blocks: [
          {
            type: "stats",
            items: [
              { value: "0", label: "Appel d'API supplémentaire par résultat" },
              { value: "0", label: "Modification back-end requise" },
              { value: "2", label: "Expériences de recherche mises à jour" },
            ],
          },
          {
            type: "paragraph",
            text: "Les conseillers peuvent désormais passer de la version anglaise à la version française d'une ressource directement depuis les résultats de recherche, dans le bloc de recherche comme dans la recherche de l'en-tête.",
          },
          {
            type: "paragraph",
            text: "Remplacer l'approche par requêtes par des données intégrées a complètement éliminé les requêtes par résultat, et les résultats sans données liées s'affichent exactement comme avant.",
          },
          {
            type: "paragraph",
            text: "J'ai documenté les exigences de données pour l'équipe de contenu du client : les deux versions linguistiques doivent se référencer mutuellement, les champs à valeurs multiples doivent rester dans le même ordre, et les champs doivent demeurer des valeurs simples, puisque les champs relationnels sont retirés des réponses de recherche.",
          },
        ],
      },
      {
        heading: "Leçons techniques",
        blocks: [
          {
            type: "paragraph",
            text: "La meilleure optimisation de performance a consisté ici à supprimer des requêtes plutôt qu'à les accélérer, en se demandant où les données pouvaient déjà se trouver.",
          },
          {
            type: "paragraph",
            text: "Une fonctionnalité front-end alimentée par des données maintenues par le client n'est fiable que si ces données le sont : documenter le contrat de données comptait donc autant que le code.",
          },
        ],
      },
    ],
  },
  "rbc-theme-audit": {
    label: "RBC · Audit de thème",
    client: "RBC Assurances",
    title: "Auditer les dépendances des thèmes WordPress avant une migration du système de design",
    focus: [
      "Architecture WordPress",
      "Audit de code",
      "Documentation technique",
      "Systèmes de design",
    ],
    technologies: [
      "WordPress",
      "PHP",
      "theme.json",
      "ACF",
      "MultilingualPress",
      "Tealium",
    ],
    sections: [
      {
        heading: "Le défi",
        blocks: [
          {
            type: "paragraph",
            text: "Le Centre de ressources de vente de RBC Assurances repose sur un thème enfant bâti sur un thème parent partagé par plusieurs propriétés WordPress de RBC. Le parent fournit la navigation, les utilitaires de base, la localisation et l'ancien système de design DVL.",
          },
          {
            type: "paragraph",
            text: "Au fil du projet, une grande partie du style et des fonctionnalités avait migré vers le thème enfant, mais aucun document ne recensait ce qui était hérité, ce qui était remplacé et ce qui était nouveau.",
          },
          {
            type: "paragraph",
            text: "Comme DVL doit être remplacé par un nouveau système de design commun à RBC, l'équipe avait besoin d'une vue claire de ces dépendances avant le début de la migration.",
          },
        ],
      },
      {
        heading: "Mon approche",
        blocks: [
          {
            type: "paragraph",
            text: "J'ai examiné la configuration, les crochets, les balises de gabarit, l'enregistrement des ressources et la configuration theme.json des deux thèmes, puis rédigé une documentation destinée aux intervenants techniques comme non techniques.",
          },
          {
            type: "subheading",
            text: "1. Expliquer le fonctionnement réel des remplacements",
          },
          {
            type: "list",
            items: [
              {
                lead: "Remplacements au niveau des gabarits",
                text: "Un fichier enfant portant le même nom et le même chemin que celui du parent le remplace automatiquement.",
              },
              {
                lead: "Remplacements au niveau des fonctions",
                text: "Comme le thème enfant se charge en premier, il peut redéclarer, sous le même nom, des fonctions du parent protégées par une vérification d'existence. Une fonction enfant portant un autre nom ne remplace rien : les deux coexistent, et seule celle qu'appelle un gabarit s'affiche.",
              },
            ],
          },
          {
            type: "subheading",
            text: "2. Répertorier l'héritage, les remplacements et les ajouts",
          },
          {
            type: "paragraph",
            text: "J'ai recensé ce que le site hérite tel quel (emplacements de menus, utilitaires de navigation, recherches de traduction, classes walker et bibliothèque DVL), ce que l'enfant remplace délibérément (échelle typographique, largeur du contenu, couche de données analytiques et retrait de scripts par gabarit) et ce qui n'existe que dans l'enfant (temps de lecture, sujets connexes, partage, tri des articles, filtrage AJAX par sujet, restructuration des URL, nouveaux composants de design et les fonctionnalités présentées dans les autres études de cas RBC).",
          },
          {
            type: "paragraph",
            text: "J'ai aussi comparé les deux fichiers theme.json réglage par réglage, en indiquant quels jetons sont hérités, lesquels sont remplacés et lesquels s'ajoutent.",
          },
          {
            type: "subheading",
            text: "3. Signaler les risques et formuler des recommandations",
          },
          {
            type: "paragraph",
            text: "Plutôt que de seulement décrire l'état actuel, j'ai signalé les endroits où le comportement pourrait ne pas correspondre à l'intention :",
          },
          {
            type: "list",
            items: [
              {
                lead: "Conflits liés à l'ordre de chargement",
                text: "Deux cas où les deux thèmes définissent la même valeur ou enregistrent une ressource sous le même nom, de sorte que le résultat dépend de l'ordre de chargement plutôt que d'un choix délibéré. Dans l'un d'eux, c'est actuellement la valeur du parent qui s'applique, et non celle de l'enfant.",
              },
              {
                lead: "Jetons disproportionnés",
                text: "L'enfant fixe la largeur du contenu à 1216 px, mais le réglage de largeur étendue connexe découle toujours du jeton du parent.",
              },
              {
                lead: "Noms de tailles de police remplacés",
                text: "L'enfant remplace l'échelle de tailles de police du parent; du contenu existant pourrait donc encore faire référence aux anciens noms.",
              },
            ],
          },
        ],
      },
      {
        heading: "Le résultat",
        blocks: [
          {
            type: "paragraph",
            text: "L'équipe dispose maintenant d'un document qui précise ce que le thème Assurances hérite, ce qu'il modifie et les dépendances à examiner avant la migration.",
          },
          {
            type: "paragraph",
            text: "Le document se termine par une liste ciblée de revues de suivi : une comparaison des champs ACF, une comparaison complète fichier par fichier, la confirmation de la version du menu latéral utilisée par les gabarits en production, un audit composant par composant du style DVL par rapport au style propre à l'enfant, et un inventaire des images et des polices. Ainsi, aucune question ouverte ne se perd avant la migration du système de design.",
          },
        ],
      },
      {
        heading: "Leçons techniques",
        blocks: [
          {
            type: "paragraph",
            text: "Dans une configuration parent et enfant, l'ordre de chargement et les noms déterminent une plus grande part du comportement qu'il n'y paraît, et une fonction renommée cesse silencieusement d'être un remplacement.",
          },
          {
            type: "paragraph",
            text: "Distinguer clairement ce qui avait été vérifié de ce qui découlait de l'historique du projet a rendu le document plus fiable, et a transformé les lacunes en un plan concret pour la prochaine revue.",
          },
        ],
      },
    ],
  },
};

export default caseStudiesFr;
