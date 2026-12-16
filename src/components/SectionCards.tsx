import { Link } from 'react-router-dom';

export interface SectionCard {
  id: string;
  to: string;
  mark: string;
  title: string;
  desc: string;
  foot?: string;
  soon?: string;
}

/** Grille de cartes partagée par les pages Formation et CTF (même système que les disciplines de l'accueil). */
export function SectionCards({ cards, label }: { cards: SectionCard[]; label: string }) {
  return (
    <ul className="module-grid" aria-label={label}>
      {cards.map((c) => (
        <li key={c.id} className="card module-card" data-testid={`section-card-${c.id}`}>
          <span className="module-letter" aria-hidden="true">{c.mark}</span>
          <h3>
            <Link to={c.to} className="card-link">{c.title}</Link>
          </h3>
          <p className="muted">{c.desc}</p>
          <p className="card-foot muted">
            {c.soon && <span className="badge badge-muted">{c.soon}</span>}
            {c.foot}
          </p>
        </li>
      ))}
    </ul>
  );
}
