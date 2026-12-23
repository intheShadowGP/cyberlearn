import type { CourseSolutions } from '../../types';

export const solutions: CourseSolutions = {
  "courseId": "l-supply-chain-provenance",
  "practice": {
    "analyse-chaine": {
      "blocks": [
        {
          "t": "table",
          "head": [
            "Risque",
            "Attaque possible",
            "Correction"
          ],
          "rows": [
            [
              "Dépendances « dernière version »",
              "Version piégée adoptée automatiquement",
              "Verrouillage par empreinte, mises à jour revues"
            ],
            [
              "Dépôt public direct",
              "Usurpation de nom, confusion de dépendance",
              "Dépôt interne, espaces de noms, sources explicites"
            ],
            [
              "Construction sur un poste",
              "Poste compromis, secrets volés, artefact non reproductible",
              "Plateforme dédiée, environnement éphémère, provenance"
            ],
            [
              "Étiquette « latest » modifiable par tous",
              "Remplacement d’une image après publication",
              "Étiquettes immuables, droits d’écriture limités"
            ],
            [
              "Aucune signature",
              "Image non authentique déployée",
              "Signature et vérification à l’admission"
            ],
            [
              "Pas de SBOM",
              "Impossible de mesurer l’exposition à une bibliothèque piégée",
              "SBOM signée générée à chaque construction"
            ],
            [
              "Secrets sur le poste",
              "Vol de secrets de déploiement",
              "Coffre, jetons courts, secrets absents des étapes non fiables"
            ]
          ]
        },
        {
          "t": "p",
          "text": "**Priorité** : (1) construction sur plateforme dédiée et secrets, (2) verrouillage et dépôt interne, (3) signature et vérification, (4) étiquettes immuables, (5) SBOM et VEX."
        }
      ]
    },
    "politique-verification": {
      "blocks": [
        {
          "t": "list",
          "items": [
            "**Signature valide** et enregistrée dans le journal de transparence.",
            "**Identité du signataire** : le pipeline de production, pas un autre dépôt ni un poste.",
            "**Provenance** : attestation indiquant la source, le dépôt et la définition de construction attendus.",
            "**Référence par empreinte** et non par étiquette modifiable."
          ]
        },
        {
          "t": "table",
          "head": [
            "Cas",
            "Comportement"
          ],
          "rows": [
            [
              "Image signée par le pipeline de production",
              "Admise"
            ],
            [
              "Image signée par un autre dépôt de l’organisation",
              "Refusée : identité non autorisée pour cet espace"
            ],
            [
              "Image non signée ou référencée par étiquette",
              "Refusée"
            ]
          ]
        },
        {
          "t": "p",
          "text": "**Preuves** : politique versionnée, journaux d’admission (admis et refusés), exceptions datées, test de non-régression qui tente de déployer une image non signée."
        }
      ]
    },
    "reponse-bibliotheque-piegee": {
      "blocks": [
        {
          "t": "list",
          "ordered": true,
          "items": [
            "Rapprocher les 25 SBOM de la version fautive pour lister les services et environnements concernés.",
            "Bloquer la version dans le dépôt interne et geler les déploiements des services concernés.",
            "Révoquer et renouveler les secrets présents dans les environnements où la version s’exécute ou se construit.",
            "Reconstruire à partir de la version saine, vérifier la provenance, redéployer."
          ]
        },
        {
          "t": "p",
          "text": "**Services sans SBOM** : analyser leurs fichiers de dépendances et leurs images (inventaire à la volée), puis les doter de SBOM générées automatiquement ; tant que l’exposition n’est pas établie, les considérer comme potentiellement concernés."
        },
        {
          "t": "list",
          "items": [
            "**Interne** : équipes concernées, direction, RSSI, protection des données si des données personnelles ont pu fuiter.",
            "**Externe** : clients concernés avec un VEX par produit ; autorités selon les textes applicables (RGPD, NIS2, DORA, Cyber Resilience Act), en relisant les délais dans les textes."
          ]
        }
      ]
    },
    "labo-admission": {
      "blocks": [
        {
          "t": "list",
          "items": [
            "Une signature valide ne suffit pas : identité du signataire, provenance, composants et exploitabilité se combinent.",
            "Une exception est datée, justifiée, limitée dans le temps et approuvée."
          ]
        }
      ]
    }
  }
};
