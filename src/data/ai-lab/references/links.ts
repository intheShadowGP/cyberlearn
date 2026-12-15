/**
 * Relations explicites critère ↔ exigences du catalogue (plusieurs-à-plusieurs). Une exigence est désignée par
 * « idRéférence#n » (n = rang de l'exigence dans la fiche, à partir de 1). Une référence n'est liée à un critère
 * que si l'une de ses exigences recouvre le sujet du critère : aucune référence n'est forcée dans tous les labs.
 * Clé : « identifiantBarème/identifiantCritère ».
 */
export const REFERENTIAL_VERSION = '2026-12-15.1';

export const CRITERION_LINKS: Record<string, string[]> = {
  // PSSI
  'pssi-rubric/scope': ['anssi-hygiene-2017#3', 'nist-csf-2-0#1', 'nis2#1'],
  'pssi-rubric/governance': ['nist-csf-2-0#1', 'anssi-hygiene-2017#1', 'nis2#1'],
  'pssi-rubric/classification': ['anssi-hygiene-2017#3', 'cnil-guide-securite#1', 'rgpd#1'],
  'pssi-rubric/access': ['anssi-hygiene-2017#2', 'nist-csf-2-0#1', 'cnil-guide-securite#2'],
  'pssi-rubric/assets': ['anssi-cartographie-si#1', 'anssi-hygiene-2017#3', 'nist-csf-2-0#1'],
  'pssi-rubric/risk': ['anssi-hygiene-2017#3', 'nist-csf-2-0#1', 'nis2#2', 'anssi-ebios-rm#1'],
  'pssi-rubric/infrastructure': ['anssi-hygiene-2017#3', 'nist-csf-2-0#1', 'nis2#2'],
  'pssi-rubric/incidents': ['anssi-crise-cyber#2', 'rgpd#1', 'nis2#2', 'cnil-guide-securite#2'],
  'pssi-rubric/suppliers': ['nis2#2', 'rgpd#2', 'enisa-supply-chain#2', 'cnil-guide-securite#2'],
  'pssi-rubric/continuity': ['anssi-sauvegarde#1', 'nist-sp800-34r1#1', 'nis2#2'],
  'pssi-rubric/awareness': ['anssi-hygiene-2017#1', 'cnil-guide-securite#1', 'nis2#3'],
  'pssi-rubric/improvement': ['nist-csf-2-0#1', 'anssi-hygiene-2017#3', 'nis2#3'],
  // PCA
  'pca-rubric/scope': ['iso-22301#1', 'nist-sp800-34r1#1', 'nis2#2'],
  'pca-rubric/bia': ['nist-sp800-34r1#1', 'nist-sp800-34r1#3', 'iso-22301#1', 'anssi-crise-cyber#1'],
  'pca-rubric/activities': ['nist-sp800-34r1#1', 'iso-22301#1'],
  'pca-rubric/rto': ['nist-sp800-34r1#1', 'iso-22301#1'],
  'pca-rubric/rpo': ['nist-sp800-34r1#1', 'anssi-sauvegarde#1'],
  'pca-rubric/dependencies': ['anssi-cartographie-si#1', 'nist-sp800-34r1#1', 'enisa-supply-chain#2'],
  'pca-rubric/resources': ['nist-sp800-34r1#1', 'iso-22301#1'],
  'pca-rubric/strategies': ['nist-sp800-34r1#1', 'iso-22301#1'],
  'pca-rubric/crisis': ['anssi-crise-cyber#2', 'nist-sp800-34r1#2'],
  'pca-rubric/procedures': ['nist-sp800-34r1#2', 'anssi-crise-cyber#2'],
  'pca-rubric/tests': ['anssi-crise-cyber#1', 'nist-sp800-34r1#1', 'iso-22301#1'],
  'pca-rubric/maintenance': ['iso-22301#1', 'nist-sp800-34r1#1'],
  // PRA
  'pra-rubric/scope': ['nist-sp800-34r1#2', 'anssi-sauvegarde#2', 'nis2#2'],
  'pra-rubric/critical-assets': ['anssi-cartographie-si#1', 'nist-sp800-34r1#1'],
  'pra-rubric/dependencies': ['anssi-cartographie-si#2', 'nist-sp800-34r1#1'],
  'pra-rubric/backup': ['anssi-sauvegarde#1', 'nist-sp800-34r1#1', 'dora#1'],
  'pra-rubric/backup-protection': ['anssi-sauvegarde#1', 'anssi-crise-cyber#1'],
  'pra-rubric/restoration': ['anssi-sauvegarde#2', 'nist-sp800-34r1#2'],
  'pra-rubric/restart-order': ['nist-sp800-34r1#2', 'anssi-crise-cyber#2'],
  'pra-rubric/rto-rpo': ['nist-sp800-34r1#1', 'anssi-sauvegarde#1'],
  'pra-rubric/integrity': ['anssi-sauvegarde#2', 'nist-sp800-34r1#2'],
  'pra-rubric/restore-tests': ['anssi-sauvegarde#2', 'nist-sp800-34r1#2', 'dora#1'],
  'pra-rubric/return-normal': ['nist-sp800-34r1#2', 'anssi-crise-cyber#2'],
  'pra-rubric/responsibilities': ['anssi-crise-cyber#2', 'nist-sp800-34r1#2'],
  // Audit ISO 27001 (les quatre normes ISO ne portent aucune exigence lue : liens vers leur fiche de métadonnées)
  'iso-audit-rubric/scope': ['iso-27001#1', 'iso-19011#1'],
  'iso-audit-rubric/objectives': ['iso-27001#1', 'iso-19011#1'],
  'iso-audit-rubric/programme': ['iso-19011#1', 'iso-27007#1'],
  'iso-audit-rubric/evidence': ['iso-19011#1', 'iso-27007#1'],
  'iso-audit-rubric/traceability': ['iso-19011#1', 'iso-27007#1'],
  'iso-audit-rubric/gaps': ['iso-19011#1', 'iso-27001#1'],
  'iso-audit-rubric/rating': ['iso-19011#1', 'iso-27007#1'],
  'iso-audit-rubric/justification': ['iso-19011#1', 'iso-27007#1'],
  'iso-audit-rubric/risks': ['iso-27001#1', 'iso-27007#1'],
  'iso-audit-rubric/recommendations': ['iso-19011#1', 'iso-27001#1'],
  'iso-audit-rubric/report': ['iso-19011#1', 'iso-27001#1'],
  'iso-audit-rubric/follow-up': ['iso-27001#1', 'iso-19011#1'],
  // EBIOS RM
  'ebios-rm-rubric/w1-scope': ['anssi-ebios-rm#1', 'anssi-amrae-risque-numerique#1'],
  'ebios-rm-rubric/feared-events': ['anssi-ebios-rm#1'],
  'ebios-rm-rubric/risk-sources': ['anssi-ebios-rm#1'],
  'ebios-rm-rubric/stakeholders': ['anssi-ebios-rm#1', 'enisa-supply-chain#2'],
  'ebios-rm-rubric/strategic': ['anssi-ebios-rm#1'],
  'ebios-rm-rubric/operational': ['anssi-ebios-rm#1'],
  'ebios-rm-rubric/treatment': ['anssi-ebios-rm#1', 'anssi-hygiene-2017#3'],
  'ebios-rm-rubric/residual': ['anssi-ebios-rm#1', 'anssi-homologation#1'],
  'ebios-rm-rubric/coherence': ['anssi-ebios-rm#2'],
  'ebios-rm-rubric/scales': ['anssi-ebios-rm#1'],
  'ebios-rm-rubric/baseline-gaps': ['anssi-ebios-rm#1', 'anssi-hygiene-2017#3'],
  'ebios-rm-rubric/beyond-matrix': ['anssi-ebios-rm#2', 'anssi-amrae-risque-numerique#1'],
  // TPRM
  'tprm-rubric/inventory': ['nis2#2', 'enisa-supply-chain#2', 'nist-sp800-161r1#1'],
  'tprm-rubric/criticality': ['nis2#2', 'enisa-supply-chain#2', 'eba-third-party#2'],
  'tprm-rubric/classification': ['nist-sp800-161r1#1', 'enisa-supply-chain#2'],
  'tprm-rubric/due-diligence': ['nist-sp800-161r1#1', 'enisa-supply-chain#2', 'rgpd#2'],
  'tprm-rubric/contract': ['rgpd#2', 'dora#2', 'eba-third-party#2', 'nis2#2'],
  'tprm-rubric/access': ['anssi-hygiene-2017#2', 'nist-sp800-161r1#1', 'nis2#3'],
  'tprm-rubric/data': ['rgpd#1', 'cnil-guide-securite#2', 'nis2#3'],
  'tprm-rubric/fourth-party': ['rgpd#2', 'dora#2', 'enisa-supply-chain#2'],
  'tprm-rubric/monitoring': ['nist-sp800-161r1#1', 'enisa-supply-chain#2', 'eba-third-party#2'],
  'tprm-rubric/supplier-incidents': ['nis2#2', 'dora#2', 'anssi-crise-cyber#2'],
  'tprm-rubric/reversibility': ['dora#2', 'eba-third-party#2', 'enisa-supply-chain#2'],
  'tprm-rubric/end-relationship': ['rgpd#2', 'dora#2', 'eba-third-party#2'],
};

/**
 * Surcharges d'exigence : par défaut une exigence hérite de la nature, de l'autorité et du statut de sa fiche.
 *  - exploitable=false : la fiche ne porte que des métadonnées (norme payante non lue) : aucune attente précise n'en découle ;
 *  - applicability : condition de contexte (« financial » = entité financière ; « nis2 » = entité NIS 2) ;
 *  - category : une exigence peut être d'un niveau différent de sa fiche (ex. une orientation d'une autorité de supervision).
 */
export interface RequirementOverride {
  exploitable?: boolean;
  applicability?: 'always' | 'financial' | 'nis2';
}
export const REQUIREMENT_OVERRIDES: Record<string, RequirementOverride> = {
  'iso-22301#1': { exploitable: false },
  'iso-27001#1': { exploitable: false },
  'iso-19011#1': { exploitable: false },
  'iso-27007#1': { exploitable: false },
  // Textes réservés aux entités financières ou aux entités NIS 2.
  'dora#1': { applicability: 'financial' },
  'dora#2': { applicability: 'financial' },
  'eba-third-party#1': { applicability: 'financial' },
  'eba-third-party#2': { applicability: 'financial' },
  'nis2#1': { applicability: 'nis2' },
  'nis2#2': { applicability: 'nis2' },
  'nis2#3': { applicability: 'nis2' },
  // Limites de ce qui a été lu : cadres sans prescription ou historique.
  'nist-csf-2-0#2': { exploitable: false },
  'nist-sp800-161r1#2': { exploitable: false },
  'nist-sp800-161r1#1': { exploitable: true },
};
