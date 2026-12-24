# Correspondance métiers — parcours — compétences

Document tenu à la main, établi le 2026-12-06, mis à jour le 2026-12-23 à partir de `src/content/paths.ts` et des cours publiés (13 parcours, 121 cours ; les 3 cours de VP1.6.9 ont été ajoutés à des parcours ; les 3 cours de VP1.7.0 (sécurité des API, diagnostic réseau, sécurité mobile) ne figurent dans aucun parcours, pour ne pas modifier la progression acquise). Les parcours sont les seuls « métiers » modélisés dans l’application ; ce tableau étend la correspondance aux fonctions courantes du marché et **signale les lacunes** au lieu de les masquer.

Légende : **Couvert** = un parcours et des cours dédiés ; **Partiel** = une partie seulement des compétences habituelles du métier ; **Lacune** = aucun cours dédié.

| Métier | Parcours principal | Cours centraux | Niveau de couverture | Remarque |
| --- | --- | --- | --- | --- |
| Analyste SOC | `analyste-soc` | `i-soc-initiation`, `i-soc-detection`, `i-threat-hunting`, `i-detection-avancee`, `j-forensique-initiation`, `i-siem-correlation`, `i-reponse-hameconnage`, `j-forensique-windows` | Couvert | |
| Consultant en cybersécurité | `ingenieur-cybersecurite`, `grc` | `m-risques-conformite`, `m-gouvernance-*`, `s-normes-management` | Couvert | Les missions de conseil mêlent technique et conformité : combiner deux parcours |
| Auditeur | `grc`, `responsable-conformite` | `m-ebios-pratique`, `s-normes-management`, `s-conformite-multi-referentiels` | Couvert (audit de conformité) ; Partiel (audit technique) | La préparation à l’audit ISO/IEC 27001 est traitée dans `s-normes-management` ; aucune qualification d’auditeur n’est délivrée |
| Pentesteur | `pentesteur` | `h-pentest-*`, `f-*`, `d-ad-authentification`, `h-reconnaissance-osint`, `h-rapport-remediation` | Couvert | |
| Ingénieur sécurité cloud | `cloud-security` | `l-cloud-*`, `l-conteneurs-kubernetes` | Couvert | |
| Architecte de sécurité | `ingenieur-cybersecurite`, `expert` | `e-*`, `o-*` (dont `o-cycle-vie-acces`), `p-materiel-zero-trust-confidentiel` | Couvert | |
| Consultant GRC | `grc` | `m-*`, `s-*` | Couvert | Parcours étendu à la discipline S |
| Responsable conformité / DPO numérique | `responsable-conformite` | `s-cadre-juridique-numerique`, `s-rgpd-pratique`, `s-nis2-france`, `s-dora-resilience`, `s-ai-act-conformite`, `s-cra-produits-numeriques`, `s-conformite-multi-referentiels` | Couvert (cours) ; Partiel (pratique) | Un seul laboratoire de violation de données ; pas de laboratoire de registre ni d’AIPD |
| RSSI | `grc` (+ `ingenieur-cybersecurite`) | `m-gouvernance-avancee`, `s-nis2-france`, `s-normes-management`, `k-rancongiciel-preparation` | Partiel | Gestion de crise (`m-crise-cyber-resilience`) et risque tiers (`m-risque-tiers-tprm`) couverts ; pas de cours sur la gestion budgétaire |
| Ingénieur DevSecOps | `devsecops` | `l-devsecops-pipeline`, `g-*` (dont `g-git-securite`, `g-erreurs-journalisation-sures`), `f-televersement-fichiers`, `s-cra-produits-numeriques` | Couvert | Le cours CRA ajoute SBOM, divulgation coordonnée et notification |
| Analyste CTI (renseignement sur la menace) | `analyste-soc` (partiel) | `i-threat-hunting`, `k-malware-initiation`, `h-pentest-initiation` (OSINT) | **Lacune** | Aucun cours dédié au cycle du renseignement, à la production de rapports ni à l’échange d’indicateurs |
| Auditeur interne ISO/IEC 27001 | `grc`, `responsable-conformite` | `s-normes-management`, `m-audit-interne-iso27001` | Couvert (cours) | Pas de laboratoire d’audit |
| Responsable du risque tiers | `grc` | `m-gouvernance-operationnelle`, `m-risque-tiers-tprm` | Couvert (cours) | |
| Ingénieur sécurité Kubernetes et chaîne logicielle | `devsecops`, `cloud-security` | `l-kubernetes-cluster-avance`, `l-supply-chain-provenance`, `l-secure-sdlc-menaces` | Couvert (cours) | |
| Spécialiste cryptographie post-quantique | `expert`, `ingenieur-cybersecurite` | `e-crypto-appliquee-avancee`, `e-post-quantique-migration` | Couvert (cours) | Calendriers à relire |
| Ingénieur sécurité de l’IA | `ia-securite-gouvernance` | `q-securite-llm`, `q-ia-defense-ml`, `q-securite-ia-avancee`, `q-gouvernance-audit-ia` | Couvert | |
| Auditeur de systèmes d’IA | `ia-securite-gouvernance` | `q-gouvernance-audit-ia`, `s-ai-act-conformite` | Couvert (cours) ; Partiel (pratique) | Pas de laboratoire d’audit d’IA |
| Responsable de la gouvernance de l’IA | `ia-securite-gouvernance` | `q-gouvernance-audit-ia`, `s-ai-act-conformite`, `s-rgpd-pratique` | Couvert (cours) | |

Cours d’administration ajoutés le 2026-12-23, transverses à plusieurs métiers : `b-analyse-paquets`, `c-linux-disques-sauvegardes`, `c-linux-reseau-nftables`, `d-powershell-defense`, `e-certificats-exploitation`.

## Lacunes ouvertes (non traitées dans cette expansion)

1. **CTI** : aucun cours de renseignement sur la menace (cycle du renseignement, qualification des sources, rapports, partage d’indicateurs). À traiter dans une prochaine extension de la discipline I.
2. **Laboratoires de conformité** : un laboratoire existe pour la violation de données et un pour la matrice de risques ; aucun pour le registre des traitements, l’AIPD, la classification AI Act ou la matrice de conformité. Les créer demande un moteur de scénario fonctionnel et testé ; ils n’ont pas été livrés pour éviter des laboratoires superficiels.
3. **Spatial, technologies de protection de la vie privée (PET)** : évaluées, non créées ; la cryptographie post-quantique est désormais traitée par `e-post-quantique-migration`. (Évaluation de l’expansion du 2026-12-06 : sécurité quantique, spatial et technologies de protection de la vie privée (PET) évaluées, non créées.)
