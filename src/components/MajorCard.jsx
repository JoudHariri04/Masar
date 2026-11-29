import { Link } from 'react-router';
import { useLanguage } from '../contexts/LanguageContext';

export default function MajorCard({ major }) {
  const { lang } = useLanguage();

  return (
    <Link to={'/majors/' + major.id} className={'card major-card ' + major.id}>
      <div className="major-card-top">
        <span className="label">{major.short[lang]}</span>
        {major.isNew && <span className="new">{lang === 'en' ? 'NEW' : 'جديد'}</span>}
      </div>
      <div className="major-card-copy">
        <h3>{major.name[lang]}</h3>
        <p>{major.tagline[lang]}</p>
      </div>
      <span className="major-card-arrow" aria-hidden="true">↗</span>
    </Link>
  );
}
