import { CTF_DISCIPLINES, ctfDesc, ctfName } from '../content/ctf';
import { ProgressRecoPanels } from '../components/ProgressRecoPanels';
import { SectionCards, type SectionCard } from '../components/SectionCards';
import { usePageTitle } from '../lib/usePageTitle';
import { useI18n } from '../i18n';

export default function CtfPage() {
  const { t } = useI18n();
  usePageTitle(t('ctf.title'));
  const cards: SectionCard[] = CTF_DISCIPLINES.map((id, i) => ({
    id,
    to: `/ctf/${id}`,
    mark: String(i + 1).padStart(2, '0'),
    title: t(ctfName(id)),
    desc: t(ctfDesc(id)),
    soon: t('formation.soon'),
  }));
  return (
    <div className="ctf-page">
      <h1>{t('ctf.title')}</h1>
      <p className="lead">{t('ctf.lead')}</p>
      <p className="panel validation" role="note">{t('ctf.banner')}</p>
      <ProgressRecoPanels variant="ctf" idPrefix="ctf" />
      <SectionCards cards={cards} label={t('ctf.grid.aria')} />
    </div>
  );
}
