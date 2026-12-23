// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.ts — ne pas modifier à la main.
import type { CourseCorrections } from '../../types';

export const corrections: CourseCorrections = {
  courseId: "e-post-quantique-migration",
  questions: {
    "pqm-q1": {
      "type": "single",
      "correct": "a",
      "explanation": "Shor casserait les mécanismes fondés sur la factorisation et le logarithme discret.",
      "whyWrong": {
        "d": "AES-256 et SHA-3 sont seulement affaiblis, non cassés, par Grover.",
        "b": "Les mots de passe affichés relèvent d’une autre menace.",
        "c": "Le support papier d’un certificat n’est pas visé par Shor."
      }
    },
    "pqm-q2": {
      "type": "single",
      "correct": "d",
      "explanation": "On compense en choisissant des clés plus longues, par exemple 256 bits.",
      "whyWrong": {
        "b": "Grover n’offre pas une cassure totale instantanée du symétrique.",
        "c": "Grover ne protège rien, il accélère la recherche exhaustive.",
        "a": "Grover accélère la recherche, son effet est bien réel."
      }
    },
    "pqm-q3": {
      "type": "single",
      "correct": "b",
      "explanation": "Elle concerne les secrets dont la confidentialité doit durer longtemps.",
      "whyWrong": {
        "d": "Supprimer les données ne décrit pas cette stratégie d’adversaire.",
        "c": "Déchiffrer avant transmission n’est pas la stratégie décrite.",
        "a": "La collecte de mots de passe relève d’une autre attaque."
      }
    },
    "pqm-q4": {
      "type": "single",
      "correct": "c",
      "explanation": "Le CBOM étend la nomenclature logicielle aux usages cryptographiques.",
      "whyWrong": {
        "a": "Un CBOM n’est pas un protocole de chiffrement de courriels.",
        "b": "Un CBOM n’est pas un type de carte bancaire.",
        "d": "Un CBOM n’est pas un langage de programmation."
      }
    },
    "pqm-q5": {
      "type": "single",
      "correct": "c",
      "explanation": "FIPS 203 (ML-KEM), FIPS 204 (ML-DSA) et FIPS 205 (SLH-DSA) ont été publiées en août 2024.",
      "whyWrong": {
        "a": "FIPS 140-3 concerne la validation de modules cryptographiques.",
        "d": "FIPS 197 décrit AES et non ML-KEM.",
        "b": "FIPS 186-5 concerne les signatures classiques."
      }
    },
    "pqm-q6": {
      "type": "single",
      "correct": "d",
      "explanation": "Des clés plus longues restituent une marge de sécurité suffisante.",
      "whyWrong": {
        "c": "Des clés de 40 bits seraient dérisoires face à toute attaque.",
        "a": "Doubler les mots de passe ne protège pas les clés.",
        "b": "Supprimer le chiffrement symétrique supprimerait la protection."
      }
    },
    "pqm-q7": {
      "type": "single",
      "correct": "a",
      "explanation": "Un secret à longue durée de vie est exposé dès aujourd’hui à une récolte.",
      "whyWrong": {
        "c": "Une machine capable de casser RSA n’est pas déployée partout.",
        "b": "La cryptographie actuelle reste utilisée et utile aujourd’hui.",
        "d": "La date d’arrivée reste incertaine, c’est le point de départ."
      }
    },
    "pqm-q8": {
      "type": "single",
      "correct": "b",
      "explanation": "La découverte croise plusieurs sources et se tient à jour en continu.",
      "whyWrong": {
        "c": "Le nom d’une entreprise ne renseigne pas sur ses algorithmes.",
        "a": "Attendre un signalement laisse l’inventaire incomplet.",
        "d": "Une brochure commerciale ne reflète pas les configurations réelles."
      }
    },
    "pqm-q9": {
      "type": "single",
      "correct": "a",
      "explanation": "Alimenté par les pipelines de développement et des scans, il reste vivant.",
      "whyWrong": {
        "c": "Un inventaire est destiné à être utilisé pour décider.",
        "d": "Un inventaire utile contient des détails exploitables.",
        "b": "La cryptographie et son usage évoluent, d’où la mise à jour."
      }
    },
    "pqm-q10": {
      "type": "single",
      "correct": "d",
      "explanation": "On croise durée de vie du secret, exposition et difficulté de migration.",
      "whyWrong": {
        "a": "Une donnée sans valeur durable ne justifie pas la priorité maximale.",
        "c": "Une donnée ni transmise ni stockée n’est pas exposée à la récolte.",
        "b": "Un propriétaire inconnu est un problème d’inventaire, pas un critère de priorité."
      }
    },
    "pqm-q11": {
      "type": "single",
      "correct": "c",
      "explanation": "Le risque porte surtout sur l’échange de clés ; les signatures exigent la capacité au moment de la falsification.",
      "whyWrong": {
        "a": "La falsification de signature suppose la capacité au moment de l’attaque.",
        "b": "L’expiration d’un certificat est un incident d’exploitation.",
        "d": "La perte d’un badge relève de la sécurité physique."
      }
    },
    "pqm-q12": {
      "type": "single",
      "correct": "b",
      "explanation": "ML-KEM remplace les échanges de clés classiques fondés sur RSA ou Diffie-Hellman face à la menace quantique.",
      "whyWrong": {
        "d": "SHA-256 est une fonction de hachage, elle n’encapsule pas de clé.",
        "c": "AES-GCM est un chiffrement symétrique authentifié, pas un mécanisme d’encapsulation.",
        "a": "CRC32 détecte des erreurs, il n’a aucun rôle cryptographique."
      }
    },
    "pqm-q13": {
      "type": "single",
      "correct": "a",
      "explanation": "LMS et XMSS imposent une gestion rigoureuse de l’état pour éviter toute réutilisation.",
      "whyWrong": {
        "b": "Ces schémas utilisent bien des clés.",
        "c": "Leur rapidité n’est pas la raison de la rigueur demandée.",
        "d": "Le NIST a publié ces schémas, il ne les interdit pas."
      }
    },
    "pqm-q14": {
      "type": "single",
      "correct": "d",
      "explanation": "Cela a un impact sur la latence, les protocoles et l’embarqué.",
      "whyWrong": {
        "b": "Ces mécanismes utilisent bien des clés.",
        "a": "Ils s’appliquent aux systèmes numériques, pas au papier.",
        "c": "Plusieurs normes sont publiées, même si d’autres sont en cours."
      }
    },
    "pqm-q15": {
      "type": "single",
      "correct": "b",
      "explanation": "Il réduit le risque pendant la transition, au prix d’un volume et d’une complexité accrus.",
      "whyWrong": {
        "d": "Le mode hybride conserve la cryptographie classique.",
        "a": "Il augmente généralement les tailles, il ne les réduit pas.",
        "c": "Il n’exonère d’aucun test de performance ni d’interopérabilité."
      }
    },
    "pqm-q16": {
      "type": "single",
      "correct": "c",
      "explanation": "Le pilote révèle incompatibilités, latence et besoins de retour arrière.",
      "whyWrong": {
        "a": "Une bascule en une nuit empêche tout retour arrière.",
        "b": "Supprimer immédiatement les anciens algorithmes rompt avec partenaires et équipements.",
        "d": "Une implémentation maison multiplie les failles possibles."
      }
    },
    "pqm-q17": {
      "type": "single",
      "correct": "b",
      "explanation": "Une exception se consigne avec une échéance et des mesures compensatoires.",
      "whyWrong": {
        "d": "Ignorer un matériel difficile laisse le risque sans propriétaire.",
        "c": "Ne pas l’inventorier rend l’exception invisible.",
        "a": "L’exposer davantage aggrave le risque au lieu de le réduire."
      }
    },
    "pqm-q18": {
      "type": "single",
      "correct": "c",
      "explanation": "L’histoire (MD5, SHA-1, SSL) montre que les algorithmes sont retirés un jour.",
      "whyWrong": {
        "a": "La cryptoagilité vise justement à pouvoir changer.",
        "d": "Elle ne supprime pas la cryptographie.",
        "b": "Inventer son propre algorithme est une mauvaise pratique."
      }
    },
    "pqm-q19": {
      "type": "single",
      "correct": "d",
      "explanation": "On exige aussi la feuille de route cryptographique du tiers, car l’exposition passe par sa chaîne de stockage.",
      "whyWrong": {
        "a": "Des données longue durée ne justifient pas une basse priorité.",
        "b": "Déléguer le stockage ne délègue pas la responsabilité.",
        "c": "Un certificat court se renouvelle vite, ce qui diffère des archives."
      }
    },
    "pqm-q20": {
      "type": "single",
      "correct": "a",
      "explanation": "Le plan présente plusieurs défauts : pas de pilote, pas de retour arrière, dépendance à un algorithme récent.",
      "whyWrong": {
        "b": "Un plan sans pilote ni retour arrière présente des risques réels.",
        "c": "Une réunion supplémentaire ne corrige aucun défaut du plan.",
        "d": "Supprimer les tests augmente les risques de panne."
      }
    },
    "pqm-q21": {
      "type": "single",
      "correct": "c",
      "explanation": "Une cryptographie codée en dur freine toute migration future ; elle se corrige par abstraction et configuration.",
      "whyWrong": {
        "a": "La cryptographie codée en dur est un frein, pas un atout.",
        "d": "Elle a une forte incidence sur le coût d’une migration.",
        "b": "Aucune obligation légale n’interdit de modifier ce code."
      }
    },
    "pqm-q22": {
      "type": "single",
      "correct": "d",
      "explanation": "Les documents évoluent : une version provisoire peut être remplacée, d’où l’exigence de les dater.",
      "whyWrong": {
        "c": "Un calendrier peut changer entre version provisoire et finale.",
        "b": "Inventer une date interne n’a aucune valeur de référence.",
        "a": "Les organismes de référence sont la source à consulter."
      }
    },
    "pqm-q23": {
      "type": "multi",
      "correct": [
        "b",
        "c",
        "d"
      ],
      "explanation": "Protocoles, certificats, bibliothèques, matériels et fournisseurs sont recensés. La couleur des câbles n’a pas d’intérêt.",
      "whyWrong": {
        "a": "La couleur des câbles n’a aucun lien avec l’inventaire cryptographique."
      }
    },
    "pqm-q24": {
      "type": "multi",
      "correct": [
        "b",
        "c",
        "d"
      ],
      "explanation": "Durée de vie, exposition, criticité et difficulté guident la priorité. Une préférence esthétique n’en fait pas partie.",
      "whyWrong": {
        "a": "Une préférence esthétique n’est pas un critère de risque."
      }
    },
    "pqm-q25": {
      "type": "multi",
      "correct": [
        "a",
        "b",
        "c"
      ],
      "explanation": "ML-KEM (FIPS 203), ML-DSA (FIPS 204) et SLH-DSA (FIPS 205). MD5 renforcé n’existe pas dans ces normes.",
      "whyWrong": {
        "d": "MD5 est obsolète et n’a pas été normalisé dans cette série."
      }
    },
    "pqm-q26": {
      "type": "multi",
      "correct": [
        "b",
        "c",
        "d"
      ],
      "explanation": "Pilote, hybride, retour arrière et vérification sont attendus. Supprimer la surveillance serait imprudent.",
      "whyWrong": {
        "a": "Supprimer la surveillance empêche de détecter les problèmes de la migration."
      }
    },
    "pqm-q27": {
      "type": "multi",
      "correct": [
        "a",
        "c",
        "d"
      ],
      "explanation": "Abstraction, configuration et rotation favorisent l’agilité. Le code en dur la détruit.",
      "whyWrong": {
        "b": "Le code en dur rend le changement d’algorithme coûteux."
      }
    },
    "pqm-q28": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Grover réduit environ de moitié le niveau de sécurité ; AES-256 garde une marge importante."
    },
    "pqm-q29": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Un adversaire peut capter et stocker aujourd’hui des échanges pour les déchiffrer plus tard."
    },
    "pqm-q30": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Sans inventaire, on oublie le code en dur, les dépendances et les fournisseurs."
    },
    "pqm-q31": {
      "type": "truefalse",
      "correct": false,
      "explanation": "On privilégie des bibliothèques éprouvées et validées, avec des tests."
    },
    "pqm-q32": {
      "type": "truefalse",
      "correct": true,
      "explanation": "La sécurité reste assurée tant que l’un des deux résiste, au prix de volume et de complexité."
    },
    "pqm-q33": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Les documents évoluent (versions finales, dates) ; ils sont datés et à vérifier avant décision."
    },
    "pqm-q34": {
      "type": "truefalse",
      "correct": true,
      "explanation": "La confiance doit tenir pendant toute la durée de vie du matériel et de ses mises à jour."
    },
    "pqm-q35": {
      "type": "short",
      "accepted": [
        "cbom",
        "CBOM"
      ],
      "explanation": "Le CBOM étend la nomenclature logicielle aux usages cryptographiques."
    },
    "pqm-q36": {
      "type": "short",
      "accepted": [
        "shor",
        "Shor",
        "algorithme de shor"
      ],
      "explanation": "L’algorithme de Shor casserait factorisation et logarithme discret sur une machine suffisamment puissante."
    },
    "pqm-q37": {
      "type": "short",
      "accepted": [
        "ml-kem",
        "mlkem",
        "ml kem",
        "ML-KEM"
      ],
      "explanation": "FIPS 203 spécifie ML-KEM, mécanisme d’encapsulation de clé publié par le NIST en août 2024."
    },
    "pqm-q38": {
      "type": "short",
      "accepted": [
        "cryptoagilité",
        "cryptoagilite",
        "agilité cryptographique",
        "agilite cryptographique",
        "crypto-agilité"
      ],
      "explanation": "La cryptoagilité est une condition de survie face à l’évolution des algorithmes."
    },
    "pqm-q39": {
      "type": "open",
      "model": "Je classe en premier les archives médicales : confidentialité de très longue durée et stockage chez un tiers, donc exposition à la récolte. Je vérifie leurs algorithmes, j’exige la feuille de route du tiers et j’évalue du symétrique robuste en clés de 256 bits et des mécanismes post-quantiques. Deuxième, le firmware signé : quinze ans de vie et mises à jour difficiles, donc un mécanisme de signature adapté et une racine de confiance remplaçable. Troisième, la messagerie interne, à surveiller, puis les certificats courts, plus simples à migrer. Je consigne les hypothèses et les revois.",
      "criteria": [
        "Le classement est justifié par durée de vie et exposition.",
        "Les actions pour les deux premiers usages sont précises.",
        "La feuille de route du tiers est mentionnée.",
        "Les hypothèses sont explicitées."
      ],
      "explanation": "La priorité vient de la durée de vie du secret, de l’exposition et de la difficulté de migration."
    },
    "pqm-q40": {
      "type": "open",
      "model": "J’inventorie les accès et le trafic, je confirme la priorité haute, puis je lance un pilote sur un site avec mesure de latence et de débit et test d’interopérabilité avec le client. Je déploie par vagues avec possibilité de retour au mode classique, je mets à jour la PKI et les passerelles, et je documente les exceptions pour le matériel qui ne peut pas être mis à jour avec un plan de remplacement. J’utilise des bibliothèques éprouvées et je suis les indicateurs de couverture.",
      "criteria": [
        "L’inventaire et la priorité sont cités.",
        "Pilote, mesures et interopérabilité sont décrits.",
        "Les vagues et le retour arrière sont prévus.",
        "Les exceptions et les bibliothèques éprouvées sont mentionnées."
      ],
      "explanation": "Une migration est progressive, hybride, mesurée et réversible."
    },
    "pqm-q41": {
      "type": "single",
      "correct": "b",
      "explanation": "Les données à longue durée de vie peuvent être enregistrées maintenant et déchiffrées plus tard.",
      "whyWrong": {
        "c": "Sa valeur disparaît après quelques minutes.",
        "d": "Les données captées aujourd’hui resteront.",
        "a": "La priorité suit la durée de protection."
      }
    },
    "pqm-q42": {
      "type": "truefalse",
      "correct": false,
      "explanation": "La cryptographie est aussi dans les VPN, le code, les signatures, les sauvegardes et les équipements."
    }
  },
};
