import { Link } from 'react-router';
import { useLanguage } from '../contexts/LanguageContext';

export default function MajorCard({ major }) {
  const { lang } = useLanguage();

  return (
    <Link to={'/majors/' + major.id} className={'card major-card ' + major.id}>
      <span className="label">{major.short[lang]}</span>
      {major.isNew && <span className="new">{lang === 'en' ? 'NEW' : 'جديد'}</span>}
      <h3>{major.name[lang]}</h3>
      <p>{major.tagline[lang]}</p>
    </Link>
  );
}
