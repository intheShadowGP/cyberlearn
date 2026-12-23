import type { CourseBody } from '../../types';
import { questions } from './questions';

const content: Omit<CourseBody, 'questions'> = {
  "courseId": "o-cycle-vie-acces",
  "lesson": {
    "intro": "Les droits s’accumulent facilement et se retirent rarement. Au fil des changements de poste, une personne finit par pouvoir faire bien plus que son travail ne l’exige, et des comptes survivent à leur propriétaire. Ce cours montre comment organiser le cycle de vie des accès pour que chaque droit ait une raison, un responsable et une date de réexamen.",
    "sections": [
      {
        "id": "cycle",
        "title": "Arrivée, mutation, départ",
        "blocks": [
          {
            "t": "p",
            "text": "On parle souvent du cycle **JML** (joiner, mover, leaver). La source de vérité est généralement le système des ressources humaines ou, pour les prestataires, le contrat : c’est l’événement métier qui doit déclencher l’action technique, et non un courriel envoyé quand on y pense."
          },
          {
            "t": "def",
            "term": "Source de vérité",
            "text": "Système de référence qui dit qui est présent, à quel poste et jusqu’à quand ; les autres s’alignent sur lui."
          },
          {
            "t": "p",
            "text": "La mutation est l’étape la plus négligée. On ajoute les droits du nouveau poste et on oublie de retirer les anciens : c’est l’**accumulation de privilèges**. La bonne pratique consiste à recalculer les droits à partir du nouveau rôle, avec une période de transition courte et datée si elle est nécessaire."
          },
          {
            "t": "def",
            "term": "Accumulation de privilèges",
            "text": "Empilement progressif de droits devenus inutiles, au fil des projets et des changements de poste."
          }
        ]
      },
      {
        "id": "depart",
        "title": "Réussir un départ",
        "blocks": [
          {
            "t": "p",
            "text": "Au départ, la priorité est de **couper l’accès** au bon moment, puis seulement de nettoyer. Désactiver le compte est réversible et immédiat ; le supprimer trop tôt peut détruire des données ou des traces utiles."
          },
          {
            "t": "list",
            "ordered": true,
            "items": [
              "Désactiver le compte principal et fermer les sessions ouvertes.",
              "Révoquer jetons, clés d’accès, certificats et appareils enregistrés.",
              "Changer les secrets partagés que la personne connaissait.",
              "Transférer la propriété des données, des tâches planifiées et des services.",
              "Récupérer le matériel et consigner chaque action avec sa date."
            ]
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "Désactiver ne ferme pas tout",
            "text": "Une session déjà ouverte, un jeton d’application ou un compte local sur un service en ligne peuvent continuer à fonctionner après la désactivation dans l’annuaire. Il faut les traiter explicitement."
          },
          {
            "t": "example",
            "title": "Le départ à effet immédiat",
            "blocks": [
              {
                "t": "p",
                "text": "Une personne quitte l’entreprise dans un contexte conflictuel. La coupure est préparée à l’avance et exécutée à l’heure convenue avec les ressources humaines ; les accès administrateur et distants passent en premier."
              }
            ]
          }
        ]
      },
      {
        "id": "roles",
        "title": "Des rôles, pas des copies",
        "blocks": [
          {
            "t": "p",
            "text": "« Donnez-lui les mêmes droits que son collègue » recopie aussi toutes les exceptions accumulées par ce collègue. On définit plutôt des **rôles** correspondant à des fonctions, puis on affecte les personnes aux rôles."
          },
          {
            "t": "def",
            "term": "RBAC",
            "text": "Contrôle d’accès fondé sur les rôles : les permissions sont rattachées à un rôle, et les personnes reçoivent des rôles."
          },
          {
            "t": "table",
            "caption": "Exemple de matrice de rôles",
            "head": [
              "Rôle",
              "Facturation",
              "Comptes clients",
              "Administration"
            ],
            "rows": [
              [
                "Support",
                "Lecture",
                "Lecture et modification",
                "Aucun"
              ],
              [
                "Comptabilité",
                "Lecture et modification",
                "Lecture",
                "Aucun"
              ],
              [
                "Exploitation",
                "Aucun",
                "Aucun",
                "Sur demande"
              ]
            ]
          },
          {
            "t": "p",
            "text": "Trop de rôles devient aussi ingérable que pas de rôles. Commencez par quelques rôles larges de base, ajoutez des rôles spécifiques quand un besoin réel et durable apparaît, et retirez ceux qui ne servent plus."
          },
          {
            "t": "callout",
            "kind": "key",
            "title": "Moindre privilège",
            "text": "Accorder uniquement ce que la tâche exige, pour la durée où elle l’exige."
          }
        ]
      },
      {
        "id": "demandes",
        "title": "Demander, approuver, séparer",
        "blocks": [
          {
            "t": "p",
            "text": "Une demande d’accès indique le besoin, le périmètre et la durée. L’approbation vient de quelqu’un capable de juger : le responsable confirme le besoin, le **propriétaire de la ressource** accepte le risque. Celui qui demande n’approuve jamais sa propre demande."
          },
          {
            "t": "def",
            "term": "Séparation des tâches",
            "text": "Répartition qui empêche une seule personne de réaliser de bout en bout une opération sensible, par exemple créer un fournisseur puis le payer."
          },
          {
            "t": "p",
            "text": "Quand l’équipe est trop petite pour séparer, on compense : contrôle a posteriori par une autre personne, journaux que l’intéressé ne peut pas modifier, seuils qui exigent une seconde validation."
          },
          {
            "t": "p",
            "text": "Les accès élevés gagnent à être **temporaires** : accordés à la demande pour quelques heures, ils n’existent pas le reste du temps et laissent une trace claire de leur usage."
          }
        ]
      },
      {
        "id": "comptes",
        "title": "Comptes de service, partagés et orphelins",
        "blocks": [
          {
            "t": "p",
            "text": "Tous les comptes n’appartiennent pas à une personne. Les **comptes de service** servent aux applications et aux tâches automatiques. Ils n’apparaissent dans aucun processus des ressources humaines et survivent souvent à leur créateur."
          },
          {
            "t": "def",
            "term": "Compte orphelin",
            "text": "Compte actif dont plus personne n’est responsable."
          },
          {
            "t": "list",
            "items": [
              "Chaque compte non humain a un propriétaire nommé et un usage décrit.",
              "La connexion interactive est interdite quand elle n’est pas nécessaire.",
              "Les secrets sont conservés dans un coffre et renouvelés.",
              "Les comptes partagés sont évités, car ils empêchent d’attribuer une action."
            ]
          },
          {
            "t": "p",
            "text": "Un compte de secours, utilisé seulement quand le reste est indisponible, est légitime s’il est protégé à part, surveillé à chaque usage et testé périodiquement."
          }
        ]
      },
      {
        "id": "revues",
        "title": "Des revues qui décident",
        "blocks": [
          {
            "t": "p",
            "text": "La revue périodique fait confirmer les droits par ceux qui en répondent. Une liste de mille lignes incompréhensibles est validée en bloc : présentez des libellés métier, le dernier usage connu et les écarts au rôle, et commencez par les accès les plus sensibles."
          },
          {
            "t": "p",
            "text": "Chaque ligne aboutit à une décision : maintenir avec justification, retirer, ou corriger. Les retraits décidés doivent ensuite être **exécutés et vérifiés** ; la preuve de la revue comprend la liste examinée, les décisions, les dates et le contrôle d’exécution."
          },
          {
            "t": "def",
            "term": "Recertification",
            "text": "Confirmation périodique, par un responsable identifié, qu’un accès reste nécessaire."
          },
          {
            "t": "callout",
            "kind": "tip",
            "title": "Mesurer",
            "text": "Suivez le délai entre un départ et la coupure, le nombre de comptes sans propriétaire et la part d’accès retirés lors des revues : une revue qui ne retire jamais rien mérite examen."
          }
        ]
      },
      {
        "id": "journal",
        "title": "Tracer pour pouvoir répondre",
        "blocks": [
          {
            "t": "p",
            "text": "Six mois après les faits, on doit pouvoir répondre à trois questions : qui avait ce droit, qui l’a accordé et pourquoi. Sans trace des demandes et des approbations, la seule réponse est l’état actuel de l’annuaire, qui ne dit rien du passé ni des raisons."
          },
          {
            "t": "p",
            "text": "Les journaux des attributions et des retraits sont conservés à l’abri de ceux qu’ils décrivent : un administrateur ne doit pas pouvoir effacer la trace de ses propres ajouts. Une alerte sur l’ajout à un groupe très sensible permet de réagir sans attendre la revue suivante."
          },
          {
            "t": "def",
            "term": "Traçabilité",
            "text": "Capacité de reconstituer qui a fait quoi, quand et avec quelle autorisation, à partir d’enregistrements fiables."
          },
          {
            "t": "p",
            "text": "Ces enregistrements contiennent des données sur des personnes : fixez une durée de conservation, limitez qui les consulte et expliquez leur finalité. Tracer pour sécuriser n’autorise pas à surveiller sans limite."
          }
        ]
      },
      {
        "id": "source-autorite",
        "title": "Une source d’autorité et un provisionnement automatique",
        "blocks": [
          {
            "t": "p",
            "text": "Les comptes ne devraient pas naître d’une demande informelle par courriel. Une **source d’autorité**, le plus souvent le système des ressources humaines pour les salariés, déclare qui est présent, dans quel service et jusqu’à quand. L’annuaire et les applications en dérivent les comptes."
          },
          {
            "t": "def",
            "term": "Provisionnement",
            "text": "création, modification et désactivation automatisées des comptes et des droits dans les applications à partir d’un référentiel."
          },
          {
            "t": "p",
            "text": "Des standards comme **SCIM** permettent à un fournisseur d’identité de créer et de désactiver des comptes dans des services en ligne. Il reste des exceptions : prestataires, stagiaires, comptes partenaires, qui n’apparaissent pas toujours aux ressources humaines. On leur donne un responsable interne et une **date de fin obligatoire**, prolongée explicitement si nécessaire."
          },
          {
            "t": "p",
            "text": "L’automatisation n’est fiable que si elle est vérifiée. On rapproche régulièrement les comptes existants dans chaque application avec la source : tout compte sans correspondance est examiné, et un flux de provisionnement en erreur déclenche une alerte plutôt que de rester silencieux."
          }
        ]
      },
      {
        "id": "desactiver-vraiment",
        "title": "Désactiver ne coupe pas toujours l’accès",
        "blocks": [
          {
            "t": "p",
            "text": "Désactiver le compte dans l’annuaire central empêche les nouvelles connexions, mais plusieurs accès peuvent survivre. Une session web ouverte ou un jeton de rafraîchissement reste parfois valide ; une application avec sa propre base de comptes ignore l’annuaire ; une clé d’API ou une clé SSH personnelle ne dépend d’aucun mot de passe."
          },
          {
            "t": "list",
            "ordered": true,
            "items": [
              "Désactiver le compte et révoquer les sessions et jetons.",
              "Retirer les clés SSH, clés d’API et certificats personnels.",
              "Traiter les applications hors authentification unique, une par une.",
              "Changer les secrets partagés que la personne connaissait.",
              "Récupérer les matériels et effacer les données professionnelles des appareils personnels selon les règles prévues."
            ]
          },
          {
            "t": "p",
            "text": "La suppression définitive vient plus tard : on conserve d’abord le compte désactivé le temps nécessaire au transfert des données et aux obligations de traçabilité, puis on le supprime. Un identifiant ne doit pas être réattribué à une autre personne, sous peine de brouiller les journaux."
          },
          {"t":"p","text":"Testez périodiquement le résultat avec un compte fictif : créez-le, faites-le partir, puis vérifiez application par application qu’aucune connexion ne reste possible. Ce test simple trouve plus de trous qu’un audit documentaire."},
          {"t":"p","text":"Notez les applications qui échouent au test et corrigez-les avant le prochain départ sensible, en commençant par celles qui donnent accès aux données les plus critiques."}
        ]
      },
      {
        "id": "mesurer-revue",
        "title": "Mesurer la qualité du cycle",
        "blocks": [
          {
            "t": "p",
            "text": "Quelques mesures simples disent si le processus fonctionne : délai entre le départ et la désactivation effective, nombre de comptes sans propriétaire, part des accès retirés lors des revues, nombre de comptes inactifs depuis quatre-vingt-dix jours. Une revue qui ne retire jamais rien signale généralement une validation de pure forme."
          },
          {
            "t": "p",
            "text": "Pour aider les valideurs, on présente les droits en termes compréhensibles, on met en évidence ce qui est inhabituel par rapport aux collègues de même fonction, et l’on demande une décision accès par accès. Les accès les plus sensibles sont revus plus souvent que les autres."
          },
          {
            "t": "example",
            "title": "Mutation mal gérée",
            "blocks": [
              {
                "t": "p",
                "text": "Une acheteuse rejoint la comptabilité et reçoit ses nouveaux droits sans perdre les anciens. Elle peut désormais créer un fournisseur et payer sa facture. La mutation doit être traitée comme un départ suivi d’une arrivée, avec une courte période de recouvrement explicitement datée si le passage de relais l’exige."
              }
            ]
          },
          {"t":"p","text":"Publiez ces mesures aux responsables métiers, qui sont les seuls à pouvoir juger si un accès reste nécessaire. Un indicateur qui se dégrade, par exemple des désactivations de plus en plus tardives, signale souvent un changement de processus aux ressources humaines ou un flux de provisionnement tombé en panne sans alerte. Fixez un objectif chiffré et revoyez-le une fois par an."},
          {"t":"p","text":"Comparez ces mesures d’un service à l’autre pour repérer les processus locaux défaillants, sans en faire un classement punitif. Aidez les services en difficulté à comprendre où le délai se crée, souvent entre la décision de départ et sa saisie dans le système de référence."},
          {"t":"p","text":"Revoyez la définition de chaque mesure avec les équipes, afin que les chiffres soient calculés de la même façon partout et restent comparables d’une année à l’autre, sans discussion sur leur origine."},
          {"t":"p","text":"Publiez aussi cette définition."}
        ]
      }
    ],
    "useCases": [
      "Préparer la liste des actions à exécuter lors d’un départ.",
      "Remplacer des droits copiés d’un collègue par des rôles décrits.",
      "Préparer une revue trimestrielle des accès à une application sensible."
    ],
    "commonMistakes": [
      "Ajouter les droits du nouveau poste sans retirer les anciens.",
      "Désactiver le compte d’annuaire et oublier les services en ligne et les jetons.",
      "Partager un compte administrateur entre plusieurs personnes.",
      "Valider une revue en bloc sans la lire."
    ],
    "bestPractices": [
      "Déclencher les actions à partir d’une source de vérité.",
      "Attribuer des rôles documentés et des accès temporaires pour les privilèges.",
      "Nommer un propriétaire à chaque compte et à chaque ressource.",
      "Vérifier que les retraits décidés ont bien eu lieu."
    ],
    "keyPoints": [
      "La mutation crée l’accumulation de privilèges si on ne retire rien.",
      "Au départ, couper d’abord, supprimer ensuite.",
      "Les rôles valent mieux que la copie des droits d’un collègue.",
      "Personne n’approuve sa propre demande.",
      "Une revue se conclut par des décisions exécutées."
    ]
  },
  "practice": [
    {
      "id": "depart-technicien",
      "kind": "scenario",
      "title": "Le départ d’un administrateur",
      "context": [
        {
          "t": "p",
          "text": "Un administrateur système termine son contrat vendredi. Il connaît le mot de passe du routeur, possède une clé d’accès au cloud et a créé des tâches planifiées."
        }
      ],
      "steps": [
        "Listez les actions dans l’ordre.",
        "Repérez ce qui survivrait à la désactivation du compte.",
        "Dites quelle preuve conserver."
      ]
    },
    {
      "id": "revue-compta",
      "kind": "case",
      "title": "Préparer une revue d’accès",
      "context": [
        {
          "t": "p",
          "text": "L’outil de paiement compte 40 utilisateurs, dont 6 peuvent à la fois créer un bénéficiaire et valider un virement."
        }
      ],
      "steps": [
        "Identifiez le risque principal.",
        "Choisissez les informations à présenter au relecteur.",
        "Proposez les décisions et leur suivi."
      ]
    },
      {
        "id": "labo-access-review",
        "kind": "analysis",
        "title": "Revue d’accès trimestrielle",
        "labId": "access-review-lab",
        "context": [
          {
            "t": "p",
            "text": "Menez une revue à partir de deux sources qui ne disent pas la même chose."
          }
        ],
        "steps": [
          "Ouvrez le laboratoire et rapprochez les deux fichiers.",
          "Rédigez la décision pour chaque compte."
        ]
      }
  ],
  "resources": [
    {
      "title": "NIST SP 800-53 Rév. 5 — contrôles de sécurité (famille AC)",
      "source": "NIST",
      "url": "https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final"
    },
    {
      "title": "NIST — contrôle d’accès fondé sur les rôles",
      "source": "NIST",
      "url": "https://csrc.nist.gov/projects/role-based-access-control"
    },
    {
      "title": "Aide-mémoire OWASP : autorisation",
      "source": "OWASP",
      "url": "https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html"
    }
  ]
};

export const body: CourseBody = { ...content, questions };
