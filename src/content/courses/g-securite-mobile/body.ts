import type { CourseBody } from '../../types';
import { questions } from './questions';

export const body: CourseBody = {
  "courseId": "g-securite-mobile",
  "lesson": {
  "intro": "Un téléphone réunit des messages, des photos, des moyens de paiement et souvent le second facteur d’authentification. Il se perd, se vole, se connecte à des réseaux inconnus et exécute des applications de milliers d’auteurs. Le système protège beaucoup, mais il ne peut pas corriger une application qui écrit un jeton en clair ou fait confiance à tout ce qu’elle reçoit. Ce cours s’adresse à qui développe, teste ou achète une application mobile, avec une règle : on n’analyse que les applications que l’on possède ou pour lesquelles on a une autorisation écrite. Les exemples sont fictifs et se reproduisent sur un appareil de test.",
  "sections": [
    {
      "id": "modele",
      "title": "Le modèle de protection du téléphone",
      "blocks": [
        {
          "t": "p",
          "text": "Android et iOS isolent chaque application dans un bac à sable : elle dispose de son propre espace de fichiers et ne lit pas celui des autres. Sur Android, cet isolement s’appuie sur des identifiants utilisateur Linux distincts et sur SELinux. Une application n’accède à la caméra, à la position ou aux contacts qu’avec une permission, dont les plus sensibles sont demandées pendant l’utilisation et peuvent être retirées."
        },
        {
          "t": "def",
          "term": "Bac à sable",
          "text": "cloisonnement imposé par le système qui limite une application à ses propres ressources et aux accès qu’on lui a accordés."
        },
        {
          "t": "p",
          "text": "Les applications sont signées. La signature garantit qu’une mise à jour vient du même détenteur de clé que la version installée, pas que le code est honnête. La perte ou le vol d’une clé de signature est donc un incident grave. Les magasins officiels appliquent des contrôles, mais des applications malveillantes les franchissent parfois, et l’installation depuis une source inconnue supprime ce filtre."
        },
        {
          "t": "p",
          "text": "Le chiffrement de l’appareil protège les données d’un téléphone éteint ou verrouillé, à condition qu’un code de déverrouillage solide existe. Un appareil débridé, dit *rooté* sur Android ou *jailbreaké* sur iOS, affaiblit les garanties du bac à sable. Une application peut tenter de le détecter, mais cette détection se contourne : elle ralentit un attaquant et ne doit pas être la seule défense d’une donnée."
        },
        {
          "t": "table",
          "head": [
            "Protection",
            "Ce qu’elle couvre",
            "Ce qu’elle ne couvre pas"
          ],
          "rows": [
            [
              "Bac à sable",
              "Lecture par une autre application",
              "Défauts de votre propre code"
            ],
            [
              "Signature",
              "Mise à jour par un tiers",
              "Intentions de l’auteur"
            ],
            [
              "Chiffrement de l’appareil",
              "Téléphone perdu et verrouillé",
              "Application ouverte et compromise"
            ]
          ]
        }
      ]
    },
    {
      "id": "donnees",
      "title": "Stocker les données sans les exposer",
      "blocks": [
        {
          "t": "p",
          "text": "La meilleure protection d’une donnée est de ne pas la conserver. Demandez, pour chaque élément : est-il nécessaire hors ligne, pendant combien de temps, et que se passe-t-il s’il fuit ? Ce qui doit rester va dans l’espace privé de l’application, jamais dans un stockage partagé. Les secrets courts, comme un jeton de rafraîchissement ou une clé, sont protégés par le trousseau iOS ou par des clés gérées dans Android Keystore."
        },
        {
          "t": "def",
          "term": "Android Keystore",
          "text": "service qui génère et conserve des clés utilisables par l’application sans que leur valeur lui soit remise, avec une protection matérielle lorsque l’appareil la propose."
        },
        {
          "t": "p",
          "text": "Les fuites les plus courantes ne viennent pas de la base de données mais des copies involontaires : journaux de débogage, captures d’écran du sélecteur d’applications, presse-papiers, cache du clavier, sauvegarde automatique et rapports de plantage envoyés à un tiers. Chacune doit être examinée. Un jeton écrit dans un journal « pour déboguer » y reste souvent jusqu’à la version publiée."
        },
        {
          "t": "code",
          "lang": "kotlin",
          "code": "// À proscrire : secret lisible dans les journaux et les préférences\nLog.d(\"auth\", \"token=$token\")\nprefs.edit().putString(\"token\", token).apply()\n\n// Préférer : chiffrer avec une clé non exportable du Keystore,\n// puis ne conserver que le texte chiffré dans l’espace privé",
          "caption": "Exemple Android de ce qu’il faut corriger"
        },
        {
          "t": "p",
          "text": "Une clé ou un mot de passe inscrit dans le code n’est pas un secret : l’application est entre les mains de l’utilisateur et peut être décompilée. L’obfuscation retarde la lecture sans l’empêcher. Une clé d’un service payant ou d’administration doit rester sur votre serveur, qui appelle le service pour le compte de l’utilisateur authentifié. Si une clé embarquée a été publiée, la retirer du code ne suffit pas : il faut la révoquer."
        }
      ]
    },
    {
      "id": "echanges",
      "title": "Communications et authentification",
      "blocks": [
        {
          "t": "p",
          "text": "Tous les échanges passent par TLS avec vérification du certificat et du nom. Android bloque par défaut le trafic en clair pour les applications qui visent les versions récentes, et iOS applique *App Transport Security*. Les exceptions ajoutées pendant le développement, comme un attribut `usesCleartextTraffic=\"true\"` ou l’acceptation de tous les certificats, sont des défauts classiques qui survivent en production."
        },
        {
          "t": "def",
          "term": "Épinglage de certificat",
          "text": "restriction par laquelle l’application n’accepte que certaines clés ou autorités pour un serveur donné, au-delà du magasin du système."
        },
        {
          "t": "p",
          "text": "L’épinglage réduit le risque d’un certificat frauduleux mais crée un risque de panne : si la clé change sans clé de secours prévue, l’application installée ne se connecte plus. Il se décide pour des applications à fort enjeu, avec une procédure de rotation testée. Il ne remplace ni la validation normale, ni l’autorisation côté serveur, et un utilisateur maître de son appareil peut le désactiver."
        },
        {
          "t": "p",
          "text": "Pour se connecter avec un fournisseur d’identité, une application native utilise le navigateur du système et le flux à code d’autorisation avec PKCE, comme le recommande la RFC 8252. Une vue web intégrée permettrait à l’application de lire le mot de passe saisi. La biométrie locale déverrouille une clé ou une session sur l’appareil ; elle ne prouve rien au serveur tant qu’elle n’est pas liée à une opération cryptographique que celui-ci vérifie."
        },
        {
          "t": "p",
          "text": "Le serveur reste le seul juge : prix, droits, solde et limites sont vérifiés chez lui. Une application modifiée peut envoyer n’importe quelle requête, ce qui ramène à la sécurité des API. Les jetons doivent être courts, révocables et liés à l’utilisateur, et la déconnexion doit les invalider côté serveur, pas seulement les effacer du téléphone."
        }
      ]
    },
    {
      "id": "entrees",
      "title": "Les points d’entrée de l’application",
      "blocks": [
        {
          "t": "p",
          "text": "Une application reçoit des données d’autres applications et de liens. Sur Android, une activité, un service, un récepteur ou un fournisseur de contenu marqué `android:exported=\"true\"` peut être sollicité par toute application, sauf si une permission le protège. N’exportez que le nécessaire, et traitez chaque donnée reçue comme non fiable : type, longueur, valeurs attendues et droit de l’appelant."
        },
        {
          "t": "code",
          "lang": "xml",
          "code": "<activity android:name=\".AdminExportActivity\"\n          android:exported=\"true\" />\n\n<provider android:name=\".NotesProvider\"\n          android:authorities=\"test.exemple.notes\"\n          android:exported=\"false\" />",
          "caption": "Une activité sensible exposée à toutes les applications (fictif)"
        },
        {
          "t": "p",
          "text": "Les liens profonds ouvrent un écran précis. Un schéma personnalisé, du type `monapp://`, peut être déclaré par plusieurs applications : il ne doit jamais transporter un secret. Les liens vérifiés, *App Links* sur Android et *Universal Links* sur iOS, associent l’application à un domaine que vous contrôlez. Même vérifié, un lien reste une entrée : il ne doit pas déclencher seul un paiement ou un changement de compte."
        },
        {
          "t": "p",
          "text": "Les vues web méritent la même rigueur. Charger une page distante tout en exposant au JavaScript des fonctions natives donne à cette page, ou à qui la modifie, les pouvoirs de l’application. Limitez les domaines chargés, désactivez l’accès aux fichiers locaux quand il n’est pas utile, et n’exposez aucune fonction native à un contenu que vous ne maîtrisez pas."
        }
      ]
    },
    {
      "id": "donnees-perso",
      "title": "Vie privée, dépendances et livraison",
      "blocks": [
        {
          "t": "p",
          "text": "Une application mobile collecte facilement plus qu’il ne faut : identifiants de l’appareil, position précise, liste de contacts, statistiques d’usage envoyées par une bibliothèque publicitaire. Pour chaque collecte, notez la finalité, la base qui l’autorise, la durée de conservation et le destinataire. Le RGPD demande de ne traiter que les données nécessaires, et les magasins exigent une déclaration de collecte qui doit correspondre au comportement réel, constaté en observant les échanges."
        },
        {
          "t": "p",
          "text": "La chaîne de construction fait partie de la surface d’attaque. La clé de signature de publication doit être gardée hors du dépôt de code, avec un accès restreint et une procédure en cas de perte. Les dépendances sont épinglées à des versions connues, inventoriées et surveillées. La version destinée au magasin est construite par la chaîne, pas sur le poste d’un développeur, et ses réglages sont vérifiés automatiquement : débogage désactivé, trafic en clair interdit, composants exportés conformes à la liste attendue."
        },
        {
          "t": "callout",
          "kind": "tip",
          "title": "Un contrôle simple à automatiser",
          "text": "Faites échouer la construction si le manifeste final contient un composant exporté absent d’une liste approuvée. Le contrôle porte sur le manifeste fusionné, car une bibliothèque peut ajouter ses propres composants et permissions."
        },
        {
          "t": "p",
          "text": "Enfin, préparez la réponse aux défauts découverts après publication. Les utilisateurs ne mettent pas tous à jour, et une version vulnérable reste installée des mois. Le serveur doit pouvoir refuser les versions trop anciennes, révoquer des jetons et désactiver une fonction à distance. Publiez un moyen de signaler une vulnérabilité, et tenez un registre des versions distribuées avec leurs composants pour savoir rapidement qui est touché."
        }
      ]
    },
    {
      "id": "revue",
      "title": "Conduire une revue d’application",
      "blocks": [
        {
          "t": "p",
          "text": "Le référentiel OWASP MASVS organise les exigences par domaines : stockage, cryptographie, authentification, réseau, interaction avec la plateforme, code, résistance à la rétro-ingénierie et vie privée. Le guide de test associé, MASTG, décrit comment les vérifier. On fixe d’abord le niveau d’exigence selon les données et les fonctions : un catalogue de produits et une application bancaire n’appellent pas le même effort."
        },
        {
          "t": "p",
          "text": "Une revue combine lecture de la configuration, lecture du code, observation sur un appareil de test avec des comptes fictifs, et examen des échanges avec le serveur. Dans le fichier `AndroidManifest.xml`, on relève les permissions, les composants exportés, les attributs `debuggable` et `allowBackup`, et la configuration réseau. Sur iOS, on lit `Info.plist` et les exceptions de transport."
        },
        {
          "t": "example",
          "title": "Rédiger un constat exploitable",
          "blocks": [
            {
              "t": "p",
              "text": "« Le jeton de session est écrit dans le journal à chaque connexion (version 3.2, écran de connexion). Une personne ayant accès au journal peut reprendre la session pendant sa durée de validité de trente jours. Supprimer l’écriture, ajouter un contrôle en intégration continue, réduire la durée du jeton et révoquer les jetons émis. » Le constat donne la preuve, l’impact, la condition d’exploitation et la correction."
            }
          ]
        },
        {
          "t": "p",
          "text": "La gravité tient compte de la condition : lire un fichier privé exige souvent un appareil compromis ou une sauvegarde, tandis qu’un composant exporté s’attaque depuis une simple application installée. Vérifiez aussi les bibliothèques tierces, qui héritent des permissions de votre application et peuvent collecter des données sans que vous l’ayez voulu. Tenez leur inventaire et lisez leurs déclarations de collecte."
        }
      ]
    }
  ],
  "useCases": [
    "Une équipe vérifie avant publication qu’aucun composant sensible n’est exporté et que le mode débogage est désactivé.",
    "Un acheteur demande à un éditeur les preuves de revue de l’application qui traitera les données de ses salariés.",
    "Un analyste examine une application interne après la perte d’un téléphone pour savoir quelles données étaient lisibles."
  ],
  "commonMistakes": [
    "Placer une clé secrète dans l’application en comptant sur l’obfuscation.",
    "Accepter tous les certificats pendant les tests et publier ainsi.",
    "Faire confiance à un contrôle réalisé uniquement sur le téléphone.",
    "Laisser des jetons ou des données personnelles dans les journaux."
  ],
  "bestPractices": [
    "Ne conserver sur l’appareil que les données nécessaires, et les protéger avec le trousseau ou le Keystore.",
    "N’exporter aucun composant sans besoin et valider chaque entrée.",
    "Vérifier la configuration de la version publiée, pas seulement le code source.",
    "Prévoir la révocation : jetons, clés et version minimale acceptée par le serveur."
  ],
  "keyPoints": [
    "Le bac à sable protège des autres applications, pas de vos propres erreurs.",
    "Tout ce qui est dans l’application peut être lu par son détenteur.",
    "Liens, intentions et vues web sont des entrées non fiables.",
    "Les droits et les montants se décident sur le serveur."
  ]
},
  "practice": [
  {
    "id": "inventaire",
    "kind": "guided",
    "title": "Cartographier les données d’une application",
    "context": [
      {
        "t": "p",
        "text": "Une application de notes de frais enregistre des justificatifs, le nom du salarié, un jeton de session et la dernière position."
      }
    ],
    "steps": [
      "Pour chaque donnée, dire si elle doit rester sur l’appareil.",
      "Indiquer son emplacement et sa protection.",
      "Lister trois copies involontaires à vérifier."
    ]
  },
  {
    "id": "manifeste",
    "kind": "analysis",
    "labId": "mobile-manifest-lab",
    "title": "Relire la configuration d’une application",
    "context": [
      {
        "t": "p",
        "text": "Ouvrez le laboratoire associé : manifeste, configuration réseau et extrait de journal d’une application fictive."
      }
    ],
    "steps": [
      "Relever les réglages dangereux.",
      "Les classer par condition d’exploitation.",
      "Proposer les corrections."
    ]
  },
  {
    "id": "cas",
    "kind": "case",
    "title": "Cas pratique : une clé de paiement dans l’application publiée",
    "context": [
      {
        "t": "p",
        "text": "Un chercheur signale qu’une clé secrète de votre prestataire de paiement figure dans l’application disponible au magasin."
      }
    ],
    "steps": [
      "Dire quoi faire dans l’heure.",
      "Proposer l’architecture corrigée.",
      "Indiquer comment traiter les anciennes versions."
    ]
  }
],
  "questions": questions,
  "resources": [
  {
    "title": "OWASP MASVS et MASTG",
    "source": "OWASP",
    "url": "https://mas.owasp.org/"
  },
  {
    "title": "Android : conseils de sécurité pour les développeurs",
    "source": "Android Developers",
    "url": "https://developer.android.com/privacy-and-security/security-tips"
  },
  {
    "title": "Android Keystore",
    "source": "Android Developers",
    "url": "https://developer.android.com/privacy-and-security/keystore"
  },
  {
    "title": "RFC 8252 : OAuth 2.0 pour les applications natives",
    "source": "IETF",
    "url": "https://www.rfc-editor.org/rfc/rfc8252"
  }
]
};
