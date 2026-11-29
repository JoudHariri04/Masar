import { useLanguage } from '../contexts/LanguageContext';

// isSaved and onSave are only passed when the user is logged in
export default function ResourceCard({ resource, isSaved, onSave }) {
  const { lang } = useLanguage();

  return (
    <article className="card resource-card">
      <div className="resource-card-meta">
        <span className="resource-type">{resource.type}</span>
        <span className="resource-language">
          {resource.lang === 'ar' ? 'Arabic / عربي' : 'English'}
        </span>
      </div>
      <div className="resource-card-copy">
        <h3>{resource.title[lang]}</h3>
        <p>{resource.desc[lang]}</p>
      </div>
      <div className="card-bottom">
        <a className="resource-open" href={resource.url} target="_blank" rel="noreferrer">
          {lang === 'en' ? 'Open resource' : 'افتح المصدر'} <span aria-hidden="true">↗</span>
        </a>
        {onSave && (
          <button type="button" className="btn resource-save" onClick={() => onSave(resource.id)} aria-pressed={!!isSaved}>
            {isSaved ? (lang === 'en' ? '★ Saved' : '★ محفوظ') : (lang === 'en' ? '☆ Save' : '☆ احفظ')}
          </button>
        )}
      </div>
    </article>
  );
}
