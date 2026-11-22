import { useLanguage } from '../contexts/LanguageContext';

// isSaved and onSave are only passed when the user is logged in
export default function ResourceCard({ resource, isSaved, onSave }) {
  const { lang } = useLanguage();

  return (
    <div className="card">
      <p className="small">
        {resource.type} · {resource.lang === 'ar' ? 'Arabic / عربي' : 'English'}
      </p>
      <h3>{resource.title[lang]}</h3>
      <p>{resource.desc[lang]}</p>
      <div className="card-bottom">
        <a href={resource.url} target="_blank" rel="noreferrer">
          {lang === 'en' ? 'Open' : 'افتح'} ↗
        </a>
        {onSave && (
          <button className="btn" onClick={() => onSave(resource.id)}>
            {isSaved ? (lang === 'en' ? '★ Saved' : '★ محفوظ') : (lang === 'en' ? '☆ Save' : '☆ احفظ')}
          </button>
        )}
      </div>
    </div>
  );
}
