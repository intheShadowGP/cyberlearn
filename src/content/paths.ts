import type { Lang } from '../lib/prefs';
import { PATH_TEXT_EN } from './paths.en';
import type { PathDef } from './types';

/**
 * Parcours pédagogiques (section 7 du cahier des charges).
 * Chaque parcours : présentation, objectifs, prérequis, progression ordonnée de cours
 * et de laboratoires. Les compétences visées, les évaluations, l'examen final
 * (`parcours-<id>`) et le bilan sont dérivés des cours du parcours.
 * Le validateur vérifie l'ordre des prérequis, la présence de laboratoires,
 * le nombre de cours dans les disciplines centrales et la taille de la banque de l'examen final.
 */
const c = (id: string) => ({ kind: 'course' as const, id });
const l = (id: string) => ({ kind: 'lab' as const, id });

export const PATHS: PathDef[] = [
  {
    id: 'debutant',
    title: 'Parcours débutant',
    audience: 'Aucune connaissance préalable, reconversion',
    description: 'Les bases indispensables : fonctionnement d’un ordinateur, réseaux, cryptographie appliquée, premières failles web et orientation vers un métier.',
    objectives: ['Comprendre le fonctionnement d’un ordinateur et d’un réseau', 'Calculer un plan d’adressage simple', 'Distinguer hachage, chiffrement et encodage', 'Reconnaître une injection et sa correction', 'Choisir une orientation professionnelle'],
    prerequisites: ['Aucun'],
    coreModules: ['A', 'B'],
    steps: [c('a-systemes-fondamentaux'), c('a-fichiers-programmes-ligne-commande'), c('a-virtualisation-conteneurs'), c('d-windows-fondamentaux'), c('b-osi-tcpip'), c('b-ipv4-subnetting'), c('b-commutation-vlan-ipv6'), c('b-routage-dns-dhcp-nat'), l('subnet-lab'), c('e-crypto-fondamentaux'), c('e-hachage-mots-de-passe'), l('hash-lab'), c('o-identite-initiation'), c('i-reponse-hameconnage'), c('f-web-fondamentaux'), c('f-injections-xss'), l('sqli-lab'), c('q-ia-initiation'), c('r-certifications-preparation')],
  },
  {
    id: 'admin-systemes-reseaux',
    title: 'Administrateur systèmes et réseaux sécurité',
    audience: 'Techniciens et administrateurs qui veulent sécuriser leur infrastructure',
    description: 'Concevoir un adressage segmenté, durcir Linux et Windows, protéger Active Directory et maîtriser les identités cloud.',
    objectives: ['Segmenter un réseau et auditer des règles de filtrage', 'Durcir un serveur Linux et SSH', 'Protéger Active Directory (tiers, LAPS, Kerberos)', 'Détecter une persistance sur un poste Windows', 'Appliquer le moindre privilège dans le cloud'],
    prerequisites: ['Utilisation courante de Windows et de la ligne de commande'],
    coreModules: ['B', 'C', 'D'],
    steps: [c('a-systemes-fondamentaux'), c('a-fichiers-programmes-ligne-commande'), c('a-virtualisation-conteneurs'), c('d-windows-fondamentaux'), c('d-powershell-defense'), c('b-osi-tcpip'), c('b-ipv4-subnetting'), l('subnet-lab'), c('b-commutation-vlan-ipv6'), c('b-routage-dns-dhcp-nat'), c('b-routage-dynamique-ospf-bgp'), c('b-securite-dns-dnssec'), c('b-messagerie-spf-dkim-dmarc'), c('b-perimetre-vpn-wifi'), c('e-certificats-exploitation'), c('b-defense-reseau-avancee'), c('c-shell-paquets-automatisation'), c('c-linux-disques-sauvegardes'), c('c-linux-permissions'), c('c-linux-reseau-nftables'), l('linux-audit-lab'), c('c-systemd-journaux-confinement'), c('c-linux-securite-avancee'), c('k-rancongiciel-preparation'), c('d-windows-poste-durcissement'), c('d-windows-server-pki-durcissement'), c('d-ad-authentification'), c('d-windows-defense-avancee'), l('ad-events-lab'), l('windows-persistence-lab'), c('o-identite-initiation'), c('o-cycle-vie-acces'), c('o-acces-pratique'), c('l-cloud-iam'), l('iam-policy-lab')],
  },
  {
    id: 'analyste-soc',
    title: 'Analyste SOC',
    audience: 'Futurs analystes N1/N2, administrateurs qui rejoignent la Blue Team',
    description: 'Détecter, qualifier, investiguer et reconstituer une attaque, des journaux à la mémoire.',
    objectives: ['Qualifier une alerte et la documenter', 'Détecter pulvérisation, force brute et Kerberoasting dans les journaux', 'Reconstituer une chronologie fiable', 'Identifier persistance et commande-et-contrôle', 'Conduire les premières étapes de la réponse à incident'],
    prerequisites: ['Notions de réseau et de systèmes (le parcours débutant suffit)'],
    coreModules: ['I', 'J', 'K'],
    steps: [c('a-systemes-fondamentaux'), c('b-osi-tcpip'), c('b-analyse-paquets'), c('i-soc-initiation'), c('i-reponse-hameconnage'), c('i-soc-detection'), c('i-siem-correlation'), l('log-hunt-lab'), c('i-threat-hunting'), c('i-detection-avancee'), c('d-windows-poste-durcissement'), c('d-powershell-defense'), c('d-ad-authentification'), l('ad-events-lab'), l('windows-persistence-lab'), c('j-forensique-initiation'), c('j-forensique-windows'), c('j-forensique-principes'), l('timeline-lab'), c('j-memoire-artefacts-linux'), c('j-analyse-maliciels-investigation'), c('j-forensique-avancee'), c('k-malware-initiation'), c('k-malware-analyse'), c('k-retro-ingenierie-defensive'), c('k-malware-avance')],
  },
  {
    id: 'pentesteur',
    title: 'Pentesteur',
    audience: 'Profils techniques visant le test d’intrusion autorisé',
    description: 'Méthodologie, reconnaissance, failles web, systèmes et Active Directory, vulnérabilités mémoire, toujours dans un cadre légal.',
    objectives: ['Cadrer un test (convention, règles d’engagement)', 'Mener une reconnaissance OSINT et une énumération', 'Exploiter et corriger des injections en laboratoire', 'Repérer les chemins d’élévation Linux et AD', 'Rédiger un rapport exploitable'],
    prerequisites: ['Réseaux, Linux et Windows de base'],
    coreModules: ['H', 'F', 'G'],
    steps: [c('a-systemes-fondamentaux'), c('b-osi-tcpip'), c('h-pentest-initiation'), c('h-reconnaissance-osint'), c('h-pentest-methodologie'), c('h-rapport-remediation'), c('h-execution-outils-equipes'), c('h-pentest-avance'), l('osint-lab'), c('f-web-fondamentaux'), c('f-injections-xss'), l('sqli-lab'), c('f-acces-sessions-ssrf'), c('f-xxe-rfi-clickjacking-race'), c('f-televersement-fichiers'), c('f-web-defense-avancee'), c('c-linux-permissions'), l('linux-audit-lab'), c('d-ad-authentification'), l('ad-events-lab'), c('g-code-securise-bases'), c('g-vulnerabilites-memoire'), c('g-code-sur-langages'), c('g-code-securise-avance'), l('code-review-lab'), c('r-certifications-preparation'), c('r-preparation-fondamentaux'), c('r-preparation-pratique')],
  },
  {
    id: 'ingenieur-cybersecurite',
    title: 'Ingénieur cybersécurité',
    audience: 'Ingénieurs systèmes, réseaux ou développement qui conçoivent des architectures sûres',
    description: 'Une vision d’architecte : segmentation, cryptographie, identité, Linux, cloud, conteneurs, détection et pilotage par les risques.',
    objectives: ['Concevoir une architecture segmentée et filtrée', 'Choisir les bons mécanismes cryptographiques et d’authentification', 'Sécuriser cloud et conteneurs', 'Concevoir la détection', 'Justifier ses choix par l’analyse de risques'],
    prerequisites: ['Expérience technique en systèmes, réseaux ou développement'],
    coreModules: ['B', 'E', 'O', 'L'],
    steps: [c('a-systemes-fondamentaux'), c('b-osi-tcpip'), c('b-ipv4-subnetting'), c('b-commutation-vlan-ipv6'), c('b-routage-dns-dhcp-nat'), c('b-routage-dynamique-ospf-bgp'), c('b-securite-dns-dnssec'), c('b-messagerie-spf-dkim-dmarc'), c('b-perimetre-vpn-wifi'), c('b-defense-reseau-avancee'), c('e-crypto-fondamentaux'), l('subnet-lab'), c('e-hachage-mots-de-passe'), l('hash-lab'), c('e-chiffrement-tls-pki'), c('e-certificats-exploitation'), c('e-crypto-appliquee-avancee'), c('o-identite-initiation'), c('o-cycle-vie-acces'), c('o-acces-pratique'), c('e-post-quantique-migration'), c('o-identite-mfa-oauth'), c('o-comptes-privileges-pam'), c('o-identite-avancee'), c('c-linux-permissions'), c('l-cloud-initiation'), c('l-cloud-iam'), c('g-code-securise-bases'), c('l-secure-sdlc-menaces'), l('iam-policy-lab'), c('l-conteneurs-kubernetes'), c('l-multicloud-serverless-hybride'), c('l-devsecops-pipeline'), c('l-supply-chain-provenance'), c('l-cloud-avance'), c('l-kubernetes-cluster-avance'), c('i-soc-detection'), c('m-gouvernance-initiation'), c('m-risques-conformite')],
  },
  {
    id: 'forensic',
    title: 'Investigation numérique (forensic)',
    audience: 'Analystes et enquêteurs qui veulent mener des investigations rigoureuses',
    description: 'Préserver, acquérir, analyser et reconstituer : de la preuve à la chronologie, avec l’analyse de malwares et des journaux.',
    objectives: ['Collecter selon l’ordre de volatilité et préserver la chaîne de conservation', 'Exploiter les artefacts Windows et les journaux', 'Normaliser et croiser les horodatages', 'Analyser un malware en environnement isolé', 'Produire une chronologie défendable'],
    prerequisites: ['Systèmes Windows et Linux', 'Notion de hachage'],
    coreModules: ['J', 'K', 'I'],
    steps: [c('a-systemes-fondamentaux'), c('b-osi-tcpip'), c('b-analyse-paquets'), c('i-soc-initiation'), c('j-forensique-initiation'), c('j-forensique-windows'), c('j-forensique-principes'), l('timeline-lab'), c('j-memoire-artefacts-linux'), c('j-analyse-maliciels-investigation'), c('j-forensique-avancee'), c('k-malware-initiation'), c('k-malware-analyse'), c('k-retro-ingenierie-defensive'), c('k-malware-avance'), l('windows-persistence-lab'), c('i-soc-detection'), l('log-hunt-lab'), c('i-threat-hunting'), c('i-detection-avancee'), c('d-ad-authentification'), l('ad-events-lab')],
  },
  {
    id: 'cloud-security',
    title: 'Sécurité cloud',
    audience: 'Administrateurs et développeurs qui exploitent des environnements cloud',
    description: 'Responsabilité partagée, IAM, stockage, conteneurs, Kubernetes et chaîne CI/CD.',
    objectives: ['Appliquer le modèle de responsabilité partagée', 'Évaluer et réduire des politiques IAM', 'Durcir conteneurs et clusters Kubernetes', 'Sécuriser le pipeline de déploiement', 'Mettre en place l’authentification forte et la fédération'],
    prerequisites: ['Linux de base', 'Notions de réseau'],
    coreModules: ['L', 'O'],
    steps: [c('a-systemes-fondamentaux'), c('a-fichiers-programmes-ligne-commande'), c('a-virtualisation-conteneurs'), c('c-linux-permissions'), c('l-cloud-initiation'), c('l-cloud-iam'), l('iam-policy-lab'), c('l-conteneurs-kubernetes'), c('l-kubernetes-cluster-avance'), c('l-multicloud-serverless-hybride'), c('l-devsecops-pipeline'), c('g-code-securise-bases'), c('l-secure-sdlc-menaces'), c('l-supply-chain-provenance'), c('l-cloud-avance'), c('e-hachage-mots-de-passe'), c('o-identite-initiation'), c('o-acces-pratique'), c('o-identite-mfa-oauth'), c('o-comptes-privileges-pam'), c('o-identite-avancee')],
  },
  {
    id: 'grc',
    title: 'Gouvernance, risques et conformité (GRC)',
    audience: 'RSSI, consultants GRC, auditeurs, chefs de projet sécurité',
    description: 'Piloter la sécurité par les risques et comprendre les enjeux techniques majeurs pour arbitrer.',
    objectives: ['Conduire une analyse de risques (EBIOS RM)', 'Piloter un SMSI ISO 27001', 'Appliquer RGPD, NIS2, DORA, AI Act et CRA et prouver sa conformité', 'Comprendre les enjeux techniques pour arbitrer', 'Construire un plan de montée en compétences'],
    prerequisites: ['Culture générale de l’entreprise'],
    coreModules: ['M', 'O', 'S'],
    steps: [c('a-systemes-fondamentaux'), c('b-osi-tcpip'), c('m-gouvernance-initiation'), c('m-risques-conformite'), c('m-ebios-pratique'), c('m-gouvernance-operationnelle'), c('m-gouvernance-avancee'), c('m-risque-tiers-tprm'), c('m-crise-cyber-resilience'), c('k-rancongiciel-preparation'), c('s-cadre-juridique-numerique'), c('s-rgpd-pratique'), c('s-rgpd-ia-donnees'), l('breach-deadline-lab'), c('s-normes-management'), c('m-audit-interne-iso27001'), c('s-nis2-france'), c('s-dora-resilience'), c('s-ai-act-conformite'), c('s-ai-act-haut-risque-dossier'), c('s-cra-produits-numeriques'), c('s-conformite-multi-referentiels'), c('e-hachage-mots-de-passe'), c('o-identite-initiation'), c('o-cycle-vie-acces'), c('o-identite-mfa-oauth'), c('o-acces-pratique'), c('o-comptes-privileges-pam'), c('l-cloud-iam'), c('i-soc-detection'), c('n-ics-modbus'), l('modbus-lab'), c('f-injections-xss'), c('q-ia-initiation'), c('q-ia-pratique'), c('q-securite-llm'), c('r-certifications-preparation'), c('r-preparation-fondamentaux'), c('r-certifications-expertes')],
  },
  {
    id: 'devsecops',
    title: 'DevSecOps',
    audience: 'Développeurs, ingénieurs DevOps et plateformes',
    description: 'Écrire du code qui résiste aux attaques et sécuriser toute la chaîne, du commit au déploiement en conteneurs.',
    objectives: ['Corriger injections et vulnérabilités mémoire', 'Stocker correctement mots de passe et secrets', 'Intégrer SAST, SCA, IaC et secrets au pipeline', 'Durcir conteneurs et Kubernetes', 'Sécuriser les applications d’IA'],
    prerequisites: ['Pratique d’un langage de programmation et de Git'],
    coreModules: ['F', 'G', 'L'],
    steps: [c('a-systemes-fondamentaux'), c('a-fichiers-programmes-ligne-commande'), c('a-virtualisation-conteneurs'), c('g-git-securite'), c('f-web-fondamentaux'), c('f-injections-xss'), l('sqli-lab'), c('f-acces-sessions-ssrf'), c('f-xxe-rfi-clickjacking-race'), c('f-web-defense-avancee'), c('f-televersement-fichiers'), c('e-crypto-fondamentaux'), c('e-hachage-mots-de-passe'), l('hash-lab'), c('e-chiffrement-tls-pki'), c('o-identite-mfa-oauth'), c('g-code-securise-bases'), c('g-erreurs-journalisation-sures'), c('l-secure-sdlc-menaces'), c('g-vulnerabilites-memoire'), l('code-review-lab'), c('g-code-sur-langages'), c('g-code-securise-avance'), c('c-linux-permissions'), c('l-cloud-initiation'), c('l-cloud-iam'), c('l-multicloud-serverless-hybride'), c('l-conteneurs-kubernetes'), c('l-kubernetes-cluster-avance'), c('l-devsecops-pipeline'), c('l-supply-chain-provenance'), c('l-cloud-avance'), c('q-securite-llm'), c('q-agents-mcp-securite'), c('q-ia-defense-ml'), c('q-securite-ia-avancee')],
  },
  {
    id: 'securite-industrielle',
    title: 'Sécurité industrielle et IoT',
    audience: 'Automaticiens, ingénieurs OT, responsables sécurité de sites industriels',
    description: 'Systèmes de contrôle, protocoles industriels, segmentation IT/OT, objets connectés et firmware.',
    objectives: ['Décrire une architecture OT (modèle de Purdue)', 'Analyser des trames Modbus', 'Concevoir une segmentation en zones et conduits', 'Évaluer la sécurité d’un objet connecté et de son firmware', 'Situer IEC 62443 et le Cyber Resilience Act'],
    prerequisites: ['Notions de réseau', 'Connaissance d’un environnement industriel (souhaitable)'],
    coreModules: ['N', 'B'],
    steps: [c('a-systemes-fondamentaux'), c('b-osi-tcpip'), c('b-ipv4-subnetting'), c('b-commutation-vlan-ipv6'), c('b-routage-dns-dhcp-nat'), c('b-perimetre-vpn-wifi'), c('b-defense-reseau-avancee'), l('subnet-lab'), c('n-ot-iot-initiation'), c('n-ics-modbus'), c('n-ot-securite-avancee'), l('modbus-lab'), c('n-iot-firmware'), c('n-automobile-profinet'), c('c-linux-permissions'), l('linux-audit-lab'), c('m-risques-conformite')],
  },
  {
    id: 'responsable-conformite',
    title: 'Responsable conformité et DPO numérique',
    audience: 'Délégués à la protection des données, responsables conformité, juristes numériques, consultants et auditeurs',
    description: 'Lire les textes (RGPD, NIS2, DORA, AI Act, Cyber Resilience Act, Data Act), distinguer obligation légale, norme et recommandation, et bâtir un plan de conformité fondé sur des preuves datées.',
    objectives: ['Distinguer règlement, directive, norme, certification, qualification et référentiel', 'Appliquer le RGPD : bases légales, droits, registre, AIPD, violations', 'Qualifier une organisation face à NIS2, DORA, l’AI Act et le Cyber Resilience Act', 'Piloter un système de management ISO/IEC 27001 et relier normes et textes légaux', 'Construire une matrice de conformité et une frise des échéances datées'],
    prerequisites: ['Culture générale de l’entreprise', 'Aucune connaissance juridique préalable'],
    coreModules: ['S', 'M'],
    steps: [c('m-gouvernance-initiation'), c('m-risques-conformite'), c('m-gouvernance-operationnelle'), c('m-ebios-pratique'), l('risk-matrix-lab'), c('s-cadre-juridique-numerique'), c('s-rgpd-pratique'), c('s-rgpd-ia-donnees'), l('breach-deadline-lab'), c('s-normes-management'), c('m-gouvernance-avancee'), c('m-audit-interne-iso27001'), c('m-risque-tiers-tprm'), c('m-crise-cyber-resilience'), c('s-nis2-france'), c('s-dora-resilience'), c('s-ai-act-conformite'), c('s-ai-act-haut-risque-dossier'), c('s-cra-produits-numeriques'), c('s-conformite-multi-referentiels'), c('q-ia-initiation')],
  },
  {
    id: 'ia-securite-gouvernance',
    title: 'Sécurité et gouvernance de l’IA',
    audience: 'Ingénieurs sécurité de l’IA, auditeurs et responsables de la gouvernance de l’IA',
    description: 'Comprendre les systèmes d’IA et leurs attaques (injection de requêtes, empoisonnement, extraction), évaluer un assistant, et appliquer l’AI Act, le RGPD et le Cyber Resilience Act à un système d’IA.',
    objectives: ['Expliquer les principaux risques des modèles de langage et des agents', 'Évaluer un assistant d’IA avec un jeu de tests', 'Classer un système d’IA selon l’AI Act et qualifier le rôle de l’organisation', 'Relier les exigences de robustesse et de cybersécurité à des tests réels', 'Constituer un dossier de conformité pour un système d’IA'],
    prerequisites: ['Notions de sécurité web (injections)', 'Culture générale sur l’IA'],
    coreModules: ['Q', 'S'],
    steps: [c('q-ia-initiation'), c('q-ia-pratique'), c('q-llm-rag-architecture'), l('ai-data-sharing-lab'), c('f-web-fondamentaux'), c('f-injections-xss'), c('q-securite-llm'), c('q-agents-mcp-securite'), c('s-cadre-juridique-numerique'), c('s-rgpd-pratique'), c('s-rgpd-ia-donnees'), c('s-ai-act-conformite'), c('s-ai-act-haut-risque-dossier'), c('q-ia-defense-ml'), l('assistant-eval-lab'), c('q-securite-ia-avancee'), c('q-red-teaming-methodologie'), c('s-normes-management'), c('s-nis2-france'), c('s-cra-produits-numeriques'), c('s-conformite-multi-referentiels'), c('q-gouvernance-audit-ia')],
  },
  {
    id: 'expert',
    title: 'Expert en sécurité',
    audience: 'Professionnels confirmés visant une expertise technique approfondie',
    description: 'Les sujets de niveau avancé et expert : Active Directory, vulnérabilités mémoire, fuzzing, identité fédérée, sécurité de l’IA et test d’intrusion.',
    objectives: ['Analyser des chaînes d’attaque Active Directory', 'Comprendre et prévenir les vulnérabilités mémoire', 'Rechercher des vulnérabilités par fuzzing et en conduire la divulgation', 'Auditer une intégration OAuth/OIDC', 'Évaluer la sécurité d’agents IA'],
    prerequisites: ['Avoir validé un parcours intermédiaire (administrateur, SOC, pentesteur ou DevSecOps)'],
    coreModules: ['D', 'G', 'P', 'Q'],
    steps: [c('a-systemes-fondamentaux'), c('a-fichiers-programmes-ligne-commande'), c('a-virtualisation-conteneurs'), c('a-compilation-memoire-execution'), c('a-isolation-confiance-plateforme'), c('q-ia-initiation'), c('q-ia-pratique'), c('d-windows-fondamentaux'), c('d-windows-poste-durcissement'), c('d-windows-server-pki-durcissement'), c('b-osi-tcpip'), c('i-soc-detection'), c('i-threat-hunting'), c('i-detection-avancee'), c('d-ad-authentification'), c('d-windows-defense-avancee'), l('ad-events-lab'), c('g-vulnerabilites-memoire'), c('g-code-securise-bases'), c('g-code-sur-langages'), c('g-code-securise-avance'), l('code-review-lab'), c('e-hachage-mots-de-passe'), c('e-chiffrement-tls-pki'), c('e-crypto-appliquee-avancee'), c('e-post-quantique-migration'), c('p-recherche-initiation'), c('p-analyse-pratique'), c('p-verification-avancee'), c('p-fuzzing-recherche'), c('p-materiel-zero-trust-confidentiel'), c('o-identite-mfa-oauth'), c('o-comptes-privileges-pam'), c('o-identite-avancee'), c('f-injections-xss'), c('q-securite-llm'), c('q-llm-rag-architecture'), c('q-agents-mcp-securite'), c('q-ia-defense-ml'), c('q-securite-ia-avancee'), c('q-red-teaming-methodologie'), c('h-pentest-methodologie'), c('h-execution-outils-equipes'), c('h-pentest-avance'), l('osint-lab')],
  },
];

/**
 * Projets finaux (capstones) : une mise en situation professionnelle de synthèse par parcours.
 * Déclarés à part et rattachés aux parcours ci-dessous, pour garder la liste des étapes lisible.
 */
const FINAL_PROJECTS: Record<string, PathDef['finalProject']> = {
  debutant: {
    title: 'Sécuriser son environnement numérique personnel',
    mission: 'À partir d’un ordinateur et de comptes personnels fictifs, dresser un état des lieux de sécurité et appliquer les mesures de base apprises dans le parcours.',
    deliverables: ['Un inventaire des comptes et des appareils, avec leur niveau de risque', 'Un plan d’action : mots de passe robustes et uniques, MFA, mises à jour, sauvegardes', 'Une courte note expliquant à un proche non technique pourquoi ces mesures comptent'],
    criteria: ['Les notions clés (mot de passe, MFA, mise à jour, hameçonnage, sauvegarde) sont correctement employées', 'Chaque mesure proposée est justifiée par un risque concret', 'Le vocabulaire reste accessible à un débutant'],
  },
  'admin-systemes-reseaux': {
    title: 'Durcir et segmenter le SI d’une PME',
    mission: 'Concevoir, pour une PME fictive, un plan de durcissement et de segmentation couvrant le réseau, les serveurs Linux et Windows et les accès.',
    deliverables: ['Un schéma de segmentation (VLAN, zones, DMZ) avec les flux autorisés', 'Un plan de durcissement Linux et Windows (comptes, services, correctifs, journalisation)', 'Une politique d’accès d’administration (comptes séparés, MFA, bastion)'],
    criteria: ['La segmentation suit le refus par défaut et le moindre privilège', 'Les mesures de durcissement sont réalistes et priorisées', 'Les flux inter-zones sont limités au strict nécessaire et justifiés'],
  },
  'analyste-soc': {
    title: 'Qualifier et traiter un incident de bout en bout',
    mission: 'À partir de journaux et d’alertes fournis (Active Directory, SSH, réseau), reconstituer un incident, le qualifier et proposer la réponse.',
    deliverables: ['Une chronologie de l’incident appuyée sur les événements', 'La qualification (vecteur, portée, gravité) et les indicateurs de compromission', 'Un plan de confinement, d’éradication et de rétablissement, et une règle de détection pour l’avenir'],
    criteria: ['La chronologie est cohérente avec les journaux et distingue faits et hypothèses', 'Les IOC et la technique ATT&CK sont correctement identifiés', 'La réponse est proportionnée et une détection durable est proposée'],
  },
  pentesteur: {
    title: 'Test d’intrusion d’une application de laboratoire et rapport',
    mission: 'Dans un périmètre explicitement autorisé (application volontairement vulnérable), mener reconnaissance, identification de vulnérabilités et démonstration d’impact, puis rédiger le rapport.',
    deliverables: ['Un rapport structuré : périmètre, méthodologie, constats classés par gravité, preuves', 'Pour chaque constat, une recommandation de remédiation et sa vérification', 'Une synthèse à destination de la direction (risque métier)'],
    criteria: ['Le cadre (autorisation, périmètre) est rappelé et respecté', 'Chaque constat est reproductible, évalué et relié à une défense', 'Le rapport est exploitable par une équipe technique et par la direction'],
  },
  'ingenieur-cybersecurite': {
    title: 'Architecture de sécurité d’un nouveau service',
    mission: 'Concevoir l’architecture de sécurité d’un service web hébergé dans le cloud : identités, chiffrement, réseau, journalisation et conformité.',
    deliverables: ['Un schéma d’architecture avec les zones, les flux et les points de contrôle', 'Les choix de chiffrement (en transit, au repos), de gestion des secrets et d’identités (MFA, moindre privilège)', 'Un plan de supervision et une analyse de risques synthétique'],
    criteria: ['Les principes (défense en profondeur, moindre privilège, Zero Trust) sont appliqués', 'Les choix cryptographiques et d’identité sont justifiés et à l’état de l’art', 'Les risques résiduels sont identifiés et assumés explicitement'],
  },
  forensic: {
    title: 'Investigation numérique d’un poste compromis',
    mission: 'À partir d’artefacts fournis (mémoire, disque, journaux), conduire une investigation forensique et reconstituer les actions de l’attaquant.',
    deliverables: ['Une chronologie multi-sources en UTC, reliée aux artefacts', 'L’identification du vecteur initial, de la persistance et des données touchées', 'Un rapport respectant la chaîne de conservation et l’intégrité des preuves'],
    criteria: ['Chaque conclusion s’appuie sur un artefact daté et recoupé', 'La chaîne de conservation et l’ordre de volatilité sont respectés', 'Le rapport distingue faits, interprétations et incertitudes'],
  },
  'cloud-security': {
    title: 'Audit de posture d’un compte cloud',
    mission: 'Auditer la configuration d’un compte cloud fictif (IAM, stockage, réseau, journalisation) et produire un plan de remédiation priorisé.',
    deliverables: ['Un relevé des écarts de configuration classés par gravité', 'Un plan de remédiation appliquant le moindre privilège et le refus par défaut', 'Des recommandations d’outillage (CSPM, IaC) pour éviter la dérive'],
    criteria: ['Les écarts à fort impact (exposition publique, rôles trop larges) sont priorisés', 'Les corrections respectent le modèle de responsabilité partagée', 'La prévention de la dérive est traitée, pas seulement la correction ponctuelle'],
  },
  grc: {
    title: 'Appréciation des risques et plan de traitement',
    mission: 'Pour une organisation fictive, conduire une appréciation des risques et proposer un plan de traitement aligné sur un référentiel.',
    deliverables: ['Un inventaire des actifs et une matrice des risques (vraisemblance × impact)', 'Un plan de traitement (réduire, transférer, éviter, accepter) avec propriétaires et échéances', 'Un état de conformité synthétique au regard d’un référentiel (ISO 27001, NIS2 ou équivalent)'],
    criteria: ['Les risques sont estimés de façon cohérente et priorisés', 'Chaque traitement est justifié et affecté à un responsable', 'Le risque résiduel est explicitement accepté au bon niveau'],
  },
  devsecops: {
    title: 'Sécuriser une chaîne CI/CD et sa chaîne d’approvisionnement',
    mission: 'Intégrer la sécurité dans le pipeline d’une application : validation du code, gestion des secrets, dépendances et durcissement du déploiement.',
    deliverables: ['Un pipeline annoté indiquant les contrôles de sécurité à chaque étape (SAST, SCA, secrets)', 'Une politique de gestion des secrets et des dépendances (verrouillage, signatures)', 'Un plan de durcissement du déploiement (conteneurs, moindre privilège, posture cloud)'],
    criteria: ['Les contrôles sont placés au bon endroit et bloquent les problèmes graves', 'La chaîne d’approvisionnement (dépendances, intégrité) est prise en compte', 'Les secrets ne transitent jamais en clair et sont gérés par un coffre'],
  },
  'securite-industrielle': {
    title: 'Sécuriser une installation industrielle',
    mission: 'Pour un site industriel fictif, proposer une architecture et des mesures de sécurité adaptées aux contraintes OT (disponibilité, temps réel, sûreté).',
    deliverables: ['Un schéma de segmentation IT/OT (zones et conduits, modèle de Purdue)', 'Une analyse des protocoles en présence (Modbus, etc.) et des mesures de surveillance passive', 'Un plan tenant compte de la sûreté de fonctionnement et des sécurités indépendantes'],
    criteria: ['La segmentation IT/OT et le filtrage applicatif sont cohérents', 'Les contraintes OT (disponibilité, temps réel) sont respectées', 'Les mesures de sécurité ne compromettent pas la sûreté physique'],
  },
  'responsable-conformite': {
    title: 'Plan de conformité multi-textes d’un éditeur de santé',
    mission: 'Pour un éditeur fictif de dossiers patients hébergé dans le cloud, cartographier les textes applicables, mesurer l’écart et produire un plan de conformité daté et priorisé.',
    deliverables: ['Une note de qualification : rôles, secteur, taille, textes applicables et leur statut à une date donnée', 'Une matrice exigences–mesures–preuves couvrant au moins le RGPD, l’hébergement de données de santé, NIS2 et le Cyber Resilience Act', 'Une frise des échéances et un plan d’actions priorisé avec responsables'],
    criteria: ['Chaque texte est classé par nature (règlement, directive, norme, certification, qualification)', 'Les affirmations sur les échéances sont datées et les points non vérifiés sont signalés', 'Les actions traitent d’abord ce qui est déjà applicable et sont reliées à des preuves'],
  },
  'ia-securite-gouvernance': {
    title: 'Dossier de conformité et de sécurité d’un système d’IA',
    mission: 'Pour un système fictif de tri de candidatures fondé sur un modèle de langage, qualifier son niveau de risque, ses rôles et ses exigences, et planifier les tests de sécurité.',
    deliverables: ['La qualification du système (classification, rôles de fournisseur et de déployeur, échéances datées)', 'Un plan de tests de sécurité propres à l’IA (empoisonnement, exemples contradictoires, extraction) avec les preuves attendues', 'Les mesures RGPD associées (base légale, analyse d’impact, information des candidats)'],
    criteria: ['La classification repose sur l’usage prévu et cite l’annexe ou l’article concerné', 'Chaque menace est reliée à un test et à une preuve conservée', 'Les échéances sont datées et les plafonds de sanction ne sont pas présentés comme des amendes automatiques'],
  },
  expert: {
    title: 'Évaluation de sécurité et ingénierie de détection avancées',
    mission: 'Sur un périmètre fictif complexe (Active Directory, applications, cloud), conduire une évaluation avancée et transformer les constats en détections.',
    deliverables: ['Une analyse de chemins d’attaque (dont Active Directory) et de leur impact', 'Un jeu de règles de détection (Sigma/EDR) couvrant les techniques identifiées, avec précision et rappel évalués', 'Des recommandations d’architecture (Zero Trust, racine de confiance, agilité cryptographique)'],
    criteria: ['Les chemins d’attaque sont réalistes et rattachés à MITRE ATT&CK', 'Les détections sont testées (faux positifs mesurés) et documentées', 'Les recommandations traitent la cause, pas seulement les symptômes'],
  },
};

for (const p of PATHS) p.finalProject = FINAL_PROJECTS[p.id];

export const PATH_BY_ID: ReadonlyMap<string, PathDef> = new Map(PATHS.map((p) => [p.id, p]));

export function pathCourseIds(p: PathDef): string[] {
  return p.steps.filter((s) => s.kind === 'course').map((s) => s.id);
}

export function pathExamId(pathId: string): string {
  return `parcours-${pathId}`;
}

/* ---------- Version localisée ---------- */

const localizedPaths: Partial<Record<Lang, PathDef[]>> = {};

/** Parcours dans la langue demandée (étapes, modules et identifiants identiques). */
export function getPaths(lang: Lang): PathDef[] {
  if (lang === 'fr') return PATHS;
  return (localizedPaths[lang] ??= PATHS.map((p) => {
    const tx = PATH_TEXT_EN[p.id];
    if (!tx) return p;
    return { ...p, title: tx.title, audience: tx.audience, description: tx.description, objectives: tx.objectives, prerequisites: tx.prerequisites, finalProject: tx.finalProject };
  }));
}

export function getPath(id: string, lang: Lang): PathDef | undefined {
  return getPaths(lang).find((p) => p.id === id);
}
