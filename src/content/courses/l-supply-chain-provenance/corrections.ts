// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.ts — ne pas modifier à la main.
import type { CourseCorrections } from '../../types';

export const corrections: CourseCorrections = {
  courseId: "l-supply-chain-provenance",
  questions: {
    "scp-q1": {
      "type": "single",
      "correct": "a",
      "explanation": "On atteint tous ceux qui dépendent de l’élément compromis (dépendance, outil, serveur de construction), sans toucher directement à leur code.",
      "whyWrong": {
        "b": "Le vol d’un ordinateur est une atteinte physique, non une attaque de chaîne.",
        "d": "Saturer un site est un déni de service, non une attaque de chaîne.",
        "c": "Le hameçonnage cible un salarié, pas un élément en amont de la livraison."
      }
    },
    "scp-q2": {
      "type": "single",
      "correct": "c",
      "explanation": "La provenance est un ensemble d’informations vérifiables qui remontent l’artefact jusqu’à son origine.",
      "whyWrong": {
        "b": "Un prix de licence n’est pas une information de provenance.",
        "d": "Le nombre d’utilisateurs n’est pas une information de provenance.",
        "a": "La couleur d’interface n’est pas une information de provenance."
      }
    },
    "scp-q3": {
      "type": "single",
      "correct": "d",
      "explanation": "Les dépendances transitives forment la majeure partie de la surface et doivent être inventoriées.",
      "whyWrong": {
        "b": "Le rythme d’installation ne définit pas une dépendance transitive.",
        "c": "Une dépendance écrite en interne n’est pas transitive par nature.",
        "a": "Une dépendance supprimée n’est plus une dépendance."
      }
    },
    "scp-q4": {
      "type": "single",
      "correct": "b",
      "explanation": "Cosign signe et vérifie ; Fulcio émet des certificats éphémères ; Rekor est le journal de transparence.",
      "whyWrong": {
        "d": "Fulcio est l’autorité de certification, non le client de signature.",
        "a": "Rekor est le journal de transparence, non l’outil de signature.",
        "c": "SPDX est un format de SBOM, non un outil de Sigstore."
      }
    },
    "scp-q5": {
      "type": "single",
      "correct": "d",
      "explanation": "La SBOM est un inventaire structuré et lisible par machine des composants d’un artefact.",
      "whyWrong": {
        "c": "Une sauvegarde de bases de données n’est pas ce que désigne la SBOM.",
        "b": "Un système d’opérations de serveurs n’est pas ce que désigne la SBOM.",
        "a": "Un standard de bureautique n’est pas ce que désigne la SBOM."
      }
    },
    "scp-q6": {
      "type": "single",
      "correct": "c",
      "explanation": "La parade passe par des espaces de noms, un dépôt interne prioritaire et des sources explicitement configurées.",
      "whyWrong": {
        "b": "Oublier un mot de passe n’est pas une confusion de dépendance.",
        "a": "Une panne de serveur n’est pas une confusion de dépendance.",
        "d": "Une duplication de code n’est pas une confusion de dépendance."
      }
    },
    "scp-q7": {
      "type": "single",
      "correct": "a",
      "explanation": "L’empreinte cryptographique du contenu garantit l’identité de ce que l’on installe.",
      "whyWrong": {
        "c": "La longueur d’une empreinte n’est pas la raison de son usage.",
        "d": "Les versions existent toujours.",
        "b": "Les empreintes ne sont pas secrètes : elles servent à vérifier."
      }
    },
    "scp-q8": {
      "type": "single",
      "correct": "b",
      "explanation": "Un script d’installation exécute du code : un environnement isolé et sans secrets limite son effet.",
      "whyWrong": {
        "c": "Les droits administrateur aggravent l’impact.",
        "a": "La journalisation reste nécessaire.",
        "d": "Un poste personnel contient souvent des secrets exposés."
      }
    },
    "scp-q9": {
      "type": "single",
      "correct": "b",
      "explanation": "L2 protège contre la falsification après la construction ; L3 protège aussi pendant la construction.",
      "whyWrong": {
        "c": "L0 correspond à l’absence de garantie.",
        "a": "La reproductibilité n’est pas exigée à ce niveau.",
        "d": "Aucun niveau SLSA ne garantit l’absence de vulnérabilités dans le code."
      }
    },
    "scp-q10": {
      "type": "single",
      "correct": "c",
      "explanation": "L3 impose des constructions durcies : exécutions isolées et clés de signature protégées.",
      "whyWrong": {
        "a": "La falsification après déploiement n’est pas le sujet de L3.",
        "b": "Les fautes de documentation ne relèvent pas de SLSA.",
        "d": "La couleur de l’interface ne relève pas de SLSA."
      }
    },
    "scp-q11": {
      "type": "single",
      "correct": "a",
      "explanation": "Une plateforme dédiée, éphémère et isolée réduit les risques de compromission et permet de produire la provenance.",
      "whyWrong": {
        "d": "Un poste de développeur peut être compromis.",
        "c": "Un serveur persistant partagé accumule des secrets et un état hérité.",
        "b": "Un téléphone personnel n’est pas un environnement de construction maîtrisé."
      }
    },
    "scp-q12": {
      "type": "single",
      "correct": "d",
      "explanation": "Rekor est un journal de transparence en ajout seul : les signatures deviennent publiques et vérifiables.",
      "whyWrong": {
        "a": "Rekor ne compresse pas d’images.",
        "b": "Les certificats éphémères sont émis par Fulcio.",
        "c": "Rekor ne remplace pas un gestionnaire de paquets."
      }
    },
    "scp-q13": {
      "type": "single",
      "correct": "d",
      "explanation": "Le certificat à courte durée est lié à une identité, par exemple celle du pipeline.",
      "whyWrong": {
        "b": "Une signature éphémère se vérifie avec le certificat et le journal.",
        "a": "Une politique de vérification reste indispensable.",
        "c": "La reproductibilité est une autre propriété."
      }
    },
    "scp-q14": {
      "type": "single",
      "correct": "b",
      "explanation": "La signature prouve qui a signé, pas que le signataire est sûr ; la politique de vérification doit préciser qui peut signer quoi.",
      "whyWrong": {
        "c": "Une signature n’est pas une garantie de sécurité du contenu.",
        "d": "Un pipeline peut toujours être compromis.",
        "a": "Le contrôle d’identité du signataire reste indispensable."
      }
    },
    "scp-q15": {
      "type": "single",
      "correct": "a",
      "explanation": "CycloneDX (norme ECMA-424) et SPDX (norme ISO/IEC 5962:2021) sont lisibles par machine.",
      "whyWrong": {
        "d": "SARIF décrit des résultats d’analyse et CVSS note la gravité.",
        "c": "HTML et CSS sont des langages de pages web.",
        "b": "ZIP et TAR sont des formats d’archives."
      }
    },
    "scp-q16": {
      "type": "single",
      "correct": "c",
      "explanation": "Le VEX complète la SBOM en précisant si le produit est affecté, non affecté, corrigé ou en cours d’analyse.",
      "whyWrong": {
        "b": "Un VEX complète la SBOM, il ne la remplace pas.",
        "a": "Il ne signe pas le code source.",
        "d": "Il ne supprime aucune vulnérabilité."
      }
    },
    "scp-q17": {
      "type": "single",
      "correct": "c",
      "explanation": "Elle permet à un tiers de vérifier que l’artefact distribué correspond au code source publié.",
      "whyWrong": {
        "d": "Un échec systématique n’est pas une reproductibilité.",
        "a": "Une construction unique ne se compare à aucune autre.",
        "b": "L’absence de test n’a pas de lien avec la reproductibilité."
      }
    },
    "scp-q18": {
      "type": "single",
      "correct": "b",
      "explanation": "Le rapprochement des SBOM avec la version fautive mesure l’exposition.",
      "whyWrong": {
        "c": "Le prénom du mainteneur n’aide pas à mesurer l’exposition.",
        "d": "La date d’anniversaire n’aide pas à mesurer l’exposition.",
        "a": "Le logo n’aide pas à mesurer l’exposition."
      }
    },
    "scp-q19": {
      "type": "single",
      "correct": "d",
      "explanation": "Un code malveillant exécuté pendant la construction ou l’exécution peut avoir lu les variables d’environnement.",
      "whyWrong": {
        "c": "Les secrets n’expirent pas systématiquement la veille.",
        "b": "Il faut une cause crédible d’exposition, ici le code piégé.",
        "a": "Le renouvellement n’accélère pas les compilations."
      }
    },
    "scp-q20": {
      "type": "single",
      "correct": "a",
      "explanation": "On identifie l’exposition, on bloque la version, on renouvelle les secrets, on reconstruit depuis une source saine et on vérifie la provenance.",
      "whyWrong": {
        "c": "Oublier et attendre ne traitent pas la compromission.",
        "d": "Reconstruire sans identifier l’exposition ni révoquer est incomplet.",
        "b": "Attendre et reporter laisse la compromission active."
      }
    },
    "scp-q21": {
      "type": "single",
      "correct": "c",
      "explanation": "Revendiquer un niveau suppose de pouvoir le démontrer par des attestations produites par la plateforme.",
      "whyWrong": {
        "a": "Un logo ne prouve aucune garantie de construction.",
        "b": "Une déclaration orale ne se vérifie pas.",
        "d": "Un graphique sans données ne démontre rien."
      }
    },
    "scp-q22": {
      "type": "single",
      "correct": "b",
      "explanation": "La SBOM reflète un artefact précis ; elle se génère à chaque construction et se surveille en continu.",
      "whyWrong": {
        "c": "Une SBOM doit suivre les changements de l’artefact.",
        "d": "Les composants changent à chaque mise à jour.",
        "a": "La présentation n’influence pas l’exactitude de la SBOM."
      }
    },
    "scp-q23": {
      "type": "single",
      "correct": "a",
      "explanation": "Les entrées figées et l’élimination des variations (horodatages, ordre, chemins, noms de machine) permettent d’obtenir les mêmes empreintes.",
      "whyWrong": {
        "d": "La couleur de l’interface n’influence pas l’artefact produit.",
        "c": "Le nom du dépôt n’est pas une source de variation de l’artefact.",
        "b": "Le prénom d’un développeur n’influence pas l’artefact produit."
      }
    },
    "scp-q24": {
      "type": "multi",
      "correct": [
        "a",
        "b",
        "c"
      ],
      "explanation": "Dépôts, serveurs de construction et registre sont des maillons. La fête annuelle n’en est pas un.",
      "whyWrong": {
        "d": "La fête annuelle de l’entreprise n’est pas un maillon de la chaîne logicielle."
      }
    },
    "scp-q25": {
      "type": "multi",
      "correct": [
        "a",
        "c",
        "d"
      ],
      "explanation": "Verrouillage, dépôt interne et revue protègent. Adopter automatiquement la dernière version expose à une version piégée.",
      "whyWrong": {
        "b": "Adopter la dernière version sans contrôle expose à une version piégée."
      }
    },
    "scp-q26": {
      "type": "multi",
      "correct": [
        "b",
        "c",
        "d"
      ],
      "explanation": "Identité, provenance et lieu d’application définissent la politique. Accepter toute signature la vide de sens.",
      "whyWrong": {
        "a": "Accepter toute signature supprime le contrôle de l’identité."
      }
    },
    "scp-q27": {
      "type": "multi",
      "correct": [
        "a",
        "b",
        "d"
      ],
      "explanation": "Environnement éphémère, définition revue et secrets protégés renforcent la construction. Un poste de développeur l’affaiblit.",
      "whyWrong": {
        "c": "Construire sur un poste de développeur expose les secrets et l’artefact."
      }
    },
    "scp-q28": {
      "type": "multi",
      "correct": [
        "c",
        "d"
      ],
      "explanation": "Des SBOM et la capacité de reconstruire accélèrent la réponse. Sans journaux ni provenance, on ne sait rien de l’origine.",
      "whyWrong": {
        "a": "Sans journaux de construction, aucune enquête n’est possible.",
        "b": "Sans provenance, on ne peut pas vérifier d’où vient l’artefact."
      }
    },
    "scp-q29": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Une version peut être republiée avec un autre contenu ; l’empreinte garantit l’identité."
    },
    "scp-q30": {
      "type": "truefalse",
      "correct": false,
      "explanation": "La signature prouve qui a signé ; elle ne prouve pas que le signataire ou le pipeline n’est pas compromis."
    },
    "scp-q31": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Le VEX précise si une vulnérabilité connue d’un composant affecte réellement le produit."
    },
    "scp-q32": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Elle décrit où, quand et comment il a été produit et se vérifie par des attestations."
    },
    "scp-q33": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Deux constructions indépendantes doivent produire les mêmes empreintes."
    },
    "scp-q34": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Une dépendance figée accumule des vulnérabilités : verrouiller n’est pas figer."
    },
    "scp-q35": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Sans SBOM, on ne mesure pas l’exposition et la réponse est lente et incertaine."
    },
    "scp-q36": {
      "type": "short",
      "accepted": [
        "SPDX",
        "spdx"
      ],
      "explanation": "SPDX est normalisé en ISO/IEC 5962:2021 ; CycloneDX l’est en ECMA-424."
    },
    "scp-q37": {
      "type": "short",
      "accepted": [
        "Fulcio",
        "fulcio"
      ],
      "explanation": "Fulcio est l’autorité de certification de Sigstore, qui lie le certificat à une identité."
    },
    "scp-q38": {
      "type": "short",
      "accepted": [
        "Supply-chain Levels for Software Artifacts",
        "supply chain levels for software artifacts"
      ],
      "explanation": "SLSA est un cadre de niveaux de garantie sur la construction des artefacts logiciels."
    },
    "scp-q39": {
      "type": "short",
      "accepted": [
        "VEX",
        "vex"
      ],
      "explanation": "Le VEX qualifie l’exploitabilité d’une vulnérabilité pour un produit donné."
    },
    "scp-q40": {
      "type": "open",
      "model": "Les risques sont une dépendance piégée adoptée automatiquement, un poste de développeur compromis ou des secrets volés, un artefact remplaçable sans signature et l’impossibilité de mesurer l’exposition en cas d’alerte. Je priorise la construction sur une plateforme dédiée et éphémère avec des secrets protégés, le verrouillage des dépendances par empreinte avec un dépôt interne, la signature et la vérification à l’admission selon une politique d’identités, des étiquettes immuables, puis la génération automatique de SBOM et de VEX.",
      "criteria": [
        "La construction sur poste et les secrets sont identifiés.",
        "Le verrouillage par empreinte et le dépôt interne sont cités.",
        "La signature avec politique de vérification est proposée.",
        "SBOM et VEX sont prévus."
      ],
      "explanation": "On sécurise d’abord l’endroit où l’artefact est construit, puis ce qui y entre, puis ce qui en sort."
    },
    "scp-q41": {
      "type": "open",
      "model": "Je rapproche les 25 SBOM de la version fautive pour lister les services, versions et environnements concernés, je bloque la version dans le dépôt interne, je gèle les déploiements concernés, je révoque et renouvelle les secrets que les constructions ont pu exposer, puis je reconstruis à partir d’une version saine en vérifiant la provenance avant de redéployer. Pour les 15 services sans SBOM, j’analyse leurs fichiers de dépendances et leurs images et je les considère comme concernés tant que l’exposition n’est pas établie. Je communique aux équipes, aux clients avec un VEX et aux autorités selon les textes applicables.",
      "criteria": [
        "Le rapprochement des SBOM est cité.",
        "Le blocage, la révocation et la reconstruction sont décrits.",
        "Le cas des services sans SBOM est traité.",
        "La communication et le VEX sont mentionnés."
      ],
      "explanation": "La qualité de la réponse dépend de l’inventaire et de la capacité à reconstruire préparés avant l’incident."
    },
    "scp-q42": {
      "type": "single",
      "correct": "d",
      "explanation": "Vérifier une signature, c’est aussi exiger l’identité et l’émetteur attendus dans la politique.",
      "whyWrong": {
        "c": "N’importe qui peut signer sa propre image.",
        "a": "La taille ne prouve aucune origine.",
        "b": "Le renommage ne change rien au contenu."
      }
    },
    "scp-q43": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Il décrit une ancienne version : produisez une SBOM à chaque construction et conservez-la avec elle."
    }
  },
};
