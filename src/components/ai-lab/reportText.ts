import type { Criterion, Lang, QualityKind, Recommendation, Report, Rubric } from '../../core/ai-lab/types';
import type { Params } from '../../i18n';
import type { MsgKey } from '../../i18n';

type T = (key: MsgKey, params?: Params) => string;

export const critOf = (rubric: Rubric, id?: string): Criterion | undefined => rubric.criteria.find((c) => c.id === id);

const GENERIC_RULES = ['negation-contradiction', 'section-denial', 'sweeping-legal-claim'];

/** Message d'une règle de cohérence : propre au barème, ou générique (« negation-contradiction »). */
export function ruleMessage(rubric: Rubric, ruleId: string | undefined, lang: Lang, t: T): string {
  const own = rubric.consistency.find((x) => x.id === ruleId)?.message[lang];
  if (own) return own;
  return GENERIC_RULES.includes(ruleId ?? '') ? t(`ail.report.rule.${ruleId}` as MsgKey) : (ruleId ?? '');
}

/** Phrase de recommandation : assemblée à partir d'identifiants et des libellés du barème, dans la langue active. */
export function recText(r: Recommendation, rubric: Rubric, lang: Lang, t: T): string {
  const c = critOf(rubric, r.criterionId);
  const cn = c ? c.name[lang] : '';
  switch (r.kind) {
    case 'blocker': return t('ail.report.rec.blocker', { c: cn });
    case 'missing-element': return t('ail.report.rec.missing-element', { c: cn, e: c?.elements.find((e) => e.id === r.elementId)?.label[lang] ?? '' });
    case 'missing-quality': return t('ail.report.rec.missing-quality', { c: cn, q: t(`ail.quality.${r.quality as QualityKind}` as MsgKey) });
    case 'structure': return t('ail.report.rec.structure', { c: cn });
    case 'inconsistency': return t('ail.report.rec.inconsistency', { m: ruleMessage(rubric, r.ruleId, lang, t) });
    case 'stuffing': return t('ail.report.rec.stuffing');
    case 'length': return t('ail.report.rec.length');
  }
}

/** Rapport au format Markdown (export local). */
export function reportToMarkdown(report: Report, rubric: Rubric, lang: Lang, t: T, fmt: (centi: number) => string): string {
  const L: string[] = [];
  L.push(`# ${t('ail.title')} — ${rubric.labId}`, '');
  L.push(`- ${t('ail.report.score')} : ${t('ail.report.outOf', { score: fmt(report.scoreCenti) })}`);
  L.push(`- ${t(`ail.report.status.${report.status}` as MsgKey)} (${t('ail.report.threshold', { n: report.threshold })})`);
  for (const r of report.reasons) L.push(`- ${t(`ail.report.reason.${r}` as MsgKey)}`);
  if (report.confidence) L.push(`- ${t('ail.report.confidence', { level: t(`ail.report.confidence.${report.confidence.level}` as MsgKey), n: report.confidence.score })}`);
  L.push(`- ${t('ail.report.hash', { h: report.documentHash })}`, `- ${t('ail.report.engine', { v: report.engineVersion, r: report.rubricVersion })}`, '');
  L.push(`## ${t('ail.report.criteria')}`, '');
  for (const cr of report.criteria) {
    const c = critOf(rubric, cr.criterionId);
    L.push(`### ${c?.name[lang] ?? cr.criterionId} — ${t(`ail.report.state.${cr.state}` as MsgKey)} — ${t('ail.report.points', { got: fmt(cr.pointsCenti), max: fmt(cr.maxCenti) })}`);
    if (cr.missingElements.length) L.push(`- ${t('ail.report.missing')} : ${cr.missingElements.map((id) => c?.elements.find((e) => e.id === id)?.label[lang] ?? id).join(', ')}`);
    for (const r of cr.reasons ?? []) L.push(`- ${t(`ail.report.penalty.${r}` as MsgKey)}`);
    for (const ev of cr.evidence) L.push(`- > ${ev.quote}${ev.line ? ` (${t('ail.report.location', { a: ev.line })})` : ''}`);
    L.push('');
  }
  if (report.violations.length) {
    L.push(`## ${t('ail.report.violations')}`, '');
    for (const v of report.violations) L.push(`- ${ruleMessage(rubric, v.ruleId, lang, t)}`);
    L.push('');
  }
  if (report.recommendations.length) {
    L.push(`## ${t('ail.report.recs')}`, '');
    for (const r of report.recommendations) L.push(`- ${recText(r, rubric, lang, t)}`);
    L.push('');
  }
  if (report.unanalysable?.length) {
    L.push(`## ${t('ail.report.limits')}`, '');
    for (const u of report.unanalysable) L.push(`- ${t(`ail.report.unan.${u.code}` as MsgKey, { n: u.count })}`);
    L.push('');
  }
  L.push(`_${t('ail.report.disclaimer.official')}_`, '');
  return L.join('\n');
}
