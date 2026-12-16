import { AI_LABS } from '../data/ai-lab/labs';
import { COURSES, LABS } from '../content/registry';
import { PATHS } from '../content/paths';
import { EXAMS } from '../content/exams';
import { ProgressRecoPanels } from '../components/ProgressRecoPanels';
import { SectionCards, type SectionCard } from '../components/SectionCards';
import { usePageTitle } from '../lib/usePageTitle';
import { useI18n } from '../i18n';

export default function FormationPage() {
  const { t } = useI18n();
  usePageTitle(t('formation.title'));
  const n = (v: number) => t('formation.card.count', { n: v });
  const cards: SectionCard[] = [
    { id: 'catalog', to: '/catalogue', mark: 'C', title: t('nav.catalog'), desc: t('formation.catalog.desc'), foot: n(COURSES.length) },
    { id: 'labs', to: '/laboratoires', mark: 'L', title: t('nav.labs'), desc: t('formation.labs.desc'), foot: n(LABS.length) },
    { id: 'ailab', to: '/ai-lab', mark: 'A', title: t('nav.ailab'), desc: t('formation.ailab.desc'), foot: n(AI_LABS.length) },
    { id: 'vmlab', to: '/vm-lab', mark: 'V', title: t('uc.vmlab.title'), desc: t('formation.vmlab.desc'), soon: t('formation.soon') },
    { id: 'assessments', to: '/evaluations', mark: 'É', title: t('nav.assessments'), desc: t('formation.assessments.desc'), foot: n(EXAMS.length) },
    { id: 'paths', to: '/parcours', mark: 'P', title: t('nav.paths'), desc: t('formation.paths.desc'), foot: n(PATHS.length) },
    { id: 'review', to: '/revisions', mark: 'R', title: t('nav.review'), desc: t('formation.review.desc') },
    { id: 'glossary', to: '/glossaire', mark: 'G', title: t('nav.glossary'), desc: t('formation.glossary.desc') },
  ];
  return (
    <div className="formation-page">
      <h1>{t('formation.title')}</h1>
      <p className="lead">{t('formation.lead')}</p>
      <ProgressRecoPanels idPrefix="formation" />
      <SectionCards cards={cards} label={t('nav.formation.aria')} />
    </div>
  );
}
