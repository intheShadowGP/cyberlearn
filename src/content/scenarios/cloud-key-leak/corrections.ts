import type { ScenarioCorrections } from '../../scenarios';

export const corrections: ScenarioCorrections = {
  "scenarioId": "cloud-key-leak",
  "questions": {
    "sc-ckl-q1": {
      "type": "short",
      "accepted": [
        "198.51.100.20"
      ],
      "explanation": "La source 1 indique que l'identité s'exécute habituellement depuis **198.51.100.20** (l'exécuteur du pipeline). Connaître cette ligne de base est ce qui permet de reconnaître que `203.0.113.77` est une origine anormale.",
      "refs": [
        "Source 1 (synthèse de l’alerte)"
      ]
    },
    "sc-ckl-q2": {
      "type": "single",
      "correct": "c",
      "explanation": "La ligne de base (source 1) place `ci-deploy` sur `198.51.100.20` et en `eu-west-1`. Des appels depuis `203.0.113.77` et dans trois régions sont un écart net. Un seul indice isolé (un nom, un résultat, une lecture) ne suffit pas à conclure.",
      "whyWrong": {
        "a": "Un résultat OK est aussi celui d’un usage légitime.",
        "b": "Un appel de lecture se produit aussi en usage normal.",
        "d": "Un compte technique est légitime : son nom n’indique rien."
      },
      "refs": [
        "Sources 1 et 2 recoupées"
      ]
    },
    "sc-ckl-q3": {
      "type": "single",
      "correct": "d",
      "explanation": "Créer une clé d'accès pour un autre utilisateur donne à l'attaquant un accès qui survit à la révocation de `ci-deploy` : c'est de la **persistance**. Cette clé doit être révoquée en même temps que la première.",
      "whyWrong": {
        "a": "La création d’une clé n’est pas une lecture de facturation.",
        "b": "Le déploiement ne passe pas par la création de clés pour un autre compte.",
        "c": "Une rotation planifiée viendrait de l’équipe, pas d’une adresse inconnue."
      },
      "refs": [
        "MITRE ATT&CK T1098.001 (Account Manipulation: Additional Cloud Credentials)"
      ]
    },
    "sc-ckl-q4": {
      "type": "single",
      "correct": "c",
      "explanation": "Des dizaines de machines puissantes lancées en quelques minutes dans des régions non utilisées, depuis une adresse inconnue, avec un coût multiplié, sont la signature d'un **détournement de calcul** (typiquement du minage de cryptomonnaie).",
      "whyWrong": {
        "a": "Une montée en charge normale ne se fait pas depuis une adresse inconnue.",
        "b": "Un test de reprise serait annoncé et utiliserait l’identité habituelle.",
        "d": "La facture suit les machines lancées : ce n’est pas une erreur."
      },
      "refs": [
        "MITRE ATT&CK T1496 (Resource Hijacking)"
      ]
    },
    "sc-ckl-q5": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Le refus signifie qu'un contrôle a tenu, pas que l'attaque est limitée. La tentative révèle une **intention d'évasion** (désactiver la journalisation) et les autres appels ont abouti : clé créée, machines lancées. Il faut vérifier que la piste de journalisation est intacte et traiter l'incident comme actif.",
      "refs": [
        "MITRE ATT&CK T1562.008 (Impair Defenses: Disable or Modify Cloud Logs)"
      ]
    },
    "sc-ckl-q6": {
      "type": "multi",
      "correct": [
        "b",
        "c",
        "d"
      ],
      "explanation": "Le confinement proportionné coupe d'abord les accès de l'attaquant (les **deux** clés), puis arrête les machines frauduleuses en préservant les preuves (journaux, disques). Supprimer le compte entier détruirait les preuves et l'activité légitime.",
      "whyWrong": {
        "a": "Supprimer le compte de production interrompt les services et détruit les preuves : c’est disproportionné."
      },
      "refs": [
        "NIST SP 800-61r2, phase « Confinement, éradication, rétablissement »"
      ]
    },
    "sc-ckl-q7": {
      "type": "single",
      "correct": "d",
      "explanation": "La cause est une clé durable, très permissive (`*`), publiée dans un dépôt. Les jetons de courte durée, le moindre privilège et l'analyse de secrets avant publication réduisent la probabilité et l'impact. Interdire les dépôts publics, changer de région ou couper la journalisation ne traitent pas la cause.",
      "whyWrong": {
        "a": "Interdire les dépôts publics est disproportionné et n’empêche pas les fuites par d’autres canaux.",
        "b": "Couper la journalisation supprime la capacité de détecter et d’enquêter.",
        "c": "La région par défaut ne protège pas une clé déjà exposée."
      },
      "refs": [
        "Bonnes pratiques : identités de charge de travail, moindre privilège"
      ]
    }
  },
  "debrief": [
    {
      "t": "p",
      "text": "**Reconstitution.** La clé de longue durée de `ci-deploy` a été publiée dans un dépôt public (source 3). Six jours plus tard, un tiers l'utilise depuis `203.0.113.77` : reconnaissance (`ListBuckets`, `ListUsers`), **persistance** (clé créée pour `svc-report`), **détournement de calcul** (80 machines dans deux régions) et tentative d'**évasion** (`StopLogging`, refusée)."
    },
    {
      "t": "list",
      "ordered": true,
      "items": [
        "**Accès initial** : identifiants valides exposés dans un dépôt (T1552.001, T1078.004).",
        "**Découverte** : listage des compartiments et des utilisateurs.",
        "**Persistance** : seconde clé d’accès (T1098.001).",
        "**Impact** : détournement de ressources de calcul (T1496).",
        "**Évasion** : tentative de désactivation de la journalisation (T1562.008)."
      ]
    },
    {
      "t": "callout",
      "kind": "key",
      "text": "La démarche : repérer l'écart avec la **ligne de base**, lire les actions comme des **intentions** (reconnaissance, persistance, impact, évasion), puis confiner de façon **proportionnée** — révoquer *toutes* les clés de l'attaquant et arrêter les machines sans détruire les preuves."
    },
    {
      "t": "p",
      "text": "**Prévention** : identités fédérées et jetons éphémères plutôt que clés durables, droits limités aux actions nécessaires, analyse de secrets avant publication, alertes de coût et de nouvelles régions, journalisation protégée dans un compte séparé."
    }
  ]
};
