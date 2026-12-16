import { Link, useParams } from 'react-router-dom';
import { ctfName, isCtfDiscipline } from '../content/ctf';
import { usePageTitle } from '../lib/usePageTitle';
import { useI18n } from '../i18n';

/** Page « en cours de construction » : VM Lab (/vm-lab) et chaque discipline CTF (/ctf/:discipline). */
export default function UnderConstructionPage({ kind }: { kind: 'vmlab' | 'ctf' }) {
  const { t } = useI18n();
  const { discipline = '' } = useParams();
  const known = kind === 'vmlab' || isCtfDiscipline(discipline);
  const heading = kind === 'vmlab' ? t('uc.vmlab.title') : known ? t(ctfName(discipline as Parameters<typeof ctfName>[0])) : t('ctf.title');
  usePageTitle(`${heading} — ${t('uc.title')}`);
  const intro = kind === 'vmlab' ? t('uc.vmlab.intro') : known ? t('uc.ctf.intro', { name: heading }) : t('uc.unknown');
  return (
    <div className="under-construction">
      <h1>{heading}</h1>
      <section className="panel" aria-labelledby="uc-h" data-testid="under-construction">
        <h2 id="uc-h" className="h3">{t('uc.title')}</h2>
        <p>{intro}</p>
        <p className="muted">{t('uc.body')}</p>
        <p>
          <Link className="btn" to={kind === 'vmlab' ? '/formation' : '/ctf'}>
            {kind === 'vmlab' ? t('uc.backFormation') : t('uc.backCtf')}
          </Link>
        </p>
      </section>
    </div>
  );
}
