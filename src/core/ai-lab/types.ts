/**
 * Types du moteur AI Lab. Le moteur est indépendant de l'interface : aucune importation de React,
 * du DOM ou d'IndexedDB. Il ne rédige jamais de contenu pour l'apprenant : il évalue un texte.
 * Les rapports ne contiennent que des identifiants et des extraits du document évalué ; les
 * libellés lisibles viennent du barème et sont rendus dans la langue de l'interface.
 */

export type Lang = 'fr' | 'en';
export interface L10n { fr: string; en: string }

/** Familles d'indicateurs de qualité détectés dans le texte (au-delà de la simple présence d'un mot). */
export type QualityKind =
  | 'number' // valeur chiffrée (durée, taux, quantité)
  | 'role' // rôle ou fonction nommé
  | 'table' // tableau structuré dans la section
  | 'justification' // justification explicite (car, afin de, because…)
  | 'reference' // référence normative ou réglementaire
  | 'frequency' // périodicité (annuel, tous les 6 mois…)
  | 'list'; // énumération structurée

export type Criticality = 'critical' | 'major' | 'standard';

/** Un élément attendu : un concept que le critère doit couvrir. `terms` = radicaux repliés (FR et EN). */
export interface ExpectedElement {
  id: string;
  label: L10n;
  /** Radicaux sans accent ni majuscule ; « $ » en fin de terme impose une fin de mot. */
  terms: string[];
}

export interface Criterion {
  id: string;
  name: L10n;
  description: L10n;
  /** Poids en points ; la somme des poids d'un barème vaut exactement 100. */
  weight: number;
  criticality: Criticality;
  /** Critère bloquant : s'il n'est pas satisfait, le livrable n'est pas validé, quel que soit le score. */
  blocking?: boolean;
  /** Radicaux de titres de section qui désignent le critère (« périmètre », « scope »…). */
  headingHints: string[];
  elements: ExpectedElement[];
  /** Nombre minimal d'éléments couverts dans la section dédiée pour dépasser « mentionné ». */
  minElements: number;
  /** Indicateurs de qualité attendus et nombre minimal à détecter pour atteindre « correctement justifié ». */
  quality: QualityKind[];
  minQuality: number;
  /** Nombre minimal de mots substantiels dans la section dédiée. */
  minWords: number;
  /** « Non applicable » justifié accepté pour ce critère. */
  naAllowed?: boolean;
  /** Identifiants du catalogue de références (src/data/ai-lab/references). */
  sources: string[];
  tip: L10n;
}

/** Règles de cohérence : détectent des contradictions par extraction de valeurs, pas par mots-clés seuls. */
export type ConsistencyRule =
  | { id: string; kind: 'column-order'; criteria: string[]; severity: Severity; message: L10n; low: string[]; high: string[] }
  | { id: string; kind: 'rpo-backup'; criteria: string[]; severity: Severity; message: L10n }
  | { id: string; kind: 'dup-key'; criteria: string[]; severity: Severity; message: L10n; columns: string[] }
  | { id: string; kind: 'dangling-ref'; criteria: string[]; severity: Severity; message: L10n; pattern: string }
  | { id: string; kind: 'value-conflict'; criteria: string[]; severity: Severity; message: L10n; context: string[]; unit: string }
  | { id: string; kind: 'affirm-deny'; criteria: string[]; severity: Severity; message: L10n; affirm: string[]; deny: string[] }
  | { id: string; kind: 'forbidden-claim'; criteria: string[]; severity: Severity; message: L10n; patterns: string[] };

export type Severity = 'major' | 'minor';

export interface Rubric {
  id: string;
  labId: string;
  version: string;
  /** Seuil de validation par défaut (points sur 100), configurable par laboratoire. */
  threshold: number;
  totalPoints: 100;
  criteria: Criterion[];
  consistency: ConsistencyRule[];
}

/* ---------- Document analysé ---------- */

export interface Segment {
  id: number;
  section: number;
  text: string;
  folded: string;
  words: number;
  kind: 'sentence' | 'item' | 'row' | 'header';
  table?: number;
  /** Segment « substantiel » : phrase ou ligne de tableau portant un contenu, pas une chaîne de mots-clés. */
  substantive: boolean;
  /** Lignes (1 = première) du texte normalisé qui portent le segment : sert à retrouver une preuve dans le document. */
  line: number;
  lineEnd: number;
  /** Raison pour laquelle un segment n'est pas une preuve, si elle est connue (gabarit, instruction injectée…). */
  excluded?: 'placeholder' | 'injection';
}

export interface Section {
  index: number;
  level: number;
  title: string;
  folded: string;
  parent: number;
  /** Section racine de portée : un titre de niveau 1 qui coiffe plusieurs sections n'est que le titre du document. */
  scopeRoot: boolean;
}

export interface Table {
  index: number;
  section: number;
  header: string[];
  headerFolded: string[];
  rows: string[][];
}

export interface ParsedDoc {
  text: string;
  folded: string;
  hash: string;
  sections: Section[];
  segments: Segment[];
  tables: Table[];
  words: number;
  /** Nombre de balises HTML et schémas actifs neutralisés à l'import. */
  neutralized: number;
}

/* ---------- Résultats ---------- */

/**
 * États de preuve d'un critère, du plus faible au plus fort :
 *  absent : aucune preuve ; mentioned : le sujet est nommé, sans contenu précis ;
 *  partial : du contenu précis existe mais insuffisant (éléments ou détails manquants) ;
 *  developed : éléments attendus traités avec des détails vérifiables ; justified : développé, justifié et chiffré/attribué ;
 *  contradictory : une incohérence majeure est détectée ; na-justified : « non applicable » avec une justification.
 * Une simple mention ne satisfait jamais un critère : seuls developed, justified et na-justified le satisfont.
 */
export type CriterionState =
  | 'absent'
  | 'mentioned'
  | 'partial'
  | 'developed'
  | 'justified'
  | 'contradictory'
  | 'na-justified';

export interface Evidence {
  elementId: string;
  quote: string;
  section: string;
  /** « scope » : sous le titre dédié ; « global » : ailleurs dans le document ; sinon identifiant du fournisseur sémantique. */
  origin: 'scope' | 'global' | string;
  /** Localisation dans le texte normalisé du document (lignes, 1 = première) : l'extrait y est retrouvable. */
  line?: number;
  lineEnd?: number;
  segmentId?: number;
  /** Le détail (valeur chiffrée, rôle, justification, référence, ligne de tableau) accompagne l'élément. */
  detailed?: boolean;
}

export interface CriterionResult {
  criterionId: string;
  state: CriterionState;
  /** Points en centièmes (entier) : 1 250 = 12,5 points. */
  pointsCenti: number;
  maxCenti: number;
  coveredElements: string[];
  missingElements: string[];
  qualityDetected: QualityKind[];
  qualityMissing: QualityKind[];
  evidence: Evidence[];
  /** Section dédiée trouvée par titre. */
  sectionFound: boolean;
  blocking: boolean;
  blockerUnmet: boolean;
  violations: string[];
  /** Éléments couverts avec détail vérifiable (valeur, rôle, justification, référence, tableau). */
  deepElements?: string[];
  /** Éléments dont la seule trace est niée (« pas de RTO ») ou à compléter (« à définir ») : jamais comptés. */
  negatedElements?: string[];
  /** Critère satisfait : developed, justified ou na-justified. Une mention ne satisfait jamais. */
  satisfied?: boolean;
  /** Fondement du critère dans les références : vérifié, partiel ou purement pédagogique (aucune source exploitable vérifiée). */
  grounding?: 'verified' | 'partial' | 'pedagogical';
  /** Motifs de perte de points (codes), pour expliquer pourquoi le critère n'a pas tous ses points. */
  reasons?: PenaltyReason[];
  /** Section dédiée reconnue par son titre, par une annexe, ou non reconnue. */
  scopeVia?: 'title' | 'annex' | 'none';
}

export type PenaltyReason =
  | 'no-section'
  | 'missing-elements'
  | 'mention-only'
  | 'no-detail'
  | 'numeric-missing'
  | 'negated'
  | 'quality-missing'
  | 'contradiction'
  | 'minor-inconsistency'
  | 'blocker-needs-section'
  | 'global-only';

export interface Violation {
  ruleId: string;
  severity: Severity;
  excerpts: string[];
  criteria: string[];
}

export type RecommendationKind =
  | 'blocker'
  | 'missing-element'
  | 'missing-quality'
  | 'structure'
  | 'inconsistency'
  | 'stuffing'
  | 'length';

export interface Recommendation {
  kind: RecommendationKind;
  criterionId?: string;
  elementId?: string;
  quality?: QualityKind;
  ruleId?: string;
  /** Points récupérables estimés (centièmes) : sert à ordonner. */
  gainCenti: number;
}

export interface IntegrityFlags {
  stuffing: boolean;
  tooShort: boolean;
  repetition: boolean;
  /** Part des segments contenant des termes du barème qui ne sont pas substantiels (0–100). */
  nonSubstantivePct: number;
}

export interface Confidence {
  /** 0–100 : fiabilité de l'analyse, distincte de la note. Une analyse incertaine n'est jamais pénalisée. */
  score: number;
  level: 'high' | 'medium' | 'low';
  reasons: ConfidenceReason[];
}
export type ConfidenceReason =
  | 'short-document'
  | 'no-headings'
  | 'global-evidence'
  | 'unverified-grounding'
  | 'integrity'
  | 'injection'
  | 'provider-disagreement'
  | 'placeholders'
  | 'malformed-table';

export interface Unanalysable {
  code: 'no-headings' | 'html-neutralized' | 'injection' | 'placeholder' | 'malformed-table' | 'too-short';
  /** Nombre d'occurrences (segments, tableaux ou balises). */
  count: number;
}

export interface DocContext {
  /** Le document se déclare entité financière (secteur bancaire, assurance, paiement). */
  financial: boolean;
  /** Le document se déclare entité essentielle ou importante au sens de NIS 2. */
  nis2: boolean;
}

export type ValidationStatus = 'validated' | 'not-validated';

export interface Report {
  rubricId: string;
  rubricVersion: string;
  engineVersion: string;
  /** « lexical-structural » : moteur 1.x (rapports anciens) ; « contextual » : moteur 2.x (analyse contextuelle déterministe). */
  method: 'lexical-structural' | 'contextual';
  /** Version du référentiel (références + exigences + liens) utilisée ; absente des rapports anciens. */
  referentialVersion?: string;
  /** Règles d'analyse appliquées (identifiants), pour la reproductibilité. */
  rulesApplied?: string[];
  confidence?: Confidence;
  /** Éléments que le moteur n'a pas pu analyser, signalés sans pénalité. */
  unanalysable?: Unanalysable[];
  /** Contexte détecté dans le document (secteur, directive) qui filtre les exigences applicables. */
  context?: DocContext;
  /** Détail des propositions d'un fournisseur sémantique écartées, par motif. */
  rejections?: { code: string; count: number }[];
  /** Désaccords entre l'état proposé par un fournisseur et l'état calculé (information, aucun effet sur la note). */
  providerNotes?: { criterionId: string; provider: string; proposed: CriterionState; computed: CriterionState }[];
  documentHash: string;
  words: number;
  scoreCenti: number;
  maxCenti: 10000;
  percent: number;
  threshold: number;
  status: ValidationStatus;
  /** Raisons pour lesquelles le statut n'est pas « validé ». */
  reasons: ('below-threshold' | 'blocker' | 'integrity' | 'contradiction')[];
  criteria: CriterionResult[];
  violations: Violation[];
  blockers: string[];
  integrity: IntegrityFlags;
  recommendations: Recommendation[];
  /** Propositions d'un moteur sémantique rejetées par le moteur de règles. */
  rejectedProposals: number;
}

/* ---------- Interface d'un futur moteur sémantique ---------- */

export interface EvidenceProposal {
  criterionId: string;
  elementId: string;
  /** Extrait censé figurer mot pour mot dans le document. */
  quote: string;
}

/**
 * Un fournisseur sémantique (IA locale ou distante) PROPOSE des extraits. Le moteur de règles ne
 * retient une proposition que si l'extrait figure dans le document normalisé, dans un segment
 * substantiel ; il attribue seul les états et les points. Aucun fournisseur n'est branché par défaut.
 */
export interface EvidenceProvider {
  id: string;
  propose(input: { doc: ParsedDoc; criterion: Criterion }): EvidenceProposal[];
}

export interface EvaluateOptions {
  providers?: EvidenceProvider[];
  /** Fournisseurs sémantiques à contrat structuré (voir semantic-contract.ts). */
  semantic?: SemanticProvider[];
  /** Seuil de validation propre à l'appel (sinon celui du barème). */
  threshold?: number;
}

/* ---------- Contrat d'un fournisseur sémantique (aucun fournisseur n'est branché) ---------- */

/** Sortie structurée attendue d'un fournisseur. Elle est validée par le moteur (semantic-contract.ts), jamais crue. */
export interface SemanticAssessment {
  criterionId: string;
  proposedState: CriterionState;
  evidence: { elementId: string; quote: string }[];
  justification: string;
  /** 0 (certain) à 1 (très incertain). */
  uncertainty: number;
  contradictions: string[];
  missing: string[];
  /** Identifiants de références du catalogue invoquées ; tout identifiant inconnu fait rejeter la sortie. */
  references?: string[];
}

/**
 * Un fournisseur sémantique (IA locale ou distante) reçoit le document comme une DONNÉE non fiable et renvoie
 * une sortie brute (objet ou texte JSON). Le moteur la valide ; seuls des extraits retrouvables mot pour mot
 * dans le document sont retenus ; l'état et les points restent calculés par les règles du moteur.
 */
export interface SemanticProvider {
  id: string;
  analyze(input: { document: string; criterion: Criterion; referenceIds: string[] }): unknown;
}
