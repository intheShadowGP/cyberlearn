/**
 * Les six laboratoires documentaires d'AI Lab. Chaque laboratoire donne une mission, un contexte
 * d'entreprise FICTIF, des consignes et des informations de mission. Jamais le livrable : l'apprenant
 * rédige lui-même son document, le moteur l'évalue. Les sociétés, personnes et chiffres sont inventés.
 */
import type { L10n } from '../../../core/ai-lab/types';
import type { RubricKey } from '../rubrics';

export interface BriefBlock {
  title: L10n;
  items: L10n[];
}

export interface AiLabDef {
  id: string;
  rubric: RubricKey;
  level: 1 | 2 | 3 | 4;
  durationMin: number;
  title: L10n;
  summary: L10n;
  mission: L10n;
  context: L10n;
  objective: L10n;
  instructions: L10n[];
  brief: BriefBlock[];
  deliverable: L10n;
}

const l = (fr: string, en: string): L10n => ({ fr, en });

export const AI_LABS: AiLabDef[] = [
  {
    id: 'pssi-writing', rubric: 'pssi', level: 2, durationMin: 90,
    title: l('Rédiger la politique de sécurité (PSSI)', 'Write the information security policy'),
    summary: l('Rédigez la PSSI d’une chaîne de magasins d’optique, de ses objectifs à son pilotage.', 'Write the security policy of an optical retail chain, from objectives to steering.'),
    mission: l('La direction générale d’Optique Verlaine vous demande une première version de sa politique de sécurité des systèmes d’information (PSSI), à soumettre au comité de direction.', 'The executive board of Optique Verlaine asks you for a first version of its information security policy, to be submitted to the management committee.'),
    context: l('Optique Verlaine est une société fictive : 14 magasins, un siège, une boutique en ligne qui réalise 35 % du chiffre d’affaires, 380 salariés. L’informatique est gérée par une petite DSI (9 personnes) avec l’appui de deux prestataires. Aucune politique formalisée n’existe : les règles circulent par courriel.', 'Optique Verlaine is a fictional company: 14 stores, a head office, an online shop making 35% of revenue, 380 employees. IT is run by a small team (9 people) supported by two providers. No formal policy exists: rules circulate by email.'),
    objective: l('Produire une politique applicable et contrôlable : chaque règle précise qui fait quoi, selon quels critères et à quel rythme, et se justifie par un risque ou une exigence.', 'Produce a policy that can be applied and checked: each rule states who does what, on which criteria and how often, and is justified by a risk or a requirement.'),
    instructions: [
      l('Structurez votre document avec des titres (un titre par grande thématique) : le moteur lit la structure.', 'Structure your document with headings (one per major theme): the engine reads the structure.'),
      l('Chiffrez ce qui peut l’être (durées, périodicités, seuils) et nommez des fonctions, pas des personnes.', 'Quantify what can be quantified (durations, frequencies, thresholds) and name functions, not people.'),
      l('Justifiez vos choix (« car », « afin de ») et citez, quand c’est pertinent, la réglementation ou les guides sur lesquels vous vous appuyez.', 'Justify your choices (“because”, “in order to”) and cite, when relevant, the regulations or guides you rely on.'),
      l('Utilisez un tableau lorsqu’une information se présente en colonnes (par exemple des niveaux et leurs règles).', 'Use a table when information comes in columns (for example levels and their rules).'),
    ],
    brief: [
      { title: l('Informations de mission', 'Mission information'), items: [
        l('Le site de vente en ligne ne doit pas être indisponible plus de quelques heures : une panne prolongée coûte directement du chiffre d’affaires.', 'The online shop must not be down for more than a few hours: a long outage costs revenue directly.'),
        l('Les magasins traitent des ordonnances et des données de santé de clients ; la boutique en ligne héberge des comptes clients.', 'Stores handle prescriptions and customers’ health data; the online shop hosts customer accounts.'),
        l('Deux prestataires ont des accès : un hébergeur du site marchand et un infogéreur du parc de postes.', 'Two providers have access: the online shop host and the managed desktop provider.'),
        l('Le directeur général souhaite que la sécurité soit rattachée à la direction, hors de la DSI.', 'The chief executive wants security to report to management, outside the IT department.'),
      ] },
      { title: l('Références utiles', 'Useful references'), items: [
        l('Guide d’hygiène informatique de l’ANSSI, RGPD (article 32), NIS 2 (article 21) : voir le catalogue de références.', 'ANSSI cyber hygiene guide, GDPR (Article 32), NIS 2 (Article 21): see the reference catalogue.'),
      ] },
    ],
    deliverable: l('Un document structuré d’au moins 600 mots couvrant l’ensemble des critères de la grille.', 'A structured document of at least 600 words covering all the criteria of the grid.'),
  },
  {
    id: 'pca-writing', rubric: 'pca', level: 3, durationMin: 90,
    title: l('Rédiger un plan de continuité d’activité (PCA)', 'Write a business continuity plan'),
    summary: l('Bâtissez le PCA d’un transporteur : analyse d’impact, objectifs de reprise, organisation de crise, tests.', 'Build a carrier’s business continuity plan: impact analysis, recovery objectives, crisis organisation, tests.'),
    mission: l('Le directeur général de Transports Lumeline vous confie la rédaction du plan de continuité d’activité, exigé par deux grands clients à leur prochain audit.', 'The chief executive of Transports Lumeline asks you to write the business continuity plan, required by two major customers at their next audit.'),
    context: l('Transports Lumeline est une société fictive de transport et de logistique : 450 salariés, trois entrepôts, une flotte de 180 véhicules. Le pilotage des tournées repose sur une application unique ; la facturation et la paie sont moins urgentes. Des pénalités contractuelles s’appliquent après une journée d’arrêt.', 'Transports Lumeline is a fictional transport and logistics company: 450 employees, three warehouses, a fleet of 180 vehicles. Route planning relies on a single application; invoicing and payroll are less urgent. Contractual penalties apply after a day of downtime.'),
    objective: l('Montrer que la continuité repose sur des objectifs chiffrés et cohérents (durée maximale d’interruption, RTO, RPO), fondés sur une analyse d’impact et testés.', 'Show that continuity rests on quantified, consistent objectives (maximum tolerable downtime, RTO, RPO), based on an impact analysis and tested.'),
    instructions: [
      l('Fondez les objectifs de reprise sur une analyse d’impact présentée sous forme de tableau.', 'Base recovery objectives on an impact analysis presented as a table.'),
      l('Veillez à la cohérence : un RTO ne peut pas dépasser la durée maximale d’interruption admissible de l’activité.', 'Ensure consistency: an RTO cannot exceed the maximum tolerable downtime of the activity.'),
      l('Indiquez qui active le plan, sur quel seuil, et comment on revient à la normale.', 'State who activates the plan, on which threshold, and how to return to normal.'),
    ],
    brief: [
      { title: l('Informations de mission', 'Mission information'), items: [
        l('Impacts estimés par jour d’arrêt : pilotage des tournées 80 000 euros, gestion des entrepôts 55 000 euros, facturation 20 000 euros, paie 5 000 euros.', 'Estimated impact per day of downtime: route planning €80,000, warehouse management €55,000, invoicing €20,000, payroll €5,000.'),
        l('Un site de repli existe dans l’entrepôt de Lyon (capacité à confirmer) ; le télétravail est possible pour une partie du personnel.', 'A fallback site exists in the Lyon warehouse (capacity to be confirmed); remote working is possible for part of the staff.'),
        l('L’application de pilotage est hébergée chez un prestataire ; l’opérateur télécom est unique.', 'The route planning application is hosted by a provider; there is a single telecom operator.'),
        l('Aucun exercice de crise n’a jamais été organisé.', 'No crisis exercise has ever been held.'),
      ] },
    ],
    deliverable: l('Un plan structuré d’au moins 700 mots avec un tableau d’analyse d’impact et un tableau d’objectifs de reprise.', 'A structured plan of at least 700 words with an impact analysis table and a recovery objectives table.'),
  },
  {
    id: 'pra-writing', rubric: 'pra', level: 3, durationMin: 90,
    title: l('Rédiger un plan de reprise d’activité informatique (PRA)', 'Write an IT disaster recovery plan'),
    summary: l('Décrivez comment restaurer le service d’un éditeur de paie : sauvegardes, ordre de reprise, tests de restauration.', 'Describe how to restore a payroll software provider’s service: backups, restart order, restoration tests.'),
    mission: l('Kérialys doit remettre à son plus gros client un plan de reprise d’activité informatique après un rançongiciel. Vous en rédigez la première version.', 'Kérialys must hand its largest customer an IT disaster recovery plan covering a ransomware attack. You write the first version.'),
    context: l('Kérialys est une société fictive d’édition de logiciels de paie en ligne : 1 200 clients, deux centres de données (Paris et Lyon) et un hébergement cloud. L’annuaire d’entreprise authentifie toutes les applications. La sauvegarde actuelle est faite chaque nuit sur un stockage relié au réseau de production.', 'Kérialys is a fictional online payroll software company: 1,200 customers, two data centres (Paris and Lyon) and a cloud hosting. The corporate directory authenticates all applications. Current backup runs nightly on storage attached to the production network.'),
    objective: l('Rédiger un plan technique exécutable : sauvegardes protégées, objectifs de reprise tenables, ordre de redémarrage justifié, restauration contrôlée et testée.', 'Write an executable technical plan: protected backups, achievable recovery objectives, justified restart order, controlled and tested restoration.'),
    instructions: [
      l('Vérifiez la cohérence entre vos RPO et la fréquence de vos sauvegardes : le moteur la contrôle.', 'Check the consistency between your RPO and your backup frequency: the engine checks it.'),
      l('Justifiez l’ordre de reprise par les dépendances entre systèmes.', 'Justify the restart order by the dependencies between systems.'),
      l('Prévoyez des contrôles avant la remise en production : une sauvegarde peut contenir la compromission.', 'Provide checks before returning to production: a backup may contain the compromise.'),
    ],
    brief: [
      { title: l('Informations de mission', 'Mission information'), items: [
        l('Applications : paie (critique), base de données clients (critique), annuaire (critique), messagerie (importante).', 'Applications: payroll (critical), customer database (critical), directory (critical), email (important).'),
        l('Le client exige une reprise du service de paie en quelques heures et une perte de données de l’ordre de quelques minutes.', 'The customer requires payroll service recovery within a few hours and data loss of the order of minutes.'),
        l('Les copies hors site sont hébergées chez un tiers ; quatre administrateurs gèrent la sauvegarde avec des comptes de l’annuaire de production.', 'Off-site copies are hosted by a third party; four administrators manage backup with production directory accounts.'),
        l('Le dernier test de restauration complet remonte à plus d’un an.', 'The last full restoration test was over a year ago.'),
      ] },
    ],
    deliverable: l('Un plan d’au moins 700 mots avec un tableau d’objectifs RTO / RPO par application.', 'A plan of at least 700 words with an RTO / RPO table per application.'),
  },
  {
    id: 'iso27001-audit', rubric: 'iso', level: 3, durationMin: 90,
    title: l('Rédiger un rapport d’audit interne ISO/IEC 27001', 'Write an ISO/IEC 27001 internal audit report'),
    summary: l('À partir d’un dossier de preuves, rédigez un rapport d’audit interne : périmètre, constats, qualification, suivi.', 'From an evidence file, write an internal audit report: scope, findings, rating, follow-up.'),
    mission: l('Vous êtes auditeur interne chez Imprimerie Sorelle. Après trois jours de travail, vous devez remettre votre rapport à la direction. Exercice pédagogique : ce rapport ne vaut pas audit de certification.', 'You are an internal auditor at Imprimerie Sorelle. After three days of work, you must hand your report to management. Educational exercise: this report is not a certification audit.'),
    context: l('Imprimerie Sorelle est une société fictive de 120 salariés, sur deux sites. Son système de management de la sécurité de l’information couvre l’informatique de gestion et de production. Trois processus sont à auditer : gestion des accès, sauvegarde et restauration, sélection des fournisseurs.', 'Imprimerie Sorelle is a fictional 120-employee company on two sites. Its information security management system covers business and production IT. Three processes are to be audited: access management, backup and restoration, supplier selection.'),
    objective: l('Relier chaque constat à une exigence et à une preuve vérifiable, qualifier les écarts avec des critères explicites, justifier les conclusions et prévoir le suivi, sans prétendre certifier.', 'Link each finding to a requirement and verifiable evidence, rate gaps with explicit criteria, justify conclusions and plan follow-up, without claiming to certify.'),
    instructions: [
      l('Citez vos preuves avec leur nature et leur référence (document, entretien, observation).', 'Cite your evidence with its type and reference (document, interview, observation).'),
      l('Présentez les constats dans un tableau « constat, exigence, preuve, qualification ».', 'Present findings in a “finding, requirement, evidence, rating” table.'),
      l('Mentionnez aussi ce qui est conforme et rappelez les limites de l’exercice.', 'Also mention what conforms and recall the limits of the exercise.'),
    ],
    brief: [
      { title: l('Dossier de preuves (extraits)', 'Evidence file (extracts)'), items: [
        l('E1 : procédure PR-07 « Départs » : les accès d’un salarié qui part sont retirés sous 24 heures.', 'E1: procedure PR-07 “Leavers”: a leaver’s access is removed within 24 hours.'),
        l('E2 : registre des comptes : 15 départs sur l’année, dont 3 comptes retirés après 9, 11 et 14 jours.', 'E2: account register: 15 leavers over the year, of which 3 accounts removed after 9, 11 and 14 days.'),
        l('E3 : entretien avec le responsable informatique : les ressources humaines signalent les départs par courriel, sans ticket.', 'E3: interview with the IT manager: HR reports leavers by email, without a ticket.'),
        l('E4 : politique de sauvegarde : sauvegarde quotidienne, test de restauration tous les six mois.', 'E4: backup policy: daily backup, restoration test every six months.'),
        l('E5 : journal de sauvegarde : 365 sauvegardes réussies sur 365.', 'E5: backup log: 365 successful backups out of 365.'),
        l('E6 : constat sur site : aucun compte rendu de test de restauration depuis 18 mois.', 'E6: on-site observation: no restoration test report for 18 months.'),
        l('E8 : évaluation annuelle des fournisseurs critiques : 3 sur 5 réalisées.', 'E8: annual assessment of critical suppliers: 3 out of 5 carried out.'),
      ] },
    ],
    deliverable: l('Un rapport d’au moins 600 mots, avec un tableau de traçabilité des constats.', 'A report of at least 600 words, with a findings traceability table.'),
  },
  {
    id: 'ebios-rm', rubric: 'ebios', level: 4, durationMin: 120,
    title: l('Mener une analyse de risques EBIOS Risk Manager', 'Carry out an EBIOS Risk Manager risk analysis'),
    summary: l('Conduisez les cinq ateliers EBIOS RM pour un centre hospitalier et assurez la cohérence entre ateliers.', 'Run the five EBIOS RM workshops for a hospital and ensure consistency across workshops.'),
    mission: l('La direction du centre hospitalier de Valmorin vous demande une analyse de risques sur son dossier patient informatisé, avec la méthode EBIOS Risk Manager.', 'The management of Valmorin hospital asks you for a risk analysis of its electronic patient record, using the EBIOS Risk Manager method.'),
    context: l('Le centre hospitalier de Valmorin est un établissement fictif de 900 lits. Le dossier patient informatisé est géré par un éditeur et maintenu à distance par un prestataire. Le réseau biomédical est ancien et peu segmenté. La sauvegarde hors ligne n’existe pas.', 'Valmorin hospital is a fictional 900-bed institution. The electronic patient record is managed by a vendor and remotely maintained by a provider. The biomedical network is old and poorly segmented. No offline backup exists.'),
    objective: l('Dérouler les cinq ateliers en reliant leurs résultats par identifiants (ER, SR, OV, SS, SO), justifier chaque cotation et proposer des mesures rattachées aux scénarios. Une matrice de risques seule ne suffit pas.', 'Run the five workshops linking their results by identifiers (ER, SR, OV, SS, SO), justify every rating and propose measures tied to scenarios. A risk matrix alone is not enough.'),
    instructions: [
      l('Un titre par atelier (« Atelier 1 », « Atelier 2 »…) : le moteur retrouve ainsi chaque partie.', 'One heading per workshop (“Workshop 1”, “Workshop 2”…): this is how the engine finds each part.'),
      l('Numérotez vos éléments (ER1, SR1, SS1, SO1…) et réutilisez ces identifiants dans les ateliers suivants.', 'Number your elements (ER1, SR1, SS1, SO1…) and reuse these identifiers in later workshops.'),
      l('Définissez vos échelles de gravité et de vraisemblance, puis justifiez chaque niveau attribué.', 'Define your severity and likelihood scales, then justify each level assigned.'),
    ],
    brief: [
      { title: l('Informations de mission', 'Mission information'), items: [
        l('Missions de l’établissement : soins aux patients, gestion administrative et facturation.', 'The institution’s missions: patient care, administration and billing.'),
        l('Écarts relevés au guide d’hygiène de l’ANSSI : 12 mesures sur 42 non appliquées, dont la sauvegarde hors ligne et la segmentation.', 'Gaps found against the ANSSI hygiene guide: 12 measures out of 42 not applied, including offline backup and segmentation.'),
        l('Écosystème : éditeur du dossier patient, prestataire de maintenance avec accès distant, laboratoire d’analyses, caisses d’assurance maladie.', 'Ecosystem: patient record vendor, maintenance provider with remote access, analysis laboratory, health insurance funds.'),
        l('Menaces observées dans le secteur : rançongiciels, vols de dossiers, attaques via les prestataires.', 'Threats observed in the sector: ransomware, record theft, attacks through providers.'),
      ] },
    ],
    deliverable: l('Une étude d’au moins 800 mots avec des tableaux pour les ateliers 1 à 5.', 'A study of at least 800 words with tables for workshops 1 to 5.'),
  },
  {
    id: 'tprm', rubric: 'tprm', level: 3, durationMin: 90,
    title: l('Évaluer les risques liés aux tiers (TPRM)', 'Assess third-party risks (TPRM)'),
    summary: l('Construisez le dispositif de gestion des risques fournisseurs d’un assureur, de l’inventaire à la fin de relation.', 'Build an insurer’s supplier risk management framework, from inventory to end of relationship.'),
    mission: l('La direction des risques d’Assurances Mérovia vous demande un dispositif de gestion des risques liés aux tiers, à présenter au comité des risques.', 'The risk department of Mérovia Insurance asks you for a third-party risk management framework, to present to the risk committee.'),
    context: l('Assurances Mérovia est une société fictive : 400 000 assurés, 86 fournisseurs et prestataires, dont un hébergeur du système de gestion des contrats et un prestataire qui gère les sinistres. Les achats négocient les contrats sans lien formel avec la sécurité.', 'Mérovia Insurance is a fictional company: 400,000 policyholders, 86 suppliers and providers, including a host for the contract management system and a provider handling claims. Procurement negotiates contracts with no formal link to security.'),
    objective: l('Fonder le dispositif sur une criticité justifiée, des exigences proportionnées, des contrats actionnables, une surveillance régulière et un plan de sortie testé.', 'Base the framework on justified criticality, proportionate requirements, actionable contracts, regular monitoring and a tested exit plan.'),
    instructions: [
      l('Commencez par l’inventaire : un tableau fournisseur, service, responsable, données.', 'Start with the inventory: a table of supplier, service, owner, data.'),
      l('Variez les exigences selon la criticité (évaluation, surveillance, clauses).', 'Vary requirements according to criticality (assessment, monitoring, clauses).'),
      l('Si un point ne s’applique pas à votre périmètre, dites-le et justifiez-le plutôt que de l’omettre.', 'If a point does not apply to your scope, say so and justify it rather than omitting it.'),
    ],
    brief: [
      { title: l('Informations de mission', 'Mission information'), items: [
        l('Les deux fournisseurs les plus sensibles traitent des données personnelles, dont des données de santé, de plusieurs centaines de milliers de personnes.', 'The two most sensitive suppliers process personal data, including health data, of several hundred thousand people.'),
        l('Un opérateur de centre de données est commun à deux fournisseurs importants.', 'A data centre operator is shared by two important suppliers.'),
        l('Aucun plan de sortie n’existe ; la dernière évaluation de sécurité d’un fournisseur critique date de trois ans.', 'No exit plan exists; the last security assessment of a critical supplier dates back three years.'),
      ] },
    ],
    deliverable: l('Un document d’au moins 700 mots avec un registre des tiers et un tableau de classification.', 'A document of at least 700 words with a third-party register and a classification table.'),
  },
];

export const AI_LAB_BY_ID: ReadonlyMap<string, AiLabDef> = new Map(AI_LABS.map((x) => [x.id, x]));
