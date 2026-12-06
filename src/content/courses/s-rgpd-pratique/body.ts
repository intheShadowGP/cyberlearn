import type { CourseBody } from '../../types';
import { questions } from './questions';

export const body: CourseBody = {
  "courseId": "s-rgpd-pratique",
  "lesson": {
    "intro": "Le RGPD est le texte le plus souvent invoqué après un incident de sécurité, et celui que les équipes techniques connaissent le moins bien en pratique. Il ne se résume pas à un bandeau de cookies : il impose de savoir pourquoi on collecte une donnée, sur quel fondement, combien de temps on la garde, qui y accède, à qui on la confie et comment on réagit si elle fuit. Ce cours transforme les principes vus à l’initiation en gestes concrets, avec les articles à citer. Il ne remplace pas un conseil juridique : il apprend à poser les bonnes questions, à produire les bonnes preuves et à savoir quand faire appel au délégué à la protection des données.",
    "sections": [
      {
        "id": "roles",
        "title": "Qualifier les rôles : qui décide, qui exécute",
        "blocks": [
          {
            "t": "p",
            "text": "Tout commence par la qualification. Le **responsable de traitement** détermine les finalités et les moyens du traitement ; le **sous-traitant** traite des données pour son compte et sur ses instructions. Quand deux organisations déterminent ensemble finalités et moyens, elles sont **responsables conjoints** et doivent définir leurs responsabilités respectives (article 26). La qualification dépend des faits, non de l’étiquette inscrite au contrat."
          },
          {
            "t": "def",
            "term": "Donnée à caractère personnel",
            "text": "Toute information se rapportant à une personne physique identifiée ou identifiable, directement ou indirectement : nom, identifiant en ligne, numéro de téléphone, adresse IP selon le contexte."
          },
          {
            "t": "def",
            "term": "Traitement",
            "text": "Toute opération appliquée à des données personnelles : collecte, enregistrement, consultation, conservation, transmission, effacement."
          },
          {
            "t": "table",
            "head": [
              "Situation",
              "Qualification probable",
              "Conséquence"
            ],
            "rows": [
              [
                "Une entreprise utilise un outil de paie en ligne pour ses salariés",
                "Entreprise : responsable ; éditeur : sous-traitant",
                "Contrat de sous-traitance (article 28)"
              ],
              [
                "Deux sociétés d’un groupe mutualisent un fichier clients à des fins communes",
                "Responsables conjoints",
                "Accord définissant les rôles (article 26)"
              ],
              [
                "Un éditeur utilise les données de ses clients pour entraîner son propre produit",
                "Probablement responsable pour cette finalité",
                "Base légale et information propres"
              ],
              [
                "Un hébergeur stocke des données sans y accéder ni les utiliser",
                "Sous-traitant",
                "Obligations de sécurité et d’assistance"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "tip",
            "title": "Réflexe",
            "text": "Demandez-vous : « Qui a décidé de collecter ces données, et pour quel but ? » La réponse désigne le responsable. Un sous-traitant qui décide lui-même des finalités devient responsable pour ce traitement."
          }
        ]
      },
      {
        "id": "bases-legales",
        "title": "Choisir une base légale (article 6)",
        "blocks": [
          {
            "t": "p",
            "text": "Un traitement n’est licite que s’il repose sur l’une des **six bases légales** de l’article 6. On la choisit **avant** la collecte, on la documente et on la communique aux personnes. Changer de base après coup, parce que la première ne convient plus, est un signal d’alerte."
          },
          {
            "t": "table",
            "head": [
              "Base légale",
              "Quand elle convient",
              "Point d’attention"
            ],
            "rows": [
              [
                "**Consentement**",
                "Marketing optionnel, cookies non essentiels, enrichissement facultatif",
                "Libre, spécifique, éclairé, univoque ; retrait aussi simple que l’octroi"
              ],
              [
                "**Contrat**",
                "Livrer ce qui a été commandé, gérer un compte client",
                "Le traitement doit être nécessaire à l’exécution du contrat"
              ],
              [
                "**Obligation légale**",
                "Conservation comptable, déclarations sociales",
                "La loi doit l’imposer, pas seulement l’encourager"
              ],
              [
                "**Sauvegarde des intérêts vitaux**",
                "Urgence médicale",
                "Usage exceptionnel"
              ],
              [
                "**Mission d’intérêt public**",
                "Organismes publics dans leur mission",
                "Fondement en droit de l’Union ou national"
              ],
              [
                "**Intérêts légitimes**",
                "Sécurité du réseau, prévention de la fraude, certaines prospections",
                "Mise en balance documentée avec les droits des personnes"
              ]
            ]
          },
          {
            "t": "p",
            "text": "Les **catégories particulières de données** (santé, opinions politiques, données génétiques ou biométriques servant à identifier, orientation sexuelle…) sont en principe interdites de traitement, sauf exception de l’article 9 (par exemple consentement explicite, médecine du travail, intérêt public dans le domaine de la santé). Les données relatives aux condamnations pénales relèvent de l’article 10. Pour le consentement d’un mineur dans l’offre directe de services en ligne, l’âge est fixé à 16 ans par le règlement, les États pouvant l’abaisser jusqu’à 13 ans ; la France l’a fixé à 15 ans."
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "Piège classique",
            "text": "Le consentement n’est pas la base « par défaut ». Il est inadapté quand la personne n’a pas de véritable choix, par exemple dans la relation employeur–salarié. Et une case précochée n’est pas un consentement."
          }
        ]
      },
      {
        "id": "droits",
        "title": "Répondre aux droits des personnes",
        "blocks": [
          {
            "t": "p",
            "text": "Le chapitre III donne aux personnes des droits que l’organisation doit pouvoir satisfaire **sans retard injustifié et au plus tard dans un délai d’un mois** à compter de la réception de la demande (article 12). Ce délai peut être prolongé de deux mois si la demande est complexe ou si les demandes sont nombreuses, à condition d’en informer la personne dans le premier mois avec les motifs. Si l’organisation ne donne pas suite, elle l’indique aussi dans le délai, avec les voies de recours."
          },
          {
            "t": "table",
            "head": [
              "Droit",
              "Article",
              "Contenu en pratique"
            ],
            "rows": [
              [
                "**Accès**",
                "15",
                "Obtenir confirmation du traitement, une copie des données et des informations sur celui-ci"
              ],
              [
                "**Rectification**",
                "16",
                "Faire corriger des données inexactes ou incomplètes"
              ],
              [
                "**Effacement**",
                "17",
                "Obtenir la suppression dans certains cas (données plus nécessaires, retrait du consentement…), avec des exceptions"
              ],
              [
                "**Limitation**",
                "18",
                "Geler l’usage des données le temps d’une vérification"
              ],
              [
                "**Portabilité**",
                "20",
                "Récupérer des données fournies, dans un format structuré, lorsque la base est le consentement ou le contrat et que le traitement est automatisé"
              ],
              [
                "**Opposition**",
                "21",
                "S’opposer à un traitement fondé sur l’intérêt légitime ou la mission publique ; opposition à la prospection sans condition"
              ],
              [
                "**Décision automatisée**",
                "22",
                "Ne pas être soumis à une décision fondée exclusivement sur un traitement automatisé produisant des effets significatifs, sauf exceptions encadrées"
              ]
            ]
          },
          {
            "t": "list",
            "items": [
              "**Vérifier l’identité** du demandeur avant de communiquer des données, sans exiger plus que nécessaire.",
              "**Centraliser** les demandes dans un registre : date de réception, nature, décision, date de réponse.",
              "**Chercher partout** : bases de production, sauvegardes, messageries, outils tiers ; les droits s’appliquent aux données où qu’elles soient.",
              "**Ne pas divulguer** les données d’autres personnes en répondant à une demande d’accès."
            ]
          },
          {
            "t": "example",
            "title": "Exemple : une demande d’effacement",
            "blocks": [
              {
                "t": "p",
                "text": "Un ancien client demande la suppression de son compte. L’organisation supprime le profil marketing, mais doit **conserver les factures** pendant la durée légale comptable : l’obligation légale justifie de garder ces données, qui sont isolées et non réutilisées. Elle répond dans le mois en expliquant ce qui est supprimé, ce qui est conservé et pourquoi."
              }
            ]
          }
        ]
      },
      {
        "id": "registre",
        "title": "Le registre des traitements (article 30)",
        "blocks": [
          {
            "t": "p",
            "text": "Le registre est la **carte** des traitements : il décrit, pour chacun, la finalité, les catégories de personnes et de données, les destinataires, les transferts hors Union, les durées de conservation et une description générale des mesures de sécurité. Les sous-traitants tiennent un registre de leurs propres activités de traitement pour le compte de clients. Il est le premier document que demande une autorité de contrôle et le point de départ de toutes les autres démarches."
          },
          {
            "t": "p",
            "text": "L’obligation ne s’applique pas, en principe, aux organisations de moins de 250 personnes, **sauf** si le traitement est susceptible de comporter un risque pour les droits et libertés, n’est pas occasionnel ou porte sur des catégories particulières de données : en pratique, presque toutes les organisations doivent en tenir un."
          },
          {
            "t": "table",
            "head": [
              "Rubrique",
              "Exemple pour un traitement « gestion des paies »"
            ],
            "rows": [
              [
                "Finalité",
                "Calcul et versement des salaires, déclarations sociales"
              ],
              [
                "Base légale",
                "Contrat de travail ; obligation légale"
              ],
              [
                "Personnes concernées",
                "Salariés, anciens salariés"
              ],
              [
                "Données",
                "Identité, coordonnées bancaires, rémunération, numéro de sécurité sociale"
              ],
              [
                "Destinataires",
                "Service paie, organismes sociaux, éditeur du logiciel de paie"
              ],
              [
                "Transferts hors Union",
                "Aucun (à vérifier selon l’éditeur)"
              ],
              [
                "Durée de conservation",
                "Selon les durées légales applicables"
              ],
              [
                "Sécurité",
                "Contrôle d’accès, chiffrement, journalisation"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "tip",
            "title": "Un registre vivant",
            "text": "Un registre rempli une fois et jamais relu est un document de façade. Reliez-le aux processus : tout nouveau projet, outil ou sous-traitant passe par une mise à jour."
          }
        ]
      },
      {
        "id": "aipd",
        "title": "L’analyse d’impact (AIPD, article 35)",
        "blocks": [
          {
            "t": "p",
            "text": "Quand un traitement est **susceptible d’engendrer un risque élevé** pour les droits et libertés des personnes, le responsable doit réaliser une analyse d’impact **avant** la mise en œuvre. L’article 35 cite trois cas : évaluation systématique et approfondie fondée sur un traitement automatisé (profilage) avec effets significatifs ; traitement à grande échelle de catégories particulières de données ; surveillance systématique à grande échelle d’une zone accessible au public. Les autorités publient des listes de traitements qui exigent ou dispensent d’une AIPD."
          },
          {
            "t": "list",
            "ordered": true,
            "items": [
              "**Décrire** le traitement, ses finalités et son contexte.",
              "**Évaluer la nécessité et la proportionnalité** : la base légale tient-elle, les données sont-elles minimales ?",
              "**Évaluer les risques** pour les personnes : accès illégitime, modification non désirée, disparition des données.",
              "**Définir les mesures** qui réduisent ces risques et les valider avec le délégué à la protection des données.",
              "**Consulter l’autorité** (article 36) si un risque élevé subsiste malgré les mesures."
            ]
          },
          {
            "t": "callout",
            "kind": "info",
            "title": "Risque pour qui ?",
            "text": "L’AIPD mesure le risque pour les **personnes**, non pour l’entreprise. Une fuite peu coûteuse pour l’organisation peut être grave pour les personnes concernées. Les analyses de risques de sécurité (par exemple la méthode ISO/IEC 27005) peuvent nourrir l’AIPD mais ne la remplacent pas."
          }
        ]
      },
      {
        "id": "sous-traitance-transferts",
        "title": "Sous-traitants et transferts hors Union",
        "blocks": [
          {
            "t": "p",
            "text": "Le responsable ne peut recourir qu’à des sous-traitants présentant des **garanties suffisantes**. Le traitement est régi par un **contrat** (article 28) qui précise notamment l’objet, la durée, les instructions documentées, la confidentialité du personnel, les mesures de sécurité, les conditions de recours à un autre sous-traitant, l’assistance pour les droits des personnes, la notification des violations, le sort des données à la fin de la prestation et l’accès aux informations utiles aux audits."
          },
          {
            "t": "p",
            "text": "Le chapitre V encadre les **transferts de données hors de l’Espace économique européen**. Un transfert est possible si l’un des mécanismes suivants s’applique, dans cet ordre de réflexion :"
          },
          {
            "t": "table",
            "head": [
              "Mécanisme",
              "Article",
              "À retenir"
            ],
            "rows": [
              [
                "**Décision d’adéquation**",
                "45",
                "La Commission constate qu’un pays ou un cadre offre un niveau de protection essentiellement équivalent"
              ],
              [
                "**Garanties appropriées** (clauses contractuelles types, règles d’entreprise contraignantes)",
                "46, 47",
                "Peut exiger une évaluation du droit du pays de destination et des mesures supplémentaires"
              ],
              [
                "**Dérogations**",
                "49",
                "Cas limités : consentement explicite, exécution d’un contrat…, à interpréter strictement"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "Un cadre qui évolue",
            "text": "Les transferts vers les États-Unis reposent sur la décision d’adéquation de la Commission du 10 juillet 2023 relative au cadre de protection des données UE–États-Unis, dont la validité a été contestée devant les juridictions de l’Union. Vérifiez toujours l’état actuel sur les sites officiels avant de fonder un transfert sur ce mécanisme."
          }
        ]
      },
      {
        "id": "violations",
        "title": "Gérer une violation de données (articles 33 et 34)",
        "blocks": [
          {
            "t": "def",
            "term": "Violation de données à caractère personnel",
            "text": "Violation de la sécurité entraînant, de manière accidentelle ou illicite, la destruction, la perte, l’altération, la divulgation non autorisée de données personnelles ou l’accès non autorisé à ces données."
          },
          {
            "t": "p",
            "text": "La notion couvre la **confidentialité** (accès non autorisé), l’**intégrité** (altération) et la **disponibilité** (perte, chiffrement par un rançongiciel). Le sous-traitant notifie le responsable **dans les meilleurs délais** après en avoir pris connaissance (article 33.2). Le responsable notifie l’autorité de contrôle **dans les meilleurs délais et, si possible, 72 heures au plus tard** après en avoir pris connaissance, sauf si la violation n’est pas susceptible d’engendrer un risque pour les personnes. Si le délai est dépassé, la notification indique les motifs du retard. Quand le risque est **élevé**, les personnes concernées sont aussi informées sans retard injustifié (article 34)."
          },
          {
            "t": "list",
            "ordered": true,
            "items": [
              "**Détecter et contenir** : isoler les systèmes, préserver les preuves.",
              "**Qualifier** : quelles données, combien de personnes, quel type de violation, quels effets possibles.",
              "**Évaluer le risque** pour les personnes : sensibilité des données, chiffrement, facilité d’identification, gravité des conséquences.",
              "**Notifier** l’autorité (en France, via le téléservice de la CNIL) si un risque existe, et informer les personnes si le risque est élevé.",
              "**Documenter** toute violation, notifiée ou non : faits, effets, mesures correctrices (article 33.5).",
              "**Corriger** et tirer les enseignements : retour d’expérience."
            ]
          },
          {
            "t": "example",
            "title": "Exemple : ordinateur portable perdu",
            "blocks": [
              {
                "t": "p",
                "text": "Un commercial perd un ordinateur portable contenant un export de contacts clients. Si le disque est **chiffré** avec une clé non compromise et que l’export n’était pas accessible sans authentification, le risque pour les personnes peut être jugé faible : l’organisation documente son raisonnement et peut ne pas notifier. Si le disque n’est pas chiffré, la violation est probablement à notifier, voire à communiquer aux personnes."
              }
            ]
          }
        ]
      },
      {
        "id": "securite-conception",
        "title": "Sécurité et protection dès la conception (articles 25 et 32)",
        "blocks": [
          {
            "t": "p",
            "text": "L’article 32 impose des mesures techniques et organisationnelles **appropriées au risque**, en tenant compte de l’état de l’art, des coûts, de la nature des données et des risques pour les personnes. Il cite, entre autres, la pseudonymisation et le chiffrement, des moyens de garantir la confidentialité, l’intégrité, la disponibilité et la résilience, la capacité de rétablir l’accès aux données, et une procédure de test et d’évaluation régulière. L’article 25 impose la **protection des données dès la conception et par défaut**."
          },
          {
            "t": "table",
            "head": [
              "Principe",
              "Mesure concrète"
            ],
            "rows": [
              [
                "Minimisation",
                "Ne pas collecter un champ « au cas où » ; champs facultatifs vraiment facultatifs"
              ],
              [
                "Limitation de la conservation",
                "Purge automatique, archivage à accès restreint"
              ],
              [
                "Confidentialité",
                "Contrôle d’accès par rôle, chiffrement en transit et au repos, gestion des secrets"
              ],
              [
                "Intégrité et disponibilité",
                "Sauvegardes testées, journalisation, détection d’anomalies"
              ],
              [
                "Protection par défaut",
                "Réglages les plus protecteurs activés dès le départ"
              ]
            ]
          },
          {
            "t": "callout",
            "kind": "key",
            "title": "Lien avec le reste du programme",
            "text": "Les cours de cryptographie, de contrôle d’accès, de journalisation et de réponse à incident fournissent les mesures ; le RGPD fournit l’exigence de les choisir selon le risque et de pouvoir le démontrer."
          }
        ]
      },
      {
        "id": "sanctions-controle",
        "title": "Contrôle et sanctions",
        "blocks": [
          {
            "t": "p",
            "text": "L’autorité de contrôle (en France, la CNIL) dispose de pouvoirs d’enquête et de correction : avertissement, mise en demeure, limitation ou interdiction d’un traitement, ordre de satisfaire les droits d’une personne, et **amendes administratives** (article 83). Deux plafonds existent : jusqu’à **10 millions d’euros ou 2 %** du chiffre d’affaires annuel mondial (le montant le plus élevé) pour certains manquements, dont ceux relatifs aux obligations du responsable et du sous-traitant et à la notification des violations ; jusqu’à **20 millions d’euros ou 4 %** pour d’autres, dont les principes de base, les bases légales, les droits des personnes et les transferts. Le montant dépend de critères comme la gravité, la durée, le caractère intentionnel, les mesures prises pour atténuer le dommage et la coopération."
          },
          {
            "t": "p",
            "text": "Les personnes disposent d’un **droit de réclamation** auprès de l’autorité et d’un **droit à réparation** devant le juge pour le dommage matériel ou moral subi (article 82). Les sanctions pénales nationales peuvent s’y ajouter."
          },
          {
            "t": "callout",
            "kind": "info",
            "title": "Ce que regarde l’autorité",
            "text": "Lors d’un contrôle, les premières questions portent sur le registre, les informations données aux personnes, les contrats de sous-traitance, la gestion des violations, les durées de conservation et les mesures de sécurité. Avoir des preuves à jour change la nature de l’échange."
          }
        ]
      }
    ],
    "useCases": [
      "Un DPO instruit une demande d’accès d’un ancien salarié et coordonne les équipes pour retrouver les données dans le délai d’un mois.",
      "Un chef de projet vérifie avec le DPO si un nouveau système de vidéosurveillance intelligente impose une AIPD.",
      "Un RSSI mène la première heure d’une violation : qualification, évaluation du risque, décision de notifier.",
      "Un acheteur négocie le contrat de sous-traitance d’un fournisseur SaaS en s’assurant des clauses de l’article 28 et du lieu d’hébergement."
    ],
    "commonMistakes": [
      "Choisir le **consentement** par réflexe alors qu’une autre base est plus adaptée, ou l’inverse.",
      "Ne pas **documenter** l’analyse d’une violation non notifiée.",
      "Compter le délai de 72 heures en **jours ouvrés** au lieu de partir de la prise de connaissance.",
      "Croire qu’un **contrat** avec un sous-traitant suffit sans vérifier ses mesures de sécurité ni ses sous-traitants ultérieurs.",
      "Considérer un **transfert** comme anodin parce que le support est assuré depuis l’étranger : l’accès à distance est un transfert."
    ],
    "bestPractices": [
      "Tenir un **registre vivant**, relié aux projets, aux achats et aux sous-traitants.",
      "Préparer une **procédure de violation** avec astreinte, modèle de notification et critères d’évaluation du risque.",
      "Associer le **DPO** dès la conception d’un projet (protection dès la conception).",
      "Écrire les **durées de conservation** et les appliquer par purge technique.",
      "Dater et citer l’**article** qui fonde chaque décision de conformité."
    ],
    "keyPoints": [
      "Six bases légales ; le consentement n’est pas la base par défaut.",
      "Réponse aux droits : un mois, prolongeable de deux dans les conditions prévues.",
      "Registre des traitements : carte de référence, à tenir à jour.",
      "AIPD avant le traitement quand le risque pour les personnes est élevé.",
      "Violation : 72 heures à partir de la prise de connaissance, documentation systématique.",
      "Transfert hors Union : adéquation, garanties appropriées ou dérogation, dans cet ordre de réflexion."
    ]
  },
  "practice": [
    {
      "id": "registre-traitement",
      "kind": "guided",
      "title": "Remplir une fiche de registre",
      "context": [
        {
          "t": "p",
          "text": "Une PME de 120 salariés déploie un **outil de recrutement en ligne** fourni par un éditeur européen. Les candidats déposent un CV et une lettre ; les recruteurs les consultent et les notent. Les candidatures non retenues sont conservées « au cas où »."
        }
      ],
      "steps": [
        "Remplissez les rubriques du registre : finalité, base légale, personnes, données, destinataires, durée de conservation.",
        "Identifiez le sous-traitant et le document contractuel nécessaire.",
        "Critiquez la pratique de conservation « au cas où » et proposez une règle."
      ]
    },
    {
      "id": "violation-portable",
      "kind": "case",
      "title": "Décider de notifier une violation",
      "context": [
        {
          "t": "p",
          "text": "Lundi matin, l’équipe découvre qu’un **bucket de stockage** contenant 8 000 fiches clients (nom, e-mail, adresse, historique de commande) était en accès public depuis trois semaines. Aucune donnée de paiement. Les journaux montrent des accès par des adresses inconnues."
        }
      ],
      "steps": [
        "Qualifiez la violation (confidentialité, intégrité, disponibilité).",
        "Évaluez le risque et décidez des notifications (autorité, personnes).",
        "Listez les actions de contenance et de documentation."
      ]
    },
    {
      "id": "choisir-base-legale",
      "kind": "analysis",
      "title": "Choisir la base légale de trois traitements",
      "context": [
        {
          "t": "p",
          "text": "Pour chacun, indiquez la base légale la plus adaptée et pourquoi : **(a)** conservation des factures clients ; **(b)** envoi d’une lettre d’information optionnelle ; **(c)** journalisation des connexions pour détecter les intrusions."
        }
      ],
      "steps": [
        "Proposez une base légale pour chaque traitement.",
        "Justifiez en une phrase.",
        "Précisez pour (b) ce qui rend le consentement valable."
      ]
    }
  ],
  "questions": questions,
  "resources": [
    {
      "title": "Règlement (UE) 2016/679 — texte officiel",
      "source": "EUR-Lex",
      "url": "https://eur-lex.europa.eu/eli/reg/2016/679/oj"
    },
    {
      "title": "Le règlement européen : principes et ressources",
      "source": "CNIL",
      "url": "https://www.cnil.fr/fr/reglement-europeen-protection-donnees"
    },
    {
      "title": "Lignes directrices et avis",
      "source": "Comité européen de la protection des données",
      "url": "https://www.edpb.europa.eu/"
    }
  ]
};
